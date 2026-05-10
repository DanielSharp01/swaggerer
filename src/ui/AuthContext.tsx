import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AuthScheme,
  AuthStatus,
  Identity,
  fillTemplate,
  loadIdentities,
  loadScheme,
  resolvePath,
  saveIdentities,
  saveScheme,
  clearScheme,
} from "./auth";

interface AuthState {
  scheme: AuthScheme | null;
  identities: Identity[];
  activeIdentityId: string | null;
  status: AuthStatus;
  token: string | null;
  playgroundMode: boolean;

  setScheme(scheme: AuthScheme | null): void;
  setIdentities(identities: Identity[]): void;
  selectIdentity(id: string | null): Promise<void>;
  setPlaygroundMode(val: boolean): void;
  getToken(): string | null;
  verify(): Promise<void>;
  release(): Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [scheme, setSchemeState] = useState<AuthScheme | null>(loadScheme);
  const [identities, setIdentitiesState] = useState<Identity[]>(loadIdentities);
  const [activeIdentityId, setActiveIdentityIdState] = useState<string | null>(
    () => localStorage.getItem("swaggerer:activeIdentityId"),
  );
  const [status, setStatus] = useState<AuthStatus>("unauthenticated");
  const [token, setToken] = useState<string | null>(null);
  const [playgroundMode, setPlaygroundModeState] = useState(
    () => localStorage.getItem("swaggerer:playgroundMode") === "true",
  );
  const tokenRef = useRef<string | null>(null);

  const setActiveIdentityId = useCallback((id: string | null) => {
    setActiveIdentityIdState(id);
    if (id) localStorage.setItem("swaggerer:activeIdentityId", id);
    else localStorage.removeItem("swaggerer:activeIdentityId");
  }, []);

  const setPlaygroundMode = useCallback((val: boolean) => {
    setPlaygroundModeState(val);
    localStorage.setItem("swaggerer:playgroundMode", String(val));
  }, []);

  const setScheme = useCallback(
    (s: AuthScheme | null) => {
      setSchemeState(s);
      if (s) saveScheme(s);
      else clearScheme();
      setActiveIdentityId(null);
      setStatus("unauthenticated");
      setToken(null);
      tokenRef.current = null;
    },
    [setActiveIdentityId],
  );

  const setIdentities = useCallback((ids: Identity[]) => {
    setIdentitiesState(ids);
    saveIdentities(ids);
  }, []);

  const verify = useCallback(async () => {
    if (!scheme?.verify) return;
    try {
      const headers: Record<string, string> = {};
      if (scheme.type === "bearer" && tokenRef.current) {
        headers["Authorization"] = `Bearer ${tokenRef.current}`;
      }
      const res = await fetch(scheme.verify.url, {
        method: scheme.verify.method,
        credentials: "include",
        headers,
      });
      setStatus(res.ok ? "authenticated" : "invalid");
    } catch {
      setStatus("invalid");
    }
  }, [scheme]);

  const release = useCallback(async () => {
    if (!scheme?.release) {
      setStatus("unauthenticated");
      setToken(null);
      tokenRef.current = null;
      setActiveIdentityId(null);
      return;
    }
    try {
      const headers: Record<string, string> = {};
      if (scheme.type === "bearer" && tokenRef.current) {
        headers["Authorization"] = `Bearer ${tokenRef.current}`;
      }
      await fetch(scheme.release.url, {
        method: scheme.release.method,
        credentials: "include",
        headers,
      });
    } finally {
      setStatus("unauthenticated");
      setToken(null);
      tokenRef.current = null;
      setActiveIdentityId(null);
    }
  }, [scheme, setActiveIdentityId]);

  const selectIdentity = useCallback(
    async (id: string | null) => {
      if (id === null) {
        await release();
        return;
      }
      if (!scheme) return;

      const identity = identities.find((i) => i.id === id);
      if (!identity) return;

      setActiveIdentityId(id);
      setStatus("authenticating");

      try {
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };

        if (scheme.type === "apikey") {
          const value = identity.variables["value"] ?? "";
          tokenRef.current = value;
          setToken(value);
          setStatus("authenticated");
          return;
        }

        const body = fillTemplate(
          scheme.acquire.bodyTemplate,
          identity.variables,
        );

        if (scheme.type === "basic") {
          const user = identity.variables["username"] ?? "";
          const pass = identity.variables["password"] ?? "";
          headers["Authorization"] = `Basic ${btoa(`${user}:${pass}`)}`;
        }

        const res = await fetch(scheme.acquire.url, {
          method: scheme.acquire.method,
          credentials: "include",
          headers,
          body,
        });

        if (!res.ok) {
          setStatus("invalid");
          return;
        }

        if (scheme.type === "bearer") {
          const data = await res.json();
          const extracted = scheme.acquire.tokenPath
            ? resolvePath(data, scheme.acquire.tokenPath)
            : null;
          if (!extracted) {
            setStatus("invalid");
            return;
          }
          tokenRef.current = extracted;
          setToken(extracted);
        }

        if (scheme.type === "basic") {
          const basicTok = headers["Authorization"];
          tokenRef.current = basicTok;
          setToken(basicTok);
        }

        setStatus("authenticated");

        if (scheme.verify) {
          await verify();
        }
      } catch {
        setStatus("invalid");
      }
    },
    [scheme, identities, release, verify, setActiveIdentityId],
  );

  const getToken = useCallback(() => tokenRef.current, []);

  // Re-select saved identity on mount
  const didRestoreRef = useRef(false);
  useEffect(() => {
    if (didRestoreRef.current) return;
    didRestoreRef.current = true;
    const savedId = localStorage.getItem("swaggerer:activeIdentityId");
    if (savedId && scheme && identities.find((i) => i.id === savedId)) {
      selectIdentity(savedId);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (activeIdentityId && scheme?.verify) {
      verify();
    }
  }, [scheme]);

  return (
    <AuthContext.Provider
      value={{
        scheme,
        identities,
        activeIdentityId,
        status,
        token,
        playgroundMode,
        setScheme,
        setIdentities,
        selectIdentity,
        setPlaygroundMode,
        getToken,
        verify,
        release,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

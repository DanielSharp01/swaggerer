export type AuthSchemeType = "bearer" | "cookie" | "apikey" | "basic";

export interface AuthScheme {
  type: AuthSchemeType;
  acquire: {
    method: string;
    url: string;
    /** JSON body template with {{placeholder}} variables */
    bodyTemplate: string;
    /** Dot-path to extract token from response body, e.g. "data.token". Bearer only. */
    tokenPath?: string;
    /** Header name for apikey type */
    headerName?: string;
  };
  verify?: {
    method: string;
    url: string;
  };
  release?: {
    method: string;
    url: string;
  };
}

export interface Identity {
  id: string;
  name: string;
  /** Variable values that fill the acquire bodyTemplate {{placeholders}} */
  variables: Record<string, string>;
}

export type AuthStatus =
  | "unauthenticated"
  | "authenticating"
  | "authenticated"
  | "invalid";

const SCHEME_KEY = "swaggerer:authScheme";
const IDENTITIES_KEY = "swaggerer:identities";

export function loadScheme(): AuthScheme | null {
  try {
    const raw = localStorage.getItem(SCHEME_KEY);
    return raw ? (JSON.parse(raw) as AuthScheme) : null;
  } catch {
    return null;
  }
}

export function saveScheme(scheme: AuthScheme): void {
  localStorage.setItem(SCHEME_KEY, JSON.stringify(scheme));
}

export function clearScheme(): void {
  localStorage.removeItem(SCHEME_KEY);
}

export function loadIdentities(): Identity[] {
  try {
    const raw = localStorage.getItem(IDENTITIES_KEY);
    return raw ? (JSON.parse(raw) as Identity[]) : [];
  } catch {
    return [];
  }
}

export function saveIdentities(identities: Identity[]): void {
  localStorage.setItem(IDENTITIES_KEY, JSON.stringify(identities));
}

/** Fill {{placeholder}} variables in a template string */
export function fillTemplate(
  template: string,
  variables: Record<string, string>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => variables[key] ?? "");
}

/** Resolve a dot-path like "data.token" from a plain object */
export function resolvePath(obj: unknown, path: string): string | null {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const part of parts) {
    if (cur == null || typeof cur !== "object") return null;
    cur = (cur as Record<string, unknown>)[part];
  }
  return typeof cur === "string" ? cur : null;
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

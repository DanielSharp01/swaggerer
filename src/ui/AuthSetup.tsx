import "./AuthSetup.css";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthContext";
import { LockIcon } from "./LockIcon";
import { ChevronIcon } from "./icons";
import { AuthScheme, AuthSchemeType, Identity, generateId } from "./auth";

const SCHEME_TYPES: {
  value: AuthSchemeType;
  label: string;
  description: string;
}[] = [
  {
    value: "bearer",
    label: "Bearer Token",
    description:
      "Acquire a token from a login endpoint and attach it as Authorization: Bearer",
  },
  {
    value: "cookie",
    label: "Cookie",
    description:
      "Login endpoint sets an HttpOnly cookie — browser handles it automatically",
  },
  {
    value: "apikey",
    label: "API Key",
    description: "A static key sent as a header on each request",
  },
  {
    value: "basic",
    label: "Basic Auth",
    description: "Username and password sent as Authorization: Basic",
  },
];

const DEFAULT_SCHEME: AuthScheme = {
  type: "bearer",
  acquire: {
    method: "POST",
    url: "",
    bodyTemplate: '{"username":"{{username}}","password":"{{password}}"}',
    tokenPath: "token",
  },
};

function SchemeForm({
  initial,
  onSave,
}: {
  initial: AuthScheme | null;
  onSave: (s: AuthScheme) => void;
}) {
  const [scheme, setScheme] = useState<AuthScheme>(initial ?? DEFAULT_SCHEME);

  const set = (patch: Partial<AuthScheme>) =>
    setScheme((s) => ({ ...s, ...patch }));
  const setAcquire = (patch: Partial<AuthScheme["acquire"]>) =>
    setScheme((s) => ({ ...s, acquire: { ...s.acquire, ...patch } }));
  const setVerify = (
    patch: Partial<NonNullable<AuthScheme["verify"]>> | null,
  ) =>
    setScheme((s) => ({
      ...s,
      verify:
        patch === null
          ? undefined
          : { method: "GET", url: "", ...s.verify, ...patch },
    }));
  const setRelease = (
    patch: Partial<NonNullable<AuthScheme["release"]>> | null,
  ) =>
    setScheme((s) => ({
      ...s,
      release:
        patch === null
          ? undefined
          : { method: "POST", url: "", ...s.release, ...patch },
    }));

  return (
    <form
      className="scheme-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(scheme);
      }}
    >
      <div className="field-group">
        <label>Type</label>
        <div className="type-grid">
          {SCHEME_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              className={`type-card${scheme.type === t.value ? " active" : ""}`}
              onClick={() => set({ type: t.value })}
            >
              <span className="type-label">{t.label}</span>
              <span className="type-desc">{t.description}</span>
            </button>
          ))}
        </div>
      </div>

      {scheme.type !== "apikey" && (
        <fieldset>
          <legend>Acquire</legend>
          <div className="row">
            <div className="field method-field">
              <label>Method</label>
              <select
                value={scheme.acquire.method}
                onChange={(e) => setAcquire({ method: e.target.value })}
              >
                {["GET", "POST", "PUT", "PATCH"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div className="field flex1">
              <label>URL</label>
              <input
                value={scheme.acquire.url}
                onChange={(e) => setAcquire({ url: e.target.value })}
                placeholder="/auth/login"
              />
            </div>
          </div>
          {(scheme.type === "bearer" || scheme.type === "cookie") && (
            <div className="field">
              <label>
                Body Template{" "}
                <span className="hint">
                  (use {"{{placeholder}}"} for identity variables)
                </span>
              </label>
              <textarea
                rows={3}
                value={scheme.acquire.bodyTemplate}
                onChange={(e) => setAcquire({ bodyTemplate: e.target.value })}
              />
            </div>
          )}
          {scheme.type === "bearer" && (
            <div className="field">
              <label>
                Token path{" "}
                <span className="hint">
                  (dot-path into response body, e.g. data.token)
                </span>
              </label>
              <input
                value={scheme.acquire.tokenPath ?? ""}
                onChange={(e) => setAcquire({ tokenPath: e.target.value })}
                placeholder="token"
              />
            </div>
          )}
        </fieldset>
      )}

      {scheme.type === "apikey" && (
        <fieldset>
          <legend>API Key</legend>
          <div className="field">
            <label>Header name</label>
            <input
              value={scheme.acquire.headerName ?? ""}
              onChange={(e) => setAcquire({ headerName: e.target.value })}
              placeholder="X-Api-Key"
            />
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend>
          Verify{" "}
          <span className="hint">(auth/me — confirms session is alive)</span>
          <label className="toggle-check">
            <input
              type="checkbox"
              checked={!!scheme.verify}
              onChange={(e) => setVerify(e.target.checked ? {} : null)}
            />
            Enable
          </label>
        </legend>
        {scheme.verify && (
          <div className="row">
            <div className="field method-field">
              <label>Method</label>
              <select
                value={scheme.verify.method}
                onChange={(e) => setVerify({ method: e.target.value })}
              >
                {["GET", "POST"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div className="field flex1">
              <label>URL</label>
              <input
                value={scheme.verify.url}
                onChange={(e) => setVerify({ url: e.target.value })}
                placeholder="/auth/me"
              />
            </div>
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend>
          Release <span className="hint">(logout)</span>
          <label className="toggle-check">
            <input
              type="checkbox"
              checked={!!scheme.release}
              onChange={(e) => setRelease(e.target.checked ? {} : null)}
            />
            Enable
          </label>
        </legend>
        {scheme.release && (
          <div className="row">
            <div className="field method-field">
              <label>Method</label>
              <select
                value={scheme.release.method}
                onChange={(e) => setRelease({ method: e.target.value })}
              >
                {["GET", "POST", "PUT", "DELETE"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div className="field flex1">
              <label>URL</label>
              <input
                value={scheme.release.url}
                onChange={(e) => setRelease({ url: e.target.value })}
                placeholder="/auth/logout"
              />
            </div>
          </div>
        )}
      </fieldset>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Save scheme
        </button>
      </div>
    </form>
  );
}

function IdentityForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: Identity;
  onSave: (i: Identity) => void;
  onCancel: () => void;
}) {
  const { scheme } = useAuth();
  const [name, setName] = useState(initial?.name ?? "");
  const [vars, setVars] = useState<Record<string, string>>(
    initial?.variables ?? {},
  );

  const placeholders = scheme
    ? [...(scheme.acquire.bodyTemplate ?? "").matchAll(/\{\{(\w+)\}\}/g)].map(
        (m) => m[1],
      )
    : [];

  const uniquePlaceholders =
    scheme?.type === "apikey"
      ? ["value"]
      : scheme?.type === "basic"
        ? ["username", "password"]
        : [...new Set(placeholders)];

  return (
    <form
      className="identity-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSave({
          id: initial?.id ?? generateId(),
          name,
          variables: vars,
        });
      }}
    >
      <div className="field">
        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Admin"
          required
        />
      </div>
      {uniquePlaceholders.map((key) => (
        <div className="field" key={key}>
          <label>{key}</label>
          <input
            type={key === "password" ? "password" : "text"}
            value={vars[key] ?? ""}
            onChange={(e) => setVars((v) => ({ ...v, [key]: e.target.value }))}
            placeholder={key}
          />
        </div>
      ))}
      <div className="form-actions">
        <button type="button" className="btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          Save
        </button>
      </div>
    </form>
  );
}

type Tab = "scheme" | "identities";

export function AuthSetupButton() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("scheme");
  const [editingIdentity, setEditingIdentity] = useState<
    Identity | "new" | null
  >(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const { scheme, identities, setScheme, setIdentities } = useAuth();

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  const deleteIdentity = (id: string) => {
    setIdentities(identities.filter((i) => i.id !== id));
  };

  const saveIdentity = (identity: Identity) => {
    const existing = identities.find((i) => i.id === identity.id);
    if (existing) {
      setIdentities(
        identities.map((i) => (i.id === identity.id ? identity : i)),
      );
    } else {
      setIdentities([...identities, identity]);
    }
    setEditingIdentity(null);
  };

  return (
    <>
      <button
        className="auth-setup-btn"
        onClick={() => setOpen(true)}
        title="Auth setup"
      >
        <LockIcon />
      </button>

      {open && (
        <div
          className="modal-backdrop"
          ref={backdropRef}
          onMouseDown={(e) => {
            if (e.target === backdropRef.current) setOpen(false);
          }}
        >
          <div className="modal">
            <div className="modal-header">
              <h2>Auth Setup</h2>
              <button className="modal-close" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>
            <div className="modal-tabs">
              <button
                className={tab === "scheme" ? "active" : ""}
                onClick={() => setTab("scheme")}
              >
                Scheme
              </button>
              <button
                className={tab === "identities" ? "active" : ""}
                onClick={() => setTab("identities")}
              >
                Identities
              </button>
            </div>
            <div className="modal-body">
              {tab === "scheme" && (
                <SchemeForm
                  initial={scheme}
                  onSave={(s) => {
                    setScheme(s);
                  }}
                />
              )}
              {tab === "identities" && (
                <div className="identities-tab">
                  {!scheme && (
                    <p className="hint-block">
                      Configure a scheme first before adding identities.
                    </p>
                  )}
                  {scheme && editingIdentity === null && (
                    <>
                      <div className="identity-list">
                        {identities.length === 0 && (
                          <p className="hint-block">No identities yet.</p>
                        )}
                        {identities.map((identity) => (
                          <div key={identity.id} className="identity-row">
                            <div>
                              <span className="identity-name">
                                {identity.name}
                              </span>
                            </div>
                            <div className="identity-actions">
                              <button
                                className="btn-ghost small"
                                onClick={() => setEditingIdentity(identity)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn-danger small"
                                onClick={() => deleteIdentity(identity.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button
                        className="btn-primary"
                        onClick={() => setEditingIdentity("new")}
                      >
                        + Add identity
                      </button>
                    </>
                  )}
                  {scheme && editingIdentity !== null && (
                    <IdentityForm
                      initial={
                        editingIdentity === "new" ? undefined : editingIdentity
                      }
                      onSave={saveIdentity}
                      onCancel={() => setEditingIdentity(null)}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function IdentityPicker() {
  const { identities, activeIdentityId, status, selectIdentity, scheme } =
    useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  if (!scheme) return null;

  const active = identities.find((i) => i.id === activeIdentityId);
  const isAuthed = status === "authenticated";
  const isInvalid = status === "invalid";
  const isBusy = status === "authenticating";

  const statusClass = isAuthed ? " authed" : isInvalid ? " invalid" : "";

  return (
    <div className={`identity-picker${statusClass}`} ref={ref}>
      <button
        className="lock-button identity-trigger"
        onClick={() => setOpen((o) => !o)}
      >
        <LockIcon />
        <span className="identity-label">
          {active ? active.name : isBusy ? "…" : "Auth"}
        </span>
        <ChevronIcon />
      </button>
      {open && (
        <div className="identity-dropdown">
          <button
            className={`identity-option${!activeIdentityId ? " selected" : ""}`}
            onClick={() => {
              selectIdentity(null);
              setOpen(false);
            }}
          >
            <span className="identity-option-name muted">None</span>
          </button>
          {identities.map((identity) => (
            <button
              key={identity.id}
              className={`identity-option${identity.id === activeIdentityId ? " selected" : ""}`}
              onClick={() => {
                selectIdentity(identity.id);
                setOpen(false);
              }}
            >
              <span className="identity-option-name">{identity.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

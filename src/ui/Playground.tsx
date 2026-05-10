import "./Playground.css";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { OpenAPIV3_1 } from "openapi-types";
import { useAuth } from "./AuthContext";
import { Highlight, themes } from "prism-react-renderer";
import { MonacoEditor } from "./MonacoEditor";

// ---------------------------------------------------------------------------
// localStorage helpers
// ---------------------------------------------------------------------------

interface PersistedState {
  pathParams: Record<string, string>;
  queryParams: Record<string, string>;
  activeOptionalParams: string[];
  body: string;
  formBody: Record<string, string>;
  selectedContentType: string | null;
  lastResult: PlaygroundResult | null;
}

const storageKey = (method: string, path: string) =>
  `swaggerer:pg:${method}:${path}`;

function loadPersistedState(
  method: string,
  path: string,
): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(storageKey(method, path));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function savePersistedState(
  method: string,
  path: string,
  state: PersistedState,
) {
  localStorage.setItem(storageKey(method, path), JSON.stringify(state));
}

function clearPersistedState(method: string, path: string) {
  localStorage.removeItem(storageKey(method, path));
}

// ---------------------------------------------------------------------------
// Schema helpers
// ---------------------------------------------------------------------------

function exampleForSchema(
  schema: OpenAPIV3_1.SchemaObject,
  key?: string,
): unknown {
  if (!schema) return undefined;
  if (schema.example !== undefined) return schema.example;
  if (schema.default !== undefined) return schema.default;
  if ("const" in schema && (schema as any).const !== undefined)
    return (schema as any).const;
  if (schema.enum?.length) return schema.enum[0];
  const t = schema.type as string;
  if (t === "string") return key ?? "text";
  if (t === "integer" || t === "number") return 0;
  if (t === "boolean") return true;
  if (t === "array" && "items" in schema)
    return [exampleForSchema(schema.items as OpenAPIV3_1.SchemaObject)];
  if (t === "object" || schema.properties)
    return schema.properties
      ? Object.fromEntries(
          Object.entries(schema.properties).map(([k, v]) => [
            k,
            exampleForSchema(v as OpenAPIV3_1.SchemaObject, k),
          ]),
        )
      : {};
  return undefined;
}

function getInitialJsonBody(media: OpenAPIV3_1.MediaTypeObject): string {
  if (media.example !== undefined)
    return JSON.stringify(media.example, null, 2);
  if (media.examples) {
    const first = Object.values(media.examples)[0];
    if (first && "value" in first) return JSON.stringify(first.value, null, 2);
  }
  if (media.schema) {
    const ex = exampleForSchema(media.schema as OpenAPIV3_1.SchemaObject);
    if (ex !== undefined) return JSON.stringify(ex, null, 2);
  }
  return "";
}

function getInitialFormBody(
  media: OpenAPIV3_1.MediaTypeObject,
): Record<string, string> {
  const schema = media.schema as OpenAPIV3_1.SchemaObject | undefined;
  if (!schema?.properties) return {};
  return Object.fromEntries(
    Object.entries(schema.properties).map(([k, v]) => {
      const ex = exampleForSchema(v as OpenAPIV3_1.SchemaObject, k);
      return [k, ex !== undefined ? String(ex) : k];
    }),
  );
}

function getParamExample(param: OpenAPIV3_1.ParameterObject): string {
  if (param.example !== undefined) return String(param.example);
  if (param.schema) {
    const ex = exampleForSchema(
      param.schema as OpenAPIV3_1.SchemaObject,
      param.name,
    );
    if (ex !== undefined) return String(ex);
  }
  return param.name;
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface PlaygroundResult {
  status: number;
  statusText: string;
  body: string;
  contentType: string;
}

function statusCls(status: number): string {
  const d = String(status)[0];
  if (d === "2") return "success";
  if (d === "3") return "redirect";
  if (d === "4") return "client-error";
  if (d === "5") return "server-error";
  return "info";
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function ParamRow({
  param,
  value,
  onChange,
  onRemove,
}: {
  param: OpenAPIV3_1.ParameterObject;
  value: string;
  onChange: (v: string) => void;
  onRemove?: () => void;
}) {
  return (
    <div className="pg-param-row">
      <label className="pg-param-label">
        {param.name}
        {param.required && <span className="pg-required">*</span>}
      </label>
      <input
        className="pg-param-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={param.description ?? param.name}
      />
      {onRemove && (
        <button
          type="button"
          className="pg-param-remove"
          onClick={onRemove}
          title="Remove"
        >
          ✕
        </button>
      )}
    </div>
  );
}

function FormBodyRow({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="pg-param-row">
      <label className="pg-param-label">{name}</label>
      <input
        className="pg-param-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function AddParamDropdown({
  params,
  onAdd,
}: {
  params: OpenAPIV3_1.ParameterObject[];
  onAdd: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 0);
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const filtered = params.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="pg-add-param" ref={ref}>
      <button
        type="button"
        className="pg-add-param-btn"
        onClick={() => {
          setOpen((o) => !o);
          setSearch("");
        }}
      >
        + Add parameter
      </button>
      {open && (
        <div className="pg-add-param-dropdown">
          <input
            ref={inputRef}
            className="pg-add-param-search"
            placeholder="Search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {filtered.length === 0 && (
            <div className="pg-add-param-empty">No results</div>
          )}
          {filtered.map((p) => (
            <button
              key={p.name}
              type="button"
              className="pg-add-param-option"
              onClick={() => {
                onAdd(p.name);
                setOpen(false);
              }}
            >
              <span className="pg-add-param-name">{p.name}</span>
              {p.description && (
                <span className="pg-add-param-desc">{p.description}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function PlaygroundResultView({ result }: { result: PlaygroundResult }) {
  const { status, statusText, body, contentType } = result;
  const sc = status ? statusCls(status) : "client-error";

  let prettyBody = body;
  let lang = "text";
  if (contentType.includes("json") && body) {
    try {
      prettyBody = JSON.stringify(JSON.parse(body), null, 2);
      lang = "json";
    } catch {
      /* leave as-is */
    }
  } else if (contentType.includes("html")) {
    lang = "html";
  } else if (contentType.includes("xml")) {
    lang = "xml";
  }

  return (
    <div className="pg-result">
      <div className="pg-result-header">
        <span className={`pg-status-chip pg-status-${sc}`}>
          {status || "ERR"}
        </span>
        <span className="pg-status-text">{statusText}</span>
        {contentType && (
          <span className="pg-result-content-type">
            {contentType.split(";")[0]}
          </span>
        )}
      </div>
      {prettyBody ? (
        <Highlight
          code={prettyBody.trim()}
          language={lang}
          theme={themes.vsDark}
        >
          {({ className, style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className={`pg-result-body ${className}`}
              style={{ ...style, background: "transparent" }}
            >
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      ) : (
        <p className="muted pg-no-body">No body</p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export interface PlaygroundHandle {
  run: () => void;
  reset: () => void;
}

export const Playground = forwardRef<
  PlaygroundHandle,
  {
    method: string;
    path: string;
    parameters?: (OpenAPIV3_1.ParameterObject | OpenAPIV3_1.ReferenceObject)[];
    requestBody?: OpenAPIV3_1.RequestBodyObject | OpenAPIV3_1.ReferenceObject;
    onResult?: (r: PlaygroundResult | null) => void;
    onLoadingChange?: (loading: boolean) => void;
  }
>(function Playground(
  { method, path, parameters, requestBody, onResult, onLoadingChange },
  ref,
) {
  const { scheme, status, activeIdentityId, selectIdentity, getToken } =
    useAuth();

  const body = requestBody as OpenAPIV3_1.RequestBodyObject | undefined;
  const contentTypes = Object.keys(body?.content ?? {});
  const defaultContentType = contentTypes[0] ?? null;

  const pathParams = (parameters ?? [])
    .map((p) => p as OpenAPIV3_1.ParameterObject)
    .filter((p) => p.in === "path");
  const allQueryParams = (parameters ?? [])
    .map((p) => p as OpenAPIV3_1.ParameterObject)
    .filter((p) => p.in === "query");
  const requiredQueryParams = allQueryParams.filter((p) => p.required);
  const optionalQueryParams = allQueryParams.filter((p) => !p.required);

  // ---- load defaults ----
  const getDefaultJsonBody = (ct: string | null) => {
    if (!ct || !body?.content?.[ct]) return "";
    return ct === "application/json"
      ? getInitialJsonBody(body.content[ct])
      : "";
  };
  const getDefaultFormBody = (ct: string | null): Record<string, string> => {
    if (!ct || !body?.content?.[ct]) return {};
    const isForm =
      ct === "application/x-www-form-urlencoded" ||
      ct === "multipart/form-data";
    return isForm ? getInitialFormBody(body.content[ct]) : {};
  };

  const saved = loadPersistedState(method, path);

  const [pathValues, setPathValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      pathParams.map((p) => [
        p.name,
        (saved.pathParams ?? {})[p.name] ?? getParamExample(p),
      ]),
    ),
  );

  const [queryValues, setQueryValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      allQueryParams.map((p) => [
        p.name,
        (saved.queryParams ?? {})[p.name] ?? getParamExample(p),
      ]),
    ),
  );

  const [activeOptional, setActiveOptional] = useState<string[]>(
    () => saved.activeOptionalParams ?? [],
  );

  const [selectedCt, setSelectedCt] = useState<string | null>(
    () => saved.selectedContentType ?? defaultContentType,
  );

  const [jsonBody, setJsonBody] = useState<string>(
    () => saved.body ?? getDefaultJsonBody(selectedCt),
  );

  const [formBody, setFormBody] = useState<Record<string, string>>(
    () => saved.formBody ?? getDefaultFormBody(selectedCt),
  );

  const [result, setResultState] = useState<PlaygroundResult | null>(
    () => saved.lastResult ?? null,
  );
  const [loading, setLoading] = useState(false);
  const setLoadingWithCallback = useCallback(
    (v: boolean) => {
      setLoading(v);
      onLoadingChange?.(v);
    },
    [onLoadingChange],
  );

  const setResult = useCallback(
    (r: PlaygroundResult | null) => {
      setResultState(r);
      onResult?.(r);
    },
    [onResult],
  );

  // Notify parent of initial loaded result
  useEffect(() => {
    onResult?.(saved.lastResult ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- persist ----
  useEffect(() => {
    savePersistedState(method, path, {
      pathParams: pathValues,
      queryParams: queryValues,
      activeOptionalParams: activeOptional,
      body: jsonBody,
      formBody,
      selectedContentType: selectedCt,
      lastResult: result,
    });
  }, [
    method,
    path,
    pathValues,
    queryValues,
    activeOptional,
    jsonBody,
    formBody,
    selectedCt,
    result,
  ]);

  // ---- auth headers ----
  const buildAuthHeaders = useCallback(
    (tok: string | null): Record<string, string> => {
      if (!scheme || !tok) return {};
      switch (scheme.type) {
        case "bearer":
          return { Authorization: `Bearer ${tok}` };
        case "basic":
          return { Authorization: tok };
        case "apikey":
          return { [scheme.acquire.headerName ?? "X-Api-Key"]: tok };
        case "cookie":
          return {};
      }
    },
    [scheme],
  );

  // ---- build URL ----
  const buildUrl = useCallback(() => {
    let url = path;
    for (const [k, v] of Object.entries(pathValues)) {
      url = url.replace(`{${k}}`, encodeURIComponent(v));
    }
    const qp = new URLSearchParams();
    for (const p of requiredQueryParams) {
      if (queryValues[p.name]) qp.set(p.name, queryValues[p.name]);
    }
    for (const name of activeOptional) {
      if (queryValues[name]) qp.set(name, queryValues[name]);
    }
    const qs = qp.toString();
    return url + (qs ? `?${qs}` : "");
  }, [path, pathValues, queryValues, requiredQueryParams, activeOptional]);

  // ---- do fetch ----
  const doFetch = useCallback(
    async (tok: string | null): Promise<PlaygroundResult> => {
      const url = buildUrl();
      const headers: Record<string, string> = { ...buildAuthHeaders(tok) };
      let bodyPayload: BodyInit | undefined;

      if (body && selectedCt) {
        if (selectedCt === "application/json") {
          headers["Content-Type"] = "application/json";
          bodyPayload = jsonBody;
        } else if (selectedCt === "application/x-www-form-urlencoded") {
          bodyPayload = new URLSearchParams(formBody);
        } else if (selectedCt === "multipart/form-data") {
          const fd = new FormData();
          for (const [k, v] of Object.entries(formBody)) fd.append(k, v);
          bodyPayload = fd;
          // Let browser set Content-Type with boundary
        }
      }

      const res = await fetch(url, {
        method: method.toUpperCase(),
        headers,
        body: bodyPayload,
        credentials: "include",
      });

      const rawBody = await res.text();
      return {
        status: res.status,
        statusText: res.statusText,
        body: rawBody,
        contentType: res.headers.get("content-type") ?? "",
      };
    },
    [buildUrl, buildAuthHeaders, method, body, selectedCt, jsonBody, formBody],
  );

  useImperativeHandle(ref, () => ({ run, reset }));

  // ---- run ----
  const run = useCallback(async () => {
    setLoadingWithCallback(true);
    setResult(null);
    try {
      const tok = getToken();
      const res = await doFetch(tok);
      if (
        res.status === 401 &&
        status === "authenticated" &&
        activeIdentityId
      ) {
        await selectIdentity(activeIdentityId);
        const newTok = getToken();
        setResult(await doFetch(newTok));
      } else {
        setResult(res);
      }
    } catch (e) {
      setResult({
        status: 0,
        statusText: "Network error",
        body: e instanceof Error ? e.message : String(e),
        contentType: "",
      });
    } finally {
      setLoadingWithCallback(false);
    }
  }, [
    doFetch,
    getToken,
    status,
    activeIdentityId,
    selectIdentity,
    setLoadingWithCallback,
  ]);

  // ---- reset ----
  const reset = useCallback(() => {
    clearPersistedState(method, path);
    setPathValues(
      Object.fromEntries(pathParams.map((p) => [p.name, getParamExample(p)])),
    );
    setQueryValues(
      Object.fromEntries(
        allQueryParams.map((p) => [p.name, getParamExample(p)]),
      ),
    );
    setActiveOptional([]);
    setSelectedCt(defaultContentType);
    setJsonBody(getDefaultJsonBody(defaultContentType));
    setFormBody(getDefaultFormBody(defaultContentType));
    setResult(null);
  }, [method, path]); // eslint-disable-line react-hooks/exhaustive-deps

  const isForm =
    selectedCt === "application/x-www-form-urlencoded" ||
    selectedCt === "multipart/form-data";

  const formBodyKeys = selectedCt
    ? Object.keys(
        (body?.content?.[selectedCt]?.schema as OpenAPIV3_1.SchemaObject)
          ?.properties ?? {},
      )
    : [];

  const remainingOptional = optionalQueryParams.filter(
    (p) => !activeOptional.includes(p.name),
  );

  return (
    <div className="playground">
      {/* Path params */}
      {pathParams.length > 0 && (
        <section className="pg-section">
          <h3 className="pg-section-title">Path Parameters</h3>
          <div className="pg-params">
            {pathParams.map((p) => (
              <ParamRow
                key={p.name}
                param={p}
                value={pathValues[p.name] ?? ""}
                onChange={(v) =>
                  setPathValues((prev) => ({ ...prev, [p.name]: v }))
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Query params */}
      {allQueryParams.length > 0 && (
        <section className="pg-section">
          <h3 className="pg-section-title">Query Parameters</h3>
          <div className="pg-params">
            {requiredQueryParams.map((p) => (
              <ParamRow
                key={p.name}
                param={p}
                value={queryValues[p.name] ?? ""}
                onChange={(v) =>
                  setQueryValues((prev) => ({ ...prev, [p.name]: v }))
                }
              />
            ))}
            {activeOptional.map((name) => {
              const p = optionalQueryParams.find((op) => op.name === name);
              if (!p) return null;
              return (
                <ParamRow
                  key={name}
                  param={p}
                  value={queryValues[name] ?? ""}
                  onChange={(v) =>
                    setQueryValues((prev) => ({ ...prev, [name]: v }))
                  }
                  onRemove={() =>
                    setActiveOptional((prev) => prev.filter((n) => n !== name))
                  }
                />
              );
            })}
          </div>
          {remainingOptional.length > 0 && (
            <AddParamDropdown
              params={remainingOptional}
              onAdd={(name) => {
                setActiveOptional((prev) => [...prev, name]);
                const p = optionalQueryParams.find((op) => op.name === name);
                if (p) {
                  setQueryValues((prev) => ({
                    ...prev,
                    [name]: prev[name] ?? getParamExample(p),
                  }));
                }
              }}
            />
          )}
        </section>
      )}

      {/* Body */}
      {body && contentTypes.length > 0 && (
        <section className="pg-section">
          <div className="pg-section-header">
            <h3 className="pg-section-title">Body</h3>
            {contentTypes.length > 1 ? (
              <select
                className="pg-ct-select"
                value={selectedCt ?? ""}
                onChange={(e) => {
                  const ct = e.target.value;
                  setSelectedCt(ct);
                  setJsonBody(getDefaultJsonBody(ct));
                  setFormBody(getDefaultFormBody(ct));
                }}
              >
                {contentTypes.map((ct) => (
                  <option key={ct} value={ct}>
                    {ct}
                  </option>
                ))}
              </select>
            ) : (
              <span className="pg-ct-label">{selectedCt}</span>
            )}
          </div>
          {isForm ? (
            <div className="pg-params">
              {formBodyKeys.map((key) => (
                <FormBodyRow
                  key={key}
                  name={key}
                  value={formBody[key] ?? ""}
                  onChange={(v) =>
                    setFormBody((prev) => ({ ...prev, [key]: v }))
                  }
                />
              ))}
              {formBodyKeys.length === 0 && (
                <p className="muted" style={{ fontSize: "0.85rem" }}>
                  No schema properties defined.
                </p>
              )}
            </div>
          ) : (
            <MonacoEditor
              language={
                selectedCt === "application/json" ? "json" : "plaintext"
              }
              value={jsonBody}
              onChange={setJsonBody}
              jsonSchema={
                selectedCt === "application/json"
                  ? (body?.content?.[selectedCt]?.schema as object | undefined)
                  : undefined
              }
            />
          )}
        </section>
      )}
    </div>
  );
});

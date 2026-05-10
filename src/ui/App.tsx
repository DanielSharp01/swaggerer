import { useEffect, useState } from "react";
import "./reset.css";
import "./App.css";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Content } from "./Content";
import { CommandPalette } from "./CommandPalette";
import { OpenAPIV3_1 } from "openapi-types";
import { AuthProvider } from "./AuthContext";

// Declare global type for injected data
declare global {
  interface Window {
    __SWAGGERER_DATA__?: OpenAPIV3_1.Document;
  }
}

export interface Endpoint extends OpenAPIV3_1.OperationObject {
  path: string;
  method: string;
}
export default function App() {
  const data = window.__SWAGGERER_DATA__;

  const parseHash = (hash: string): [string, string] => {
    const parts = hash.slice(1).split("_");
    return [(parts[0] || "").toLowerCase(), parts[1] || ""];
  };

  const [hashParts, setHashParts] = useState<[string, string]>(() =>
    parseHash(window.location.hash || ""),
  );

  useEffect(() => {
    const onHashChange = () =>
      setHashParts(parseHash(window.location.hash || ""));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const [method, path] = hashParts;

  const HTTP_METHODS = [
    "get",
    "put",
    "post",
    "delete",
    "options",
    "head",
    "patch",
    "trace",
  ];

  const endpoints = Object.entries(data?.paths || {}).flatMap(
    ([path, pathItem]) => {
      const pathLevelParams = (pathItem?.parameters ??
        []) as OpenAPIV3_1.ParameterObject[];
      return HTTP_METHODS.flatMap((method) => {
        const item = (pathItem as Record<string, unknown>)?.[method] as
          | OpenAPIV3_1.OperationObject
          | undefined;
        if (!item) return [];
        // Merge path-level params with operation-level params.
        // Operation-level params win when name+in matches.
        const opParams = (item.parameters ??
          []) as OpenAPIV3_1.ParameterObject[];
        const merged = [
          ...pathLevelParams.filter(
            (pp) =>
              !opParams.some((op) => op.name === pp.name && op.in === pp.in),
          ),
          ...opParams,
        ];
        return [
          {
            path,
            method,
            ...item,
            parameters: merged,
          } as Endpoint,
        ];
      });
    },
  );

  const selectedEndpoint =
    endpoints.find(
      (ep) => ep.path === path && ep.method === method.toLowerCase(),
    ) ?? endpoints[0];

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    const saved = localStorage.getItem("swaggerer:sidebarOpen");
    return saved === null ? true : saved === "true";
  });

  const toggleSidebar = () =>
    setSidebarOpen((v) => {
      const next = !v;
      localStorage.setItem("swaggerer:sidebarOpen", String(next));
      return next;
    });

  return (
    <AuthProvider>
      <div className="app">
        <Header
          {...data?.info}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={toggleSidebar}
        />
        <div className="wrapper">
          {sidebarOpen && (
            <Sidebar
              endpoints={endpoints}
              activeMethod={method}
              activePath={path}
            />
          )}
          <Content {...selectedEndpoint} />
        </div>
        <CommandPalette endpoints={endpoints} />
      </div>
    </AuthProvider>
  );
}

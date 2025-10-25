import { useEffect, useState } from "react";
import "./reset.css";
import "./App.css";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Content } from "./Content";
import { OpenAPIV3_1 } from "openapi-types";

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
    parseHash(window.location.hash || "")
  );

  useEffect(() => {
    const onHashChange = () =>
      setHashParts(parseHash(window.location.hash || ""));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const [method, path] = hashParts;

  const endpoints = Object.entries(data?.paths || {}).flatMap(
    ([path, methods]) => {
      return (
        Object.entries(methods || {}) as [string, OpenAPIV3_1.OperationObject][]
      ).map(
        ([method, item]) =>
          ({
            path,
            method,
            ...item,
          } as Endpoint)
      );
    }
  );

  const selectedEndpoint =
    endpoints.find(
      (ep) => ep.path === path && ep.method === method.toLowerCase()
    ) ?? endpoints[0];

  return (
    <div className="app">
      <Header {...data?.info} servers={data?.servers} />
      <div className="wrapper">
        <Sidebar endpoints={endpoints} />
        <Content {...selectedEndpoint} />
      </div>
    </div>
  );
}

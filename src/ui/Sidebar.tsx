import { Endpoint } from "./App";
import "./Sidebar.css";
import { OpenAPIV3_1 } from "openapi-types";

export function Sidebar({ endpoints }: { endpoints: Endpoint[] }) {
  const tagGrouped = [
    ...endpoints
      .reduce((acc, endpoint) => {
        const folder = endpoint.tags?.[0] || "default";
        const items = acc.get(folder) ?? [];
        if (items.length === 0) {
          acc.set(folder, items);
        }
        items.push(endpoint);
        return acc;
      }, new Map<string, Endpoint[]>())
      .entries(),
  ].map(([tag, items]) => ({ tag, items }));

  return (
    <div className="sidebar">
      {tagGrouped.map((group, i) => {
        return (
          <details key={group.tag} className="group" open>
            <summary>{group.tag}</summary>
            <ul className="group-list">
              {group.items.map((endpoint, j) => (
                <li key={j}>
                  <a
                    className="endpoint"
                    href={`#${endpoint.method}_${endpoint.path}`}
                  >
                    <span className={`chip color-${endpoint.method}`}>
                      {endpoint.method.toUpperCase()}
                    </span>
                    <span>{endpoint.path}</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}

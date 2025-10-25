import "./Header.css";
import { LockIcon } from "./LockIcon";
import { OpenAPIV3_1 } from "openapi-types";

export function Header({
  title,
  description,
  version,
  servers,
}: Partial<OpenAPIV3_1.InfoObject> & { servers?: OpenAPIV3_1.ServerObject[] }) {
  // TODO: Implement authentication schemes
  // TODO: Implement server selection

  return (
    <div className="header">
      <div className="header-left">
        <h1>{title ?? "API docs"}</h1>
        <span className="chip">v{version ?? "v1.0.0"}</span>
      </div>
      <div className="header-right">
        <button className="lock-button">
          <LockIcon />
        </button>
      </div>
    </div>
  );
}

import "./Header.css";
import { OpenAPIV3_1 } from "openapi-types";
import { AuthSetupButton, IdentityPicker } from "./AuthSetup";
import { useAuth } from "./AuthContext";

function PlaygroundToggle() {
  const { playgroundMode, setPlaygroundMode } = useAuth();
  return (
    <button
      className={`live-toggle${playgroundMode ? " live" : ""}`}
      onClick={() => setPlaygroundMode(!playgroundMode)}
      title={
        playgroundMode ? "Switch to Docs mode" : "Switch to Playground mode"
      }
    >
      <span className="live-toggle-dot" />
      {playgroundMode ? "Playground" : "Docs"}
    </button>
  );
}

export function Header({
  title,
  description,
  version,
  sidebarOpen,
  onToggleSidebar,
}: Partial<OpenAPIV3_1.InfoObject> & {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}) {
  const { playgroundMode } = useAuth();
  return (
    <div className="header">
      <div className="header-left">
        <button
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect
              x="1"
              y="3"
              width="16"
              height="1.5"
              rx="0.75"
              fill="currentColor"
            />
            <rect
              x="1"
              y="8.25"
              width="16"
              height="1.5"
              rx="0.75"
              fill="currentColor"
            />
            <rect
              x="1"
              y="13.5"
              width="16"
              height="1.5"
              rx="0.75"
              fill="currentColor"
            />
          </svg>
        </button>
        <h1>{title ?? "API docs"}</h1>
        <span className="chip">v{version ?? "v1.0.0"}</span>
      </div>
      <div className="header-right">
        <PlaygroundToggle />
        {playgroundMode && <IdentityPicker />}
        {playgroundMode && <AuthSetupButton />}
      </div>
    </div>
  );
}

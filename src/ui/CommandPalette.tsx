import { useEffect, useRef, useState } from "react";
import { Command } from "cmdk";
import { Endpoint } from "./App";
import "./CommandPalette.css";

interface Props {
  endpoints: Endpoint[];
}

export function CommandPalette({ endpoints }: Props) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const tagGrouped = [
    ...endpoints
      .reduce((acc, ep) => {
        const tag = ep.tags?.[0] ?? "default";
        const items = acc.get(tag) ?? [];
        if (!acc.has(tag)) acc.set(tag, items);
        items.push(ep);
        return acc;
      }, new Map<string, Endpoint[]>())
      .entries(),
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      // small delay so the element is mounted before focus
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="cp-backdrop" onClick={() => setOpen(false)}>
      <div className="cp-dialog" onClick={(e) => e.stopPropagation()}>
        <Command>
          <Command.Input
            ref={inputRef}
            className="cp-input"
            placeholder="Search endpoints…"
          />
          <Command.List className="cp-list">
            <Command.Empty className="cp-empty">
              No results found.
            </Command.Empty>
            {tagGrouped.map(([tag, items]) => (
              <Command.Group key={tag} heading={tag} className="cp-group">
                {items.map((ep) => (
                  <Command.Item
                    key={`${ep.method}:${ep.path}`}
                    className="cp-item"
                    value={`${tag} ${ep.method} ${ep.path} ${ep.summary ?? ""}`}
                    onSelect={() => {
                      window.location.hash = `${ep.method}_${ep.path}`;
                      setOpen(false);
                    }}
                  >
                    <span className={`chip color-${ep.method}`}>
                      {ep.method.toUpperCase()}
                    </span>
                    <span className="cp-item-path">{ep.path}</span>
                    {ep.summary && (
                      <span className="cp-item-summary">{ep.summary}</span>
                    )}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

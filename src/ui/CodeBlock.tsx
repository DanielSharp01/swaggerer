import { Highlight, themes } from "prism-react-renderer";
import React, { useState } from "react";
import "./CodeBlock.css";

export function CodeBlock({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  const [copied, setCopied] = useState(false);
  const lang = language || "json";

  const handleCopy = async () => {
    const text = String(code).trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        // avoid visual flash
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    } catch (err) {
      // swallow - clipboard may be unavailable in some environments
      // still log for debugging
      // eslint-disable-next-line no-console
      console.error("Copy failed", err);
    }
  };

  return (
    <Highlight code={String(code).trim()} language={lang} theme={themes.vsDark}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <div className="codeblock-container">
          <button
            onClick={handleCopy}
            aria-label="Copy code"
            title={copied ? "Copied" : "Copy"}
            className={`codeblock-copy-btn ${copied ? "copied" : ""}`}
          >
            {copied ? "Copied" : "Copy"}
          </button>
          <pre className={`${className} codeblock-pre`} style={{ ...style }}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line, key: i })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token, key })} />
                ))}
              </div>
            ))}
          </pre>
        </div>
      )}
    </Highlight>
  );
}

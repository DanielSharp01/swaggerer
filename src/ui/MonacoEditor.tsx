import Editor, { useMonaco } from "@monaco-editor/react";
import { useEffect, useRef, useMemo } from "react";

const THEME_NAME = "swaggerer-dark";

function useSwaggererTheme() {
  const monaco = useMonaco();
  useEffect(() => {
    if (!monaco) return;
    monaco.editor.defineTheme(THEME_NAME, {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "string.key.json", foreground: "54acf4" },
        { token: "string.value.json", foreground: "68a56a" },
        { token: "number", foreground: "a254b0" },
        { token: "keyword.json", foreground: "f47c73" },
      ],
      colors: {
        "editor.background": "#00000000",
        "editor.foreground": "#eeeeee",
        "editorLineNumber.foreground": "#666666",
        "editorCursor.foreground": "#54acf4",
        "editor.selectionBackground": "#54acf433",
        "editor.lineHighlightBackground": "#ffffff0a",
        "editorBracketMatch.background": "#54acf422",
        "editorBracketMatch.border": "#54acf4",
        "editorError.foreground": "#f47c73",
        "editorWarning.foreground": "#f7b34d",
        "scrollbarSlider.background": "#ffffff33",
        "scrollbarSlider.hoverBackground": "#ffffff55",
        "scrollbarSlider.activeBackground": "#ffffff77",
      },
    });
    monaco.editor.setTheme(THEME_NAME);

    // Register single→double quote and unquoted key fix as a code action (Ctrl+.)
    const disposable = monaco.languages.registerCodeActionProvider("json", {
      provideCodeActions(model, range) {
        const line = range.startLineNumber;
        const lineContent = model.getLineContent(line);
        const col = range.startColumn;
        const actions: import("monaco-editor").languages.CodeAction[] = [];

        type TextEdit = import("monaco-editor").languages.TextEdit & {
          resource?: import("monaco-editor").Uri;
          versionId?: number;
        };

        const makeAction = (
          title: string,
          edits: {
            startLine: number;
            startCol: number;
            endCol: number;
            text: string;
          }[],
          preferred = false,
        ) => {
          actions.push({
            title,
            kind: "quickfix",
            isPreferred: preferred,
            edit: {
              edits: edits.map(({ startLine, startCol, endCol, text }) => ({
                resource: model.uri,
                versionId: model.getVersionId(),
                textEdit: {
                  range: {
                    startLineNumber: startLine,
                    startColumn: startCol,
                    endLineNumber: startLine,
                    endColumn: endCol,
                  },
                  text,
                } as TextEdit,
              })),
            },
          });
        };

        const collectFixes = (onlyLine?: number) => {
          const lineStart = onlyLine ?? 1;
          const lineEnd = onlyLine ?? model.getLineCount();
          const singleEdits: {
            startLine: number;
            startCol: number;
            endCol: number;
            text: string;
          }[] = [];
          const unquotedEdits: {
            startLine: number;
            startCol: number;
            endCol: number;
            text: string;
          }[] = [];

          for (let l = lineStart; l <= lineEnd; l++) {
            const content = model.getLineContent(l);

            const singleRe = /'([^']*)'/g;
            let m: RegExpExecArray | null;
            while ((m = singleRe.exec(content)) !== null) {
              const startCol = m.index + 1;
              const endCol = startCol + m[0].length;
              singleEdits.push({
                startLine: l,
                startCol,
                endCol,
                text: `"${m[1].replace(/"/g, '\\"')}"`,
              });
            }

            const unquotedRe = /(?:^|[,{])\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*:/g;
            while ((m = unquotedRe.exec(content)) !== null) {
              const keyStart = content.indexOf(m[1], m.index) + 1;
              const keyEnd = keyStart + m[1].length;
              unquotedEdits.push({
                startLine: l,
                startCol: keyStart,
                endCol: keyEnd,
                text: `"${m[1]}"`,
              });
            }
          }
          return { singleEdits, unquotedEdits };
        };

        // --- Per-line (cursor position) actions ---
        const { singleEdits: lineSingle, unquotedEdits: lineUnquoted } =
          collectFixes(line);

        for (const e of lineSingle) {
          if (col >= e.startCol && col <= e.endCol) {
            makeAction("Convert to double quotes", [e], true);
            break;
          }
        }
        for (const e of lineUnquoted) {
          if (col >= e.startCol && col <= e.endCol + 1) {
            makeAction(`Quote key`, [e], true);
            break;
          }
        }

        // --- Fix all (whole document, combined) ---
        const { singleEdits: allSingle, unquotedEdits: allUnquoted } =
          collectFixes();
        const allEdits = [...allUnquoted, ...allSingle]; // unquoted first (keys before values)

        if (allEdits.length > 0)
          makeAction(
            `Fix all: ${allEdits.length} issue${allEdits.length > 1 ? "s" : ""} (quotes & keys)`,
            allEdits,
          );

        return { actions, dispose: () => {} };
      },
    });

    return () => disposable.dispose();
  }, [monaco]);
}

interface Props {
  language?: string;
  value: string;
  onChange: (value: string) => void;
  minLines?: number;
  jsonSchema?: object;
}

export function MonacoEditor({
  language = "json",
  value,
  onChange,
  minLines = 10,
  jsonSchema,
}: Props) {
  useSwaggererTheme();
  const wrapRef = useRef<HTMLDivElement>(null);
  const modelUri = useMemo(
    () => `inmemory://model/${Math.random().toString(36).slice(2)}.json`,
    [],
  );

  const monaco = useMonaco();
  useEffect(() => {
    if (!monaco) return;
    monaco.languages.json.jsonDefaults.setDiagnosticsOptions({
      validate: true,
      allowComments: false,
      schemaRequest: "ignore",
      schemas: jsonSchema
        ? [{ uri: modelUri, fileMatch: [modelUri], schema: jsonSchema }]
        : [],
    });
  }, [monaco, jsonSchema, modelUri]);
  return (
    <div className="monaco-wrap" ref={wrapRef}>
      <Editor
        language={language}
        value={value}
        theme={THEME_NAME}
        path={modelUri}
        onChange={(v) => onChange(v ?? "")}
        options={{
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          wordWrap: "on",
          lineNumbers: "off",
          lineDecorationsWidth: 8,
          lineNumbersMinChars: 0,
          glyphMargin: false,
          folding: false,
          renderLineHighlight: "line",
          overviewRulerLanes: 0,
          hideCursorInOverviewRuler: true,
          scrollbar: {
            vertical: "auto",
            horizontal: "auto",
            verticalScrollbarSize: 5,
            horizontalScrollbarSize: 5,
          },
          padding: { top: 14, bottom: 14 },
          fontSize: 13,
          fontFamily: "monospace",
          tabSize: 2,
          automaticLayout: true,
        }}
        onMount={(editor, monaco) => {
          const lineHeight = editor.getOption(
            monaco.editor.EditorOption.lineHeight,
          );
          const MIN_HEIGHT = lineHeight + 28;
          const FILL_THRESHOLD = 280; // if this much space is available below, fill it
          const MAX_CAPPED = 420; // otherwise cap at this height and let column scroll
          const BOTTOM_PADDING = 0; // wrapper already has 3rem padding below

          const updateHeight = () => {
            const wrap = wrapRef.current;
            if (!wrap) return;
            const contentHeight = editor.getContentHeight() + 10;
            const requestEl = wrap.closest(".request") as HTMLElement | null;

            let targetHeight: number;
            if (requestEl) {
              const available =
                requestEl.clientHeight -
                (wrap.getBoundingClientRect().top -
                  requestEl.getBoundingClientRect().top) -
                BOTTOM_PADDING;

              if (available >= FILL_THRESHOLD) {
                // Plenty of room — size to content but cap at container bottom, Monaco scrolls internally
                targetHeight = Math.min(
                  Math.max(contentHeight, MIN_HEIGHT),
                  available,
                );
              } else {
                // Tight on space — size to content up to a cap, column scrolls if needed
                targetHeight = Math.min(
                  Math.max(contentHeight, MIN_HEIGHT),
                  MAX_CAPPED,
                );
              }
            } else {
              targetHeight = Math.min(
                Math.max(contentHeight, MIN_HEIGHT),
                MAX_CAPPED,
              );
            }

            wrap.style.height = `${targetHeight}px`;
            editor.layout();
          };

          editor.onDidContentSizeChange(updateHeight);
          window.addEventListener("resize", updateHeight);
          updateHeight();
        }}
      />
    </div>
  );
}

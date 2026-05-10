import { OpenAPIV3_1 } from "openapi-types";
import { Endpoint } from "./App";
import "./Content.css";
import { ParametersSchema } from "./ParametersSchema";
import { Schema } from "./Schema";
import {
  Playground,
  PlaygroundHandle,
  PlaygroundResult,
  PlaygroundResultView,
} from "./Playground";
import { useAuth } from "./AuthContext";
import { useRef, useState } from "react";

export function Content({
  summary,
  description,
  path,
  method,
  responses,
  parameters,
  requestBody,
}: Endpoint) {
  const { playgroundMode } = useAuth();
  const [result, setResult] = useState<PlaygroundResult | null>(null);
  const [pgLoading, setPgLoading] = useState(false);
  const playgroundRef = useRef<PlaygroundHandle>(null);

  // TODO: Reference object resolved for all schemas, request body and responses

  const queryParameters = parameters?.filter(
    (param) => (param as OpenAPIV3_1.ParameterObject).in === "query",
  );
  const pathParameters = parameters?.filter(
    (param) => (param as OpenAPIV3_1.ParameterObject).in === "path",
  );

  const headerParameters = parameters?.filter(
    (param) => (param as OpenAPIV3_1.ParameterObject).in === "header",
  );

  const hasAnyRequestParam =
    (queryParameters && queryParameters.length > 0) ||
    (pathParameters && pathParameters.length > 0) ||
    (headerParameters && headerParameters.length > 0) ||
    requestBody;

  return (
    <div className="content">
      <div className="content-header">
        <div className="content-title-row">
          <div>
            <h1>{path}</h1>
            <h2>{summary}</h2>
          </div>
          {playgroundMode && (
            <div className="content-header-actions">
              <button
                type="button"
                className="btn-primary pg-run-btn"
                onClick={() => playgroundRef.current?.run()}
                disabled={pgLoading}
              >
                {pgLoading ? "Running\u2026" : "\u25b6 Run"}
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => playgroundRef.current?.reset()}
                disabled={pgLoading}
              >
                Reset
              </button>
            </div>
          )}
        </div>
        <p>{description}</p>
      </div>
      <div className="wrapper">
        <div className="request">
          {playgroundMode ? (
            <Playground
              ref={playgroundRef}
              key={`${method}:${path}`}
              method={method}
              path={path}
              parameters={parameters}
              requestBody={requestBody}
              onResult={setResult}
              onLoadingChange={setPgLoading}
            />
          ) : (
            <>
              {!hasAnyRequestParam && (
                <p className="muted">Request is unspecified</p>
              )}
              {queryParameters && queryParameters.length > 0 && (
                <ParametersSchema
                  name="Query Parameters"
                  items={queryParameters as OpenAPIV3_1.ParameterObject[]}
                />
              )}
              {pathParameters && pathParameters.length > 0 && (
                <ParametersSchema
                  name="Path Parameters"
                  items={pathParameters as OpenAPIV3_1.ParameterObject[]}
                />
              )}
              {headerParameters && headerParameters.length > 0 && (
                <ParametersSchema
                  name="Header Parameters"
                  items={headerParameters as OpenAPIV3_1.ParameterObject[]}
                />
              )}
              {requestBody && (
                <ContentTypeSchema name="Body" object={requestBody} />
              )}
            </>
          )}
        </div>
        <div className="response">
          {playgroundMode ? (
            result ? (
              <PlaygroundResultView result={result} />
            ) : (
              <p className="muted">Run a request to see the response.</p>
            )
          ) : (
            <>
              {responses &&
                Object.entries(responses).map(([statusCode, resp]) => (
                  <ContentTypeSchema
                    name={statusCodeName(statusCode)}
                    key={statusCode}
                    extraChips={[
                      {
                        className: `color-${statusCodeClass(statusCode)}`,
                        label: statusCode,
                      },
                    ]}
                    object={resp}
                  />
                ))}
              {!responses ||
                (Object.keys(responses).length === 0 && (
                  <p className="muted">Response is unspecified</p>
                ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function ContentTypeSchema({
  name,
  extraChips,
  object,
}: {
  name: string;
  extraChips?: { className?: string; label: string }[];
  object: {
    required?: boolean;
    description?: string;
    content?: { [mediaType: string]: OpenAPIV3_1.MediaTypeObject };
  };
}) {
  const content = object.content ?? {};

  if (Object.keys(content).length === 0) {
    return (
      <details className="schema" open>
        <summary>
          <h2>{name}</h2>
          {extraChips &&
            extraChips.map(({ className, label }) => (
              <span key={label} className={["chip", className].join(" ")}>
                {label}
              </span>
            ))}
          <span className="chip">No content</span>
        </summary>
        {object.description && (
          <div>
            {object?.description && (
              <p className="description">{object.description}</p>
            )}
          </div>
        )}
      </details>
    );
  } else if (Object.keys(content).length === 1) {
    const contentType0 = Object.keys(content)[0]!;

    const schema = {
      example: content[contentType0].example,
      examples: content[contentType0].examples,
      description: object.description,
      ...content[contentType0].schema,
    } as OpenAPIV3_1.SchemaObject;

    const extraChipsSchema: { className?: string; label: string }[] = [
      ...(extraChips ?? []),
    ];

    if (contentType0 !== "application/json") {
      extraChipsSchema.push({ label: contentType0 });
    }

    return (
      <Schema
        depth={0}
        name={name}
        showSample={contentType0 === "application/json"}
        required={object.required}
        extraChips={extraChipsSchema}
        schema={schema}
      />
    );
  } else {
    return (
      <details className="schema" open>
        <summary>
          <h2>{name}</h2>
          <span className="chip">Multi Content</span>
        </summary>
        <div>
          {object?.description && (
            <p className="description">{object.description}</p>
          )}
          <div className="children">
            {Object.entries(content).map(([contentType, media]) => {
              const schema = {
                example: media.example,
                examples: media.examples,
                ...media.schema,
              } as OpenAPIV3_1.SchemaObject;

              return (
                <Schema
                  depth={1}
                  showSample={contentType === "application/json"}
                  key={contentType}
                  name={contentType}
                  required
                  schema={schema}
                />
              );
            })}
          </div>
        </div>
      </details>
    );
  }
}
function statusCodeClass(statusCode: string) {
  const firstChar = statusCode.toString()[0];
  switch (firstChar) {
    case "1":
      return "informational-code";
    case "2":
      return "success-code";
    case "3":
      return "redirect-code";
    case "4":
      return "client-error-code";
    case "5":
      return "server-error-code";
    default:
      return "unknown-code";
  }
}

function statusCodeName(statusCode: string) {
  switch (statusCode) {
    case "100":
      return "Continue";
    case "101":
      return "Switching Protocols";
    case "102":
      return "Processing (WebDAV)";
    case "103":
      return "Early Hints";
    case "200":
      return "OK";
    case "201":
      return "Created";
    case "202":
      return "Accepted";
    case "203":
      return "Non-Authoritative Information";
    case "204":
      return "No Content";
    case "205":
      return "Reset Content";
    case "206":
      return "Partial Content";
    case "207":
      return "Multi-Status (WebDAV)";
    case "208":
      return "Already Reported (WebDAV)";
    case "226":
      return "IM Used (HTTP Delta encoding)";
    case "300":
      return "Multiple Choices";
    case "301":
      return "Moved Permanently";
    case "302":
      return "Found";
    case "304":
      return "Not Modified";
    case "305":
      return "Use Proxy";
    case "307":
      return "Temporary Redirect";
    case "308":
      return "Permanent Redirect";
    case "400":
      return "Bad Request";
    case "401":
      return "Unauthorized";
    case "402":
      return "Payment Required";
    case "403":
      return "Forbidden";
    case "404":
      return "Not Found";
    case "405":
      return "Method Not Allowed";
    case "406":
      return "Not Acceptable";
    case "407":
      return "Proxy Authentication Required";
    case "408":
      return "Request Timeout";
    case "409":
      return "Conflict";
    case "410":
      return "Gone";
    case "411":
      return "Length Required";
    case "412":
      return "Precondition Failed";
    case "413":
      return "Payload Too Large";
    case "414":
      return "URI Too Long";
    case "415":
      return "Unsupported Media Type";
    case "416":
      return "Range Not Satisfiable";
    case "417":
      return "Expectation Failed";
    case "418":
      return "I'm a teapot";
    case "422":
      return "Unprocessable Entity";
    case "425":
      return "Too Early";
    case "426":
      return "Upgrade Required";
    case "428":
      return "Precondition Required";
    case "429":
      return "Too Many Requests";
    case "431":
      return "Request Header Fields Too Large";
    case "451":
      return "Unavailable For Legal Reasons";
    case "500":
      return "Internal Server Error";
    case "501":
      return "Not Implemented";
    case "502":
      return "Bad Gateway";
    case "503":
      return "Service Unavailable";
    case "504":
      return "Gateway Timeout";
    case "505":
      return "HTTP Version Not Supported";
    case "506":
      return "Variant Also Negotiates";
    case "507":
      return "Insufficient Storage";
    case "508":
      return "Loop Detected";
    case "510":
      return "Not Extended";
    case "511":
      return "Network Authentication Required";
    default:
      return `Unknown`;
  }
}

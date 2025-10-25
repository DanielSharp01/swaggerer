import { OpenAPIV3_1 } from "openapi-types";
import "./Schema.css";
import { CodeBlock } from "./CodeBlock";

function exampleForSchema(schema: OpenAPIV3_1.SchemaObject): any {
  if (!schema) {
    return undefined;
  }
  if (schema.example !== undefined) {
    return schema.example;
  }
  if (schema.default !== undefined) {
    return schema.default;
  }

  if (schema.enum && Array.isArray(schema.enum) && schema.enum.length) {
    return schema.enum[0];
  }

  const t = schema.type;
  if (t === "string") return "text";
  if (t === "integer" || t === "number") return 0;
  if (t === "boolean") return true;

  if (t === "array" && "items" in schema) {
    return [exampleForSchema(schema.items as OpenAPIV3_1.SchemaObject)];
  }

  if (t === "object" || schema.properties) {
    return schema.properties
      ? Object.fromEntries(
          Object.entries(schema.properties).map(
            ([propName, propSchema]: [string, OpenAPIV3_1.SchemaObject]) => [
              propName,
              exampleForSchema(propSchema as OpenAPIV3_1.SchemaObject),
            ]
          )
        )
      : {};
  }

  return undefined;
}

function examplesForSchema(schema?: OpenAPIV3_1.SchemaObject): any {
  if (!schema) {
    return undefined;
  }
  if (
    schema.examples &&
    Array.isArray(schema.examples) &&
    schema.examples.length
  ) {
    return schema.examples;
  }

  if (schema.anyOf) {
    return schema.anyOf.map((subSchema) =>
      exampleForSchema(subSchema as OpenAPIV3_1.SchemaObject)
    );
  }

  return [exampleForSchema(schema)];
}

export function Schema({
  depth = 0,
  name,
  required,
  showSample,
  extraChips,
  schema,
}: {
  depth?: number;
  name?: string;
  required?: boolean;
  showSample?: boolean;
  extraChips?: { className?: string; label: string }[];
  schema?: OpenAPIV3_1.SchemaObject;
}) {
  if (schema && Array.isArray(schema.type)) {
    const anyOfSchema = {
      description: schema.description,
      examples: schema.examples,
      example: schema.example,
      default: schema.default,
      anyOf: schema.type.map((t) => ({ type: t })),
    };
    return (
      <Schema
        depth={depth}
        name={name}
        required={required}
        extraChips={extraChips}
        {...anyOfSchema}
      />
    );
  }

  const type: string | undefined = schema
    ? (schema.type as string) ??
      (schema.anyOf ? "union" : undefined) ??
      (schema.properties ? "object" : undefined) ??
      ("items" in schema ? "array" : undefined) ??
      (schema.enum ? "string" : undefined)
    : undefined;

  let displayType = type;

  if (schema?.enum) {
    displayType += " enum";
  }

  if (schema && "nullable" in schema && !!schema.nullable) {
    displayType += " | null";
  }

  if (!required) {
    displayType += "?";
  }

  const showInlineExamples =
    type && ["string", "number", "integer", "boolean"].includes(type);

  const inlineExample =
    schema && schema.enum
      ? schema.enum.join(" | ")
      : showInlineExamples
      ? exampleForSchema(schema!)
      : undefined;

  const hasAccordion =
    schema?.description ||
    (type && ["union", "object", "array"].includes(type)) ||
    (showInlineExamples && inlineExample !== undefined);

  const showSampleAtEnd = showSample && (schema?.examples || !schema?.anyOf);
  const showSampleInAnyOf = showSample && !schema?.examples;
  const sampleExamples = showSampleAtEnd
    ? examplesForSchema(schema).filter((x: any) => !!x)
    : undefined;

  return (
    <details className="schema" open>
      <summary>
        {name && depth === 0 && <h2>{name}</h2>}
        {name && depth > 0 && <span className="name">{name}</span>}
        {extraChips?.map(({ className, label }) => (
          <span key={label} className={["chip", className].join(" ")}>
            {label}
          </span>
        ))}
        {type && !schema?.enum && (
          <span className={`chip color-${type}`}>{displayType}</span>
        )}
        {schema?.format && <span className="chip">{schema.format}</span>}
        {schema?.readOnly && <span className="chip">readOnly</span>}
      </summary>

      {hasAccordion && (
        <div>
          {schema?.description && (
            <p className="description">{schema.description}</p>
          )}

          {type === "object" && (
            <div className="children">
              {schema?.properties &&
              Object.keys(schema.properties).length > 0 ? (
                Object.entries(schema.properties).map(
                  ([propName, propSchema]: [
                    string,
                    OpenAPIV3_1.SchemaObject
                  ]) => (
                    <Schema
                      key={propName}
                      schema={propSchema}
                      name={propName}
                      required={
                        Array.isArray(schema.required) &&
                        schema.required.includes(propName)
                      }
                      depth={depth + 1}
                    />
                  )
                )
              ) : (
                <div className="muted">(no properties)</div>
              )}
            </div>
          )}

          {type === "array" &&
          (schema as OpenAPIV3_1.ArraySchemaObject).items ? (
            <Schema
              name="Items"
              schema={(schema as OpenAPIV3_1.ArraySchemaObject).items}
              required
              depth={depth + 1}
            />
          ) : (
            type === "array" && <div className="muted">(no items)</div>
          )}

          {type === "union" && (
            <div className="children">
              {schema?.anyOf && schema.anyOf.length > 0 ? (
                <>
                  {schema.anyOf.map((schema, i) => (
                    <Schema
                      key={i}
                      schema={schema}
                      showSample={showSampleInAnyOf}
                      name={`Option ${i + 1}`}
                      required
                      depth={depth + 1}
                    />
                  ))}
                </>
              ) : (
                <div className="muted">(no properties)</div>
              )}
            </div>
          )}

          {inlineExample !== undefined && (
            <code>
              {typeof inlineExample === "string"
                ? inlineExample
                : JSON.stringify(inlineExample)}
            </code>
          )}
          {sampleExamples !== undefined && (
            <div className="sample">
              {sampleExamples.map((example: any, index: number) => (
                <CodeBlock
                  code={JSON.stringify(example, null, 2)}
                  key={index}
                  language={"json"}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </details>
  );
}

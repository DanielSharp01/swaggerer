import { OpenAPIV3_1 } from "openapi-types";
import { Schema } from "./Schema";

export function ParametersSchema({
  name,
  items,
}: {
  name: string;
  items: OpenAPIV3_1.ParameterObject[];
}) {
  return (
    <details className="schema" open>
      <summary>
        <h2>{name}</h2>
      </summary>
      <div>
        <div className="children">
          {items.map((item) => (
            <Schema
              key={item.name}
              name={item.name}
              required={item.required}
              schema={{
                example: item.example,
                description: item.description,
                ...item.schema,
              }}
            />
          ))}
        </div>
      </div>
    </details>
  );
}

import {
  static as expressStatic,
  Request,
  Response,
  NextFunction,
} from "express";
import path from "path";
import fs from "fs";
import { resolveUIPath } from "./utils/resolve";
import { OpenAPIV3_1 } from "openapi-types";

export interface SwaggererCustomization {
  css: string;
}

export function useSwaggerer(
  data: OpenAPIV3_1.Document,
  customization?: SwaggererCustomization,
) {
  const uiPath = resolveUIPath();
  const staticMiddleware = expressStatic(uiPath);

  return (req: Request, res: Response, next: NextFunction) => {
    if (req.path === "/" || req.path === "/index.html") {
      try {
        const htmlPath = path.join(uiPath, "index.html");
        let html = fs.readFileSync(htmlPath, "utf-8");

        const baseHref = req.baseUrl ? `${req.baseUrl}/` : "/";
        const baseTag = `<base href="${baseHref}">`;
        const dataScript = `<script>window.__SWAGGERER_DATA__ = ${JSON.stringify(
          data || {},
        )};</script>`;
        html = html.replace(
          "</head>",
          `${baseTag}${dataScript}<style type="text/css">${
            customization?.css ?? ""
          }</style></head>`,
        );

        res.setHeader("Content-Type", "text/html");
        res.send(html);
      } catch (error) {
        console.error("Error serving HTML:", error);
        next();
      }
    } else {
      // Serve other static files normally
      staticMiddleware(req, res, next);
    }
  };
}

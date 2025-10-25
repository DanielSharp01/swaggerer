import fs from "fs";
import path from "path";

export function resolveUIPath() {
  try {
    // Try CommonJS require.resolve first
    if (typeof require !== "undefined" && require.resolve) {
      const packageDir = path.dirname(require.resolve("../package.json"));
      return path.join(packageDir, "dist/ui-dist");
    }
  } catch (e) {
    // Ignore and fall through to alternative methods
  }

  // Fallback: try common locations where UI assets might be
  const possiblePaths = [
    path.join(process.cwd(), "node_modules/swaggerer/dist/ui-dist"),
    path.join(process.cwd(), "dist/ui-dist"),
    path.join(process.cwd(), "ui-dist"),
  ];

  // Return first path that exists, or fallback to first option
  for (const uiPath of possiblePaths) {
    if (fs.existsSync(uiPath)) {
      return uiPath;
    }
  }

  return possiblePaths[0];
}

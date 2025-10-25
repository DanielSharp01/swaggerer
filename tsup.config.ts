import { defineConfig } from "tsup";
import { execSync } from "child_process";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  external: ["express", "react", "react-dom"],
  onSuccess: async () => {
    // Copy UI assets using cp command
    try {
      execSync("cp -r ui-dist dist/", { stdio: "inherit" });
      console.log("✓ Copied UI assets");
    } catch (error) {
      console.warn("Could not copy UI assets");
    }
    console.log("Build completed!");
  },
});

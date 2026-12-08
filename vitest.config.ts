import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@configs": src("configs"),
      "@constants": src("constants"),
      "@library": src("library"),
      "@controllers": src("controllers"),
      "@middlewares": src("middlewares"),
      "@models": src("models"),
      "@routers": src("routers"),
      "@schemas": src("schemas"),
      "@services": src("services"),
      "@uploads": src("uploads"),
      "@policies": src("policies"),
      "@timers": src("timers"),
      "@utils": src("utils"),
      types: src("types"),
    },
  },
  test: {
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.d.ts", "src/**/__mocks__/**"],
    },
  },
});

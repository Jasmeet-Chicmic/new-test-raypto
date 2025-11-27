import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import path from "node:path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react({
        include: [/\.jsx?$/, /\.tsx?$/],
      }),
      svgr({
        svgrOptions: {
          exportType: "named",
          icon: true,
        },
        include: ["**/*.svg?react"],
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    esbuild: {
      loader: "jsx",
    },
    optimizeDeps: {
      esbuildOptions: {
        loader: {
          ".js": "jsx",
        },
      },
    },
    define: {
      "process.env": env,
    },
    server: {
      host: "192.180.0.3",
      port: 3000,
      allowedHosts: ["192.168.0.3"],
      strictPort: true,
    },
    preview: {
      host: true,
      port: 4173,
    },
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: "./src/setupTests.js",
      css: true,
    },
  };
});


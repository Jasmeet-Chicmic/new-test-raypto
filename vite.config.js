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

    define: {
      "process.env": env,
    },

    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            /* Core React */
            react: ["react", "react-dom"],

            /* Routing */
            router: ["react-router-dom"],

            /* State management */
            redux: ["react-redux", "@reduxjs/toolkit", "redux-persist"],

            /* UI frameworks (heavy) */
            mui: [
              "@mui/material",
              "@emotion/react",
              "@emotion/styled",
              "@mui/styled-engine-sc",
              "styled-components",
            ],

            /* Animations & sliders */
            animations: [
              "framer-motion",
              "swiper",
              "react-slick",
              "slick-carousel",
            ],

            /* Forms & validation */
            forms: [
              "formik",
              "yup",
              "react-phone-number-input",
              "react-select",
              "react-select-country-list",
            ],

            /* Web3 (VERY heavy – load on demand) */
            web3: [
              "wagmi",
              "viem",
              "@reown/appkit",
              "@reown/appkit-adapter-wagmi",
            ],

            /* Utilities */
            utils: [
              "date-fns",
              "dompurify",
              "socket.io-client",
              "emoji-picker-react",
              "lucide-react",
            ],
          },
        },
      },
      chunkSizeWarningLimit: 700,
    },

    server: {
      host: "192.180.0.3",
      port: 3000,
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

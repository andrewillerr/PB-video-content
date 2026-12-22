import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import claudeApi from "./app/claude-api.js";
import elevenApi from "./app/eleven-api.js";
import metaApi from "./app/meta-api.js";

// the manager app lives in app/ but reads clips, renders, content.json and shared/ from the repo root
export default defineConfig(({ mode }) => {
  // server-side secrets only (ELEVENLABS_API_KEY from .env.local): "" prefix loads every key into the Node process,
  // never into browser code, which only ever sees VITE_ variables
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return {
    root: "app",
    plugins: [react(), tailwindcss(), claudeApi(), elevenApi(), metaApi()],
    server: { fs: { allow: [fileURLToPath(new URL(".", import.meta.url))] } },
  };
});

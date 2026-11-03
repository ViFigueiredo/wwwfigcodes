import { defineConfig, loadEnv } from "vite";
import dyadComponentTagger from "@dyad-sh/react-vite-component-tagger";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { missingPublicEnv, PUBLIC_ENV_BUILD_HINT } from "./src/lib/public-env";

export default defineConfig(({ command, mode }) => {
  if (command === "build") {
    const env = loadEnv(mode, process.cwd(), "VITE_");
    const missing = missingPublicEnv(env);

    // Falha o build em vez de publicar um bundle que não inicializa o Supabase.
    if (missing.length > 0 && process.env.ALLOW_MISSING_PUBLIC_ENV !== "1") {
      throw new Error(
        `Build abortado: variáveis públicas ausentes (${missing.join(", ")}). ${PUBLIC_ENV_BUILD_HINT}`,
      );
    }
  }

  return {
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [dyadComponentTagger(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  };
});
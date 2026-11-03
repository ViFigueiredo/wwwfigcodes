import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { missingPublicEnv, REQUIRED_PUBLIC_ENV } from "../../src/lib/public-env";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

describe("guard de variáveis públicas", () => {
  it("lista as duas chaves quando o ambiente está vazio", () => {
    expect(missingPublicEnv({})).toEqual([...REQUIRED_PUBLIC_ENV]);
  });

  it("ignora valores vazios e só com espaços", () => {
    expect(
      missingPublicEnv({ VITE_SUPABASE_URL: "https://x.supabase.co", VITE_SUPABASE_ANON_KEY: "   " }),
    ).toEqual(["VITE_SUPABASE_ANON_KEY"]);
  });

  it("retorna vazio quando tudo está preenchido", () => {
    expect(
      missingPublicEnv({ VITE_SUPABASE_URL: "https://x.supabase.co", VITE_SUPABASE_ANON_KEY: "k" }),
    ).toEqual([]);
  });
});

describe("vite.config.ts aborta build sem envs", () => {
  const source = read("vite.config.ts");

  it("valida no comando build usando loadEnv", () => {
    expect(source).toContain("loadEnv");
    expect(source).toContain('command === "build"');
    expect(source).toContain("missingPublicEnv");
  });

  it("permite opt-out explícito para bundle sem Supabase", () => {
    expect(source).toContain("ALLOW_MISSING_PUBLIC_ENV");
  });
});

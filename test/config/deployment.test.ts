import { describe, it, expect } from "vitest";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

function parseJsonc(source: string): unknown {
  const withoutComments = source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1");
  return JSON.parse(withoutComments);
}

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

interface WranglerConfig {
  name?: string;
  main?: string;
  compatibility_date?: string;
  observability?: { enabled?: boolean };
  assets?: {
    directory?: string;
    not_found_handling?: string;
    run_worker_first?: string[] | boolean;
  };
}

describe("wrangler.jsonc", () => {
  const config = parseJsonc(read("wrangler.jsonc")) as WranglerConfig;
  const assets = config.assets ?? {};
  const observability = config.observability ?? {};

  it("declara o Worker e os assets da SPA", () => {
    expect(config.name).toBeTruthy();
    expect(config.main).toBe("./worker/index.ts");
    expect(assets.directory).toBe("./dist");
    expect(assets.not_found_handling).toBe("single-page-application");
  });

  it("executa o Worker antes dos assets apenas em /api/*", () => {
    const runWorkerFirst = assets.run_worker_first;
    expect(Array.isArray(runWorkerFirst)).toBe(true);
    expect(runWorkerFirst).toContain("/api/*");
    expect(runWorkerFirst).not.toBe(true);
  });

  it("usa compatibility_date válida e observabilidade habilitada", () => {
    expect(config.compatibility_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(observability.enabled).toBe(true);
  });

  it("não carrega segredos no arquivo versionado", () => {
    const raw = read("wrangler.jsonc");
    expect(raw).not.toContain("SUPABASE_ANON_KEY");
    expect(raw).not.toContain("CLIENTES_WEBHOOK_URL");
  });
});

describe("public/_headers", () => {
  const path = "public/_headers";

  it("existe e cobre todas as rotas", () => {
    expect(existsSync(join(ROOT, path))).toBe(true);
    expect(read(path)).toContain("/*");
  });

  it("aplica headers de segurança", () => {
    const source = read(path);
    const globalBlock = source.slice(source.indexOf("/*"), source.indexOf("/assets/*"));

    expect(globalBlock).toContain("X-Content-Type-Options: nosniff");
    expect(globalBlock).toMatch(/Referrer-Policy:/);
    expect(globalBlock).toMatch(/Strict-Transport-Security:/);
    expect(globalBlock).toMatch(/Permissions-Policy:/);
    expect(globalBlock).toMatch(/X-Frame-Options: DENY/);
    expect(globalBlock).toContain("Content-Security-Policy:");
    expect(globalBlock).toContain("frame-ancestors 'none'");
    expect(globalBlock).not.toContain("'unsafe-eval'");
  });

  it("cacheia assets hasheados de forma imutável", () => {
    const source = read(path);
    const block = source.slice(source.indexOf("/assets/*"));
    expect(block).toMatch(/Cache-Control:.*immutable/);
    expect(block).toContain("max-age=31536000");
  });

  it("revalida o index.html a cada deploy", () => {
    const source = read(path);
    const block = source.slice(source.indexOf("/index.html"));
    expect(block).toMatch(/Cache-Control:.*must-revalidate/);
    expect(block).not.toContain("immutable");
  });
});

describe("gestão de segredos", () => {
  it(".dev.vars.example documenta os bindings necessários", () => {
    const source = read(".dev.vars.example");
    expect(source).toContain("SUPABASE_URL");
    expect(source).toContain("SUPABASE_ANON_KEY");
    expect(source).toContain("CLIENTES_WEBHOOK_URL");
  });

  it(".dev.vars é ignorado pelo git", () => {
    expect(read(".gitignore")).toContain(".dev.vars");
  });

  it(".env.example não expõe mais o endpoint interno de clientes", () => {
    const source = read(".env.example");
    expect(source).not.toContain("VITE_WEBHOOK_CLIENTES");
  });

  it("o endpoint interno de clientes não aparece no código do front-end", () => {
    const offenders = walk(join(ROOT, "src"))
      .filter((file) => /\.(ts|tsx)$/.test(file))
      .filter((file) => readFileSync(file, "utf8").includes("VITE_WEBHOOK_CLIENTES"));

    expect(offenders).toEqual([]);
  });
});

describe("diagnóstico de build sem variáveis públicas", () => {
  it("não derruba a árvore React quando faltam as envs do Supabase", () => {
    const client = read("src/integrations/supabase/client.ts");
    expect(client).toContain("supabaseConfigured");
    expect(client).toContain("missingSupabaseEnv");
    expect(client).toContain("placeholder.invalid.supabase.co");
    expect(client).toContain("missingPublicEnv");

    const main = read("src/main.tsx");
    expect(main).toContain("MissingConfigScreen");
    expect(main).toContain("supabaseConfigured");
  });
});

describe("cliente de API do front-end", () => {
  it("expõe fetchClients em src/integrations/api.ts", () => {
    const path = join(ROOT, "src/integrations/api.ts");
    expect(existsSync(path)).toBe(true);
    expect(readFileSync(path, "utf8")).toMatch(/export\s+(async\s+)?function\s+fetchClients|export\s+const\s+fetchClients/);
  });
});

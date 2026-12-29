import { describe, it, expect } from "vitest";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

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
  vars?: Record<string, string>;
  env?: Record<string, { name?: string; vars?: Record<string, string> }>;
}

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

const SOURCE_FILES = () =>
  walk(join(ROOT, "src")).filter((file) => /\.(ts|tsx)$/.test(file));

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
    expect(raw).not.toContain("BREVO_API_KEY");
    expect(raw).not.toContain("service_role");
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

  it("libera apenas o Google Fonts em style-src e font-src", () => {
    const csp = read(path).split("\n").find((line) => line.includes("Content-Security-Policy:")) ?? "";
    expect(csp).toMatch(/style-src[^;]*https:\/\/fonts\.googleapis\.com/);
    expect(csp).toMatch(/font-src[^;]*https:\/\/fonts\.gstatic\.com/);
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
    expect(source).toContain("BREVO_API_KEY");
    expect(source).toContain("CONTACT_TO");
    expect(source).toContain("CONTACT_FROM");
  });

  it(".dev.vars é ignorado pelo git", () => {
    expect(read(".gitignore")).toContain(".dev.vars");
  });

  it(".env.example não expõe mais endpoint interno nem chaves do Supabase", () => {
    const source = read(".env.example");
    expect(source).not.toContain("VITE_WEBHOOK_CLIENTES");
    expect(source).not.toContain("SUPABASE");
  });
});

describe("remoção do Supabase", () => {
  it("o front-end não importa nem chama Supabase", () => {
    // Prosa (política de privacidade) pode citar terceiros; código não pode usá-los.
    const CODE_REF = /@supabase\/|supabase\.(auth|from|functions|storage)|createClient\(\s*[^)]*supabase/i;
    const offenders = SOURCE_FILES().filter((file) => CODE_REF.test(readFileSync(file, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("o Worker não referencia Supabase", () => {
    const offenders = walk(join(ROOT, "worker"))
      .filter((file) => /\.ts$/.test(file))
      .filter((file) => /supabase/i.test(readFileSync(file, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("as dependências do Supabase saíram do package.json", () => {
    const pkg = JSON.parse(read("package.json")) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const all = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
    expect(all.filter((name) => name.includes("supabase"))).toEqual([]);
  });
});

describe("cliente de API do front-end", () => {
  it("expõe sendContactMessage em src/integrations/api.ts", () => {
    const source = read("src/integrations/api.ts");
    expect(source).toMatch(/export\s+(async\s+)?function\s+sendContactMessage|export\s+const\s+sendContactMessage/);
    expect(source).toContain("/api/contact");
  });
});

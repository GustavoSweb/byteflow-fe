import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ locale: "pt-BR" }, { locale: "en" }];
}

export async function GET() {
  const page = await readFile(join(process.cwd(), "public/gustavo/index.html"), "utf8");
  const html = page.replace(/(href|src|data-video)="([^":#]+)"/g,
    (_, attr, path) => attr + '="' + new URL(path, "https://localhost/gustavo/").pathname + '"');
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

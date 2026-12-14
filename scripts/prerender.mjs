// Grava o HTML pronto de cada página dentro de dist/ (para o Google e as IAs lerem sem JavaScript).
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { render, rotas, headDe, resumoParaIA, clinic } from "../dist-ssr/entry-server.js";

const modelo = readFileSync("dist/index.html", "utf8");
const marcaHead = /<!--head-->[\s\S]*<!--\/head-->/;
if (!marcaHead.test(modelo) || !modelo.includes("<!--app-->")) {
  throw new Error("Marcadores <!--head--> ou <!--app--> não encontrados em dist/index.html");
}

// Adianta o download das fontes em português, para o texto do topo aparecer mais cedo.
const fontes = readdirSync("dist/assets")
  .filter((a) => /^(cormorant|hanken-grotesk)-latin-wght-(normal|italic)-.*\.woff2$/.test(a))
  .map((a) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${a}" crossorigin />`);

function gravar(rota, arquivo) {
  const cabeca = [...fontes, headDe(rota)].join("\n    ");
  const html = modelo.replace(marcaHead, () => cabeca).replace("<!--app-->", () => render(rota));
  const destino = join("dist", arquivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, html);
}

for (const rota of rotas) gravar(rota, rota === "/" ? "index.html" : `${rota.slice(1)}.html`);
gravar("/404", "404.html");

const urls = rotas.map((r) => `  <url><loc>${clinic.siteUrl}${r}</loc></url>`).join("\n");
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${clinic.siteUrl}/sitemap.xml\n`);
writeFileSync("dist/llms.txt", resumoParaIA());

rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Páginas prontas: ${rotas.length} + 404`);

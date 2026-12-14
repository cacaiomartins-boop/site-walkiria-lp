// Prepara as fotos escolhidas no painel: endireita (fotos de celular), reduz e converte para webp.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const fotos = [
  { nome: "capa", arquivo: "src/conteudo/inicio.json" },
  { nome: "espelho", arquivo: "src/conteudo/reconheca.json" },
  { nome: "sobre", arquivo: "src/conteudo/sobre.json" },
];
const tamanhos = [
  { sufixo: "", largura: 760 },
  { sufixo: "-sm", largura: 520 },
];

mkdirSync("public/img/auto", { recursive: true });

for (const { nome, arquivo } of fotos) {
  const { foto } = JSON.parse(readFileSync(arquivo, "utf8"));
  const origem = join("public", decodeURIComponent(foto ?? ""));
  if (!foto || !existsSync(origem)) throw new Error(`Foto não encontrada (${arquivo}): ${foto}`);

  const info = await sharp(origem).metadata();
  for (const { sufixo, largura } of tamanhos) {
    const destino = `public/img/auto/${nome}${sufixo}.webp`;
    // Foto que já está pronta é só copiada, para não perder qualidade.
    if (info.format === "webp" && info.width <= largura && !info.orientation) copyFileSync(origem, destino);
    else await sharp(origem).rotate().resize({ width: largura, withoutEnlargement: true }).webp({ quality: 80 }).toFile(destino);
  }
}
console.log("Fotos prontas em public/img/auto");

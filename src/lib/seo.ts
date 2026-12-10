import { clinic, faq } from "../data/clinic";

type Meta = { titulo: string; descricao: string; indexar: boolean };

const padrao: Meta = {
  titulo: "Walkíria Fernandes | Psicóloga e sexóloga, terapia online (CRP 04/5894)",
  descricao:
    "Terapia sexual e terapia de casal online, para o Brasil e o exterior, com a psicóloga e sexóloga Walkíria Fernandes (CRP 04/5894): baixo desejo feminino, intimidade, dor e dificuldades sexuais, com sigilo e sem julgamento.",
  indexar: true,
};

export function metaDe(rota: string): Meta {
  if (rota === "/")
    return {
      titulo: "Terapia sexual e de casal online | Walkíria Fernandes, psicóloga e sexóloga",
      descricao:
        "Baixo desejo, intimidade, dor e dificuldades sexuais, terapia de casal online, Brasil e exterior, com a psicóloga e sexóloga Walkíria Fernandes (CRP 04/5894). Converse pelo WhatsApp, com sigilo.",
      indexar: true,
    };
  if (rota === "/privacidade")
    return {
      titulo: "Privacidade | Walkíria Fernandes",
      descricao: "Como este site trata os seus dados: sem cadastro, sem rastreadores e com contato só pelo WhatsApp.",
      indexar: true,
    };
  if (rota === "/404") return { titulo: "Página não encontrada | Walkíria Fernandes", descricao: padrao.descricao, indexar: false };
  return padrao;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const json = (o: unknown) => JSON.stringify(o).replace(/</g, "\u003c");

export function headDe(rota: string): string {
  const m = metaDe(rota);
  const base = clinic.siteUrl;
  const url = base ? `${base}${rota === "/" ? "" : rota}` : "";
  const linhas = [`<title>${esc(m.titulo)}</title>`, `<meta name="description" content="${esc(m.descricao)}" />`];
  if (!m.indexar) linhas.push(`<meta name="robots" content="noindex" />`);
  if (url) linhas.push(`<link rel="canonical" href="${url}" />`);
  linhas.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(m.titulo)}" />`,
    `<meta property="og:description" content="${esc(m.descricao)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  );
  if (url) linhas.push(`<meta property="og:url" content="${url}" />`);
  if (base) {
    linhas.push(`<meta property="og:image" content="${base}/og.jpg" />`, `<meta name="twitter:image" content="${base}/og.jpg" />`);
  }

  if (rota === "/") {
    const negocio: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: `${clinic.titulo} ${clinic.nome}`,
      description: padrao.descricao,
      areaServed: { "@type": "Country", name: "Brasil" },
      knowsAbout: ["Terapia sexual", "Terapia de casal", "Baixo desejo sexual feminino", "Vaginismo", "Ansiedade de desempenho", "Terapia Cognitivo-Comportamental"],
      sameAs: [clinic.instagram, clinic.doctoralia].filter(Boolean),
    };
    if (base) {
      negocio.url = base;
      negocio.image = `${base}/og.jpg`;
    }
    const perguntas = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.p,
        acceptedAnswer: { "@type": "Answer", text: f.r },
      })),
    };
    linhas.push(
      `<script type="application/ld+json">${json(negocio)}</script>`,
      `<script type="application/ld+json">${json(perguntas)}</script>`
    );
  }
  return linhas.join("\n    ");
}

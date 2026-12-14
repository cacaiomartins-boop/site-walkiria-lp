// Os textos e as fotos ficam em src/conteudo/*.json, que é o que o painel de edição (.pages.yml) altera.
// Este arquivo só organiza esse conteúdo para as seções do site. O que não muda pelo painel fica aqui.
import inicio from "../conteudo/inicio.json";
import reconheca from "../conteudo/reconheca.json";
import temasTxt from "../conteudo/temas.json";
import comoFunciona from "../conteudo/como-funciona.json";
import sobreTxt from "../conteudo/sobre.json";
import perguntas from "../conteudo/perguntas.json";
import contatoTxt from "../conteudo/contato.json";

// Título em duas partes: a segunda aparece destacada em itálico.
const partes = (t: { inicio: string; destaque: string }) => [`${t.inicio.trim()} `, t.destaque.trim()];

const soNumeros = (v: string) => v.replace(/\D/g, "");

export const clinic = {
  nome: "Walkíria Fernandes",
  primeiroNome: "Walkíria",
  titulo: "Psicóloga e sexóloga",
  crp: "CRP 04/5894",
  whatsapp: soNumeros(contatoTxt.whatsapp),
  instagram: contatoTxt.instagram ?? "",
  instagramUsuario: contatoTxt.instagramUsuario ?? "",
  doctoralia: contatoTxt.doctoralia,
  // Endereço oficial, sem barra no fim: usado no canonical, no sitemap e nos dados para o Google.
  siteUrl: "https://www.sexologawalkiriafernandes.com",
  // Geradas por scripts/fotos.mjs a partir das fotos escolhidas no painel.
  foto: "/img/auto/capa.webp",
  fotoPequena: "/img/auto/capa-sm.webp",
  fotoSobre: "/img/auto/sobre.webp",
  fotoSobrePequena: "/img/auto/sobre-sm.webp",
  fotoEspelhoPequena: "/img/auto/espelho-sm.webp",
  atende: contatoTxt.atende,
};

export const mensagens = { geral: contatoTxt.mensagem };

export type DesenhoNome =
  | "fios"
  | "chama"
  | "flor"
  | "aneis"
  | "dialogo"
  | "tela"
  | "espelho"
  | "folha"
  | "caminho";

export const capa = {
  chapeu: inicio.chapeu,
  titulo: partes(inicio.titulo),
  texto: inicio.texto,
  selo: `${clinic.titulo} · ${clinic.crp} · `,
  cartoes: inicio.cartoes,
};

// Faixa logo abaixo do topo. O registro profissional fica fixo, em segundo lugar.
export const destaques = [
  ...inicio.destaques.slice(0, 1),
  { titulo: clinic.crp, linha: "psicóloga registrada" },
  ...inicio.destaques.slice(1),
];

export const espelho = {
  chapeu: reconheca.chapeu,
  titulo: partes(reconheca.titulo),
  frases: reconheca.frases,
  nota: reconheca.nota,
};

export const sobre = {
  chapeu: sobreTxt.chapeu,
  titulo: partes(sobreTxt.titulo),
  paragrafos: sobreTxt.paragrafos,
  dados: sobreTxt.dados,
  linkDoctoralia: sobreTxt.linkDoctoralia,
};

export const secaoTemas = { chapeu: temasTxt.chapeu, titulo: partes(temasTxt.titulo) };

export const temas = temasTxt.cartoes.map((t) => ({ ...t, desenho: t.desenho as DesenhoNome }));

export const outrosTemas: string[] = temasTxt.outros ?? [];

// O desenho de cada passo segue a ordem: conversa, tela, caminho.
const desenhosDosPassos: DesenhoNome[] = ["dialogo", "tela", "caminho"];

export const atendimento = {
  chapeu: comoFunciona.chapeu,
  titulo: partes(comoFunciona.titulo),
  texto: comoFunciona.texto,
  passos: comoFunciona.passos.map((p, i) => ({ ...p, desenho: desenhosDosPassos[i % desenhosDosPassos.length] })),
  nota: comoFunciona.nota,
};

export const faq = perguntas.lista.map((f) => ({ p: f.pergunta, r: f.resposta }));

export const contato = {
  chapeu: contatoTxt.chapeu,
  titulo: partes(contatoTxt.titulo),
  texto: contatoTxt.texto,
  aviso:
    "Ao tocar no botão, o WhatsApp abre no seu aparelho. Este site não guarda o que você marca ou escreve.",
};

export const conversa = {
  pergunta1: contatoTxt.pergunta,
  dica1: "Pode marcar mais de um.",
  opcoes: contatoTxt.opcoes,
  pergunta2: "Qual período costuma ser melhor para você?",
  periodos: ["Manhã", "Tarde", "Noite", "Ainda não sei"],
};

export const aviso =
  "Este site tem caráter informativo e não substitui consulta ou avaliação profissional. Em caso de violência, ligue 180 (Central de Atendimento à Mulher) ou 190. Em sofrimento emocional intenso, o CVV atende 24 horas pelo 188.";

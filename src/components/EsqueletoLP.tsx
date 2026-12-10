import { Link } from "react-router";
import { aviso, clinic, mensagens } from "../data/clinic";
import { Marca } from "./art/Marca";
import { BotaoWhats } from "./Botoes";

// Cabeçalho enxuto da landing page: só a marca e o botão do WhatsApp, sem menu para sair da página.
export function CabecalhoLP() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-papel/88 text-vinho shadow-[0_1px_0_0_var(--color-linha)] backdrop-blur-md">
      <div className="container-site flex h-[64px] items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-3" aria-label={`${clinic.nome}, topo da página`}>
          <Marca className="h-9 w-9 flex-none" />
          <span className="leading-tight">
            <span className="block font-serif text-[1.25rem] leading-none">{clinic.nome}</span>
            <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.18em] opacity-70 sm:block">
              {clinic.titulo} · {clinic.crp}
            </span>
          </span>
        </a>
        <BotaoWhats mensagem={mensagens.geral} origem="cabecalho-lp" className="!min-h-[42px] !px-5 !py-2 !text-[14px]">
          Conversar
        </BotaoWhats>
      </div>
    </header>
  );
}

export function RodapeLP() {
  return (
    <footer id="rodape" data-esconde-whats className="bg-noite pb-28 pt-12 text-creme/75 sm:pb-10">
      <div className="container-site">
        <div className="flex flex-wrap items-center justify-between gap-4 text-creme">
          <span className="flex items-center gap-3">
            <Marca className="h-9 w-9" />
            <span className="font-serif text-[1.45rem] leading-none">{clinic.nome}</span>
          </span>
          <p className="text-[14px] text-creme/80">
            {clinic.titulo} · {clinic.crp} · Atendimento online, Brasil e exterior
          </p>
        </div>
        <div className="mt-8 border-t border-creme/12 pt-6 text-[13px] leading-relaxed text-creme/60">
          <p>{aviso}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} {clinic.nome}. ·{" "}
            <Link to="/privacidade" className="underline underline-offset-4 hover:text-mel">
              Privacidade
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

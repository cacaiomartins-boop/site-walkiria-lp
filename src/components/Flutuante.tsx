import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { mensagens } from "../data/clinic";
import { registrarWhats, waUrl } from "../lib/wa";
import { IconeWhats } from "./Icones";

// Botão redondo do WhatsApp, que some quando o contato ou o rodapé estão na tela.
export function Flutuante() {
  const [visivel, setVisivel] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    const alvos = Array.from(document.querySelectorAll("[data-esconde-whats]"));
    if (!alvos.length || !("IntersectionObserver" in window)) {
      setVisivel(true);
      return;
    }
    const vistos = new Set<Element>();
    const obs = new IntersectionObserver((itens) => {
      itens.forEach((i) => (i.isIntersecting ? vistos.add(i.target) : vistos.delete(i.target)));
      setVisivel(vistos.size === 0);
    });
    alvos.forEach((a) => obs.observe(a));
    return () => obs.disconnect();
  }, [pathname]);

  return (
    <a
      href={waUrl(mensagens.geral)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => registrarWhats("flutuante")}
      aria-label="Conversar no WhatsApp"
      tabIndex={visivel ? 0 : -1}
      className={`fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-vinho text-creme shadow-[0_14px_30px_-10px_rgba(18,38,45,0.6)] transition-[opacity,transform,background-color] duration-500 hover:bg-noite sm:right-6 ${
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <IconeWhats className="h-7 w-7" />
    </a>
  );
}

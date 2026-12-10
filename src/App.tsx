import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { CabecalhoLP, RodapeLP } from "./components/EsqueletoLP";
import { Flutuante } from "./components/Flutuante";
import { metaDe } from "./lib/seo";
import { Rolagem, RolagemSuave } from "./motion/RolagemSuave";
import Landing from "./pages/Landing";
import { NaoEncontrada, PaginaPrivacidade } from "./pages/Internas";

// Troca título e descrição quando a pessoa navega sem recarregar a página.
function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = metaDe(pathname);
    document.title = m.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", m.descricao);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-3 z-[120] -translate-y-24 rounded-full bg-vinho px-5 py-2 text-[14px] font-semibold text-creme focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <RolagemSuave />
      <Rolagem />
      <Seo />
      <CabecalhoLP />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/privacidade" element={<PaginaPrivacidade />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <RodapeLP />
      <Flutuante />
    </>
  );
}

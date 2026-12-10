import { useEffect } from "react";
import { useLocation } from "react-router";
import Lenis from "lenis";
import { comMovimento, gsap, ScrollTrigger } from "./gsap";

let lenis: Lenis | null = null;

// Rola até um lugar da página (elemento, seletor ou posição), com suavidade quando há movimento.
export function irPara(alvo: HTMLElement | number, imediato = false) {
  if (lenis) {
    lenis.scrollTo(alvo as never, { offset: typeof alvo === "number" ? 0 : -72, immediate: imediato, duration: 1.4 });
    return;
  }
  if (typeof alvo === "number") window.scrollTo({ top: alvo });
  else {
    const topo = alvo.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: topo, behavior: imediato || !comMovimento() ? "auto" : "smooth" });
  }
}

// Rolagem suave (Lenis) ligada ao ScrollTrigger.
export function RolagemSuave() {
  useEffect(() => {
    if (!comMovimento()) return;
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const passo = (t: number) => lenis?.raf(t * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(passo);
    gsap.ticker.lagSmoothing(0);
    const recalcular = () => ScrollTrigger.refresh();
    window.addEventListener("load", recalcular);
    return () => {
      window.removeEventListener("load", recalcular);
      gsap.ticker.remove(passo);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}

// A cada troca de página: volta ao topo, ou vai até a âncora (#sobre, #contato...).
export function Rolagem() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = window.setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) irPara(el);
      }, 160);
      return () => window.clearTimeout(t);
    }
    irPara(0, true);
  }, [pathname, hash]);
  return null;
}

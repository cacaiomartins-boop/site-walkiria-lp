import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText, useGSAP);
}

// Telas em que valem os efeitos "grandes" (seção presa, carrossel por rolagem).
export const TELA_GRANDE = "(min-width: 1024px) and (min-height: 600px)";

// O boot.js marca a página com a classe "motion". Sem ela (?motion=0) o site fica parado.
export function comMovimento() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("motion");
}

// Espera a abertura (cortina) acabar; se não houver abertura, roda na hora.
export function depoisDaAbertura(fn: () => void) {
  const html = document.documentElement;
  if (!html.classList.contains("intro")) {
    fn();
    return () => {};
  }
  const ao = () => fn();
  window.addEventListener("abertura:fim", ao, { once: true });
  return () => window.removeEventListener("abertura:fim", ao);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

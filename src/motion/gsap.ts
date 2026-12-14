import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText, useGSAP);
}

// O boot.js marca a página com a classe "motion". Sem ela (?motion=0) o site fica parado.
export function comMovimento() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("motion");
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

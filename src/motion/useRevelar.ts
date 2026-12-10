import type { RefObject } from "react";
import { comMovimento, gsap, ScrollTrigger, SplitText, useGSAP } from "./gsap";

// Revela, ao rolar, tudo que estiver marcado dentro do bloco:
//  data-reveal  -> sobe e aparece (data-atraso="0.2" adia)
//  data-grupo   -> os filhos diretos aparecem em sequência
//  data-titulo  -> título entra linha por linha
//  data-desenho -> os traços do desenho são riscados
export function useRevelar(ref: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const raiz = document.documentElement;
      raiz.classList.add("pronto");
      if (!comMovimento() || !ref.current) return;

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const atraso = Number(el.dataset.atraso ?? 0);
        gsap.set(el, { y: 30 });
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.05,
          delay: atraso,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-grupo]").forEach((grupo) => {
        const filhos = Array.from(grupo.children);
        gsap.set(filhos, { y: 34 });
        gsap.to(filhos, {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.11,
          ease: "power3.out",
          scrollTrigger: { trigger: grupo, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-titulo]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.lines, {
              yPercent: 55,
              opacity: 0,
              duration: 1.1,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            });
          },
        });
      });

      gsap.utils.toArray<SVGElement>("[data-desenho]").forEach((svg) => {
        const tracos = svg.querySelectorAll(".traco");
        const cheios = svg.querySelectorAll(".preenche");
        const gatilho = { trigger: svg, start: "top 92%", once: true };
        if (tracos.length)
          gsap.from(tracos, { drawSVG: 0, duration: 1.6, stagger: 0.09, ease: "power2.inOut", scrollTrigger: gatilho });
        if (cheios.length)
          gsap.from(cheios, { opacity: 0, scale: 0.3, duration: 0.9, delay: 0.7, stagger: 0.08, ease: "back.out(2)", scrollTrigger: gatilho });
      });

      // fontes e imagens mudam as alturas: recalcula as posições
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: ref }
  );
}

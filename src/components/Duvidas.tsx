import { useState } from "react";
import { faq } from "../data/clinic";
import { IconeMais } from "./Icones";
import { ScrollTrigger } from "../motion/gsap";

// Sanfona: abre uma pergunta por vez. Ao terminar de abrir ou fechar, recalcula as posições da rolagem.
export function Duvidas({ itens = faq }: { itens?: typeof faq }) {
  const [aberta, setAberta] = useState<number | null>(null);

  return (
    <div className="divide-y divide-linha border-y border-linha">
      {itens.map((f, i) => {
        const estaAberta = aberta === i;
        return (
          <div key={f.p}>
            <h3 className="!font-sans !text-[1rem]">
              <button
                type="button"
                id={`duvida-${i}`}
                aria-expanded={estaAberta}
                aria-controls={`resposta-${i}`}
                onClick={() => setAberta(estaAberta ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-serif text-[1.22rem] leading-snug text-vinho transition-colors hover:text-ouro"
              >
                {f.p}
                <IconeMais
                  className={`h-5 w-5 flex-none transition-transform duration-500 ${estaAberta ? "rotate-45 text-ouro" : ""}`}
                />
              </button>
            </h3>
            <div
              id={`resposta-${i}`}
              role="region"
              aria-labelledby={`duvida-${i}`}
              inert={!estaAberta}
              onTransitionEnd={() => ScrollTrigger.refresh()}
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                estaAberta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 text-[15.5px] text-tinta/85">{f.r}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

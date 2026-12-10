import { useRef } from "react";
import { atendimento } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { useRevelar } from "../motion/useRevelar";

export function Atendimento() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  return (
    <section ref={ref} id="atendimento" className="secao bg-creme">
      <div className="container-site">
        <p data-reveal className="chapeu">
          {atendimento.chapeu}
        </p>
        <h2 data-titulo className="titulo mt-5 max-w-3xl">
          {atendimento.titulo[0]}
          <em>{atendimento.titulo[1]}</em>
        </h2>
        <p data-reveal className="mt-5 max-w-xl text-[1.04rem] text-tinta/80">
          {atendimento.texto}
        </p>

        <ol data-grupo className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {atendimento.passos.map((p, i) => (
            <li key={p.nome} className="relative border-t border-linha pt-6">
              <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-dourado" />
              <Desenho nome={p.desenho} desenhar className="h-16 w-16 text-rose" />
              <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ouro">Passo {i + 1}</p>
              <h3 className="mt-1 text-[1.4rem]">{p.nome}</h3>
              <p className="mt-2 text-[15px] text-suave">{p.texto}</p>
            </li>
          ))}
        </ol>

        <p data-reveal className="mt-10 max-w-xl border-l-2 border-dourado pl-4 text-[15px] text-suave">
          {atendimento.nota}
        </p>
      </div>
    </section>
  );
}

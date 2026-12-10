import { useRef } from "react";
import { clinic, sobre } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { Entrelaco } from "../components/art/Marca";
import { useRevelar } from "../motion/useRevelar";

export function Sobre() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  return (
    <section ref={ref} id="sobre" className="secao bg-creme">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
          <div className="arco relative mx-auto aspect-[2/3] w-full max-w-[24rem] overflow-hidden bg-petala">
            <img
              src={clinic.fotoSobrePequena}
              srcSet={`${clinic.fotoSobrePequena} 520w, ${clinic.fotoSobre} 760w`}
              sizes="(min-width: 1024px) 24rem, 80vw"
              width={520}
              height={780}
              alt={`${clinic.nome}, psicóloga`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <Desenho nome="folha" className="flutua absolute -left-2 -top-8 h-20 w-20 text-rose sm:-left-10 sm:h-24 sm:w-24" />
          <Entrelaco className="absolute -bottom-9 left-1/2 w-64 -translate-x-1/2" />
        </div>

        <div>
          <p data-reveal className="chapeu">
            {sobre.chapeu}
          </p>
          <h2 data-titulo className="titulo mt-5">
            {sobre.titulo[0]}
            <em>{sobre.titulo[1]}</em>
          </h2>
          <div className="mt-6 space-y-4 text-[1.04rem] text-tinta/85">
            {sobre.paragrafos.map((p) => (
              <p key={p} data-reveal>
                {p}
              </p>
            ))}
          </div>
          <dl data-grupo className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {sobre.dados.map((d) => (
              <div key={d.rotulo} className="border-t border-linha pt-3">
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-ouro">{d.rotulo}</dt>
                <dd className="mt-1 font-serif text-[1.15rem] leading-snug text-vinho">{d.valor}</dd>
              </div>
            ))}
          </dl>
          <a
            data-reveal
            href={clinic.doctoralia}
            target="_blank"
            rel="noopener noreferrer"
            className="link-fio mt-8"
          >
            {sobre.linkDoctoralia}
          </a>
        </div>
      </div>
    </section>
  );
}

// Faixa de frases que corre devagar entre as seções.
export function Faixa() {
  const itens = [...sobre.frases, ...sobre.frases, ...sobre.frases, ...sobre.frases];
  return (
    <div className="overflow-hidden border-y border-linha bg-petala py-5" aria-hidden="true">
      <div className="faixa flex w-max items-center gap-10">
        {itens.map((f, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-serif text-[1.35rem] italic text-vinho">
            {f}
            <span className="h-2.5 w-2.5 rounded-full bg-dourado" />
          </span>
        ))}
      </div>
    </div>
  );
}

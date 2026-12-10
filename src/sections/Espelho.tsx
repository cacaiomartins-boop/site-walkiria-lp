import { useRef } from "react";
import { clinic, espelho } from "../data/clinic";
import { FioEspelho } from "../components/art/Marca";
import { useRevelar } from "../motion/useRevelar";

// "Talvez você se reconheça": seção estática, com as frases em lista e o fio completo em volta da foto.
export function Espelho() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  return (
    <section ref={ref} id="espelho" className="fit-section secao bg-petala/55">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p data-reveal className="chapeu">
            {espelho.chapeu}
          </p>
          <h2 data-titulo className="titulo mt-5">
            {espelho.titulo[0]}
            <em>{espelho.titulo[1]}</em>
          </h2>
          <div className="mt-8" aria-live="off">
            {espelho.frases.map((f, i) => (
              <p
                key={f}
                data-reveal
                className="esp-frase mb-4 font-serif text-[clamp(1.3rem,min(2.2vw,3.6svh),1.9rem)] leading-[1.25] text-vinho"
              >
                <span className="mr-2 font-sans text-[0.6em] font-semibold tracking-[0.2em] text-ouro">0{i + 1}</span>
                {f}
              </p>
            ))}
          </div>
          <p className="esp-nota mt-6 max-w-md text-[14px] text-suave">{espelho.nota}</p>
        </div>

        <div className="relative mx-auto aspect-[358/456] w-full max-w-[min(26rem,64svh,100%)]">
          <div className="arco absolute left-[3.4%] top-[1.8%] h-[96.5%] w-[87.7%] overflow-hidden bg-petala">
            <img
              src={clinic.fotoEspelhoPequena}
              width={520}
              height={780}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <FioEspelho className="absolute inset-0 h-full w-full overflow-visible" />
        </div>
      </div>
    </section>
  );
}

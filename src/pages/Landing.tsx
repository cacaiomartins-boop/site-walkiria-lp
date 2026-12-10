import { useRef } from "react";
import { clinic, outrosTemas, temas } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { BotaoWhats } from "../components/Botoes";
import { Capa } from "../sections/Capa";
import { Sobre } from "../sections/Sobre";
import { Espelho } from "../sections/Espelho";
import { Atendimento } from "../sections/Atendimento";
import { Contato, Perguntas } from "../sections/Contato";
import { useRevelar } from "../motion/useRevelar";

// Temas em grade, sem links para fora: cada cartão leva direto à conversa no WhatsApp.
function TemasLP() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);
  return (
    <section ref={ref} id="temas" className="secao bg-creme">
      <div className="container-site">
        <p data-reveal className="chapeu">
          Com o que posso ajudar
        </p>
        <h2 data-titulo className="titulo mt-5 max-w-3xl">
          Temas que <em>acolho</em>
        </h2>
        <ul data-grupo className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {temas.map((t) => (
            <li key={t.slug} className="cartao flex flex-col p-7">
              <Desenho nome={t.desenho} className="h-16 w-16 text-rose" />
              <h3 className="mt-5 text-[1.45rem]">{t.nome}</h3>
              <p className="mt-2 flex-1 text-[15px] text-suave">{t.chamada}</p>
              <BotaoWhats
                variante="linha"
                origem={`lp-tema-${t.slug}`}
                mensagem={`Olá, Walkíria! Vim pelo seu site e gostaria de conversar sobre: ${t.nome.toLowerCase()}.`}
                className="mt-6 !min-h-[44px] !px-4 !py-2 !text-[14px]"
              >
                Conversar sobre isso
              </BotaoWhats>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-8 max-w-3xl text-[14.5px] text-suave">
          <span className="font-semibold text-vinho">Também atendo: </span>
          {outrosTemas.join(" · ")}.
        </p>
      </div>
    </section>
  );
}

// Faixa de confiança logo abaixo do topo: o que a pessoa precisa saber para dar o primeiro passo.
function Confianca() {
  const itens = [
    { t: "100% online", d: "de onde você estiver" },
    { t: clinic.crp, d: "psicóloga registrada" },
    { t: "Sigilo", d: "e sem julgamento" },
    { t: "Mais de 40 anos", d: "ao lado de pessoas e casais" },
  ];
  return (
    <section className="bg-vinho py-7 text-creme">
      <ul className="container-site grid grid-cols-2 gap-x-6 gap-y-5 text-center lg:grid-cols-4">
        {itens.map((i) => (
          <li key={i.t}>
            <p className="font-serif text-[1.35rem] leading-tight text-mel">{i.t}</p>
            <p className="mt-1 text-[13.5px] text-creme/75">{i.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Landing() {
  return (
    <>
      <Capa />
      <Confianca />
      <Espelho />
      <TemasLP />
      <Atendimento />
      <Sobre />
      <Perguntas />
      <Contato />
    </>
  );
}

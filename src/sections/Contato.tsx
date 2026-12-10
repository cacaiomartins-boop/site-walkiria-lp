import { useRef, useState } from "react";
import { clinic, contato, conversa, faq } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { Duvidas } from "../components/Duvidas";
import { BotaoWhats } from "../components/Botoes";
import { IconeInstagram } from "../components/Icones";
import { useRevelar } from "../motion/useRevelar";

export function Perguntas() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);
  return (
    <section ref={ref} id="duvidas" className="secao bg-creme">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p data-reveal className="chapeu">
            Dúvidas frequentes
          </p>
          <h2 data-titulo className="titulo mt-5">
            Antes de <em>começar</em>
          </h2>
          <p data-reveal className="mt-5 max-w-sm text-[15.5px] text-suave">
            Se a sua pergunta não estiver aqui, é só chamar no WhatsApp.
          </p>
        </div>
        <div data-reveal>
          <Duvidas itens={faq} />
        </div>
      </div>
    </section>
  );
}

// Contato: a pessoa marca o que a trouxe e o botão leva a mensagem pronta para o WhatsApp.
export function Contato() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);
  const [marcados, setMarcados] = useState<string[]>([]);
  const [periodo, setPeriodo] = useState<string>("");
  const [livre, setLivre] = useState("");

  const alternar = (o: string) =>
    setMarcados((atual) => (atual.includes(o) ? atual.filter((x) => x !== o) : [...atual, o]));

  const partes = ["Olá, Walkíria! Vim pelo seu site e gostaria de conversar."];
  if (marcados.length) partes.push(`O que me trouxe até aqui: ${marcados.join(", ").toLowerCase()}.`);
  if (periodo && periodo !== "Ainda não sei") partes.push(`O melhor período para mim: ${periodo.toLowerCase()}.`);
  if (livre.trim()) partes.push(livre.trim());
  const mensagem = partes.join(" ");

  return (
    <section
      ref={ref}
      id="contato"
      data-fundo="escuro"
      data-esconde-whats
      className="tom-escuro grao relative overflow-hidden bg-noite py-[clamp(72px,12svh,130px)]"
    >
      <Desenho nome="fios" className="absolute -left-10 top-10 h-56 w-56 text-mel/15" />
      <div className="container-site relative grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p data-reveal className="chapeu">
            {contato.chapeu}
          </p>
          <h2 data-titulo className="titulo mt-5">
            {contato.titulo[0]}
            <em>{contato.titulo[1]}</em>
          </h2>
          <p data-reveal className="mt-6 max-w-md text-[1.04rem] text-creme/80">
            {contato.texto}
          </p>
          <div data-reveal className="mt-8 flex flex-col items-start gap-3 text-[15px]">
            {clinic.instagram && (
              <a
                href={clinic.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-creme transition-colors hover:text-mel"
              >
                <IconeInstagram /> {clinic.instagramUsuario}
              </a>
            )}
            <a
              href={clinic.doctoralia}
              target="_blank"
              rel="noopener noreferrer"
              className="text-creme underline underline-offset-4 transition-colors hover:text-mel"
            >
              Perfil no Doctoralia
            </a>
          </div>
        </div>

        <div data-reveal className="rounded-[1.75rem] bg-creme p-6 text-tinta shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-9">
          <p className="font-serif text-[1.45rem] leading-tight text-vinho">{conversa.pergunta1}</p>
          <p className="mt-1 text-[13.5px] text-suave">{conversa.dica1}</p>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={conversa.pergunta1}>
            {conversa.opcoes.map((o) => {
              const ativo = marcados.includes(o);
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => alternar(o)}
                  className={`rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors ${
                    ativo
                      ? "border-vinho bg-vinho text-creme"
                      : "border-linha bg-papel text-vinho hover:border-vinho/50"
                  }`}
                >
                  {o}
                </button>
              );
            })}
          </div>

          <p className="mt-7 font-serif text-[1.2rem] leading-tight text-vinho">{conversa.pergunta2}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={conversa.pergunta2}>
            {conversa.periodos.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={periodo === p}
                onClick={() => setPeriodo(periodo === p ? "" : p)}
                className={`rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors ${
                  periodo === p
                    ? "border-vinho bg-vinho text-creme"
                    : "border-linha bg-papel text-vinho hover:border-vinho/50"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <label className="mt-7 block text-[14px] font-semibold text-vinho" htmlFor="livre">
            Quer contar mais? <span className="font-normal text-suave">(opcional)</span>
          </label>
          <textarea
            id="livre"
            rows={3}
            maxLength={400}
            value={livre}
            onChange={(e) => setLivre(e.target.value)}
            className="mt-2 w-full resize-none rounded-2xl border border-linha bg-papel p-4 text-[15px] text-tinta outline-none transition-colors focus:border-vinho"
            placeholder="Escreva do seu jeito, ou deixe em branco."
          />

          <BotaoWhats mensagem={mensagem} origem="contato" className="mt-6 w-full">
            Abrir a conversa no WhatsApp
          </BotaoWhats>
          <p className="mt-4 text-[12.5px] leading-relaxed text-suave">{contato.aviso}</p>
        </div>
      </div>
    </section>
  );
}

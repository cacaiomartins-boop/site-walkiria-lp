import { useRef, type ReactNode } from "react";
import { Link } from "react-router";
import { clinic, type DesenhoNome } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { useRevelar } from "../motion/useRevelar";

function Cabeca({
  chapeu,
  children,
  intro,
  desenho,
}: {
  chapeu: string;
  children: ReactNode;
  intro: string;
  desenho: DesenhoNome;
}) {
  return (
    <header className="grao relative overflow-hidden bg-petala/60 pb-16 pt-32 sm:pt-40">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <p data-reveal className="chapeu">
            {chapeu}
          </p>
          <h1 data-titulo className="mt-5 max-w-3xl text-[clamp(2.4rem,5.2vw,4.4rem)]">
            {children}
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-[1.1rem] text-tinta/85">
            {intro}
          </p>
        </div>
        <Desenho nome={desenho} desenhar className="flutua mx-auto hidden h-56 w-56 text-rose lg:block" />
      </div>
    </header>
  );
}

export function PaginaPrivacidade() {
  const ref = useRef<HTMLDivElement>(null);
  useRevelar(ref);
  return (
    <div ref={ref}>
      <Cabeca chapeu="Privacidade" intro="Em poucas palavras: este site não pede cadastro e não guarda o que você digita." desenho="folha">
        Como cuidamos dos seus dados
      </Cabeca>
      <section className="secao bg-creme">
        <div className="container-site prosa max-w-3xl">
          <h2>O que o site coleta</h2>
          <p>
            Este site não tem cadastro, não usa cookies de rastreamento e não grava o que você escreve na seção de contato.
           
          </p>
          <h2>Contato pelo WhatsApp</h2>
          <p>
            Ao apertar um botão de WhatsApp, a mensagem abre no aplicativo do WhatsApp, que é um serviço de terceiros e tem
            a própria política de privacidade. Só segue para a psicóloga o que você decidir enviar.
          </p>
          <h2>Sigilo</h2>
          <p>
            Tudo o que for conversado em atendimento é protegido pelo sigilo profissional previsto no Código de Ética
            Profissional do Psicólogo. Evite enviar por mensagem detalhes muito íntimos antes da primeira conversa.
          </p>
          <h2>Links para outros sites</h2>
          <p>O site tem link para o perfil no Doctoralia, que tem regras próprias de privacidade.</p>
          <h2>Dúvidas</h2>
          <p>
            Para falar sobre os seus dados, chame no WhatsApp pelo botão do site. Registro profissional: {clinic.crp}.
          </p>
        </div>
      </section>
    </div>
  );
}

export function NaoEncontrada() {
  return (
    <section className="secao grao flex min-h-[80svh] items-center bg-papel pt-32">
      <div className="container-site text-center">
        <Desenho nome="fios" className="mx-auto h-28 w-28 text-rose" />
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)]">Esse fio se soltou</h1>
        <p className="mx-auto mt-4 max-w-md text-suave">O endereço pode ter mudado ou nunca ter existido. Vamos voltar ao começo?</p>
        <Link to="/" className="botao botao-cheio mt-8">
          Ir para o início
        </Link>
      </div>
    </section>
  );
}

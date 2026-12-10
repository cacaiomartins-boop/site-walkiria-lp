import type { DesenhoNome } from "../../data/clinic";

// Desenhos de traço fino (viewBox 120x120). Use data-desenho para riscar ao rolar.
function Conteudo({ nome }: { nome: DesenhoNome }) {
  switch (nome) {
    case "fios":
      return (
        <>
          <path className="traco" d="M10 40 C38 8 60 12 60 60 S82 112 110 80" />
          <path className="traco" d="M10 80 C38 112 60 108 60 60 S82 8 110 40" />
          <circle className="preenche" cx="60" cy="60" r="6.5" fill="var(--color-dourado)" />
        </>
      );
    case "chama":
      return (
        <>
          <path className="traco" d="M60 10 C74 34 92 48 92 74 A32 32 0 0 1 28 74 C28 56 42 46 50 30 C54 40 58 42 63 42 C65 32 63 22 60 10 Z" />
          <path className="preenche" d="M60 98 C49 98 45 87 52 79 C56 74 60 68 60 62 C66 70 73 76 71 88 C70 94 66 98 60 98 Z" fill="var(--color-dourado)" />
        </>
      );
    case "flor":
      return (
        <>
          {[0, 72, 144, 216, 288].map((r) => (
            <path key={r} className="traco" transform={`rotate(${r} 60 60)`} d="M60 60 C46 44 46 22 60 12 C74 22 74 44 60 60 Z" />
          ))}
          <circle className="preenche" cx="60" cy="60" r="8" fill="var(--color-dourado)" />
        </>
      );
    case "aneis":
      return (
        <>
          <circle className="traco" cx="42" cy="62" r="27" />
          <circle className="traco" cx="78" cy="62" r="27" />
          <circle className="preenche" cx="60" cy="42" r="5" fill="var(--color-dourado)" />
          <circle className="preenche" cx="60" cy="82" r="5" fill="var(--color-dourado)" />
        </>
      );
    case "dialogo":
      return (
        <>
          <path className="traco" d="M12 14 h56 a8 8 0 0 1 8 8 v24 a8 8 0 0 1 -8 8 H38 l-14 12 v-12 h-12 a8 8 0 0 1 -8 -8 V22 a8 8 0 0 1 8 -8 z" transform="translate(2 0)" />
          <path className="traco" d="M52 64 h48 a8 8 0 0 1 8 8 v20 a8 8 0 0 1 -8 8 h-4 v12 l-14 -12 H52 a8 8 0 0 1 -8 -8 V72 a8 8 0 0 1 8 -8 z" />
          <circle className="preenche" cx="62" cy="82" r="4.5" fill="var(--color-dourado)" />
          <circle className="traco" cx="78" cy="82" r="4.5" />
          <circle className="traco" cx="94" cy="82" r="4.5" />
        </>
      );
    case "tela":
      return (
        <>
          <rect className="traco" x="22" y="22" width="76" height="52" rx="6" />
          <path className="traco" d="M10 86 h100 l-8 -12 H18 z" />
          <path className="traco" d="M34 58 C46 36 58 72 86 40" />
          <circle className="preenche" cx="86" cy="40" r="5.5" fill="var(--color-dourado)" />
        </>
      );
    case "espelho":
      return (
        <>
          <ellipse className="traco" cx="60" cy="50" rx="30" ry="40" />
          <path className="traco" d="M60 90 V108 M42 108 H78" />
          <path className="traco" d="M44 36 q5 -9 14 -11" />
          <circle className="preenche" cx="72" cy="64" r="5" fill="var(--color-dourado)" />
        </>
      );
    case "folha":
      return (
        <>
          <path className="traco" d="M28 96 C20 52 54 18 98 20 C100 62 72 98 28 96 Z" />
          <path className="traco" d="M28 96 C48 72 68 50 92 28" />
          <circle className="preenche" cx="30" cy="94" r="5" fill="var(--color-dourado)" />
        </>
      );
    case "caminho":
      return (
        <>
          <path className="traco" d="M12 98 C30 98 34 72 52 72 S72 98 86 86 S98 44 108 26" />
          <circle className="traco" cx="12" cy="98" r="4" />
          <circle className="traco" cx="52" cy="72" r="4" />
          <circle className="preenche" cx="108" cy="26" r="7" fill="var(--color-dourado)" />
        </>
      );
  }
}

export function Desenho({
  nome,
  className = "",
  desenhar = false,
}: {
  nome: DesenhoNome;
  className?: string;
  desenhar?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...(desenhar ? { "data-desenho": "" } : {})}
    >
      <Conteudo nome={nome} />
    </svg>
  );
}

// Logo: um psi (Ψ) cujo traço se solta em fio e termina numa folha dourada, como no logotipo dela.
export function Marca({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path
        d="M9.5 7 C9.5 18.5 13.5 23.5 20 23.5 C26.5 23.5 30.5 18.5 30.5 7 M20 6 V30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M6 35.5 C14 31.5 22 32 29.5 26.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M29.5 26.5 C29 21.5 32 18 36 16.5 C36.5 21.5 34 25.5 29.5 26.5 Z" fill="var(--color-dourado)" />
    </svg>
  );
}

// Anel de texto que gira devagar (selo da capa).
export function Selo({ texto, className = "" }: { texto: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <defs>
        <path id="selo-circulo" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <g className="gira">
        <text fill="currentColor" fontSize="8.6" fontWeight="600" fontFamily="var(--font-sans)">
          <textPath href="#selo-circulo" textLength="272" lengthAdjust="spacing">{texto.trim()}</textPath>
        </text>
      </g>
      <circle cx="60" cy="60" r="7" fill="var(--color-dourado)" />
    </svg>
  );
}

// Dois fios que se cruzam e se soltam: separa e enfeita blocos.
export function Entrelaco({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 44" className={className} aria-hidden="true" focusable="false" data-desenho="">
      <path className="traco text-rose-suave" d="M4 22 C40 -6 80 -6 120 22 S200 50 240 22 S300 0 316 16" />
      <path className="traco text-dourado" d="M4 22 C40 50 80 50 120 22 S200 -6 240 22 S300 44 316 28" />
      <circle className="preenche" cx="316" cy="22" r="5" fill="var(--color-dourado)" />
    </svg>
  );
}

// Dois fios que vêm de lados opostos, formam dois anéis que se encontram e acendem dois pontos.
// Usada na abertura do site.
export function Entrelace({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 200" className={className} aria-hidden="true" focusable="false">
      <g className="text-petala">
        <path className="traco fio" d="M4 176 C44 176 78 160 109 131" />
        <circle className="traco fio" cx="140" cy="100" r="44" />
      </g>
      <g className="text-mel">
        <path className="traco fio" d="M336 24 C296 24 262 40 231 69" />
        <circle className="traco fio" cx="200" cy="100" r="44" />
      </g>
      {[
        [170, 68],
        [170, 132],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} className="estrela">
          <circle cx={x} cy={y} r="13" fill="var(--color-dourado)" opacity="0.25" />
          <circle cx={x} cy={y} r="5" fill="var(--color-dourado)" />
        </g>
      ))}
    </svg>
  );
}

// Fios decorativos que passam por trás e pela frente da foto da capa.
export function FiosCapa({ lado }: { lado: "tras" | "frente" }) {
  if (lado === "frente") {
    return (
      <svg viewBox="0 0 520 640" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" focusable="false">
        <path className="traco text-dourado" d="M40 470 C120 560 260 600 360 560" />
        <circle className="preenche" cx="360" cy="560" r="7" fill="var(--color-dourado)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 520 640" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" focusable="false">
      <path className="traco text-rose-suave" d="M60 620 C-40 460 -10 240 100 130 C190 40 330 14 440 60" />
      <path className="traco text-dourado" d="M500 10 C580 160 540 340 440 450 C360 538 220 604 40 470" />
      <circle className="preenche" cx="440" cy="60" r="6" fill="var(--color-rose-suave)" />
    </svg>
  );
}

// Ponto sobre o contorno do arco da foto (usado no "espelho"); d é a distância percorrida.
const R = 157;
const LADO = 267;
const ARCO = Math.PI * R;
export function pontoNoArco(d: number): [number, number] {
  if (d < LADO) return [8, 432 - d];
  if (d < LADO + ARCO) {
    const t = Math.PI - (d - LADO) / R;
    return [165 + R * Math.cos(t), 165 - R * Math.sin(t)];
  }
  return [322, 165 + (d - LADO - ARCO)];
}
export const TOTAL_ARCO = LADO * 2 + ARCO;

// Fio dourado e rosé que contorna a foto do "espelho": cada frase acende um ponto (.estrela) e risca um trecho (.fio).
const PARADAS = [0, 262, 520, 780, TOTAL_ARCO];
function trecho(a: number, b: number) {
  const n = 28;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const [x, y] = pontoNoArco(a + ((b - a) * i) / n);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}
export function FioEspelho({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-12 -8 358 456" className={className} aria-hidden="true" focusable="false">
      {PARADAS.slice(1).map((fim, i) => (
        <path key={i} className={`traco fio ${i % 2 ? "text-dourado" : "text-rose"}`} d={trecho(PARADAS[i], fim)} />
      ))}
      {PARADAS.map((d, i) => {
        const [x, y] = pontoNoArco(d);
        return (
          <g key={i} className="estrela">
            <circle cx={x} cy={y} r="13" fill="var(--color-dourado)" opacity="0.22" />
            <circle cx={x} cy={y} r="5.5" fill={i === 4 ? "var(--color-dourado)" : "var(--color-vinho)"} />
          </g>
        );
      })}
    </svg>
  );
}

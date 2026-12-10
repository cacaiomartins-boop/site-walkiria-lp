import { useRef, type ReactNode } from "react";
import { gsap } from "../motion/gsap";
import { registrarWhats, waUrl } from "../lib/wa";
import { IconeWhats } from "./Icones";

type Variante = "cheio" | "linha" | "claro" | "ouro";

export function BotaoWhats({
  mensagem,
  origem,
  children = "Conversar no WhatsApp",
  variante = "cheio",
  className = "",
}: {
  mensagem: string;
  origem: string;
  children?: ReactNode;
  variante?: Variante;
  className?: string;
}) {
  return (
    <a
      href={waUrl(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => registrarWhats(origem)}
      className={`botao botao-${variante} ${className}`}
    >
      <IconeWhats className="h-[18px] w-[18px]" />
      {children}
    </a>
  );
}

// O botão "puxa" um pouquinho em direção ao mouse (só em telas com mouse e movimento ligado).
export function Magnetico({ children, forca = 0.28 }: { children: ReactNode; forca?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mover = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || !document.documentElement.classList.contains("motion")) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * forca,
      y: (e.clientY - (r.top + r.height / 2)) * forca,
      duration: 0.4,
      ease: "power3.out",
      overwrite: "auto",
    });
  };
  const soltar = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
  return (
    <span ref={ref} onPointerMove={mover} onPointerLeave={soltar} className="inline-block">
      {children}
    </span>
  );
}

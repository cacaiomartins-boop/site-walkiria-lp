import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { irPara } from "../motion/RolagemSuave";

// Link interno que, se a âncora já está na página, só rola até ela.
export function Ancora({
  para,
  children,
  className = "",
  aoClicar,
}: {
  para: string;
  children: ReactNode;
  className?: string;
  aoClicar?: () => void;
}) {
  const { pathname } = useLocation();
  const [caminho, hash] = para.split("#");
  const clicar = (e: MouseEvent<HTMLAnchorElement>) => {
    aoClicar?.();
    if (hash && (caminho === "" || caminho === pathname)) {
      const el = document.getElementById(hash);
      if (el) {
        e.preventDefault();
        irPara(el);
        window.history.replaceState(null, "", `#${hash}`);
      }
    }
  };
  return (
    <Link to={para} onClick={clicar} className={className}>
      {children}
    </Link>
  );
}

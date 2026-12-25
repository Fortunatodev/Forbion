import type { ReactNode } from "react";

/** Janela de computador: barra fina e a tela. (A moldura de celular vive no DemoVideo, junto do vídeo.) */
export function Janela({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <div className={`m-janela ${className}`}>
            <div className="m-janela-barra" aria-hidden="true"><i /><i /><i /></div>
            <div className="m-janela-tela">{children}</div>
        </div>
    );
}

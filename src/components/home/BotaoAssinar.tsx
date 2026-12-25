import { ArrowRightIcon } from "lucide-react";

/** Botão de compra da página Pro (lp-arrasta-vsl globals.css .assinar), com o topo corrigido de contraste (07/12). */
export function BotaoAssinar({ rotulo, destino, teste, compacto }: { rotulo: string; destino: string; teste?: string; compacto?: boolean }) {
    const fora = destino.startsWith("http");
    return (
        <a className={compacto ? "m-assinar m-assinar-compacto" : "m-assinar"} href={destino} data-teste={teste}
            {...(fora ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <span>{rotulo}</span>
            <span className="m-seta" aria-hidden="true"><ArrowRightIcon size={20} strokeWidth={2.4} /></span>
        </a>
    );
}

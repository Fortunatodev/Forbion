import { ArrowRightIcon } from "lucide-react";

type Props = { rotulo: string; destino: string; teste?: string; compacto?: boolean; quieto?: boolean };

/**
 * Botão de compra da página Pro (lp-arrasta-vsl globals.css .assinar), com o topo corrigido de contraste (07/12).
 * `quieto`: mesma forma, sem o azul cheio, para o segundo botão de uma tela (um destaque azul por tela).
 */
export function BotaoAssinar({ rotulo, destino, teste, compacto, quieto }: Props) {
    const fora = destino.startsWith("http");
    const classe = ["m-assinar", compacto ? "m-assinar-compacto" : "", quieto ? "m-assinar-quieto" : ""].filter(Boolean).join(" ");
    return (
        <a className={classe} href={destino} data-teste={teste} {...(fora ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <span>{rotulo}</span>
            <span className="m-seta" aria-hidden="true"><ArrowRightIcon size={compacto ? 18 : 20} strokeWidth={2.4} /></span>
        </a>
    );
}

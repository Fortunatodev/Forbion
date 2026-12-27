import { MessageCircleIcon } from "lucide-react";
import { BotaoAssinar } from "@/components/home/BotaoAssinar";
import { TEXTO } from "@/constants/texto";

const whats = TEXTO.secoes.topo.botoes.find((b) => b.tipo === "secundario")!;

/**
 * Fecho das páginas de conteúdo (SEO e blog): título e frase vêm do modelo de cada página, sem mudança;
 * os botões são os da home. «Assinar» leva aos planos, o WhatsApp é o de vendas.
 */
export default function CtaConteudo({ titulo, frase }: { titulo: string; frase: string }) {
    return (
        <div className="m m-cta" data-cta>
            <p className="m-cta-titulo">{titulo}</p>
            <p className="m-apoio">{frase}</p>
            <div className="m-cta-acoes">
                <BotaoAssinar rotulo={TEXTO.navbar.assinar.rotulo} destino={`/${TEXTO.navbar.assinar.destino}`} />
                <a className="m-whats" href={whats.destino} target="_blank" rel="noopener noreferrer" data-casca>
                    <MessageCircleIcon size={18} strokeWidth={2} aria-hidden="true" />
                    {whats.rotulo}
                </a>
            </div>
        </div>
    );
}

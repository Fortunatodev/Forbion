import Image from "next/image";
import { MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { BotaoAssinar } from "./BotaoAssinar";
import { Realce, Titulo } from "./Titulo";

const T = TEXTO.secoes.fecho;

/** Fecho: uma caixa como a do topo. A foto do estúdio no alto é cenário; a oferta fica no centro, com os dois checkouts e o WhatsApp. */
export default function Fecho() {
    const principal = T.botoes.find((b) => b.tipo === "principal")!;
    const segundo = T.botoes.find((b) => b.tipo === "secundario")!;
    const whats = T.botoes.find((b) => b.tipo === "link")!;
    return (
        <section id="fecho" className="m-fecho">
            <div className="m-fecho-caixa">
                <div className="m-fecho-cena rv" aria-hidden="true">
                    <Image src="/m/arte-carro-limpo-1080-v1.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 700px" loading="lazy" />
                    {/* o mesmo carro, sujo, por cima: some para a direita quando a cena chega na tela */}
                    <span className="m-suja"><span><Image src="/m/arte-carro-sujo-1080-v1.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 700px" loading="lazy" /></span></span>
                </div>
                <div className="m-fecho-texto">
                    <Titulo className="rv" texto={T.titulo} destaque={T.titulo_destaque} />
                    <p className="m-apoio rv" style={{ ["--d" as string]: 80 }}><Realce texto={T.apoio} trechos={T.apoio_destaque} /></p>
                    <div className="m-fecho-acoes rv" style={{ ["--d" as string]: 160 }}>
                        <BotaoAssinar rotulo={principal.rotulo} destino={principal.destino} />
                        <BotaoAssinar rotulo={segundo.rotulo} destino={segundo.destino} quieto />
                        <a className="m-whats" href={whats.destino} target="_blank" rel="noopener noreferrer">
                            <MessageCircleIcon size={18} strokeWidth={2} aria-hidden="true" />
                            {whats.rotulo}
                        </a>
                    </div>
                    <p className="m-nota rv" style={{ ["--d" as string]: 220 }}>{T.nota}</p>
                </div>
            </div>
        </section>
    );
}

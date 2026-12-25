import Image from "next/image";
import { MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { BotaoAssinar } from "./BotaoAssinar";

const T = TEXTO.secoes.fecho;

/** Fecho: a última tela repete a oferta, com os dois checkouts e o WhatsApp. A foto do estúdio é cenário. */
export default function Fecho() {
    const principal = T.botoes.find((b) => b.tipo === "principal")!;
    const segundo = T.botoes.find((b) => b.tipo === "secundario")!;
    const whats = T.botoes.find((b) => b.tipo === "link")!;
    return (
        <section id="fecho" className="m-fecho">
            <div className="m-fecho-cena" aria-hidden="true">
                <Image src="/m/arte-carro-limpo-1080-v1.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 720px" loading="lazy" />
            </div>
            <div className="m-fecho-texto">
                <h2 className="rv">{T.titulo}</h2>
                <p className="m-apoio rv" style={{ ["--d" as string]: 80 }}>{T.apoio}</p>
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
        </section>
    );
}

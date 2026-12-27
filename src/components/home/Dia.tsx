import Image from "next/image";
import { MoveRightIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { Janela } from "./Aparelho";
import { DemoVideo } from "./DemoVideo";
import { Realce, Titulo } from "./Titulo";

const T = TEXTO.secoes.dia;
const I = TEXTO.interface;
// Uma gravação por momento, na ordem do texto: link da loja, agenda, pátio, fecho do dia.
const GRAVACOES = ["loja-v2", "agenda-v2", "etapa-v2", "inicio-v2"] as const;

/**
 * O dia na loja: quatro momentos na ordem em que acontecem, cada um com a gravação real. No celular é uma fila
 * que se arrasta para o lado (funciona sem JavaScript); no computador, os quatro em linha. Toca uma por vez.
 */
export default function Dia() {
    return (
        <section id="dia" className="m-secao m-dia">
            <div className="m-dia-topo">
                <header className="m-cabeca">
                    <p className="m-rotulo rv">{T.sobretitulo}</p>
                    <Titulo id="dia-titulo" className="rv" atraso={60} texto={T.titulo} destaque={T.titulo_destaque} />
                    <p className="m-apoio rv" style={{ ["--d" as string]: 120 }}><Realce texto={T.apoio} trechos={T.apoio_destaque} /></p>
                </header>
                <div className="m-dia-pc rv" style={{ ["--d" as string]: 120 }}>
                    <Janela>
                        <Image src="/m/pc-patio-v2.webp" alt={T.alt_computador} width={1600} height={1000}
                            sizes="(max-width: 1023px) 200vw, 1360px" loading="lazy" />
                    </Janela>
                </div>
            </div>
            {/* no celular os momentos ficam em fila para o lado: o aviso é visível; a fila leva o nome do título da seção */}
            <p className="m-dia-arraste">{I.dia_rolagem}<MoveRightIcon size={16} strokeWidth={2.2} aria-hidden="true" /></p>
            <div className="m-dia-trilho" data-trilho tabIndex={0} role="group" aria-labelledby="dia-titulo">
                {T.itens.map((momento, i) => (
                    <article key={momento.titulo} className="m-momento rv" data-momento style={{ ["--d" as string]: i * 90 }}>
                        <DemoVideo src={`/m/${GRAVACOES[i]}.mp4`} poster={`/m/${GRAVACOES[i]}.webp`} alt={momento.titulo}
                            rotuloTocar={I.tocar} rotuloPausar={I.pausar} fila="dia" tamanhos="(max-width: 1023px) 52vw, 220px" />
                        <h3>{momento.titulo}</h3>
                        <p>{momento.texto}</p>
                    </article>
                ))}
            </div>
            <p className="m-nota rv">{T.nota}</p>
        </section>
    );
}

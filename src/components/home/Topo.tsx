import Image from "next/image";
import { MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { OFERTA } from "@/constants/oferta";
import { Janela } from "./Aparelho";
import { BotaoAssinar } from "./BotaoAssinar";
import { DemoVideo } from "./DemoVideo";
import { Realce, Titulo, emVolta } from "./Titulo";

const T = TEXTO.secoes.topo;
// Fundo da caixa do topo: "luz" (a roda de azuis) ou "carro" (a foto do estúdio). A foto só é pedida na segunda.
const CENA: "luz" | "carro" = "luz";
const I = TEXTO.interface;

/**
 * Topo: uma caixa com a luz azul por trás. Pílula, título em dois tons, apoio, preço e os dois botões no centro;
 * o produto sobe da base (o celular com a gravação; no computador, a janela com o celular na frente).
 * O preço e o «Assinar» cabem na 1ª tela do celular.
 */
export default function Topo() {
    const [pAntes, pValor, pDepois] = emVolta(T.preco, `R$ ${OFERTA.essencial.preco}`);
    const principal = T.botoes.find((b) => b.tipo === "principal")!;
    const whats = T.botoes.find((b) => b.tipo === "secundario")!;

    return (
        <section id="topo" className="m-topo">
            <div className="m-topo-caixa" data-cena={CENA}>
                <div className="m-topo-luz" aria-hidden="true">
                    {CENA === "carro" ? <Image className="m-topo-foto" src="/m/arte-carro-limpo-1080-v1.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 1376px" loading="eager" /> : null}
                    <i className="m-luz-roda" /><i className="m-luz-roda2" /><i className="m-luz-veu" /><i className="m-luz-grao" />
                </div>
                <span className="m-facho" aria-hidden="true" />
                <div className="m-topo-texto">
                    <p className="m-pilula"><i aria-hidden="true" />{T.sobretitulo}</p>
                    <Titulo como="h1" texto={T.titulo} destaque={T.titulo_destaque} />
                    <p className="m-apoio m-abre" style={{ ["--d" as string]: 80 }}><Realce texto={T.apoio} trechos={T.apoio_destaque} /></p>
                    <p className="m-preco m-abre" style={{ ["--d" as string]: 160 }} data-teste="preco-topo">
                        {pAntes}{pValor ? <b>{pValor}</b> : null}{pDepois}
                    </p>
                    <div className="m-acoes m-abre" style={{ ["--d" as string]: 240 }}>
                        <BotaoAssinar rotulo={principal.rotulo} destino={principal.destino} teste="assinar-topo" />
                        <a className="m-whats" href={whats.destino} target="_blank" rel="noopener noreferrer" data-teste="whats-topo">
                            <MessageCircleIcon size={18} strokeWidth={2} aria-hidden="true" />
                            {whats.rotulo}
                        </a>
                    </div>
                    <p className="m-nota m-abre" style={{ ["--d" as string]: 320 }}>{T.nota}</p>
                </div>
                <div className="m-topo-palco">
                    <Janela className="m-so-computador m-sobe">
                        <Image src="/m/pc-inicio-v1.webp" alt={T.alt_computador} width={1600} height={1000}
                            sizes="(max-width: 1023px) 1px, 960px" loading="lazy" />
                    </Janela>
                    <DemoVideo botaoFora className="m-sobe" src="/m/inicio-v1.mp4" poster="/m/inicio-v1.webp" alt={T.alt}
                        rotuloTocar={I.tocar} rotuloPausar={I.pausar} urgente tamanhos="(max-width: 1023px) 70vw, 240px" />
                </div>
            </div>
            <p className="m-legenda">{T.legenda}</p>
        </section>
    );
}

import Image from "next/image";
import { MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { OFERTA } from "@/constants/oferta";
import { archivoTitulo } from "@/constants/fonts";
import { Janela } from "./Aparelho";
import { BotaoAssinar } from "./BotaoAssinar";
import { DemoVideo } from "./DemoVideo";
import { TetoPalco } from "./Teto";

const T = TEXTO.secoes.topo;
const I = TEXTO.interface;

/** Parte a frase em volta de um trecho, sem mudar nenhuma letra: [antes, trecho, depois]. */
// O espaço entre «R$» e o número pode ser o comum ou o que não quebra (o gerador usa o segundo): aceita os dois.
function emVolta(frase: string, trecho: string): [string, string, string] {
    const igual = (s: string) => s.replace(/\u00a0/g, " ");
    const i = igual(frase).indexOf(igual(trecho));
    return i < 0 ? [frase, "", ""] : [frase.slice(0, i), frase.slice(i, i + trecho.length), frase.slice(i + trecho.length)];
}

/**
 * Topo: o estúdio acende, o título diz o que é, o preço e o «Assinar» cabem na 1ª tela do celular.
 */
export default function Topo() {
    const [antes, destaque, depois] = emVolta(T.titulo, T.titulo_destaque);
    const [pAntes, pValor, pDepois] = emVolta(T.preco, `R$ ${OFERTA.essencial.preco}`);
    const principal = T.botoes.find((b) => b.tipo === "principal")!;
    const whats = T.botoes.find((b) => b.tipo === "secundario")!;
    // 2º campo: a fonte que o pelo manda carregar antes de desenhar. Tem de ser a família real do título, sozinha:
    // com a família reserva na lista, `document.fonts.check` dá falso mesmo com a fonte certa carregada.
    const fontePelo = `800 56px ${archivoTitulo.style.fontFamily.split(",")[0]}`;

    return (
        <section id="topo" className="m-topo">
            <TetoPalco />
            <div className="m-topo-grade">
                <div className="m-topo-texto">
                    <p className="m-rotulo">{T.sobretitulo}</p>
                    <div className="m-pelo" data-felpudo-monta={`h1|${fontePelo}|`}>
                        <h1 data-felpudo="gelo">
                            {antes}
                            {destaque ? <span data-felpudo="azul">{destaque}</span> : null}
                            {depois}
                        </h1>
                    </div>
                    <p className="m-apoio m-abre" style={{ ["--d" as string]: 80 }}>{T.apoio}</p>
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
                    <Janela className="m-so-computador">
                        <Image src="/m/pc-inicio-v1.webp" alt={T.alt_computador} width={1600} height={1000}
                            sizes="(max-width: 1023px) 1px, 780px" loading="lazy" />
                    </Janela>
                    <DemoVideo botaoFora className="m-sobe" src="/m/inicio-v1.mp4" poster="/m/inicio-v1.webp" alt={T.alt}
                        rotuloTocar={I.tocar} rotuloPausar={I.pausar} urgente tamanhos="(max-width: 1023px) 72vw, 230px" />
                </div>
            </div>
            <p className="m-legenda">{T.legenda}</p>
        </section>
    );
}

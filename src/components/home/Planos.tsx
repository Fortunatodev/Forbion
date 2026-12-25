import { CheckIcon, MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { anton } from "@/constants/fonts";
import { BotaoAssinar } from "./BotaoAssinar";
import { DemoVideo } from "./DemoVideo";
import { Realce, Titulo } from "./Titulo";
import { TRATAMENTO } from "./tratamento";

const T = TEXTO.secoes.planos;
const I = TEXTO.interface;
const FONTE_PELO = `400 72px ${anton.style.fontFamily.split(",")[0]}`;

/**
 * Planos: dois cartões, cada um com o próprio botão de assinar (link direto para o checkout conferido).
 * Nome, preço, itens e link vêm de texto.ts/oferta.ts; o teste compara um a um.
 */
export default function Planos() {
    const ajuda = T.botoes[0];
    const pro = T.so_no_pro;
    return (
        <section id="planos" className="m-secao m-planos">
            <header className="m-cabeca">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <Titulo className="rv" atraso={60} texto={T.titulo} destaque={T.titulo_destaque} />
                <p className="m-apoio rv" style={{ ["--d" as string]: 120 }}><Realce texto={T.apoio} trechos={T.apoio_destaque} /></p>
            </header>
            <div className="m-planos-grade">
                {T.planos.map((plano, i) => {
                    const destaque = "destaque" in plano;
                    return (
                        <article key={plano.nome} className={destaque ? "m-plano m-plano-pro rv" : "m-plano rv"} data-plano={plano.nome}
                            {...(TRATAMENTO === "pelo" ? { "data-felpudo-monta": `.m-nome-plano|${FONTE_PELO}|perto` } : {})}
                            style={{ ["--d" as string]: i * 120 }}>
                            <p className="m-nome-plano" data-titulo={TRATAMENTO} data-felpudo={destaque ? "pro" : "gelo"}><span>{plano.nome}</span></p>
                            <p className="m-plano-preco" data-preco><b>{plano.preco}</b>{" "}<span>{plano.periodo}</span></p>
                            <p className="m-plano-resumo">{plano.resumo}</p>
                            <ul>
                                {plano.itens.map((item) => (
                                    <li key={item}><CheckIcon size={16} strokeWidth={2.6} aria-hidden="true" />{item}</li>
                                ))}
                            </ul>
                            <BotaoAssinar rotulo={plano.botao.rotulo} destino={plano.botao.destino} quieto={!destaque} />
                        </article>
                    );
                })}
            </div>
            <div className="m-planos-pe rv">
                <p className="m-nota">{T.nota}</p>
                <a className="m-whats" href={ajuda.destino} target="_blank" rel="noopener noreferrer">
                    <MessageCircleIcon size={18} strokeWidth={2} aria-hidden="true" />
                    {ajuda.rotulo}
                </a>
            </div>
            <div className="m-so-pro rv">
                <div className="m-so-pro-texto">
                    <p className="m-rotulo">{pro.sobretitulo}</p>
                    <Titulo como="h3" texto={pro.titulo} destaque={pro.titulo_destaque} />
                    <p className="m-apoio">{pro.texto}</p>
                </div>
                <div className="m-so-pro-palco">
                    <DemoVideo botaoFora src="/m/sumiu-v1.mp4" poster="/m/sumiu-v1.webp" alt={pro.alt}
                        rotuloTocar={I.tocar} rotuloPausar={I.pausar} tamanhos="(max-width: 1023px) 232px, 230px" />
                </div>
            </div>
        </section>
    );
}

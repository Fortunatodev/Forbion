import { CheckIcon, MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { archivoTitulo } from "@/constants/fonts";
import { BotaoAssinar } from "./BotaoAssinar";
import { Comparador } from "./Comparador";
import { DemoVideo } from "./DemoVideo";
import { PedirTeste } from "./PedirTeste";
import { Realce, Titulo } from "./Titulo";

const T = TEXTO.secoes.planos;
const I = TEXTO.interface;
// O desenho dos fios precisa da família real, sozinha, para carregar a letra antes de começar.
const FONTE_PELO = `800 64px ${archivoTitulo.style.fontFamily.split(",")[0]}`;

/** «R$ 79» com o cifrão menor que o número. O texto continua o mesmo, letra por letra. */
function Preco({ valor }: { valor: string }) {
    const m = valor.match(/^(R\$)(\s)(.+)$/);
    return m ? <b><small>{m[1]}{m[2]}</small>{m[3]}</b> : <b>{valor}</b>;
}

/**
 * Planos: dois cartões, cada um com o próprio botão de assinar (link direto para o checkout conferido).
 * O nome de cada plano leva os fios da página Pro (só aqui na página; os títulos são letra limpa).
 * Nome, preço, itens e link vêm de texto.ts/oferta.ts; o teste compara um a um.
 */
export default function Planos() {
    const ajuda = T.botoes[0];
    const pro = T.so_no_pro;
    const vis = T.vistoria;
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
                            data-felpudo-monta={`.m-nome-plano|${FONTE_PELO}|perto`} style={{ ["--d" as string]: i * 120 }}>
                            {destaque ? <span className="m-facho" aria-hidden="true" /> : null}
                            <p className="m-plano-cabeca">
                                <span className="m-plano-etiqueta">{plano.etiqueta}</span>
                                {"selo" in plano ? <span className="m-plano-selo">{plano.selo}</span> : null}
                            </p>
                            <p className="m-nome-plano m-pelo" data-felpudo={destaque ? "pro" : "gelo"}><span>{plano.nome}</span></p>
                            <p className="m-plano-preco" data-preco><Preco valor={plano.preco} />{" "}<span>{plano.periodo}</span></p>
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
            <div id="teste" className="m-teste rv">
                <span className="m-facho" aria-hidden="true" />
                <div className="m-teste-texto">
                    <p className="m-rotulo">{T.teste.sobretitulo}</p>
                    <Titulo como="h3" texto={T.teste.titulo} destaque={T.teste.titulo_destaque} />
                    <p className="m-apoio">{T.teste.texto}</p>
                </div>
                <PedirTeste />
            </div>
            <div className="m-pro-grade">
            <div className="m-so-pro rv">
                <div className="m-so-pro-texto">
                    <p className="m-rotulo">{pro.sobretitulo}</p>
                    <Titulo como="h3" texto={pro.titulo} destaque={pro.titulo_destaque} />
                    <p className="m-apoio">{pro.texto}</p>
                </div>
                <div className="m-so-pro-palco">
                    <DemoVideo botaoFora src="/m/sumiu-v2.mp4" poster="/m/sumiu-v2.webp" alt={pro.alt}
                        rotuloTocar={I.tocar} rotuloPausar={I.pausar} tamanhos="(max-width: 1023px) 232px, 260px" />
                </div>
            </div>
            <div className="m-so-pro m-vistoria rv" style={{ ["--d" as string]: 120 }}>
                <div className="m-so-pro-texto">
                    <p className="m-rotulo">{vis.sobretitulo}</p>
                    <Titulo como="h3" texto={vis.titulo} destaque={vis.titulo_destaque} />
                    <p className="m-apoio">{vis.texto}</p>
                </div>
                <div className="m-vistoria-palco">
                    <Comparador antes="/m/arte-vistoria-entrada-v1.webp" depois="/m/arte-vistoria-saida-v1.webp"
                        rotuloAntes={vis.antes} rotuloDepois={vis.depois} controle={vis.controle} alt={vis.alt} />
                    <p className="m-nota">{vis.nota}</p>
                </div>
            </div>
            </div>
        </section>
    );
}

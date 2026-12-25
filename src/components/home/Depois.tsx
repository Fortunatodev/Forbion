import { MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { Titulo } from "./Titulo";

const T = TEXTO.secoes.depois;

/** «e-mail» não parte em duas linhas no hífen (a fonte não tem o hífen que não quebra, então é por estilo). */
function inteira(texto: string) {
    const partes = texto.split("e-mail");
    return partes.map((parte, i) => (
        <span key={i} style={{ display: "contents" }}>{parte}{i < partes.length - 1 ? <span style={{ whiteSpace: "nowrap" }}>e-mail</span> : null}</span>
    ));
}

/** Depois de assinar: três passos reais, na ordem (por isso são numerados), e o WhatsApp para quem travar. */
export default function Depois() {
    const whats = T.botoes[0];
    return (
        <section id="depois" className="m-secao m-depois">
            <header className="m-cabeca">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <Titulo className="rv" atraso={60} texto={T.titulo} destaque={T.titulo_destaque} />
            </header>
            <ol className="m-trilha">
                {T.itens.map((passo, i) => <li key={passo} className="rv" style={{ ["--d" as string]: i * 110 }}><span>{inteira(passo)}</span></li>)}
            </ol>
            <div className="m-depois-pe rv">
                <p className="m-apoio">{T.nota}</p>
                <a className="m-whats" href={whats.destino} target="_blank" rel="noopener noreferrer">
                    <MessageCircleIcon size={18} strokeWidth={2} aria-hidden="true" />
                    {whats.rotulo}
                </a>
            </div>
        </section>
    );
}

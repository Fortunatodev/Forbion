import { MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";

const T = TEXTO.secoes.depois;

/** Depois de assinar: três passos reais, na ordem (por isso são numerados), e o WhatsApp para quem travar. */
export default function Depois() {
    const whats = T.botoes[0];
    return (
        <section id="depois" className="m-secao m-depois">
            <header className="m-cabeca">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <h2 className="rv" style={{ ["--d" as string]: 60 }}>{T.titulo}</h2>
            </header>
            <ol className="m-trilha">
                {T.itens.map((passo, i) => <li key={passo} className="rv" style={{ ["--d" as string]: i * 110 }}><span>{passo}</span></li>)}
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

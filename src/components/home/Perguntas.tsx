import { TEXTO } from "@/constants/texto";
import { MessageCircleIcon } from "lucide-react";
import Image from "next/image";
import { Titulo, inteira } from "./Titulo";

const T = TEXTO.secoes.perguntas;

// Dados estruturados das perguntas (o Google e as buscas de IA leem). Saem do mesmo texto da tela.
const FAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: T.itens.map((i) => ({ "@type": "Question", name: i.pergunta, acceptedAnswer: { "@type": "Answer", text: i.resposta } })),
};

/** Perguntas: `details` nativo. As respostas estão no HTML (abre sem JavaScript, o robô lê). */
export default function Perguntas() {
    const whats = T.botoes[0];
    return (
        <section id="perguntas" className="m-secao m-perguntas">
            <header className="m-cabeca">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <Titulo className="rv" atraso={60} texto={T.titulo} destaque={T.titulo_destaque} />
                <div className="m-outra rv" style={{ ["--d" as string]: 160 }}>
                    <p>{T.nota}</p>
                    <a className="m-whats" href={whats.destino} target="_blank" rel="noopener noreferrer">
                        <MessageCircleIcon size={18} strokeWidth={2} aria-hidden="true" />
                        {whats.rotulo}
                    </a>
                    <div className="m-outra-aparelho" aria-hidden="true">
                        <div className="m-aparelho"><div className="m-aparelho-tela"><Image src="/m/agenda-v2.webp" alt="" fill sizes="260px" /></div></div>
                    </div>
                </div>
            </header>
            <div className="m-lista-perguntas rv" style={{ ["--d" as string]: 120 }}>
                {T.itens.map((item) => (
                    <details key={item.pergunta}>
                        <summary>{item.pergunta}</summary>
                        <p className="m-resposta">{inteira(item.resposta)}</p>
                    </details>
                ))}
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ) }} />
        </section>
    );
}

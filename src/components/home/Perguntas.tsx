import { TEXTO } from "@/constants/texto";
import { Titulo } from "./Titulo";

const T = TEXTO.secoes.perguntas;

// Dados estruturados das perguntas (o Google e as buscas de IA leem). Saem do mesmo texto da tela.
const FAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: T.itens.map((i) => ({ "@type": "Question", name: i.pergunta, acceptedAnswer: { "@type": "Answer", text: i.resposta } })),
};

/** Perguntas: `details` nativo. As respostas estão no HTML (abre sem JavaScript, o robô lê). */
export default function Perguntas() {
    return (
        <section id="perguntas" className="m-secao m-perguntas">
            <header className="m-cabeca">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <Titulo className="rv" atraso={60} texto={T.titulo} destaque={T.titulo_destaque} />
            </header>
            <div className="m-lista-perguntas rv" style={{ ["--d" as string]: 120 }}>
                {T.itens.map((item) => (
                    <details key={item.pergunta}>
                        <summary>{item.pergunta}</summary>
                        <p className="m-resposta">{item.resposta}</p>
                    </details>
                ))}
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ) }} />
        </section>
    );
}

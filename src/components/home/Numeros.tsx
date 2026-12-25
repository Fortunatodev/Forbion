import { BanknoteIcon, ClipboardListIcon, UsersIcon } from "lucide-react";
import { PROVA, type ChaveProva } from "@/constants/prova";
import { TEXTO } from "@/constants/texto";
import { Titulo } from "./Titulo";

const T = TEXTO.secoes.numeros;

/**
 * Um número de prova. O texto completo dentro de `[data-prova]` é igual à frase de prova.ts
 * (o teste compara letra por letra). Nenhum número é escrito à mão aqui.
 */
function Frase({ chave, className }: { chave: ChaveProva; className?: string }) {
    const f = PROVA.frases[chave];
    return (
        <p className={className} data-prova={chave}>
            {chave === "retorno" ? <span className="m-dez" aria-hidden="true">{Array.from({ length: 10 }, (_, k) => <i key={k} style={{ ["--k" as string]: k }} />)}</span> : null}
            {f.antes ? <><span className="m-num-antes">{f.antes}</span>{" "}</> : null}
            <b className="m-num">{f.numero}</b>{" "}
            <span className="m-num-depois">{f.depois}</span>
        </p>
    );
}

/** Números com método: uma loja em destaque (o cartão azul), dois ao lado, o total em dois cartões, data e «Como contamos» à vista. */
export default function Numeros() {
    const [destaque, ...satelites] = T.itens;
    return (
        <section id="numeros" className="m-secao m-numeros">
            <header className="m-cabeca">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <Titulo className="rv" atraso={60} texto={T.titulo} destaque={T.titulo_destaque} />
                <p className="m-apoio rv" style={{ ["--d" as string]: 120 }}>{T.apoio}</p>
            </header>
            <div className="m-num-grade">
                <article className="m-orb rv">
                    <span className="m-orb-icone" aria-hidden="true"><ClipboardListIcon size={20} strokeWidth={2} /></span>
                    <Frase chave={destaque} className="m-orb-frase" />
                </article>
                {satelites.map((chave, i) => (
                    <article key={chave} className="m-bloco rv" style={{ ["--d" as string]: 120 + i * 100 }}>
                        <Frase chave={chave} className="m-bloco-frase" />
                    </article>
                ))}
            </div>
            <p className="m-apoio m-num-soma rv">{T.apoio_2}</p>
            <ul className="m-registro rv">
                {T.itens_2.map((chave) => (
                    <li key={chave}>
                        <span className="m-reg-ico" aria-hidden="true">{chave === "servicos_registrados" ? <BanknoteIcon size={18} strokeWidth={2} /> : <UsersIcon size={18} strokeWidth={2} />}</span>
                        <Frase chave={chave} />
                    </li>
                ))}
            </ul>
            <div className="m-metodo rv">
                <p className="m-data">{T.data}</p>
                <details>
                    <summary>{T.nota_titulo}</summary>
                    <p>{T.nota}</p>
                </details>
            </div>
        </section>
    );
}

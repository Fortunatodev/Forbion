import Image from "next/image";
import { BadgeCheckIcon, MailIcon, MessageCircleIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { Titulo, inteira } from "./Titulo";

const T = TEXTO.secoes.depois;
const C = T.cenas;

/** Uma cena pequena por passo (pagamento, e-mail, sistema aberto). É ilustração: o texto do passo diz tudo sozinho. */
function Cena({ i }: { i: number }) {
    if (i === 0) return (
        <span className="m-cena-bilhete"><small>{C.plano}</small><b>{C.preco}</b><em><BadgeCheckIcon size={16} strokeWidth={2.2} />{C.pago}</em></span>
    );
    if (i === 1) return (
        <span className="m-cena-email"><i><MailIcon size={18} strokeWidth={2} /></i><span><small>{C.de}</small><b>{C.assunto}</b></span></span>
    );
    return <span className="m-cena-tela"><Image src="/m/inicio-v2.webp" alt="" fill sizes="240px" loading="lazy" /></span>;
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
                {T.itens.map((passo, i) => (
                    <li key={passo} className="rv" style={{ ["--d" as string]: i * 110 }}>
                        <span className="m-cena" aria-hidden="true"><Cena i={i} /></span>
                        <span data-passo-texto>{inteira(passo)}</span>
                    </li>
                ))}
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

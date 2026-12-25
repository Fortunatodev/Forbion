import Link from "next/link";
import { Building2Icon, HeadsetIcon, LockIcon, MailIcon, MapPinIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";

const T = TEXTO.secoes.quem;
// Um ícone por linha, na ordem do texto: empresa, endereço, contato, suporte, dados.
const ICONES = [Building2Icon, MapPinIcon, MailIcon, HeadsetIcon, LockIcon];

/** Quem está por trás: razão social, CNPJ, endereço e contato em texto (o robô lê, o cliente copia). */
export default function Quem() {
    return (
        <section id="quem" className="m-secao m-quem">
            <header className="m-cabeca">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <h2 className="rv" style={{ ["--d" as string]: 60 }}>{T.titulo}</h2>
                <p className="m-apoio rv" style={{ ["--d" as string]: 120 }}>{T.apoio}</p>
            </header>
            <div className="m-ficha rv" style={{ ["--d" as string]: 120 }}>
                <ul>
                    {T.itens.map((linha, i) => {
                        const Icone = ICONES[i] ?? Building2Icon;
                        return <li key={linha}><span className="m-circ" aria-hidden="true"><Icone size={18} strokeWidth={2} /></span><span>{linha}</span></li>;
                    })}
                </ul>
                <p className="m-ficha-links">
                    {T.botoes.map((b) => <Link key={b.destino} href={b.destino}>{b.rotulo}</Link>)}
                </p>
            </div>
        </section>
    );
}

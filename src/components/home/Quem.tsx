import Link from "next/link";
import { Building2Icon, HeadsetIcon, LockIcon, MailIcon, MapPinIcon } from "lucide-react";
import { TEXTO } from "@/constants/texto";
import { OFERTA } from "@/constants/oferta";
import { Realce, Titulo, inteira } from "./Titulo";
import Icons from "../global/icons";

const T = TEXTO.secoes.quem;
const WHATS = TEXTO.rodape.whatsapp.destino;
// Um ícone por linha, na ordem do texto: empresa, endereço, contato, suporte, dados.
const ICONES = [Building2Icon, MapPinIcon, MailIcon, HeadsetIcon, LockIcon];

/** A linha de contato abre ao toque: o e-mail no programa de e-mail, o número no WhatsApp. As outras linhas ficam como texto. */
function comToque(linha: string) {
    const email = OFERTA.empresa.email;
    if (!linha.includes(email)) return inteira(linha);
    const [antes, depois] = linha.split(email);
    const resto = depois.replace(/^ · /, "");
    return (
        <>
            {antes}<a href={`mailto:${email}`}>{email}</a>
            {resto ? <><span className="m-sep">{" · "}</span><a href={WHATS} target="_blank" rel="noopener noreferrer">{inteira(resto)}</a></> : null}
        </>
    );
}

/** Quem está por trás: razão social, CNPJ, endereço e contato em texto (o robô lê, o cliente copia). */
export default function Quem() {
    return (
        <section id="quem" className="m-secao m-quem">
            <header className="m-cabeca">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <Titulo className="rv" atraso={60} texto={T.titulo} destaque={T.titulo_destaque} />
                <p className="m-apoio rv" style={{ ["--d" as string]: 120 }}><Realce texto={T.apoio} trechos={T.apoio_destaque} /></p>
                <div className="m-marca-luz rv" style={{ ["--d" as string]: 180 }} aria-hidden="true"><i /><span className="m-facho" /><Icons.wordmark /></div>
            </header>
            <div className="m-ficha rv" style={{ ["--d" as string]: 120 }}>
                <ul>
                    {T.itens.map((linha, i) => {
                        const Icone = ICONES[i] ?? Building2Icon;
                        return <li key={linha}><span className="m-circ" aria-hidden="true"><Icone size={18} strokeWidth={2} /></span><span>{comToque(linha)}</span></li>;
                    })}
                </ul>
                <p className="m-ficha-links">
                    {T.botoes.map((b) => <Link key={b.destino} href={b.destino}>{b.rotulo}</Link>)}
                </p>
            </div>
        </section>
    );
}

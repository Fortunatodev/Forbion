import Link from "next/link";
import Icons from "@/components/global/icons";
import { footerLinks } from "@/constants";
import { TEXTO } from "@/constants/texto";
import { OFERTA } from "@/constants/oferta";

const T = TEXTO.rodape;

/**
 * Rodapé do site inteiro. Mostra quem vende (razão social, CNPJ, endereço e contato, como pede o
 * Decreto 7.962/2013, art. 2º), os documentos e as páginas de solução. Sem caixa de e-mail: a antiga não guardava nada.
 */
const Footer = () => {
    const fora = (d: string) => (d.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
    return (
        <footer className="m m-rodape">
            <div className="m-rodape-dentro">
                <div className="m-rodape-marca">
                    <Link href="/" aria-label={TEXTO.interface.inicio} className="m-rodape-logo">
                        <Icons.wordmark />
                    </Link>
                    <p>{T.linhas[0]}</p>
                    <p>{T.linhas[1]}</p>
                    <p>
                        <a href={`mailto:${OFERTA.empresa.email}`}>{OFERTA.empresa.email}</a>
                        {" · "}
                        <a href={T.whatsapp.destino} target="_blank" rel="noopener noreferrer">{T.whatsapp.rotulo}</a>
                    </p>
                </div>

                <nav className="m-rodape-coluna" aria-label={T.colunas.solucoes}>
                    <p className="m-rotulo">{T.colunas.solucoes}</p>
                    <ul>
                        {footerLinks.solutions.map((l) => (
                            <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                        ))}
                    </ul>
                </nav>

                <nav className="m-rodape-coluna" aria-label={T.colunas.site}>
                    <p className="m-rotulo">{T.colunas.site}</p>
                    <ul>
                        {T.links.map((l) => (
                            <li key={l.destino}>
                                {l.destino.startsWith("http")
                                    ? <a href={l.destino} {...fora(l.destino)}>{l.rotulo}</a>
                                    : <Link href={l.destino}>{l.rotulo}</Link>}
                            </li>
                        ))}
                        <li><a href={T.instagram.destino} target="_blank" rel="noopener noreferrer">{T.instagram.rotulo}</a></li>
                    </ul>
                </nav>
            </div>
            <p className="m-rodape-fim">© {new Date().getFullYear()} Forbion</p>
        </footer>
    );
};

export default Footer;

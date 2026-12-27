import Link from "next/link";
import Icons from "@/components/global/icons";
import { footerLinks } from "@/constants";
import { TEXTO } from "@/constants/texto";
import { OFERTA } from "@/constants/oferta";

const T = TEXTO.rodape;

/**
 * Rodapé do site inteiro: endereço, contato, documentos e páginas de solução. Razão social e CNPJ não ficam aqui;
 * estão na seção «quem responde» da home e nos Termos (Decreto 7.962/2013, art. 2º). Sem caixa de e-mail: a antiga
 * não guardava nada.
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
                    {/* linhas[0] é o endereço; a linha de contato vem logo abaixo, com os links */}
                    <p>{T.linhas[0]}</p>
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

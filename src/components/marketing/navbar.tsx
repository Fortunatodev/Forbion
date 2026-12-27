"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import Icons from "../global/icons";
import { BotaoAssinar } from "../home/BotaoAssinar";
import { TEXTO } from "@/constants/texto";

const T = TEXTO.navbar;
const I = TEXTO.interface;
/** As seções moram na home: de qualquer página o link leva para lá. */
const naHome = (d: string) => (d.startsWith("#") ? `/${d}` : d);

/**
 * Menu do site inteiro (home, páginas de SEO, blog, termos). No computador os links ficam à vista;
 * no celular abrem num <details>, que funciona sem JavaScript. O script só fecha o painel ao escolher um link, tocar fora ou apertar Esc.
 */
const Navbar = () => {
    const menu = useRef<HTMLDetailsElement>(null);
    const fecha = () => { if (menu.current) menu.current.open = false; };
    // tocar fora do painel também fecha
    useEffect(() => {
        const fora = (e: PointerEvent) => { if (menu.current?.open && !menu.current.contains(e.target as Node)) menu.current.open = false; };
        document.addEventListener("pointerdown", fora);
        return () => document.removeEventListener("pointerdown", fora);
    }, []);

    return (
        <header className="m m-nav" data-nav>
            <a className="m-pular" href="#conteudo">{I.pular}</a>
            <div className="m-nav-barra">
                <Link href="/" className="m-nav-logo" aria-label={I.inicio}>
                    <Icons.wordmark />
                </Link>

                <nav className="m-nav-links" aria-label={I.navegacao}>
                    {T.links.map((l) => (
                        <Link key={l.destino} href={naHome(l.destino)}>{l.rotulo}</Link>
                    ))}
                </nav>

                <div className="m-nav-acoes">
                    <a className="m-nav-entrar" href={T.entrar.destino} target="_blank" rel="noopener noreferrer">{T.entrar.rotulo}</a>
                    <BotaoAssinar rotulo={T.assinar.rotulo} destino={naHome(T.assinar.destino)} compacto teste="assinar-menu" />
                </div>

                <details className="m-menu" ref={menu} onKeyDown={(e) => { if (e.key === "Escape" && menu.current?.open) { fecha(); menu.current.querySelector("summary")?.focus(); } }}>
                    <summary aria-label={I.menu}>
                        <MenuIcon className="m-menu-abre" size={20} strokeWidth={2.2} aria-hidden="true" />
                        <XIcon className="m-menu-fecha" size={20} strokeWidth={2.2} aria-hidden="true" />
                    </summary>
                    <div className="m-menu-painel">
                        <nav aria-label={I.navegacao}>
                            {T.links.map((l) => (
                                <Link key={l.destino} href={naHome(l.destino)} onClick={fecha}>{l.rotulo}</Link>
                            ))}
                            <a href={T.entrar.destino} target="_blank" rel="noopener noreferrer" onClick={fecha}>{T.entrar.rotulo}</a>
                        </nav>
                        <span onClick={fecha}>
                            <BotaoAssinar rotulo={T.assinar.rotulo} destino={naHome(T.assinar.destino)} />
                        </span>
                    </div>
                </details>
            </div>
        </header>
    );
};

export default Navbar;

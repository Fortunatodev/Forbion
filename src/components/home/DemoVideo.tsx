"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
    src: string;
    poster: string;
    alt: string;
    rotuloTocar: string;
    rotuloPausar: string;
    /** instante (s) em que cada passo começa; o passo corrente vai para `data-passo` do ancestral `[data-demo]` */
    marcos?: readonly number[];
    /** o pôster é a imagem do topo: carrega já */
    urgente?: boolean;
    tamanhos?: string;
    /** classe extra da moldura (ex.: a subida da abertura) */
    className?: string;
};

/**
 * Gravação de tela real dentro da moldura de celular, adiada (ADR-007): o HTML traz só o pôster; o MP4 é pedido quando o vídeo entra na tela.
 * Sem `autoPlay` no HTML de propósito. Recusado o toque automático, ficam o pôster e o botão.
 * Com «reduzir movimento» não toca sozinho; o botão toca.
 */
export function DemoVideo({ src, poster, alt, rotuloTocar, rotuloPausar, marcos, urgente, tamanhos, className = "" }: Props) {
    const ref = useRef<HTMLVideoElement>(null);
    const pausadoPelaPessoa = useRef(false);
    const [tocando, setTocando] = useState(false);
    const [visivel, setVisivel] = useState(false);

    function tocar() {
        const v = ref.current;
        if (!v) return;
        if (!v.getAttribute("src")) v.src = src; // só aqui o MP4 é pedido
        v.play().catch(() => setTocando(false));
    }

    function marcaPasso() {
        const v = ref.current;
        if (!v || !marcos) return;
        let passo = 1;
        for (let i = 0; i < marcos.length; i++) if (v.currentTime >= marcos[i]) passo = i + 1;
        const cena = v.closest("[data-demo]");
        if (cena && cena.getAttribute("data-passo") !== String(passo)) cena.setAttribute("data-passo", String(passo));
    }

    useEffect(() => {
        const v = ref.current;
        if (!v) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const io = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) v.pause();
                else if (!pausadoPelaPessoa.current) tocar();
            },
            { threshold: 0.35 },
        );
        io.observe(v);
        return () => io.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [src]);

    return (
        <div className={`m-aparelho ${className}`}>
            <div className="m-aparelho-tela">
                <Image src={poster} alt={alt} fill sizes={tamanhos ?? "(max-width: 767px) 70vw, 300px"}
                    {...(urgente ? { loading: "eager" as const, fetchPriority: "high" as const } : {})} />
                <video
                    ref={ref}
                    muted
                    playsInline
                    loop
                    preload="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    onPlaying={() => { setTocando(true); setVisivel(true); }}
                    onPause={() => setTocando(false)}
                    onTimeUpdate={marcos ? marcaPasso : undefined}
                    className={visivel ? "m-video-aceso" : undefined}
                />
            </div>
            <button
                type="button"
                className="m-video-botao"
                aria-pressed={tocando}
                onClick={() => {
                    if (tocando) { pausadoPelaPessoa.current = true; ref.current?.pause(); }
                    else { pausadoPelaPessoa.current = false; tocar(); } // dentro do gesto
                }}
            >
                <span className={tocando ? "m-ico-pausa" : "m-ico-toca"} aria-hidden="true" />
                {tocando ? rotuloPausar : rotuloTocar}
            </button>
        </div>
    );
}

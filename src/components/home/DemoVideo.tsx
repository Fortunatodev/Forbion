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
    /** vídeos da mesma fila tocam um de cada vez, na ordem da página; quem termina passa a vez */
    fila?: string;
    /** onde o aparelho aparece cortado embaixo: o botão sai da moldura e vira irmão dela, para o corte não o esconder */
    botaoFora?: boolean;
};

/**
 * Gravação de tela real dentro da moldura de celular, adiada (ADR-007): o HTML traz só o pôster; o MP4 é pedido quando o vídeo entra na tela.
 * Sem `autoPlay` no HTML de propósito. Recusado o toque automático, ficam o pôster e o botão.
 * Com «reduzir movimento» não toca sozinho; o botão toca.
 */
export function DemoVideo({ src, poster, alt, rotuloTocar, rotuloPausar, marcos, urgente, tamanhos, className = "", fila, botaoFora }: Props) {
    const ref = useRef<HTMLVideoElement>(null);
    const pausadoPelaPessoa = useRef(false);
    const [tocando, setTocando] = useState(false);
    const [visivel, setVisivel] = useState(false);
    // O botão só aparece depois que o JavaScript liga: sem ele, o botão não faria nada.
    const [ligado, setLigado] = useState(false);
    useEffect(() => { setLigado(true); }, []);

    function tocar() {
        const v = ref.current;
        if (!v) return;
        if (!v.getAttribute("src")) v.src = src; // só aqui o MP4 é pedido
        v.play().catch(() => setTocando(false));
    }

    function osDaFila() {
        return fila ? [...document.querySelectorAll<HTMLVideoElement>(`video[data-fila="${fila}"]`)] : [];
    }

    /** O próximo da fila que está na tela toca do começo. Se só este estiver na tela, é ele mesmo de novo. */
    function passaAVez() {
        const v = ref.current;
        if (!v || !fila) return;
        const todos = osDaFila(), i = todos.indexOf(v);
        for (let k = 1; k <= todos.length; k++) {
            const c = todos[(i + k) % todos.length];
            // quem a pessoa pausou não recebe a vez (senão a fila parava nele)
            if (c.dataset.naTela === "1" && c.dataset.pausado !== "1") { c.dispatchEvent(new Event("m-toca")); return; }
        }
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
        // Com «reduzir movimento» nada toca sozinho, mas o observador existe: vídeo tocado pelo botão pausa ao sair da tela.
        const sozinho = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let espera = 0;
        const aoReceberAVez = () => { if (sozinho && !pausadoPelaPessoa.current) { v.currentTime = 0; tocar(); } };
        v.addEventListener("m-toca", aoReceberAVez);
        const io = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) {
                    const estavaTocando = !v.paused;
                    v.dataset.naTela = "0";
                    v.pause();
                    if (estavaTocando) passaAVez();
                    return;
                }
                v.dataset.naTela = "1";
                if (!sozinho) return;
                if (!fila) { if (!pausadoPelaPessoa.current) tocar(); return; }
                // espera os vizinhos chegarem e dá a vez ao primeiro da fila que está na tela
                window.clearTimeout(espera);
                espera = window.setTimeout(() => {
                    const todos = osDaFila();
                    if (todos.some((o) => !o.paused && !o.ended)) return;
                    todos.find((o) => o.dataset.naTela === "1" && o.dataset.pausado !== "1")?.dispatchEvent(new Event("m-toca"));
                }, 450);
            },
            { threshold: 0.35 },
        );
        io.observe(v);
        return () => { io.disconnect(); window.clearTimeout(espera); v.removeEventListener("m-toca", aoReceberAVez); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [src]);

    const botao = (
        <button
            type="button"
            className={botaoFora ? "m-video-botao m-video-botao-fora" : "m-video-botao"}
            aria-label={`${tocando ? rotuloPausar : rotuloTocar}: ${alt}`}
            data-video-botao
            {...(tocando ? { "data-tocando": "" } : {})}
            style={ligado ? undefined : { visibility: "hidden" }}
            onClick={() => {
                const v = ref.current;
                if (tocando) { pausadoPelaPessoa.current = true; if (v) v.dataset.pausado = "1"; v?.pause(); }
                else {
                    pausadoPelaPessoa.current = false;
                    if (v) delete v.dataset.pausado;
                    osDaFila().forEach((o) => { if (o !== v) o.pause(); });
                    tocar(); // dentro do gesto
                }
            }}
        >
            <span className={tocando ? "m-ico-pausa" : "m-ico-toca"} aria-hidden="true" />
            {tocando ? null : rotuloTocar}
        </button>
    );
    const aparelho = (
        <div className={`m-aparelho ${className}`}>
            <div className="m-aparelho-tela">
                <Image src={poster} alt={alt} fill sizes={tamanhos ?? "(max-width: 767px) 70vw, 300px"}
                    {...(urgente ? { loading: "eager" as const, fetchPriority: "high" as const } : {})} />
                <video
                    ref={ref}
                    muted
                    playsInline
                    loop={!fila}
                    data-fila={fila}
                    preload="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    onPlaying={(e) => { setTocando(true); setVisivel(true); e.currentTarget.closest("[data-momento]")?.setAttribute("data-tocando", "1"); }}
                    onPause={(e) => { setTocando(false); e.currentTarget.closest("[data-momento]")?.removeAttribute("data-tocando"); }}
                    onEnded={fila ? passaAVez : undefined}
                    onTimeUpdate={marcos ? marcaPasso : undefined}
                    className={visivel ? "m-video-aceso" : undefined}
                />
            </div>
            {botaoFora ? null : botao}
        </div>
    );
    return botaoFora ? <>{aparelho}{botao}</> : aparelho;
}

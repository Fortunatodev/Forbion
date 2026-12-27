"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MoveHorizontalIcon } from "lucide-react";

type Props = { antes: string; depois: string; rotuloAntes: string; rotuloDepois: string; controle: string; alt: string };

/**
 * Antes e depois do mesmo carro, com uma divisória que a pessoa arrasta. O controle é um <input type="range"> de verdade
 * por cima da foto: funciona no dedo, no mouse e nas setas do teclado. Sem JavaScript a divisória fica parada no meio.
 * Quando chega na tela, a divisória passeia uma vez sozinha, para mostrar que se move (não com «reduzir movimento»).
 */
export function Comparador({ antes, depois, rotuloAntes, rotuloDepois, controle, alt }: Props) {
    const caixa = useRef<HTMLDivElement>(null);
    const mexeu = useRef(false);
    const [p, setP] = useState(50);

    useEffect(() => {
        const el = caixa.current;
        if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let quadro = 0;
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            const t0 = performance.now() + 350, dura = 2600;
            const anda = (t: number) => {
                if (mexeu.current) return;
                const k = Math.min(1, Math.max(0, (t - t0) / dura));
                // sai do meio, mostra quase todo o carro sujo, limpa quase tudo e volta para o meio
                setP(50 + 38 * Math.sin(k * Math.PI * 2) * (1 - k * 0.15));
                if (k < 1) quadro = requestAnimationFrame(anda); else setP(50);
            };
            quadro = requestAnimationFrame(anda);
        }, { threshold: 0.6 });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(quadro); };
    }, []);

    const arte = "(max-width: 1023px) 100vw, 540px";
    return (
        <div className="m-comparador" ref={caixa} style={{ ["--p" as string]: `${p}%` }}>
            <Image src={depois} alt={alt} fill sizes={arte} loading="lazy" />
            <div className="m-comp-antes" aria-hidden="true"><Image src={antes} alt="" fill sizes={arte} loading="lazy" /></div>
            <span className="m-comp-selo" aria-hidden="true">{rotuloAntes}</span>
            <span className="m-comp-selo m-comp-selo-fim" aria-hidden="true">{rotuloDepois}</span>
            <span className="m-comp-linha" aria-hidden="true"><i><MoveHorizontalIcon size={20} strokeWidth={2.2} /></i></span>
            <input type="range" min={0} max={100} step={1} value={Math.round(p)} aria-label={controle}
                aria-valuetext={`${rotuloAntes} ${Math.round(p)}%`}
                onPointerDown={() => { mexeu.current = true; }}
                onChange={(e) => { mexeu.current = true; setP(Number(e.target.value)); }} />
        </div>
    );
}

"use client";

import { useEffect, useLayoutEffect } from "react";

// No servidor não há layout para medir; o efeito de layout só existe no navegador.
const useEfeitoDeTela = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Entradas ao rolar (ADR-011): todo bloco com `.rv` sobe e aparece quando chega na tela.
 * O HTML do servidor nunca esconde nada. O CSS só esconde o que ainda não entrou quando `html.js-ok` existe,
 * e este efeito só põe a classe se houver IntersectionObserver e o aparelho não pedir «reduzir movimento».
 * Só mexe em classes, nunca na árvore.
 *
 * É um efeito, e não um <script> embutido, de propósito: script embutido só roda na carga completa. Quem voltava
 * para a home por um link do site (ou pelo botão voltar) encontrava a classe `js-ok` presa no <html>, nenhum
 * observador ligado e a página toda transparente. O efeito roda a cada montagem e desfaz tudo ao sair.
 */
// Âncoras do site anterior que ainda circulam em links já enviados: cada uma leva à seção que a substituiu.
const ANCORAS_ANTIGAS: Record<string, string> = {
    "#faq": "#perguntas", "#funcionalidades": "#dia", "#como-funciona": "#placa", "#antes-depois": "#dia", "#para-quem": "#numeros",
};

export default function Entradas() {
    useEffect(() => {
        const nova = ANCORAS_ANTIGAS[window.location.hash];
        if (nova) window.location.replace(nova);
    }, []);
    useEfeitoDeTela(() => {
        if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const raiz = document.documentElement;
        const els = [...document.querySelectorAll<HTMLElement>(".rv")];
        const H = window.innerHeight;
        // o que já está na tela nunca chega a ser escondido: marca antes de ligar a classe
        els.forEach((e) => { if (e.getBoundingClientRect().top < H * 0.92) e.classList.add("visto"); });
        raiz.classList.add("js-ok");
        const io = new IntersectionObserver(
            (entradas) => entradas.forEach((i) => { if (i.isIntersecting) { i.target.classList.add("visto"); io.unobserve(i.target); } }),
            { rootMargin: "0px 0px -10% 0px" },
        );
        els.forEach((e) => { if (!e.classList.contains("visto")) io.observe(e); });
        const aoImprimir = () => els.forEach((e) => e.classList.add("visto"));
        window.addEventListener("beforeprint", aoImprimir);
        return () => {
            io.disconnect();
            window.removeEventListener("beforeprint", aoImprimir);
            raiz.classList.remove("js-ok");
        };
    }, []);
    return null;
}

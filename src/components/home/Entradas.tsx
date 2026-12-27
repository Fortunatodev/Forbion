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

/**
 * Contagem subindo nos números de prova. O número medido continua no HTML, intacto (é ele que o teste e o leitor de
 * tela leem); o que sobe é desenhado por cima, a partir de um atributo, e some quando chega no valor.
 * Só entra onde o texto tem um número só («1.300», «R$ 118 mil»); «6 em cada 10» fica como está.
 */
function conta(bloco: Element, pendentes: Set<number>) {
    bloco.querySelectorAll<HTMLElement>(".m-num").forEach((el) => {
        const m = (el.textContent ?? "").match(/^(\D*)(\d[\d.]*)(\D*)$/);
        if (!m || el.dataset.contou) return;
        el.dataset.contou = "1";
        const alvo = Number(m[2].replace(/\./g, ""));
        const inicio = performance.now() + 180, dura = 1400;
        const quadro = (agora: number) => {
            const t = Math.min(1, Math.max(0, (agora - inicio) / dura));
            if (t >= 1) { el.removeAttribute("data-agora"); return; }
            const v = Math.round(alvo * (1 - Math.pow(1 - t, 3)));
            el.setAttribute("data-agora", m[1] + v.toLocaleString("pt-BR") + m[3]);
            pendentes.add(requestAnimationFrame(quadro));
        };
        quadro(performance.now());
    });
}

export default function Entradas() {
    useEffect(() => {
        const nova = ANCORAS_ANTIGAS[window.location.hash];
        if (nova) window.location.replace(nova);
    }, []);
    // A fila de momentos só é parada do teclado enquanto rola para o lado; no computador os quatro cabem na linha.
    useEffect(() => {
        const trilho = document.querySelector<HTMLElement>("[data-trilho]");
        if (!trilho) return;
        const ajusta = () => { if (trilho.scrollWidth > trilho.clientWidth + 1) trilho.tabIndex = 0; else trilho.removeAttribute("tabindex"); };
        const ro = new ResizeObserver(ajusta);
        ro.observe(trilho);
        return () => ro.disconnect();
    }, []);
    useEfeitoDeTela(() => {
        if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const raiz = document.documentElement;
        const els = [...document.querySelectorAll<HTMLElement>(".rv")];
        const H = window.innerHeight;
        // o que já está na tela nunca chega a ser escondido: marca antes de ligar a classe
        const quadros = new Set<number>();
        els.forEach((e) => { if (e.getBoundingClientRect().top < H * 0.92) e.classList.add("visto"); });
        raiz.classList.add("js-ok");
        const io = new IntersectionObserver(
            (entradas) => entradas.forEach((i) => { if (i.isIntersecting) { i.target.classList.add("visto"); conta(i.target, quadros); io.unobserve(i.target); } }),
            { rootMargin: "0px 0px -4% 0px" },
        );
        els.forEach((e) => { if (!e.classList.contains("visto")) io.observe(e); });
        const aoImprimir = () => { els.forEach((e) => e.classList.add("visto")); document.querySelectorAll(".m-num[data-agora]").forEach((e) => e.removeAttribute("data-agora")); };
        window.addEventListener("beforeprint", aoImprimir);
        return () => {
            io.disconnect();
            quadros.forEach((q) => cancelAnimationFrame(q));
            document.querySelectorAll(".m-num[data-agora]").forEach((e) => e.removeAttribute("data-agora"));
            document.querySelectorAll<HTMLElement>(".m-num[data-contou]").forEach((e) => { delete e.dataset.contou; });
            window.removeEventListener("beforeprint", aoImprimir);
            raiz.classList.remove("js-ok");
        };
    }, []);
    return null;
}

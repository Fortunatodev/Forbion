"use client";

import { useEffect } from "react";

/**
 * Liga a barra fixa de compra: aparece quando nenhuma das zonas com botão de assinar (topo, planos, fecho)
 * nem o rodapé está na tela. É um efeito, e não um <script> embutido, porque o script só roda na carga completa:
 * quem chegava à home vindo do blog ficava sem a barra. Componente à parte para o texto do site não ir para o
 * JavaScript do navegador junto com ele.
 */
export default function BarraLiga() {
    useEffect(() => {
        if (!("IntersectionObserver" in window)) return;
        const barra = document.querySelector<HTMLElement>("[data-barra]");
        if (!barra) return;
        const zonas = [...document.querySelectorAll("#topo,.m-planos-grade,#fecho,footer")];
        const naTela = new Set<Element>();
        const io = new IntersectionObserver((entradas) => {
            entradas.forEach((i) => { if (i.isIntersecting) naTela.add(i.target); else naTela.delete(i.target); });
            const ligada = naTela.size === 0;
            barra.classList.toggle("m-barra-on", ligada);
            barra.toggleAttribute("inert", !ligada);
        });
        zonas.forEach((z) => io.observe(z));
        return () => { io.disconnect(); barra.classList.remove("m-barra-on"); barra.setAttribute("inert", ""); };
    }, []);
    return null;
}

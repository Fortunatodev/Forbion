"use client";

import { useEffect } from "react";

/**
 * Liga o pelo dos títulos. O desenho é o original da página Pro, sem mudança: `public/felpudo-v1.js`
 * (cópia de missao/refino-lp-site-novo/direcao/rodada-7/felpudo.js, núcleo byte a byte do compilado).
 * O script procura todo `[data-felpudo-monta]` da página; por isso este componente entra UMA vez por página.
 * Se o script falhar, o título continua como texto comum: o pelo só esconde o texto depois de desenhado.
 */
export default function Felpudo() {
    useEffect(() => {
        if (document.querySelector("canvas.felpudo")) return; // já ligado nesta página
        const s = document.createElement("script");
        s.src = "/felpudo-v1.js";
        s.async = true;
        document.body.appendChild(s);
        return () => { s.remove(); };
    }, []);
    return null;
}

"use client";

import { useEffect } from "react";

/**
 * Liga o pelo dos títulos. O desenho é o mesmo da página do plano Pro: `public/felpudo-v1.js`.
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

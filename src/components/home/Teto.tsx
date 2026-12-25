/**
 * Teto de LED hexagonal do estúdio, em linha fina. Mesma geometria do app
 * (fobion-front components/v2/pecas.tsx, const TETO): grade com folga nas pontas de cada tubo.
 */
const R = 30, W = R * 1.5, H = R * Math.sqrt(3), F = 0.14;

function hex(cx: number, cy: number) {
    const d: string[] = [];
    for (let k = 0; k < 6; k++) {
        const a1 = (Math.PI / 3) * k, a2 = (Math.PI / 3) * (k + 1);
        const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1), x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2);
        d.push(`M${(x1 + (x2 - x1) * F).toFixed(1)} ${(y1 + (y2 - y1) * F).toFixed(1)}L${(x2 - (x2 - x1) * F).toFixed(1)} ${(y2 - (y2 - y1) * F).toFixed(1)}`);
    }
    return d.join("");
}

const CARTAO = (() => {
    let d = "";
    for (let col = -1; col < 6; col++) for (let lin = -1; lin < 5; lin++) d += hex(col * W, lin * H + (col % 2 ? H / 2 : 0));
    return d;
})();
// Um ladrilho da grade (3R × H): os cinco hexágonos que o cobrem. O <pattern> repete; o que passa da borda é cortado.
const LADRILHO = hex(0, 0) + hex(3 * R, 0) + hex(0, H) + hex(3 * R, H) + hex(1.5 * R, H / 2);

/** Teto pequeno do cartão azul (igual ao do app). */
export function TetoCartao() {
    return <svg className="m-teto" viewBox="0 0 230 210" aria-hidden="true"><path d={CARTAO} /></svg>;
}

/** Teto grande do topo, em perspectiva: acende piscando, como os tubos de LED do estúdio, quando a página abre. */
export function TetoPalco() {
    return (
        <div className="m-palco-teto" aria-hidden="true">
            <svg>
                <defs>
                    <pattern id="m-hex" width={3 * R} height={H.toFixed(2)} patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
                        <path className="m-hex-halo" d={LADRILHO} />
                        <path className="m-hex-tubo" d={LADRILHO} />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#m-hex)" />
            </svg>
        </div>
    );
}

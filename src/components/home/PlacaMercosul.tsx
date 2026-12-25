/**
 * Placa Mercosul, na linguagem do app (fobion-front app/pele-v2.css, .v2-cad-placa e .v2-placa).
 * É a assinatura visual do site. As letras são spans separados para poderem entrar uma a uma.
 */
export function PlacaMercosul({ placa, tamanho = "media" }: { placa: string; tamanho?: "mini" | "media" }) {
    if (tamanho === "mini") {
        return <span className="m-placa-mini" data-placa role="img" aria-label={`Placa ${placa}`}><span aria-hidden="true">{placa}</span></span>;
    }
    return (
        <span className="m-placa" data-placa role="img" aria-label={`Placa ${placa}`}>
            <span className="m-placa-faixa" aria-hidden="true">
                <i className="m-placa-merc" />
                <b>BRASIL</b>
                <i className="m-placa-bandeira" />
            </span>
            <span className="m-placa-num" aria-hidden="true">
                {[...placa].map((c, i) => <span key={i} style={{ ["--i" as string]: i }}>{c}</span>)}
            </span>
        </span>
    );
}

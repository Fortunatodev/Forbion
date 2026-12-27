import { Fragment, type CSSProperties, type ReactNode } from "react";

/** Parte a frase em volta de um trecho, sem mudar nenhuma letra: [antes, trecho, depois]. */
// O espaço entre «R$» e o número pode ser o comum ou o que não quebra (o gerador usa o segundo): aceita os dois.
export function emVolta(frase: string, trecho: string): [string, string, string] {
    const igual = (s: string) => s.replace(/\u00a0/g, " ");
    const i = trecho ? igual(frase).indexOf(igual(trecho)) : -1;
    return i < 0 ? [frase, "", ""] : [frase.slice(0, i), frase.slice(i, i + trecho.length), frase.slice(i + trecho.length)];
}

/** Palavras de um trecho, cada uma numa máscara própria: é por trás dela que a palavra sobe quando o título entra na tela. */
function palavras(texto: string, de: number): ReactNode {
    const p = texto.split(" ").filter(Boolean);
    return p.map((w, i) => (
        <Fragment key={de + i}>
            <span className="pv"><span style={{ "--w": de + i } as CSSProperties}>{w}</span></span>
            {i < p.length - 1 ? " " : null}
        </Fragment>
    ));
}
const conta = (t: string) => t.split(" ").filter(Boolean).length;

type Props = {
    como?: "h1" | "h2" | "h3" | "p";
    texto: string;
    /** Trecho do próprio texto que sai no segundo tom (cinza). Se não estiver no texto, o título sai inteiro no branco. */
    destaque?: string;
    className?: string;
    id?: string;
    atraso?: number;
};

/**
 * Título de venda: letra larga em caixa baixa, em dois tons. O começo sai no branco e o trecho `destaque` no cinza.
 * O texto do HTML continua igual ao de texto.ts, letra por letra (o teste compara).
 */
export function Titulo({ como: Tag = "h2", texto, destaque = "", className, id, atraso }: Props) {
    const [a, d, z] = emVolta(texto, destaque);
    const na = conta(a), nd = conta(d);
    return (
        <Tag id={id} className={["m-tit", className].filter(Boolean).join(" ")} style={atraso ? ({ "--d": atraso } as CSSProperties) : undefined}>
            {palavras(a, 0)}
            {d ? <>{a.endsWith(" ") ? " " : null}<span className="m-t2">{palavras(d, na)}</span>{z.startsWith(" ") ? " " : null}</> : null}
            {palavras(z, na + nd)}
        </Tag>
    );
}

// «e-mail», telefone, CEP e CNPJ não partem em duas linhas (a fonte não tem o hífen que não quebra, então é por estilo).
const JUNTO = /(e-mail|\(\d\d\) \d{4,5}-\d{4}|CEP \d{5}-\d{3}|CNPJ [\d./-]+)/;
export function inteira(texto: string): ReactNode {
    const partes = texto.split(JUNTO);
    return partes.length === 1 ? texto : partes.map((p, i) => (i % 2 ? <span key={i} className="m-junto">{p}</span> : p));
}

/** Texto de apoio com um ou mais trechos realçados (branco, mais peso). Trecho que não está no texto é ignorado. */
export function Realce({ texto, trechos = [] }: { texto: string; trechos?: readonly string[] }) {
    let resto: ReactNode[] = [texto];
    trechos.forEach((t, k) => {
        resto = resto.flatMap<ReactNode>((parte) => {
            if (typeof parte !== "string") return [parte];
            const [a, d, z] = emVolta(parte, t);
            return d ? [a, <b key={k} className="m-realce">{inteira(d)}</b>, z] : [parte];
        });
    });
    return <>{resto.map((r, i) => (typeof r === "string" ? <Fragment key={`t${i}`}>{inteira(r)}</Fragment> : r))}</>;
}

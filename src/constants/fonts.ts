import { Inter, Caveat } from "next/font/google";
import localFont from "next/font/local";

export const heading = localFont({
    src: [
        {
            path: "../../public/fonts/Satoshi-Light.woff2",
            weight: "300",
            style: "normal",
        },
        {
            path: "../../public/fonts/Satoshi-Regular.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "../../public/fonts/Satoshi-Medium.woff2",
            weight: "500",
            style: "normal",
        },
        {
            path: "../../public/fonts/Satoshi-Bold.woff2",
            weight: "700",
            style: "normal",
        },
        {
            path: "../../public/fonts/Satoshi-Black.woff2",
            weight: "800",
            style: "normal",
        },
        {
            path: "../../public/fonts/Satoshi-Variable.woff2",
            weight: "100 900",
            style: "normal",
        },
    ],
    variable: "--font-heading",
});

export const base = Inter({
    subsets: ["latin"],
    variable: "--font-base",
});

export const handwriting = Caveat({
    subsets: ["latin"],
    variable: "--font-handwriting",
    weight: ["400", "500", "600", "700"],
});

// Marca nova (ADR-005, ADR-006). Archivo variável do app: peso 100–900, largura 62–125%.
// O `declarations` é o único jeito de declarar o eixo de largura no next/font/local.
export const archivo = localFont({
    src: "../../public/fonts/archivo.woff2",
    weight: "100 900",
    style: "normal",
    display: "swap",
    variable: "--font-archivo",
    declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

// Título: a mesma Archivo com a largura travada em 118% dentro do arquivo (fonttools varLib.instancer wdth=118).
// Sem font-stretch no CSS: o pelo do título desenha no canvas com a família computada e o canvas não lê font-stretch.
export const archivoTitulo = localFont({
    src: "../../public/fonts/archivo-titulo.woff2",
    weight: "100 900",
    style: "normal",
    display: "swap",
    variable: "--font-titulo",
});

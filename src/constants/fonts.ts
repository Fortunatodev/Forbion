import localFont from "next/font/local";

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

// Rótulos e números pequenos (rodada 3, 25/12): JetBrains Mono, peso 500, recortada em latim (8 KB, licença OFL em
// public/fonts). Sem ela o rótulo caía na mono de cada aparelho e mudava de desenho do iPhone para o Android.
export const mono = localFont({
    src: "../../public/fonts/jetbrains-mono.woff2",
    weight: "500",
    style: "normal",
    display: "swap",
    variable: "--font-mono",
});

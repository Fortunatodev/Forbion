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

// Título de venda (rodada 2, 25/12): Anton, a mesma letra da página do plano Pro. Estreita, alta, em caixa alta.
// O arquivo já vem recortado em latim (191 glifos, 19 KB). A reserva é a Arial com o tamanho casado pelo next/font,
// para o título não mudar de largura quando a Anton chega.
export const anton = localFont({
    src: "../../public/fonts/anton.woff",
    weight: "400",
    style: "normal",
    display: "swap",
    variable: "--font-anton",
    adjustFontFallback: "Arial",
});

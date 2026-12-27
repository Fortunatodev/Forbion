import { test, expect } from "@playwright/test";
import { TEXTO } from "../src/constants/texto";

// Nenhuma das páginas do sitemap promete o que a Forbion não vende: teste grátis, plano anual ou Premium,
// leitura de placa por câmera, coisa «em breve». O teste da home olha só a home; este olha todas.
// Exceção: o teste por pedido, liberado pelo dono em 27/12. Só as frases exatas dele, e só na home, saem da conta.
// Os padrões são de oferta, e não palavras soltas: os artigos falam de «reajuste anual» e «detailing premium».
const PROMESSAS = [
  /gr[áa]tis/i, /sem cart[ãa]o/i, /179/, /em breve/i, /escane/i,
  /plano (anual|premium)/i, /premium a r\$/i, /teste (de )?\d+ dias/i, /\d+ dias de teste/i,
];
const DO_TESTE: string[] = [
  ...Object.values(TEXTO.secoes.planos.teste),
  TEXTO.secoes.perguntas.itens.find((i) => i.pergunta === "Posso testar antes de assinar?")!.resposta,
];
const texto = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").replace(/ ([:.,?!])/g, "$1");

test("nenhuma página do sitemap traz promessa que a oferta não cumpre", async ({ request }, info) => {
  test.skip(info.project.name !== "computador", "o HTML é o mesmo nos dois tamanhos");
  test.setTimeout(120_000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const rotas = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(rotas.length).toBe(68);
  const achados: string[] = [];
  for (const r of rotas) {
    const resposta = await request.get(r);
    expect(resposta.status(), r).toBe(200);
    let t = texto(await resposta.text());
    if (r === "/") for (const f of DO_TESTE) t = t.replace(f, " ");
    for (const p of PROMESSAS) {
      const m = t.match(p);
      if (m) achados.push(`${r}: «${t.slice(Math.max(0, m.index! - 50), m.index! + 50)}»`);
    }
  }
  expect(achados, achados.join("\n")).toEqual([]);
});

test("o detector de promessas enxerga as frases que o site já teve", () => {
  for (const frase of ["Comece com 7 dias grátis", "sem cartão de crédito", "Premium a R$179/mês", "o plano anual sai mais barato", "NF-e em breve", "escaneie a placa"]) {
    expect(PROMESSAS.some((p) => p.test(frase)), frase).toBe(true);
  }
  for (const frase of ["reajuste anual modesto", "detailing premium", "valores válidos por 7 dias", "faça o teste de fluxo de caixa"]) {
    expect(PROMESSAS.some((p) => p.test(frase)), frase).toBe(false);
  }
});

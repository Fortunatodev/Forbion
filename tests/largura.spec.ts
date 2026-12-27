import { test, expect, type Page } from "@playwright/test";
import { PROVA } from "../src/constants/prova";
import { TEXTO } from "../src/constants/texto";
import { OFERTA } from "../src/constants/oferta";

const S = TEXTO.secoes;
const limpo = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();
async function abre(page: Page) { await page.goto("/", { waitUntil: "load" }); }

test("sem rolagem lateral", async ({ page }) => {
  await abre(page);
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  const [larg, janela] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  expect(larg).toBeLessThanOrEqual(janela);
});

test("a página cabe no orçamento de telas e os planos chegam cedo (ADR-008)", async ({ page }, info) => {
  await abre(page);
  const celular = info.project.name === "celular";
  const [alturaMain, janela, topoPlanos] = await page.evaluate(() => {
    // «.m» sozinho pega o menu, que também é uma raiz da marca: o orçamento é da home, dentro de #conteudo
    const m = document.querySelector("#conteudo > .m")!;
    return [m.getBoundingClientRect().height, innerHeight, document.querySelector("#planos")!.getBoundingClientRect().top + scrollY];
  });
  expect(alturaMain / janela, "telas da home").toBeGreaterThan(5);   // prova que mediu a home, e não um pedaço
  // 11 e 8 eram o plano (ADR-008). As revisões acrescentaram três perguntas, o aviso de arrastar e duas notas (11,3 e 8,2).
  // Na terceira rodada de direção o computador ganhou a tela do pátio em largura cheia (legível, pedida pela crítica),
  // os números viraram painel e o fecho ganhou a foto: a página fechou em 11,9 e 10,0 telas. Teto em 12,2 e 10,3.
  // Ainda na terceira rodada, a revisão achou o meio da página apagado: entraram o comparador da vistoria, uma cena por passo
  // e o carro inteiro no fecho. A página foi a 14,5 e 10,8 telas; o começo dos planos continua no mesmo lugar.
  expect(alturaMain / janela, "telas da home").toBeLessThanOrEqual(celular ? 14.6 : 10.9);
  expect(topoPlanos / janela, "tela em que #planos começa").toBeLessThanOrEqual(6.5);
});

test("a barra fixa do celular não passa de 72 px e só aparece depois do topo", async ({ page }, info) => {
  test.skip(info.project.name !== "celular", "a barra fixa é só do celular");
  await abre(page);
  const barra = page.locator("[data-barra]");
  await expect(barra).toHaveCount(1);
  await expect(barra).not.toBeInViewport();
  await page.locator("#numeros").scrollIntoViewIfNeeded();
  await expect(barra).toBeInViewport();
  expect((await barra.boundingBox())!.height).toBeLessThanOrEqual(72);
  await expect(barra.locator("a")).toHaveAttribute("href", "#planos");
  await page.locator("#planos [data-plano]").first().scrollIntoViewIfNeeded();
  await expect(barra).not.toBeInViewport();          // perto dos planos ela sai: os botões de assinar já estão na tela
});

test("em celular pequeno (320 e 360 px) nada vaza para o lado, o nome do plano cabe e o preço não parte", async ({ page }, info) => {
  test.skip(info.project.name !== "celular", "medida feita uma vez, mudando a janela");
  for (const largura of [320, 360]) {
    await page.setViewportSize({ width: largura, height: 640 });
    await abre(page);
    const m = await page.evaluate(() => {
      return {
        rola: document.documentElement.scrollWidth - innerWidth,
        nomes: [...document.querySelectorAll<HTMLElement>("#planos [data-plano]")].map((c) => {
          const cr = c.getBoundingClientRect(), pad = parseFloat(getComputedStyle(c).paddingRight);
          return Math.round(c.querySelector(".m-nome-plano span")!.getBoundingClientRect().right - (cr.right - pad));
        }),
        precos: [document.querySelector("[data-barra] p")?.textContent ?? "", document.querySelector("#fecho h2")?.textContent ?? ""],
      };
    });
    expect(m.rola, `${largura}px: rolagem lateral`).toBeLessThanOrEqual(0);
    for (const n of m.nomes) expect(n, `${largura}px: nome do plano passa do miolo do cartão`).toBeLessThanOrEqual(0);
    // o cifrão e o número ficam presos por um espaço que não quebra: «R$» numa linha e «79» na outra não acontece
    for (const p of m.precos) expect(p, `${largura}px: preço sem o espaço que não quebra`).toMatch(/R\$\u00a0\d/);
  }
});

test("em larguras de tablete o cartão de plano não corta o nome nem o botão", async ({ page }, info) => {
  test.skip(info.project.name !== "computador", "medida feita uma vez, mudando a janela");
  for (const largura of [768, 800, 820, 1024]) {
    await page.setViewportSize({ width: largura, height: 1024 });
    await abre(page);
    const sobras = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("#planos [data-plano]")].map((c) => {
      const cr = c.getBoundingClientRect(), pad = parseFloat(getComputedStyle(c).paddingRight);
      const limite = cr.right - pad + 0.5;
      const nome = c.querySelector(".m-nome-plano span")!.getBoundingClientRect().right;
      const seta = c.querySelector(".m-assinar .m-seta")!.getBoundingClientRect().right;
      return { plano: c.dataset.plano, nome: Math.round(nome - limite), seta: Math.round(seta - limite) };
    }));
    for (const s of sobras) {
      expect(s.nome, `${largura}px: nome do ${s.plano} passa do miolo do cartão`).toBeLessThanOrEqual(0);
      expect(s.seta, `${largura}px: seta do ${s.plano} passa do miolo do cartão`).toBeLessThanOrEqual(0);
    }
  }
});

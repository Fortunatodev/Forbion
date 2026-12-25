import { test, expect, type Page } from "@playwright/test";
import { PROVA } from "../src/constants/prova";
import { TEXTO } from "../src/constants/texto";
import { OFERTA } from "../src/constants/oferta";
import { TRATAMENTO } from "../src/components/home/tratamento";

const S = TEXTO.secoes;
const limpo = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();
async function abre(page: Page) { await page.goto("/", { waitUntil: "load" }); }

test("sem JavaScript nada some: título, preço, botão e blocos visíveis", async ({ browser }, info) => {
  const ctx = await browser.newContext({ ...info.project.use, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("[data-teste=preco-topo]")).toBeVisible();
  const escondidos = await page.evaluate(() =>
    [...document.querySelectorAll(".rv, .m-tit .pv > span")].filter((e) => +getComputedStyle(e).opacity < 1 || getComputedStyle(e).transform !== "none").length);
  expect(escondidos).toBe(0);
  expect(await page.locator(".m-tit .pv > span").count(), "palavras de título medidas").toBeGreaterThan(20);
  // os 4 passos da placa aparecem acesos e a placa inteira
  await expect(page.locator("#placa ol li")).toHaveCount(S.placa.itens.length);
  await expect(page.locator("#placa [data-placa]")).toHaveAttribute("aria-label", new RegExp(S.placa.placa_exemplo));
  await ctx.close();
});

test("com «reduzir movimento» nada fica escondido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await abre(page);
  const escondidos = await page.evaluate(() =>
    [...document.querySelectorAll(".rv, .m-tit .pv > span")].filter((e) => +getComputedStyle(e).opacity < 1 || getComputedStyle(e).transform !== "none").length);
  expect(escondidos).toBe(0);
});

test("título na letra da marca, em caixa alta, com o acento da maiúscula dentro da área pintada", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });   // sem a entrada: as palavras já estão no lugar
  await abre(page);
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const ctx = document.createElement("canvas").getContext("2d")!;
    const palavras = [...document.querySelectorAll<HTMLElement>(".m-tit .pv > span")].filter((s) => /[ÁÉÊÍÓÚÂÔÃÕ]/i.test(s.textContent ?? ""));
    const titulos = [...document.querySelectorAll<HTMLElement>("h1.m-tit, h2.m-tit")].map((t) => getComputedStyle(t));
    return {
      familias: [...new Set(titulos.map((c) => c.fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase()))],
      caixas: [...new Set(titulos.map((c) => c.textTransform))],
      carregada: document.fonts.check(`400 40px ${titulos[0].fontFamily.split(",")[0]}`),
      acentuadas: palavras.map((s) => {
        const cs = getComputedStyle(s);
        ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const m = ctx.measureText((s.textContent ?? "").toUpperCase());
        const g = document.createRange(); g.selectNodeContents(s);
        // topo da tinta = linha de base menos a subida real da palavra em caixa alta (com o acento)
        const tinta = g.getBoundingClientRect().top + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent;
        const mascara = s.parentElement!.getBoundingClientRect().top;
        return { palavra: s.textContent, falta: Math.max(s.getBoundingClientRect().top, mascara) - tinta };
      }),
    };
  });
  expect(r.familias).toEqual(["anton"]);
  expect(r.caixas).toEqual(["uppercase"]);
  expect(r.carregada).toBe(true);
  expect(r.acentuadas.length, "palavras acentuadas nos títulos").toBeGreaterThanOrEqual(4);
  // a área pintada (e a máscara) começa acima do acento: se começar abaixo, o degradê não pinta o acento
  for (const a of r.acentuadas) expect(a.falta, JSON.stringify(a)).toBeLessThanOrEqual(0.5);
});

test("sem os fios: nenhum desenho por cima do título e o script do pelo nem é baixado", async ({ page }) => {
  test.skip(TRATAMENTO !== "neon", "só no tratamento sem fios");
  const pedidos: string[] = [];
  page.on("request", (q) => pedidos.push(q.url()));
  await abre(page);
  await page.waitForTimeout(1500);
  expect(await page.locator("canvas.felpudo").count()).toBe(0);
  expect(pedidos.filter((u) => u.includes("felpudo"))).toEqual([]);
  expect(limpo(await page.locator("h1").textContent())).toBe(S.topo.titulo);
  // o trecho em azul do título é o que o texto manda destacar
  expect(limpo(await page.locator("h1 .m-acento").textContent())).toBe(S.topo.titulo_destaque);
  const pintura = await page.evaluate(() => {
    const cs = getComputedStyle(document.querySelector("h1 .pv > span")!);
    return { fundo: cs.backgroundImage.includes("gradient"), recorte: cs.backgroundClip || cs.webkitBackgroundClip };
  });
  expect(pintura).toEqual({ fundo: true, recorte: "text" });
});

test("pelo sem esticar: a fonte do título no canvas mede o mesmo que no DOM", async ({ page }) => {
  test.skip(TRATAMENTO !== "pelo", "só com os fios ligados");
  await abre(page);
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const h1 = document.querySelector("h1")!;
    const cs = getComputedStyle(h1);
    const ctx = document.createElement("canvas").getContext("2d")!;
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    (ctx as unknown as { letterSpacing: string }).letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    const w = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
    const difs: number[] = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const t = n.textContent ?? "";
      for (const m of t.matchAll(/\S+/g)) {
        const g = document.createRange(); g.setStart(n, m.index!); g.setEnd(n, m.index! + m[0].length);
        // a caixa alta é do CSS: o canvas tem de medir a palavra como ela aparece
        const visto = cs.textTransform === "uppercase" ? m[0].toUpperCase() : m[0];
        const dom = g.getBoundingClientRect().width, canvas = ctx.measureText(visto).width;
        difs.push(Math.abs(dom - canvas) / dom);
      }
    }
    const monta = document.querySelector("[data-felpudo-monta]")!.getAttribute("data-felpudo-monta")!.split("|")[1];
    return { pior: Math.max(...difs), palavras: difs.length, familia: cs.fontFamily, peso: cs.fontWeight, estica: cs.fontStretch, monta, carregada: document.fonts.check(monta) };
  });
  expect(r.palavras).toBeGreaterThan(2);
  expect(r.pior, JSON.stringify(r)).toBeLessThanOrEqual(0.01);
  expect(r.peso).toBe("400");
  expect(r.estica).toBe("100%");                    // a largura está no arquivo da fonte, não no CSS
  expect(r.monta).toContain(r.familia.split(",")[0].trim().replace(/["']/g, ""));
  expect(r.carregada).toBe(true);
});

test("o pelo liga: canvas por cima do título e texto real por baixo", async ({ page }) => {
  test.skip(TRATAMENTO !== "pelo", "só com os fios ligados");
  await abre(page);
  await expect(page.locator("canvas.felpudo.aceso").first()).toBeVisible({ timeout: 8000 });
  expect(limpo(await page.locator("h1").textContent())).toBe(S.topo.titulo);
});

test("sem JavaScript: planos, perguntas e dados da empresa estão no HTML", async ({ browser }, info) => {
  const ctx = await browser.newContext({ ...info.project.use, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator(`#planos a[href="${OFERTA.essencial.link}"]`)).toBeVisible();
  await expect(page.locator(`#planos a[href="${OFERTA.pro.link}"]`)).toBeVisible();
  await expect(page.locator("#perguntas details")).toHaveCount(S.perguntas.itens.length);
  await expect(page.locator("#quem")).toContainText(OFERTA.empresa.cnpj);
  await ctx.close();
});

test("o pelo acompanha o título quando a janela muda de tamanho", async ({ page }, info) => {
  test.skip(TRATAMENTO !== "pelo", "só com os fios ligados");
  test.skip(info.project.name !== "computador", "no celular a largura do título muda junto e sempre redesenhou");
  await page.setViewportSize({ width: 1430, height: 900 });
  await page.goto("/", { waitUntil: "load" });
  const pelo = page.locator("#topo canvas.felpudo.aceso").first();
  await expect(pelo).toHaveCount(1, { timeout: 8000 });
  const medida = () => page.evaluate(() => {
    const h1 = document.querySelector("#topo h1")!.getBoundingClientRect();
    const c = document.querySelector("#topo canvas.felpudo")!.getBoundingClientRect();
    return { h1: h1.height, sobra: c.bottom - h1.bottom };
  });
  const antes = await medida();
  await page.setViewportSize({ width: 1100, height: 900 });
  // a letra encolhe; o desenho tem de encolher junto (a folga do pelo abaixo do título é a mesma fração da letra)
  await expect.poll(async () => (await medida()).h1).toBeLessThan(antes.h1 - 20);
  await expect.poll(async () => (await medida()).sobra, { timeout: 5000 }).toBeLessThan(antes.sobra + 4);
});

import { test, expect, type Page } from "@playwright/test";
import { PROVA } from "../src/constants/prova";
import { TEXTO } from "../src/constants/texto";
import { OFERTA } from "../src/constants/oferta";

const topo = TEXTO.secoes.topo;
const placa = TEXTO.secoes.placa;
const limpo = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();

async function abre(page: Page) {
  await page.goto("/", { waitUntil: "load" });
}

test("o título vem do texto aprovado e está na tela", async ({ page }) => {
  await abre(page);
  const h1 = page.locator("h1");
  await expect(h1).toHaveCount(1);
  expect(limpo(await h1.textContent())).toBe(topo.titulo);
  await expect(h1).toBeInViewport();
});

test("sem JavaScript nada some: título, preço, botão e blocos visíveis", async ({ browser }, info) => {
  const ctx = await browser.newContext({ ...info.project.use, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("[data-teste=preco-topo]")).toBeVisible();
  const escondidos = await page.evaluate(() =>
    [...document.querySelectorAll(".rv")].filter((e) => +getComputedStyle(e).opacity < 1 || getComputedStyle(e).transform !== "none").length);
  expect(escondidos).toBe(0);
  // os 4 passos da placa aparecem acesos e a placa inteira
  await expect(page.locator("#placa ol li")).toHaveCount(placa.itens.length);
  await expect(page.locator("#placa [data-placa]")).toHaveAttribute("aria-label", new RegExp(placa.placa_exemplo));
  await ctx.close();
});

test("com «reduzir movimento» nada fica escondido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await abre(page);
  const escondidos = await page.evaluate(() =>
    [...document.querySelectorAll(".rv")].filter((e) => +getComputedStyle(e).opacity < 1).length);
  expect(escondidos).toBe(0);
});

test("preço e «Assinar» cabem na primeira tela", async ({ page }) => {
  await abre(page);
  const V = page.viewportSize()!.height;
  for (const alvo of ["[data-teste=preco-topo]", "[data-teste=assinar-topo]"]) {
    const c = await page.locator(alvo).boundingBox();
    expect(c, alvo).not.toBeNull();
    expect(c!.y, alvo).toBeGreaterThanOrEqual(0);
    expect(c!.y + c!.height, alvo).toBeLessThanOrEqual(V);
  }
  expect(limpo(await page.locator("[data-teste=preco-topo]").textContent())).toBe(topo.preco);
  expect(limpo(await page.locator("[data-teste=assinar-topo]").textContent())).toBe("Assinar");
  await expect(page.locator("[data-teste=assinar-topo]")).toHaveAttribute("href", "#planos");
  await expect(page.locator("[data-teste=whats-topo]")).toHaveAttribute("href", new RegExp(`wa\\.me/${OFERTA.whatsapp.digitos}`));
});

test("sem rolagem lateral", async ({ page }) => {
  await abre(page);
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  const [larg, janela] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  expect(larg).toBeLessThanOrEqual(janela);
});

test("todo número de prova na página é igual ao de prova.ts", async ({ page }) => {
  await abre(page);
  const naPagina = await page.locator("[data-prova]").evaluateAll((els) =>
    els.map((e) => [e.getAttribute("data-prova"), (e.textContent ?? "").replace(/\s+/g, " ").trim()]));
  expect(naPagina.length).toBe(PROVA.ordem.length);
  for (const [chave, textoNaPagina] of naPagina) {
    const f = PROVA.frases[chave as keyof typeof PROVA.frases];
    expect(f, `chave ${chave} não existe em prova.ts`).toBeTruthy();
    expect(textoNaPagina).toBe(f.frase);
  }
  // data e método visíveis; nenhum número de prova fora de [data-prova]
  await expect(page.locator("#numeros")).toContainText(PROVA.data);
  await expect(page.locator("#numeros details summary")).toHaveText(TEXTO.secoes.numeros.nota_titulo);
  const fora = await page.evaluate((numeros) => {
    const clone = document.body.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("[data-prova], details, video, script, style").forEach((e) => e.remove());
    const t = clone.textContent ?? "";
    return numeros.filter((n) => t.includes(n));
  }, Object.values(PROVA.frases).map((f) => f.numero));
  expect(fora).toEqual([]);
});

test("o vídeo só pede o arquivo quando entra na tela", async ({ page }) => {
  const pedidos: string[] = [];
  page.on("request", (r) => { if (r.url().endsWith(".mp4")) pedidos.push(new URL(r.url()).pathname); });
  await abre(page);
  const video = page.locator("#placa video");
  await expect(video).toHaveCount(1);
  expect(await video.getAttribute("src")).toBeNull();
  expect(pedidos.filter((p) => p.includes("placa-v1"))).toEqual([]);
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveAttribute("src", /placa-v1\.mp4$/);
  await expect(video).toHaveJSProperty("muted", true);
  expect(await video.getAttribute("playsinline")).not.toBeNull();
});

test("pelo sem esticar: a fonte do título no canvas mede o mesmo que no DOM", async ({ page }) => {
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
        const dom = g.getBoundingClientRect().width, canvas = ctx.measureText(m[0]).width;
        difs.push(Math.abs(dom - canvas) / dom);
      }
    }
    const monta = document.querySelector("[data-felpudo-monta]")!.getAttribute("data-felpudo-monta")!.split("|")[1];
    return { pior: Math.max(...difs), palavras: difs.length, familia: cs.fontFamily, peso: cs.fontWeight, estica: cs.fontStretch, monta, carregada: document.fonts.check(monta) };
  });
  expect(r.palavras).toBeGreaterThan(2);
  expect(r.pior, JSON.stringify(r)).toBeLessThanOrEqual(0.01);
  expect(r.peso).toBe("800");
  expect(r.estica).toBe("100%");                    // a largura está no arquivo da fonte, não no CSS
  expect(r.monta).toContain(r.familia.split(",")[0].trim().replace(/["']/g, ""));
  expect(r.carregada).toBe(true);
});

test("o pelo liga: canvas por cima do título e texto real por baixo", async ({ page }) => {
  await abre(page);
  await expect(page.locator("canvas.felpudo.aceso").first()).toBeVisible({ timeout: 8000 });
  expect(limpo(await page.locator("h1").textContent())).toBe(topo.titulo);
});

test("os passos da placa vêm do texto e a legenda diz que os dados são de exemplo", async ({ page }) => {
  await abre(page);
  const passos = await page.locator("#placa ol li").allTextContents();
  expect(passos.map(limpo)).toEqual([...placa.itens]);
  await expect(page.locator("#placa")).toContainText(placa.nota);
  await expect(page.locator("#topo")).toContainText(topo.legenda);
});

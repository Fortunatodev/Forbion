import { test, expect, type Page } from "@playwright/test";
import { PROVA } from "../src/constants/prova";
import { TEXTO } from "../src/constants/texto";
import { OFERTA } from "../src/constants/oferta";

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
    [...document.querySelectorAll(".rv")].filter((e) => +getComputedStyle(e).opacity < 1 || getComputedStyle(e).transform !== "none").length);
  expect(escondidos).toBe(0);
  // os 4 passos da placa aparecem acesos e a placa inteira
  await expect(page.locator("#placa ol li")).toHaveCount(S.placa.itens.length);
  await expect(page.locator("#placa [data-placa]")).toHaveAttribute("aria-label", new RegExp(S.placa.placa_exemplo));
  await ctx.close();
});

test("com «reduzir movimento» nada fica escondido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await abre(page);
  const escondidos = await page.evaluate(() =>
    [...document.querySelectorAll(".rv")].filter((e) => +getComputedStyle(e).opacity < 1).length);
  expect(escondidos).toBe(0);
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

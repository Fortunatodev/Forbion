import { test, expect, type Page } from "@playwright/test";
import { PROVA } from "../src/constants/prova";
import { TEXTO } from "../src/constants/texto";
import { OFERTA } from "../src/constants/oferta";

const S = TEXTO.secoes;
const limpo = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();
async function abre(page: Page) { await page.goto("/", { waitUntil: "load" }); }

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
  await expect(page.locator("#numeros details summary")).toHaveText(S.numeros.nota_titulo);
  const fora = await page.evaluate((numeros) => {
    const clone = document.body.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("[data-prova], details, video, script, style").forEach((e) => e.remove());
    const t = clone.textContent ?? "";
    return numeros.filter((n) => t.includes(n));
  }, Object.values(PROVA.frases).map((f) => f.numero));
  expect(fora).toEqual([]);
});

test("a contagem que sobe termina no número medido e o texto do HTML não muda enquanto ela corre", async ({ page }) => {
  await abre(page);
  // anota tudo o que foi desenhado por cima e se o texto real mudou em algum quadro
  await page.evaluate(() => {
    const w = window as unknown as { __conta: { vistos: string[]; mudou: number } };
    w.__conta = { vistos: [], mudou: 0 };
    const real = new Map<Element, string>();
    document.querySelectorAll("#numeros .m-num").forEach((e) => real.set(e, e.textContent ?? ""));
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === "attributes") { const v = (m.target as Element).getAttribute("data-agora"); if (v !== null) w.__conta.vistos.push(v); }
        else w.__conta.mudou++;
      }
      real.forEach((t, e) => { if (e.textContent !== t) w.__conta.mudou++; });
    }).observe(document.querySelector("#numeros")!, { subtree: true, attributes: true, attributeFilter: ["data-agora"], characterData: true, childList: true });
  });
  await page.locator("#numeros .m-orb").scrollIntoViewIfNeeded();
  await page.locator("#numeros .m-registro").scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __conta: { vistos: string[] } }).__conta.vistos.length), { timeout: 5000 }).toBeGreaterThan(10);
  // terminou: nada desenhado por cima, e o que se lê é o número de prova.ts
  await expect.poll(() => page.locator("#numeros .m-num[data-agora]").count(), { timeout: 6000 }).toBe(0);
  const r = await page.evaluate(() => (window as unknown as { __conta: { vistos: string[]; mudou: number } }).__conta);
  expect(r.mudou, "o texto real mudou durante a contagem").toBe(0);
  // o que subiu nunca passou do número medido nem saiu do formato dele
  const maior = PROVA.frases[PROVA.ordem[0] as keyof typeof PROVA.frases].numero;
  const teto = Number(maior.replace(/\D/g, ""));
  const subidos = r.vistos.filter((v) => /^\d[\d.]*$/.test(v)).map((v) => Number(v.replace(/\./g, "")));
  expect(subidos.length, "quadros do número maior").toBeGreaterThan(5);
  expect(Math.max(...subidos)).toBeLessThanOrEqual(teto);
  expect(r.vistos.some((v) => /^R\$\s\d+\smil$/.test(v)), "o valor em reais sobe com «R$» e «mil»").toBe(true);
});

test("com «reduzir movimento» os números não sobem", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await abre(page);
  await page.locator("#numeros .m-registro").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  expect(await page.locator("#numeros [data-agora], #numeros [data-contou]").count()).toBe(0);
});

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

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
    const m = document.querySelector(".m")!;
    return [m.getBoundingClientRect().height, innerHeight, document.querySelector("#planos")!.getBoundingClientRect().top + scrollY];
  });
  expect(alturaMain / janela, "telas da home").toBeLessThanOrEqual(celular ? 11 : 8);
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

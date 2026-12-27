import { test, expect, type Page } from "@playwright/test";
import { PROVA } from "../src/constants/prova";
import { TEXTO } from "../src/constants/texto";
import { OFERTA } from "../src/constants/oferta";

const S = TEXTO.secoes;
const limpo = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();
async function abre(page: Page) { await page.goto("/", { waitUntil: "load" }); }

test("as 9 seções existem na ordem do ADR-008, cada uma com o título do texto aprovado", async ({ page }) => {
  await abre(page);
  const ids = await page.locator(".m > section[id]").evaluateAll((els) => els.map((e) => e.id));
  expect(ids).toEqual([...TEXTO.ordem]);
  expect(limpo(await page.locator("h1").textContent())).toBe(S.topo.titulo);
  await expect(page.locator("h1")).toHaveCount(1);
  for (const id of TEXTO.ordem.filter((i) => i !== "topo")) {
    const h2 = page.locator(`#${id} h2`).first();
    expect(limpo(await h2.textContent()), id).toBe(limpo(S[id].titulo));
  }
});

test("os passos da placa vêm do texto e a legenda diz que os dados são de exemplo", async ({ page }) => {
  await abre(page);
  const passos = await page.locator("#placa ol li").allTextContents();
  expect(passos.map(limpo)).toEqual([...S.placa.itens]);
  await expect(page.locator("#placa")).toContainText(S.placa.nota);
  await expect(page.locator("#topo")).toContainText(S.topo.legenda);
});

test("o dia na loja: 4 momentos com título, texto e gravação", async ({ page }) => {
  await abre(page);
  const titulos = await page.locator("#dia [data-momento] h3").allTextContents();
  expect(titulos.map(limpo)).toEqual(S.dia.itens.map((i) => i.titulo));
  await expect(page.locator("#dia [data-momento] video")).toHaveCount(S.dia.itens.length);
  await expect(page.locator("#dia")).toContainText(S.dia.nota);
});

test("depois de assinar: os passos, na ordem, e o WhatsApp à vista", async ({ page }) => {
  await abre(page);
  expect((await page.locator("#depois ol [data-passo-texto]").allTextContents()).map(limpo)).toEqual([...S.depois.itens]);
  await expect(page.locator("#depois")).toContainText(S.depois.nota);
});

test("quem está por trás: endereço, contato e os dois links legais; razão social e CNPJ ficam nos documentos", async ({ page }) => {
  await abre(page);
  const q = page.locator("#quem");
  for (const dado of [OFERTA.empresa.email, OFERTA.empresa.endereco, OFERTA.whatsapp.visivel]) await expect(q).toContainText(dado);
  await expect(q.locator('a[href="/terms"]')).toHaveCount(1);
  await expect(q.locator('a[href="/privacy"]')).toHaveCount(1);
  await expect(q.locator("li")).toHaveCount(S.quem.itens.length);
  await expect(q.locator("li svg")).toHaveCount(S.quem.itens.length);
  // o HTML inteiro da home, com metadados e dados estruturados
  const home = await page.content();
  expect(home).not.toMatch(/fortuna company/i);
  expect(home).not.toContain(OFERTA.empresa.cnpj);
  for (const doc of ["/terms", "/privacy"]) {
    await page.goto(doc);
    const txt = await page.locator("main").innerText();
    expect(txt).toContain(OFERTA.empresa.razao);
    expect(txt).toContain(OFERTA.empresa.cnpj);
  }
});

test("perguntas: todas no HTML, com a resposta, e os dados estruturados batem com elas", async ({ page }) => {
  await abre(page);
  const perguntas = await page.locator("#perguntas details summary").allTextContents();
  expect(perguntas.map(limpo)).toEqual(S.perguntas.itens.map((i) => i.pergunta));
  const respostas = await page.locator("#perguntas details .m-resposta").evaluateAll((els) => els.map((e) => (e.textContent ?? "").replace(/\s+/g, " ").trim()));
  expect(respostas).toEqual(S.perguntas.itens.map((i) => i.resposta));
  const ld = await page.locator('#perguntas script[type="application/ld+json"]').textContent();
  const faq = JSON.parse(ld!);
  expect(faq["@type"]).toBe("FAQPage");
  expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(S.perguntas.itens.map((i) => i.pergunta));
});

test("as âncoras do menu e dos botões internos levam a seções que existem", async ({ page }) => {
  await abre(page);
  const ancoras = await page.locator('a[href^="#"], a[href^="/#"]').evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute("href")!.replace(/^\//, "")))]);
  expect(ancoras.length).toBeGreaterThan(0);
  for (const a of ancoras) if (a.length > 1) expect(await page.locator(a).count(), a).toBe(1);
});

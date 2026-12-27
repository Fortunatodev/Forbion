import { test, expect, type Page } from "@playwright/test";
import { PROVA } from "../src/constants/prova";
import { TEXTO } from "../src/constants/texto";
import { OFERTA } from "../src/constants/oferta";

const S = TEXTO.secoes;
const limpo = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();
async function abre(page: Page) { await page.goto("/", { waitUntil: "load" }); }

const CAKTO = [OFERTA.essencial.link, OFERTA.pro.link];

test("preço e «Assinar» cabem na primeira tela", async ({ page }) => {
  await abre(page);
  const V = page.viewportSize()!.height;
  for (const alvo of ["[data-teste=preco-topo]", "[data-teste=assinar-topo]"]) {
    const c = await page.locator(alvo).boundingBox();
    expect(c, alvo).not.toBeNull();
    expect(c!.y, alvo).toBeGreaterThanOrEqual(0);
    expect(c!.y + c!.height, alvo).toBeLessThanOrEqual(V);
  }
  expect(limpo(await page.locator("[data-teste=preco-topo]").textContent())).toBe(limpo(S.topo.preco));
  // o valor é o destaque do preço: sai em negrito, sozinho (se a frase mudar e o corte falhar, o negrito some)
  expect(limpo(await page.locator("[data-teste=preco-topo] b").textContent())).toBe(`R$ ${OFERTA.essencial.preco}`);
  expect(limpo(await page.locator("[data-teste=assinar-topo]").textContent())).toBe("Assinar");
  await expect(page.locator("[data-teste=assinar-topo]")).toHaveAttribute("href", "#planos");
  await expect(page.locator("[data-teste=whats-topo]")).toHaveAttribute("href", new RegExp(`wa\\.me/${OFERTA.whatsapp.digitos}`));
});

test("todo link de pagamento é um dos dois checkouts conferidos, e os dois aparecem", async ({ page }) => {
  await abre(page);
  const links = await page.locator('a[href*="cakto"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
  expect(links.length).toBeGreaterThanOrEqual(2);
  for (const l of links) expect(CAKTO, l).toContain(l);
  for (const c of CAKTO) expect(links, c).toContain(c);
});

test("cartões de plano: nome, preço e botão de cada plano vêm do texto e apontam para o checkout certo", async ({ page }) => {
  await abre(page);
  const cartoes = page.locator("#planos [data-plano]");
  await expect(cartoes).toHaveCount(2);
  for (const [i, plano] of S.planos.planos.entries()) {
    const c = cartoes.nth(i);
    expect(limpo(await c.locator(".m-nome-plano").textContent())).toBe(plano.nome);
    expect(limpo(await c.locator("[data-preco]").textContent())).toBe(limpo(`${plano.preco} ${plano.periodo}`));
    const b = c.locator("a.m-assinar");
    expect(limpo(await b.textContent())).toBe(plano.botao.rotulo);
    await expect(b).toHaveAttribute("href", plano.botao.destino);
    expect((await c.locator("li").allTextContents()).map(limpo)).toEqual([...plano.itens]);
  }
  expect(S.planos.planos[0].botao.destino).toBe(OFERTA.essencial.link);
  expect(S.planos.planos[1].botao.destino).toBe(OFERTA.pro.link);
  expect(limpo(S.planos.planos[0].preco)).toBe(`R$ ${OFERTA.essencial.preco}`);
  expect(limpo(S.planos.planos[1].preco)).toBe(`R$ ${OFERTA.pro.preco}`);
});

test("todo «Assinar» da página leva a #planos ou a um checkout; nenhum promete o que não existe", async ({ page }) => {
  await abre(page);
  const botoes = await page.locator("a").evaluateAll((els) => els.filter((e) => /assinar/i.test(e.textContent ?? "")).map((e) => [(e.textContent ?? "").trim(), e.getAttribute("href")]));
  expect(botoes.length).toBeGreaterThanOrEqual(5);
  for (const [rotulo, href] of botoes) expect(["#planos", "/#planos", ...CAKTO], `${rotulo} → ${href}`).toContain(href);
  // o teste por pedido (27/12) pode dizer «grátis» na faixa dele e na resposta dele; em nenhum outro lugar
  const faixa = (await page.locator("#teste").innerText()).toLowerCase();
  const inteiro = (await page.locator("body").innerText()).toLowerCase();
  expect(inteiro.split(faixa).length, "a faixa do teste aparece uma vez").toBe(2);
  const texto = inteiro.replace(faixa, " ");
  for (const proibido of ["grátis", "gratuito", "anual", "escane", "premium", "nota fiscal", "movimentad", "em breve", "—"]) expect(texto.includes(proibido), proibido).toBe(false);
});

test("todo botão de pagamento diz o plano e leva ao checkout desse plano, do topo ao fecho", async ({ page }) => {
  await abre(page);
  const botoes = await page.locator('a[href*="cakto"]').evaluateAll((els) => els.map((e) => ({ rotulo: (e.textContent ?? "").replace(/\s+/g, " ").trim(), href: e.getAttribute("href")!, onde: e.closest("section")?.id ?? "fora" })));
  expect(botoes.some((b) => b.onde === "fecho"), "o fecho tem botão de pagamento").toBe(true);
  for (const b of botoes) {
    const essencial = /essencial/i.test(b.rotulo), pro = /\bpro\b/i.test(b.rotulo);
    expect(essencial !== pro, `«${b.rotulo}» em #${b.onde} precisa dizer um plano, e só um`).toBe(true);
    expect(b.href, `«${b.rotulo}» em #${b.onde}`).toBe(essencial ? OFERTA.essencial.link : OFERTA.pro.link);
  }
});

test("o WhatsApp é sempre o número de vendas conferido", async ({ page }) => {
  await abre(page);
  const zaps = await page.locator('a[href*="wa.me"], a[href*="whatsapp.com"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
  expect(zaps.length).toBeGreaterThanOrEqual(3);
  for (const z of zaps) expect(z).toContain(`wa.me/${OFERTA.whatsapp.digitos}`);
});

test("o preço que o buscador lê nos dados estruturados é o do checkout", async ({ page }) => {
  await abre(page);
  const blocos = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((e) => e.textContent ?? ""));
  const ofertas = blocos.flatMap((b) => (JSON.parse(b)["@graph"] ?? [JSON.parse(b)])).flatMap((n: { offers?: { name: string; price: string }[] }) => n.offers ?? []);
  const precos = Object.fromEntries(ofertas.map((o) => [o.name, Number(o.price)]));
  expect(precos).toEqual({ "Plano Essencial": OFERTA.essencial.preco, "Plano Pro": OFERTA.pro.preco });
});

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
  // a camada do carro sujo (que uma faixa de luz limpa) não entra: fica a foto limpa
  expect(await page.evaluate(() => getComputedStyle(document.querySelector(".m-suja")!).display)).toBe("none");
});

test("títulos na letra larga, em caixa baixa e em dois tons, com acento e perna dentro da máscara", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });   // sem a entrada: as palavras já estão no lugar
  await abre(page);
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const ctx = document.createElement("canvas").getContext("2d")!;
    const titulos = [...document.querySelectorAll<HTMLElement>("h1.m-tit, h2.m-tit")];
    const cs = titulos.map((t) => getComputedStyle(t));
    const palavras = [...document.querySelectorAll<HTMLElement>("h1.m-tit .pv > span, h2.m-tit .pv > span")];
    return {
      familias: [...new Set(cs.map((c) => c.fontFamily.split(",")[0].replace(/["']/g, "").trim()))],
      caixas: [...new Set(cs.map((c) => c.textTransform))],
      pesos: [...new Set(cs.map((c) => c.fontWeight))],
      aperto: Math.max(...cs.map((c) => parseFloat(c.letterSpacing) / parseFloat(c.fontSize))),
      carregada: document.fonts.check(`600 40px ${cs[0].fontFamily.split(",")[0]}`),
      // nenhum degradê recortado na letra: a cor é chapada
      pintura: [...new Set(palavras.map((s) => getComputedStyle(s).backgroundImage))],
      tons: titulos.map((t) => {
        const a = t.querySelector<HTMLElement>(":scope > .pv > span"), b = t.querySelector<HTMLElement>(".m-t2 .pv > span");
        return { titulo: t.textContent, primeiro: a ? getComputedStyle(a).color : "", segundo: b ? getComputedStyle(b).color : "" };
      }),
      tinta: palavras.map((s) => {
        const c = getComputedStyle(s);
        ctx.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;
        (ctx as unknown as { letterSpacing: string }).letterSpacing = c.letterSpacing === "normal" ? "0px" : c.letterSpacing;
        const m = ctx.measureText(s.textContent ?? "");
        const g = document.createRange(); g.selectNodeContents(s);
        const caixa = g.getBoundingClientRect(), base = caixa.top + m.fontBoundingBoxAscent;
        const mascara = s.parentElement!.getBoundingClientRect();
        // quanto da tinta fica fora da máscara, em cima (acento), embaixo (perna do g, do ç) e à direita (última letra)
        return { palavra: s.textContent, cima: mascara.top - (base - m.actualBoundingBoxAscent), baixo: (base + m.actualBoundingBoxDescent) - mascara.bottom,
          direita: (caixa.left + m.actualBoundingBoxRight) - mascara.right };
      }),
    };
  });
  expect(r.familias).toEqual(["archivoTitulo"]);
  expect(r.caixas).toEqual(["none"]);
  expect(r.pesos).toEqual(["600"]);
  expect(r.aperto, "letras apertadas (em)").toBeLessThanOrEqual(-0.03);
  expect(r.carregada).toBe(true);
  expect(r.pintura).toEqual(["none"]);
  // todo título de seção tem os dois tons, e os dois são diferentes
  expect(r.tons.length).toBeGreaterThanOrEqual(8);
  for (const t of r.tons) {
    expect(t.primeiro, `primeiro tom de «${t.titulo}»`).toBe("rgb(244, 244, 241)");
    // no topo a letra fica sobre a luz e o segundo tom leva mais branco
    expect(t.segundo, `segundo tom de «${t.titulo}»`).toBe(t.titulo === S.topo.titulo ? "rgba(255, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.58)");
  }
  expect(r.tinta.length, "palavras medidas").toBeGreaterThan(30);
  expect(r.tinta.filter((t) => /[áéêíóúâôãõç]/i.test(t.palavra ?? "")).length, "palavras com acento ou cedilha").toBeGreaterThanOrEqual(4);
  expect(r.tinta.filter((t) => /[gjpqyç]/.test(t.palavra ?? "")).length, "palavras com perna").toBeGreaterThanOrEqual(6);
  for (const t of r.tinta) {
    expect(t.cima, `acento cortado: ${JSON.stringify(t)}`).toBeLessThanOrEqual(0.5);
    expect(t.baixo, `perna cortada: ${JSON.stringify(t)}`).toBeLessThanOrEqual(0.5);
    expect(t.direita, `última letra cortada: ${JSON.stringify(t)}`).toBeLessThanOrEqual(0.5);
  }
});

test("o trecho no segundo tom é o que o texto manda, em todas as seções", async ({ page }) => {
  await abre(page);
  expect(limpo(await page.locator("h1").textContent())).toBe(S.topo.titulo);
  const pares: [string, string][] = [["#topo h1", S.topo.titulo_destaque], ["#placa h2", S.placa.titulo_destaque], ["#numeros h2", S.numeros.titulo_destaque],
    ["#dia h2", S.dia.titulo_destaque], ["#planos h2", S.planos.titulo_destaque], ["#depois h2", S.depois.titulo_destaque],
    ["#quem h2", S.quem.titulo_destaque], ["#perguntas h2", S.perguntas.titulo_destaque], ["#fecho h2", S.fecho.titulo_destaque]];
  for (const [onde, trecho] of pares) {
    const igual = (t: string) => limpo(t).replace(/\u00a0/g, " ");
    expect(igual(await page.locator(`${onde} .m-t2`).textContent() ?? ""), onde).toBe(igual(trecho));
    // o segundo tom fecha a frase; no fecho ele abre, para o preço sair no branco
    if (onde === "#fecho h2") { expect(igual(await page.locator(onde).textContent() ?? "").startsWith(igual(trecho))).toBe(true); continue; }
    expect(igual(await page.locator(onde).first().textContent() ?? "").endsWith(igual(trecho)), `${onde} termina no segundo tom`).toBe(true);
  }
});

test("os fios ficam só no nome dos planos: nenhum desenho por cima de título", async ({ page }) => {
  const pedidos: string[] = [];
  page.on("request", (q) => pedidos.push(new URL(q.url()).pathname));
  await abre(page);
  await page.locator("#planos [data-plano]").first().scrollIntoViewIfNeeded();
  await expect(page.locator("#planos canvas.felpudo.aceso").first()).toBeVisible({ timeout: 8000 });
  expect(pedidos.filter((u) => u.includes("felpudo")).length, "script dos fios pedido").toBe(1);
  const r = await page.evaluate(() => {
    const todos = [...document.querySelectorAll("canvas.felpudo")];
    return { fora: todos.filter((c) => !c.closest("#planos [data-plano]")).length,
      porPlano: [...document.querySelectorAll("#planos [data-plano]")].map((p) => p.querySelectorAll("canvas.felpudo.aceso").length),
      emTitulo: document.querySelectorAll("h1 canvas, h2 canvas, h1 [data-felpudo], h2 [data-felpudo], h1.m-pelo, h2.m-pelo").length };
  });
  expect(r.fora).toBe(0);
  expect(r.emTitulo).toBe(0);
  expect(r.porPlano.length).toBe(S.planos.planos.length);
  for (const n of r.porPlano) expect(n, "desenhos acesos em cada plano").toBeGreaterThanOrEqual(1);
  // o texto real continua por baixo do desenho
  const nomes = await page.locator("#planos .m-nome-plano").allTextContents();
  expect(nomes.map(limpo)).toEqual(S.planos.planos.map((p) => p.nome));
});

test("fios sem esticar: a letra do nome do plano no desenho mede o mesmo que na página", async ({ page }) => {
  await abre(page);
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const ctx = document.createElement("canvas").getContext("2d")!;
    const monta = document.querySelector("#planos [data-felpudo-monta]")!.getAttribute("data-felpudo-monta")!.split("|")[1];
    const nomes = [...document.querySelectorAll<HTMLElement>("#planos .m-nome-plano")].map((n) => {
      const cs = getComputedStyle(n.querySelector("span")!);   // a letra como ela aparece: a do trecho de dentro
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      (ctx as unknown as { letterSpacing: string }).letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
      const g = document.createRange(); g.selectNodeContents(n.querySelector("span")!);
      const dom = g.getBoundingClientRect().width, canvas = ctx.measureText(n.textContent ?? "").width;
      // o último espaço entre letras conta na medida do canvas e não na caixa do DOM: desconta
      const ls = cs.letterSpacing === "normal" ? 0 : parseFloat(cs.letterSpacing);
      return { nome: n.textContent, dif: Math.abs(dom - (canvas - ls)) / dom, peso: cs.fontWeight, estica: cs.fontStretch, familia: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), caixa: cs.textTransform };
    });
    return { nomes, monta, carregada: document.fonts.check(monta) };
  });
  expect(r.nomes.length).toBe(S.planos.planos.length);
  for (const n of r.nomes) {
    expect(n.dif, JSON.stringify(n)).toBeLessThanOrEqual(0.02);
    expect(n.peso).toBe("800");
    expect(n.estica).toBe("100%");                  // a largura está no arquivo da fonte, não no CSS
    expect(n.caixa).toBe("none");
    expect(r.monta).toContain(n.familia);
  }
  expect(r.monta.startsWith("800 ")).toBe(true);    // o desenho usa o mesmo peso da página
  expect(r.carregada).toBe(true);
});

test("sem JavaScript: planos, perguntas e dados da empresa estão no HTML", async ({ browser }, info) => {
  const ctx = await browser.newContext({ ...info.project.use, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator(`#planos a[href="${OFERTA.essencial.link}"]`)).toBeVisible();
  await expect(page.locator(`#planos a[href="${OFERTA.pro.link}"]`)).toBeVisible();
  await expect(page.locator("#perguntas details")).toHaveCount(S.perguntas.itens.length);
  await expect(page.locator("#quem")).toContainText(OFERTA.empresa.email);
  await ctx.close();
});

test("os fios acompanham o nome do plano quando a janela muda de tamanho", async ({ page }, info) => {
  test.skip(info.project.name !== "computador", "medida feita uma vez, mudando a janela");
  await page.setViewportSize({ width: 1430, height: 900 });
  await page.goto("/", { waitUntil: "load" });
  await page.locator("#planos [data-plano]").first().scrollIntoViewIfNeeded();
  await expect(page.locator("#planos canvas.felpudo.aceso").first()).toBeVisible({ timeout: 8000 });
  const medida = () => page.evaluate(() => {
    const n = document.querySelector("#planos .m-nome-plano span")!.getBoundingClientRect();
    const c = document.querySelector("#planos canvas.felpudo")!.getBoundingClientRect();
    return { nome: n.height, desenho: c.height, sobra: c.bottom - n.bottom, lado: Math.abs(c.left - n.left) };
  });
  const antes = await medida();
  await page.setViewportSize({ width: 800, height: 900 });
  // a letra encolhe; o desenho tem de encolher junto e continuar em volta do nome
  await expect.poll(async () => (await medida()).nome).toBeLessThan(antes.nome - 8);
  await expect.poll(async () => (await medida()).desenho, { timeout: 5000 }).toBeLessThan(antes.desenho - 8);
  const depois = await medida();
  expect(depois.sobra, "folga do desenho abaixo do nome").toBeLessThan(antes.sobra + 4);
  expect(depois.sobra).toBeGreaterThan(0);
  expect(depois.lado, "desenho alinhado ao nome").toBeLessThan(60);
});

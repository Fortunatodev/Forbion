import { test, expect, type Page } from "@playwright/test";
import { PROVA } from "../src/constants/prova";
import { TEXTO } from "../src/constants/texto";
import { OFERTA } from "../src/constants/oferta";

const S = TEXTO.secoes;
const limpo = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();
async function abre(page: Page) { await page.goto("/", { waitUntil: "load" }); }

test("o vídeo só pede o arquivo quando entra na tela", async ({ page }) => {
  const pedidos: string[] = [];
  page.on("request", (r) => { if (r.url().endsWith(".mp4")) pedidos.push(new URL(r.url()).pathname); });
  await abre(page);
  const video = page.locator("#placa video");
  await expect(video).toHaveCount(1);
  expect(await video.getAttribute("src")).toBeNull();
  expect(pedidos.filter((p) => p.includes("placa-v2"))).toEqual([]);
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveAttribute("src", /placa-v2\.mp4$/);
  await expect(video).toHaveJSProperty("muted", true);
  expect(await video.getAttribute("playsinline")).not.toBeNull();
});

test("nenhum vídeo tem áudio nem autoplay no HTML, e todo vídeo tem um botão de tocar e pausar que se vê e se alcança", async ({ page }) => {
  await abre(page);
  const videos = page.locator(".m video");
  expect(await videos.count()).toBe(7);                // início, placa, 4 do dia, quem sumiu
  const botoes = page.locator(".m [data-video-botao]");
  await expect(botoes).toHaveCount(7);
  for (let i = 0; i < 7; i++) {
    const b = botoes.nth(i);
    // no meio da tela, longe do menu e da barra fixa (que são fixos e cobririam a borda)
    await b.evaluate((el) => el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }));
    // a medida é do botão parado: espera a entrada do bloco terminar (com a máquina cheia ela começa atrasada)
    await expect.poll(() => b.evaluate((el) => { const c = el.closest(".rv"); return !c || (c.classList.contains("visto") && c.getAnimations().length === 0); })).toBe(true);
    await expect(b, `botão do vídeo ${i + 1}`).toBeVisible();
    // «visível» não basta: o botão pode estar atrás de um corte. O ponto do meio tem de ser o próprio botão.
    const alcanca = await b.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const alvo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      let o = 1;
      for (let e: Element | null = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity);
      return { quem: alvo ? `${alvo.tagName}.${alvo.className}` : "nada", ponto: [r.left, r.top, innerHeight], noPonto: !!alvo && (alvo === el || el.contains(alvo)), opacidade: o, altura: (el as HTMLElement).offsetHeight };   // altura de layout: a entrada do bloco usa escala
    });
    expect(alcanca.noPonto, `botão do vídeo ${i + 1} no ponto do meio (${alcanca.quem} em ${alcanca.ponto})`).toBe(true);
    expect(alcanca.altura, `altura do botão ${i + 1}`).toBeGreaterThanOrEqual(44);
  }
  // o nome de cada botão diz qual vídeo ele toca
  const nomes = await botoes.evaluateAll((els) => els.map((e) => e.getAttribute("aria-label") ?? ""));
  expect(new Set(nomes).size).toBe(7);
  const html = await (await page.request.get("/")).text();
  expect(/<video[^>]*\sautoplay/i.test(html)).toBe(false);
  expect(/<video[^>]*\ssrc=/i.test(html)).toBe(false);     // o HTML do servidor não pede nenhum MP4
});

test("no dia na loja toca uma gravação de cada vez, e ela anda", async ({ page }, info) => {
  test.skip(info.project.name !== "computador", "no celular só cabe uma na tela");
  await abre(page);
  await page.locator("#dia [data-momento]").first().scrollIntoViewIfNeeded();
  const tocando = () => page.evaluate(() => [...document.querySelectorAll<HTMLVideoElement>("#dia video")].filter((v) => !v.paused && !v.ended).length);
  // exatamente uma: zero (nenhum vídeo toca) também é defeito
  await expect.poll(tocando, { timeout: 8000 }).toBe(1);
  const tempo = () => page.evaluate(() => [...document.querySelectorAll<HTMLVideoElement>("#dia video")].find((v) => !v.paused && !v.ended)?.currentTime ?? -1);
  const t0 = await tempo();
  await expect.poll(tempo, { timeout: 5000 }).toBeGreaterThan(Math.max(t0, 0) + 0.3);
  expect(await tocando()).toBeLessThanOrEqual(1);
});

test("o vídeo do topo pausa pelo botão e fica pausado", async ({ page }) => {
  await abre(page);
  const video = page.locator("#topo video");
  const botao = page.locator("#topo [data-video-botao]");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused), { timeout: 8000 }).toBe(true);
  await botao.click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.waitForTimeout(600);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

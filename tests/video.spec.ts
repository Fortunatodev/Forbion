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
  expect(pedidos.filter((p) => p.includes("placa-v1"))).toEqual([]);
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveAttribute("src", /placa-v1\.mp4$/);
  await expect(video).toHaveJSProperty("muted", true);
  expect(await video.getAttribute("playsinline")).not.toBeNull();
});

test("nenhum vídeo tem áudio, autoplay no HTML nem controle escondido: todo vídeo tem um botão de tocar e pausar", async ({ page }) => {
  await abre(page);
  const videos = page.locator(".m video");
  const n = await videos.count();
  expect(n).toBe(7);                                   // início, placa, 4 do dia, quem sumiu
  const semBotao = await page.evaluate(() => [...document.querySelectorAll(".m video")].filter((v) => !v.closest(".m-aparelho")?.querySelector("button.m-video-botao")).length);
  expect(semBotao).toBe(0);
  const html = await (await page.request.get("/")).text();
  expect(/<video[^>]*\sautoplay/i.test(html)).toBe(false);
  expect(/<video[^>]*\ssrc=/i.test(html)).toBe(false);     // o HTML do servidor não pede nenhum MP4
});

test("no dia na loja toca uma gravação de cada vez", async ({ page }, info) => {
  test.skip(info.project.name !== "computador", "no celular só cabe uma na tela");
  await abre(page);
  await page.locator("#dia [data-momento]").first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500);
  const tocando = await page.evaluate(() => [...document.querySelectorAll("#dia video")].filter((v) => !(v as HTMLVideoElement).paused).length);
  expect(tocando).toBeLessThanOrEqual(1);
});

import { test, expect, type Page } from "@playwright/test";

/** Defeitos que a revisão da terceira rodada achou no olho e que nenhum teste pegava. Cada um foi provado com o defeito de volta. */
async function abre(page: Page) { await page.goto("/", { waitUntil: "load" }); }

test("número e botão ficam dentro do próprio cartão, do celular pequeno ao tablete", async ({ page }, info) => {
  test.skip(info.project.name !== "computador", "medida feita uma vez, mudando a janela");
  for (const largura of [320, 375, 600, 768, 820, 900, 1024, 1440]) {
    await page.setViewportSize({ width: largura, height: 900 });
    await abre(page);
    const fora = await page.evaluate(() => {
      const erros: string[] = [];
      document.querySelectorAll("#numeros .m-num").forEach((n) => {
        const faixa = document.createRange(); faixa.selectNodeContents(n);
        const sobra = faixa.getBoundingClientRect().right - n.closest("article, li")!.getBoundingClientRect().right + 4;
        if (sobra > 0) erros.push(`número ${n.textContent} passa ${Math.round(sobra)} px`);
      });
      document.querySelectorAll<HTMLElement>("#fecho .m-assinar, #planos .m-assinar, #topo .m-assinar").forEach((b) => {
        const caixa = b.getBoundingClientRect(), seta = b.querySelector(".m-seta")!.getBoundingClientRect();
        if (seta.right > caixa.right || b.scrollWidth > b.clientWidth + 1) erros.push(`botão ${b.textContent}: a seta ou o texto sai`);
      });
      return erros;
    });
    expect(fora, `${largura}px`).toEqual([]);
  }
});

test("a fila do dia não rola na vertical e só é parada do teclado quando rola para o lado", async ({ page }, info) => {
  await abre(page);
  const m = await page.locator("[data-trilho]").evaluate((t) => ({ sobra: getComputedStyle(t).overflowY === "visible" ? 0 : t.scrollHeight - t.clientHeight,   // sem corte não há o que rolar
    lado: t.scrollWidth - t.clientWidth }));
  expect(m.sobra).toBeLessThanOrEqual(0);
  const parada = () => page.locator("[data-trilho]").getAttribute("tabindex");   // o script ajusta depois da carga
  if (info.project.name === "celular") { expect(m.lado).toBeGreaterThan(50); await expect.poll(parada).toBe("0"); }
  else { expect(m.lado).toBeLessThanOrEqual(1); await expect.poll(parada).toBeNull(); }
});

test("a luz que corre a borda cobre a diagonal da caixa", async ({ page }) => {
  await abre(page);
  const r = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>(".m-facho")].filter((f) => f.offsetWidth).map((f) => ({
    raio: parseFloat(getComputedStyle(f, "::before").width) / 2, meia: Math.hypot(f.offsetWidth, f.offsetHeight) / 2 })));
  expect(r.length).toBeGreaterThanOrEqual(3);
  for (const f of r) expect(f.raio).toBeGreaterThanOrEqual(f.meia);
});

test("o botão de pausar do topo não fica sob nenhuma máscara", async ({ page }) => {
  await abre(page);
  const mascara = await page.locator("#topo [data-video-botao]").evaluate((b) => {
    for (let e: Element | null = b; e && e.id !== "topo"; e = e.parentElement) if (getComputedStyle(e).maskImage !== "none") return e.className;
    return null;
  });
  expect(mascara).toBeNull();
});

test("o menu do celular fecha ao tocar fora dele", async ({ page }, info) => {
  test.skip(info.project.name !== "celular", "o menu que abre é só do celular");
  await abre(page);
  await page.locator(".m-menu > summary").click();
  await expect(page.locator(".m-menu-painel")).toBeVisible();
  await page.mouse.click(195, 800);
  await expect(page.locator(".m-menu-painel")).toBeHidden();
});

test("a divisória da vistoria anda com o teclado e com o ponteiro", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await abre(page);
  const controle = page.getByRole("slider");
  const corte = () => page.locator(".m-comparador").evaluate((e) => parseFloat(getComputedStyle(e).getPropertyValue("--p")));
  await controle.scrollIntoViewIfNeeded();
  expect(await corte()).toBe(50);
  await controle.focus();
  await page.keyboard.press("ArrowLeft");
  await expect.poll(corte).toBe(49);
  const c = (await controle.boundingBox())!;
  await page.mouse.click(c.x + c.width * 0.8, c.y + c.height / 2);
  await expect.poll(corte).toBeGreaterThan(70);
});

test("rolar a página com o dedo sobre a vistoria não mexe na divisória; arrastar para o lado mexe", async ({ page, context }, info) => {
  test.skip(info.project.name !== "celular", "gesto de toque");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await abre(page);
  const caixa = page.locator(".m-comparador");
  const corte = () => caixa.evaluate((e) => parseFloat(getComputedStyle(e).getPropertyValue("--p")));
  await caixa.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  const cdp = await context.newCDPSession(page);
  const arrasta = async (dx: number, dy: number) => {
    const c = (await caixa.boundingBox())!, x = c.x + c.width * 0.75, y = c.y + c.height * 0.6;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 12; i++) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + (dx * i) / 12, y: y + (dy * i) / 12 }] });
      await page.waitForTimeout(16);
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await page.waitForTimeout(300);
  };
  const antes = await page.evaluate(() => scrollY);
  await arrasta(8, -140);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(antes + 60);   // a página rolou mesmo
  expect(await corte()).toBe(50);
  await arrasta(-160, 4);
  expect(await corte()).toBeLessThan(45);
});

test("no computador a fila do dia começa pelo primeiro vídeo", async ({ page }, info) => {
  test.skip(info.project.name !== "computador", "no celular a fila mostra um por vez");
  await abre(page);
  await page.locator("[data-trilho]").evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  const tocando = () => page.$$eval('video[data-fila="dia"]', (v) => v.map((x) => !(x as HTMLVideoElement).paused).indexOf(true));
  await expect.poll(tocando, { timeout: 8000 }).toBe(0);
});

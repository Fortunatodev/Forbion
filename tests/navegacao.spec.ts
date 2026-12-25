import { test, expect, type Page } from "@playwright/test";

// Toda a bateria abria a home por carga completa. Estes testes chegam nela por navegação interna
// (link do Next e botão voltar), que é como o visitante de verdade anda pelo site.

/** Opacidade somada do elemento e dos pais: o bloco pode estar no DOM, «visível» para o Playwright, e transparente. */
async function opaco(page: Page, seletor: string) {
  return page.locator(seletor).first().evaluate((el) => {
    let o = 1;
    for (let e: Element | null = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity);
    return o;
  });
}

async function planosAparecem(page: Page) {
  await page.locator("#planos [data-plano]").first().scrollIntoViewIfNeeded();
  await expect.poll(() => opaco(page, "#planos [data-plano]"), { timeout: 5000 }).toBeGreaterThan(0.95);
  await page.locator("#perguntas").scrollIntoViewIfNeeded();
  await expect.poll(() => opaco(page, "#perguntas h2"), { timeout: 5000 }).toBeGreaterThan(0.95);
}

test("home → Termos → voltar: a página continua aparecendo inteira", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  await page.locator("footer a[href='/terms']").first().click();
  await expect(page).toHaveURL(/\/terms$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await planosAparecem(page);
});

test("blog → «Planos» no menu: cai nos planos e eles aparecem", async ({ page }, info) => {
  await page.goto("/blog", { waitUntil: "load" });
  if (info.project.name === "celular") await page.locator("[data-nav] details > summary").click();
  await page.locator("[data-nav] a[href='/#planos']:visible").first().click();
  await expect(page).toHaveURL(/\/#planos$/);
  await planosAparecem(page);
});

test("home aberta primeiro, depois blog e volta pelo menu: nada fica escondido", async ({ page }, info) => {
  await page.goto("/", { waitUntil: "load" });
  await page.locator("footer a[href='/blog']").first().click();
  await expect(page).toHaveURL(/\/blog$/);
  if (info.project.name === "celular") await page.locator("[data-nav] details > summary").click();
  await page.locator("[data-nav] a[href='/#planos']:visible").first().click();
  await expect(page).toHaveURL(/\/#planos$/);
  await planosAparecem(page);
});

test("quem chega à home vindo do blog também recebe a barra fixa de compra", async ({ page }, info) => {
  test.skip(info.project.name !== "celular", "a barra fixa é só do celular");
  await page.goto("/blog", { waitUntil: "load" });
  await page.locator("[data-nav] a[href='/']").first().click();
  await expect(page).toHaveURL(/\/$/);
  const barra = page.locator("[data-barra]");
  await expect(barra).toHaveCount(1);
  await page.locator("#numeros").scrollIntoViewIfNeeded();
  await expect(barra).toBeInViewport();
  await expect(barra).toHaveClass(/m-barra-on/);
});

test("fora da home ninguém fica com a classe que esconde blocos", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  await page.locator("footer a[href='/terms']").first().click();
  await expect(page).toHaveURL(/\/terms$/);
  await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains("js-ok"))).toBe(false);
});

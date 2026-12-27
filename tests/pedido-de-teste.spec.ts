import { test, expect, type Page } from "@playwright/test";
import { TEXTO } from "../src/constants/texto";

// O pedido de teste: dois campos abaixo dos planos. A API é sempre simulada aqui; nenhum teste fala com a produção.
const T = TEXTO.secoes.planos.teste;
const ROTA = "**/api/public/pedido-de-teste";
const abre = async (page: Page) => {
  await page.goto("/");
  await page.locator("#teste").scrollIntoViewIfNeeded();
  await expect(page.locator("#teste form")).toHaveAttribute("data-pronto", "1");
};
const preenche = async (page: Page, estetica: string, email: string) => {
  await page.getByLabel(T.campo_estetica).fill(estetica);
  await page.getByLabel(T.campo_email).fill(email);
};

test("pedido de teste: envia nome e e-mail uma vez só e mostra que foi recebido", async ({ page }) => {
  const corpos: unknown[] = [];
  await page.route(ROTA, async (r) => {
    corpos.push(r.request().postDataJSON());
    await new Promise((ok) => setTimeout(ok, 300));
    await r.fulfill({ status: 202, json: { ok: true }, headers: { "access-control-allow-origin": "*" } });
  });
  await abre(page);
  await preenche(page, "Brilho Car", "dono@gmail.com");
  await page.getByRole("button", { name: T.enviar }).dblclick();
  await expect(page.locator("#teste [role=status]")).toContainText(T.ok_titulo);
  await expect(page.locator("#teste [role=status]")).toContainText("o acesso chega em dono@gmail.com.");
  await expect(page.locator("#teste [role=status]")).toBeFocused();
  expect(corpos).toEqual([{ estetica: "Brilho Car", email: "dono@gmail.com", site: "" }]);
});

test("pedido de teste: campo errado avisa no próprio campo e não envia", async ({ page }) => {
  let chamadas = 0;
  await page.route(ROTA, (r) => { chamadas++; return r.abort(); });
  await abre(page);
  await page.getByRole("button", { name: T.enviar }).click();
  await expect(page.getByText(T.erro_estetica)).toBeVisible();
  await expect(page.getByLabel(T.campo_estetica)).toBeFocused();
  await preenche(page, "Brilho Car", "dono@gmail");
  await page.getByRole("button", { name: T.enviar }).click();
  await expect(page.getByLabel(T.campo_email)).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel(T.campo_email)).toHaveAccessibleDescription(T.erro_email);
  expect(chamadas).toBe(0);
});

for (const [caso, status, aviso] of [["servidor fora", 500, T.erro_envio], ["limite por hora", 429, T.erro_limite], ["sem rede", 0, T.erro_envio]] as const) {
  test(`pedido de teste: ${caso} diz que não foi enviado e guarda o que a pessoa escreveu`, async ({ page }) => {
    await page.route(ROTA, (r) => (status ? r.fulfill({ status, json: { error: "x" }, headers: { "access-control-allow-origin": "*" } }) : r.abort()));
    await abre(page);
    await preenche(page, "Brilho Car", "dono@gmail.com");
    await page.getByRole("button", { name: T.enviar }).click();
    await expect(page.locator("#teste [role=alert]")).toHaveText(aviso);
    await expect(page.locator("#teste")).not.toContainText(T.ok_titulo);
    await expect(page.getByLabel(T.campo_email)).toHaveValue("dono@gmail.com");
    await expect(page.getByRole("button", { name: T.enviar })).toBeEnabled();
  });
}

test("pedido de teste: campo do robô fora da vista e do teclado; o e-mail nunca vai no endereço da página", async ({ page }) => {
  await abre(page);
  const isca = page.locator('#teste input[name="site"]');
  await expect(isca).toHaveAttribute("tabindex", "-1");
  expect(await isca.evaluate((e) => !!e.closest("[aria-hidden=true]"))).toBe(true);
  await expect(page.locator("#teste form")).toHaveAttribute("method", "post");
  await expect(page.locator('#teste a[href="/privacy"]')).toHaveCount(1);
  // o teste é por pedido: nenhum caminho dele leva ao pagamento
  await expect(page.locator('#teste a[href*="cakto"]')).toHaveCount(0);
});

test("pedido de teste: letra de 16 px nos campos (o iPhone não dá zoom) e nada passa da borda em 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await abre(page);
  for (const c of [T.campo_estetica, T.campo_email]) {
    const m = await page.getByLabel(c).evaluate((e) => ({ letra: parseFloat(getComputedStyle(e).fontSize), alto: e.getBoundingClientRect().height, dir: e.getBoundingClientRect().right }));
    expect(m.letra).toBeGreaterThanOrEqual(16);
    expect(m.alto).toBeGreaterThanOrEqual(44);
    expect(m.dir).toBeLessThanOrEqual(320);
  }
});

import { test, expect } from "@playwright/test";
import { OFERTA } from "../src/constants/oferta";
import { TEXTO } from "../src/constants/texto";

// A casca (menu, rodapé, botões) é a mesma em todas as páginas; o conteúdo indexado é conferido à parte, fora deste repositório.
const ROTAS = ["/", "/software-para-estetica-automotiva", "/blog", "/blog/como-calcular-margem-de-lucro-real-estetica-automotiva", "/terms", "/privacy"];

for (const rota of ROTAS) {
    test(`casca de ${rota}: menu, rodapé e nenhum resto antigo`, async ({ page }) => {
        await page.goto(rota);
        // sem rolagem lateral
        const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(sobra).toBeLessThanOrEqual(0);

        // menu: os links levam às seções da home; Entrar abre o app
        const nav = page.locator("header[data-nav]");
        await expect(nav).toHaveCount(1);
        for (const l of TEXTO.navbar.links) await expect(nav.locator(`a[href="/${l.destino}"]`).first()).toHaveCount(1);
        expect(await nav.locator(`a[href="/${TEXTO.navbar.assinar.destino}"]`).count()).toBeGreaterThanOrEqual(1);
        expect(await nav.locator(`a[href="${TEXTO.navbar.entrar.destino}"]`).count()).toBeGreaterThanOrEqual(1);

        // rodapé: endereço, contato e os documentos. Razão social e CNPJ saíram do rodapé (ficam em «quem responde»
        // na home e nos Termos); o teste de estrutura confere que continuam lá.
        const rodape = page.locator("footer");
        await expect(rodape).toHaveCount(1);
        const txt = await rodape.innerText();
        for (const dado of [OFERTA.empresa.email, "CEP 01311-914", OFERTA.whatsapp.visivel]) expect(txt).toContain(dado);
        for (const fora of [OFERTA.empresa.razao, OFERTA.empresa.cnpj]) expect(txt).not.toContain(fora);
        await expect(rodape.locator('a[href="/terms"]')).toHaveCount(1);
        await expect(rodape.locator('a[href="/privacy"]')).toHaveCount(1);
        await expect(rodape.locator("input, form")).toHaveCount(0); // a caixa de e-mail que não guardava nada saiu

        // nenhum resto do site antigo na página inteira
        const html = await page.content();
        expect(html).not.toContain("5547920025084");
        expect(html).not.toContain("#para-quem");
        expect(html).not.toContain("linkedin.com");
        const zaps = await page.locator('a[href*="wa.me"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
        expect(zaps.length).toBeGreaterThanOrEqual(1);
        for (const z of zaps) expect(z).toContain(`wa.me/${OFERTA.whatsapp.digitos}`);

        // a letra é a da marca nova
        const familia = await page.evaluate(() => getComputedStyle(document.body).fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase());
        expect(familia).toContain("archivo");
        expect(await page.evaluate(() => document.fonts.check(`16px ${getComputedStyle(document.body).fontFamily.split(",")[0]}`))).toBe(true);
    });
}

test("menu do celular abre, mostra os links e fecha ao escolher", async ({ page, isMobile }) => {
    test.skip(!isMobile, "só no celular");
    await page.goto("/software-para-estetica-automotiva");
    const menu = page.locator("header[data-nav] details");
    await expect(menu).toHaveCount(1);
    await menu.locator("summary").click();
    const assinar = menu.locator(`a[href="/${TEXTO.navbar.assinar.destino}"]`).last();
    await expect(assinar).toBeVisible();
    const caixa = await assinar.boundingBox();
    expect(caixa!.height).toBeGreaterThanOrEqual(44);
    await assinar.click();
    await expect(page).toHaveURL(/\/#planos$/);
    await expect(page.locator("#planos")).toBeInViewport();
});

test("no computador o menu mostra os links e o botão sem abrir nada", async ({ page, isMobile }) => {
    test.skip(isMobile, "só no computador");
    await page.goto("/blog");
    const nav = page.locator("header[data-nav]");
    for (const l of TEXTO.navbar.links) await expect(nav.getByRole("link", { name: l.rotulo }).first()).toBeVisible();
    await expect(nav.getByRole("link", { name: TEXTO.navbar.assinar.rotulo }).first()).toBeVisible();
    await expect(nav.locator("details summary")).toBeHidden();
});

test("página de SEO fecha com Assinar e WhatsApp de vendas", async ({ page }) => {
    await page.goto("/software-para-estetica-automotiva");
    const fim = page.locator("[data-cta]");
    await expect(fim).toHaveCount(1);
    await expect(fim.locator('a[href="/#planos"]')).toBeVisible();
    await expect(fim.locator(`a[href*="wa.me/${OFERTA.whatsapp.digitos}"]`)).toBeVisible();
});

test("termos trazem os dois planos com o preço cobrado", async ({ page }) => {
    await page.goto("/terms");
    const txt = await page.locator("main").innerText();
    expect(txt).toMatch(/Essencial[^.]*R\$\s?79/);
    expect(txt).toMatch(/PRO[^.]*R\$\s?129/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/terms$/);
});

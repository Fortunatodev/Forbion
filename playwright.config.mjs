// Config em .mjs de propósito: o tsconfig inclui **/*.ts e o `next build` checa os tipos de tudo o que ele inclui.
// O @playwright/test só existe na máquina de quem testa (npm install --no-save), nunca na Vercel.
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  reporter: [["list"]],
  workers: 2,
  use: { baseURL: "http://localhost:3063", locale: "pt-BR" },
  projects: [
    { name: "celular", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } },
    { name: "computador", use: { viewport: { width: 1440, height: 900 } } },
  ],
  // porta própria dos testes; nunca reusa servidor de pé (servidor zumbi dá verde falso)
  webServer: { command: "npx next start -p 3063", url: "http://localhost:3063", reuseExistingServer: false, timeout: 60_000 },
});

export const Routes = {
    Home: "/",
    
    Membership: "/#planos",

    Dashboard: "/dashboard",

    // ── Páginas legais (requeridas pela verificação OAuth Google) ───────────
    Privacy: "/privacy",
    Terms:   "/terms",

    // ── Ponte para o produto (SaaS) ─────────────────────────────────────────
    App:      "https://app.forbion.digital",
    AppLogin: "https://app.forbion.digital/auth/login",

    // WhatsApp de vendas conferido em 25/12/2026 (fatos.json da missão site-autoridade; o mesmo de src/constants/oferta.ts)
    WhatsApp: "https://wa.me/554791206366?text=Ol%C3%A1%2C+vim+pelo+site+da+Forbion+e+gostaria+de+saber+mais.",
} as const;

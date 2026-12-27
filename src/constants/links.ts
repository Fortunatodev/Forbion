import { TEXTO } from "./texto";

// Usado só pelo menu antigo (mobile-menu.tsx, fora de uso): aponta para as seções que existem hoje.
export const NAV_LINKS = TEXTO.navbar.links.map((l) => ({ label: l.rotulo, href: `/${l.destino}` }));

export const footerLinks = {
    solutions: [
        { label: "Software para estética automotiva", href: "/software-para-estetica-automotiva" },
        { label: "Agenda online", href: "/agenda-online-estetica-automotiva" },
        { label: "Clube de assinatura", href: "/clube-de-assinatura-estetica-automotiva" },
        { label: "Recall de garantia", href: "/recall-garantia-estetica-automotiva" },
        { label: "Preço por porte de veículo", href: "/preco-por-porte-veiculo-estetica-automotiva" },
    ],
};

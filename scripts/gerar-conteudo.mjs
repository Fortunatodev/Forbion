// Gera src/constants/{prova,texto,oferta}.ts a partir do texto e dos fatos da missão.
// Roda à mão (node scripts/gerar-conteudo.mjs) e os 3 arquivos são commitados: a Vercel não gera nada no build.
// Fonte única dos números: fatos.json → prova_na_pagina (ADR-002, ADR-013). Nenhum componente escreve frase visível.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

/** A pasta da missão fica fora deste repositório: procura subindo a partir de onde o comando roda, ou vem em MISSAO. */
function achaMissao() {
  let d = process.cwd();
  for (let i = 0; i < 8; i++, d = dirname(d)) {
    const c = join(d, "missao/site-autoridade");
    if (existsSync(join(c, "fatos/fatos.json"))) return c;
  }
  throw new Error("não achei missao/site-autoridade acima desta pasta; passe o caminho em MISSAO=");
}
const MISSAO = process.env.MISSAO || achaMissao();
const fatos = JSON.parse(readFileSync(join(MISSAO, "fatos/fatos.json"), "utf8"));
const texto = JSON.parse(readFileSync(join(MISSAO, "entrega/texto.json"), "utf8"));
const P = fatos.prova_na_pagina;
const EMPRESA = { ...fatos.empresa, whatsapp: fatos.whatsapp_vendas.visivel };
const CHECKOUT = { essencial: fatos.checkout.essencial.link, pro: fatos.checkout.pro.link };
const ZAP = fatos.whatsapp_vendas.digitos;

const prova = (k) => (k === "data" ? P.data_visivel : k === "como_contamos" ? P.como_contamos : P.frases[k].frase);
const frase = (s) =>
  s.replace(/@prova:([a-z_]+)/g, (_, k) => prova(k)).replace(/@empresa:([a-z_]+)/g, (_, k) => {
    if (!(k in EMPRESA)) throw new Error(`@empresa:${k} não existe em fatos.json`);
    return EMPRESA[k];
  });
const destino = (d) => {
  if (d.startsWith("@checkout:")) {
    const k = d.split(":")[1];
    if (!(k in CHECKOUT)) throw new Error(`${d} não existe: os planos são ${Object.keys(CHECKOUT).join(" e ")}`);
    return CHECKOUT[k];
  }
  if (d.startsWith("@whatsapp:")) return `https://wa.me/${ZAP}?text=${encodeURIComponent(d.slice("@whatsapp:".length))}`;
  return d;
};
// Chaves só de redação (quem lê é o dono, na página de estrutura): não vão para o site.
const FORA = new Set(["nome", "telas", "duvida", "prova", "midia", "titulo_alternativo"]);
const SO_PROVA = /^@prova:([a-z_]+)$/;

function anda(o, chave, topo = false) {
  // «R$ 79» nunca parte em duas linhas: espaço que não quebra entre o cifrão e o número
  if (typeof o === "string") return chave === "destino" ? destino(o) : frase(o).replace(/R\$ (?=\d)/g, "R$\u00a0");
  if (Array.isArray(o)) {
    // lista feita só de referências de prova vira lista de chaves: o componente monta número + frase com data-prova
    if (o.length && o.every((x) => typeof x === "string" && SO_PROVA.test(x) && x !== "@prova:como_contamos" && x !== "@prova:data"))
      return o.map((x) => x.match(SO_PROVA)[1]);
    return o.map((x) => anda(x, chave));
  }
  if (o && typeof o === "object") {
    const r = {};
    // as chaves de redação só saem no nível da seção; dentro dela, «nome» é o nome do plano e fica
    for (const [k, v] of Object.entries(o)) if (!(topo && FORA.has(k))) r[k] = anda(v, k);
    return r;
  }
  return o;
}

const frases = {};
for (const k of P.ordem) {
  const f = P.frases[k];
  const i = f.frase.indexOf(f.numero);
  if (i < 0) throw new Error(`a frase de ${k} não contém o número «${f.numero}»`);
  frases[k] = { numero: f.numero, antes: f.frase.slice(0, i).trim(), depois: f.frase.slice(i + f.numero.length).trim(), frase: f.frase };
}

const secoes = {};
for (const s of texto.secoes) secoes[s.id] = anda(s, "", true);
const TEXTO = {
  metadados: texto.metadados,
  navbar: anda(texto.navbar, ""),
  barraFixa: anda(texto.barra_fixa, ""),
  ordem: texto.secoes.map((s) => s.id),
  secoes,
  rodape: anda(texto.rodape, ""),
  interface: texto.interface,
};
const OFERTA = {
  essencial: { preco: fatos.checkout.essencial.preco, link: CHECKOUT.essencial },
  pro: { preco: fatos.checkout.pro.preco, link: CHECKOUT.pro },
  whatsapp: { digitos: ZAP, visivel: fatos.whatsapp_vendas.visivel },
  empresa: { razao: EMPRESA.razao, cnpj: EMPRESA.cnpj, email: EMPRESA.email, endereco: EMPRESA.endereco },
  seteDias: false, // ADR-014: só liga com o OK do dono
};

const cab = (de) => `// GERADO por scripts/gerar-conteudo.mjs a partir de ${de}. Não editar à mão: mude a fonte e gere de novo.\n`;
const ts = (nome, v) => `export const ${nome} = ${JSON.stringify(v, null, 2)} as const;\n`;
writeFileSync("src/constants/prova.ts", cab("fatos.json (prova_na_pagina), medido na produção em " + P.data_visivel) + ts("PROVA", { data: P.data_visivel, comoContamos: P.como_contamos, ordem: P.ordem, frases }) + "export type ChaveProva = keyof typeof PROVA.frases;\n");
writeFileSync("src/constants/texto.ts", cab("entrega/texto.json (versão " + texto.versao + ")") + ts("TEXTO", TEXTO));
writeFileSync("src/constants/oferta.ts", cab("fatos.json (checkout conferido em " + fatos.checkout.conferido_em + ")") + ts("OFERTA", OFERTA));
console.log("gerado: prova.ts", Object.keys(frases).length, "frases · texto.ts", TEXTO.ordem.length, "seções · oferta.ts");

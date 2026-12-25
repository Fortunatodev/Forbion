// GERADO por scripts/gerar-conteudo.mjs a partir de fatos.json (prova_na_pagina), medido na produção em 25/12/2026. Não editar à mão: mude a fonte e gere de novo.
export const PROVA = {
  "data": "25/12/2026",
  "comoContamos": "Lemos esses números no próprio sistema em 25/12/2026. Entram as quatro estéticas de clientes que têm comanda registrada, e uma delas responde por quase tudo. Cerca de um terço das comandas dessa loja veio da planilha que ela usava antes. Ficaram de fora a loja do dono da Forbion, a de demonstração e as que estão em teste. O nome fica guardado porque o dado é do cliente.",
  "ordem": [
    "comandas_uma_loja",
    "servicos_registrados",
    "retorno",
    "ritmo_mensal",
    "clientes"
  ],
  "frases": {
    "comandas_uma_loja": {
      "numero": "1.300",
      "antes": "Mais de",
      "depois": "comandas registradas por uma única estética",
      "frase": "Mais de 1.300 comandas registradas por uma única estética"
    },
    "servicos_registrados": {
      "numero": "R$ 118 mil",
      "antes": "Mais de",
      "depois": "em serviços registrados",
      "frase": "Mais de R$ 118 mil em serviços registrados"
    },
    "retorno": {
      "numero": "6 em cada 10",
      "antes": "",
      "depois": "clientes voltaram, geralmente a cada três semanas",
      "frase": "6 em cada 10 clientes voltaram, geralmente a cada três semanas"
    },
    "ritmo_mensal": {
      "numero": "180",
      "antes": "Mais de",
      "depois": "comandas por mês, de setembro a novembro",
      "frase": "Mais de 180 comandas por mês, de setembro a novembro"
    },
    "clientes": {
      "numero": "370",
      "antes": "Mais de",
      "depois": "clientes cadastrados pelas lojas",
      "frase": "Mais de 370 clientes cadastrados pelas lojas"
    }
  }
} as const;
export type ChaveProva = keyof typeof PROVA.frases;

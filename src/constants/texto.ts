// GERADO por scripts/gerar-conteudo.mjs a partir de entrega/texto.json (versão v1 · 25/12/2026 · aguardando aprovação do dono). Não editar à mão: mude a fonte e gere de novo.
export const TEXTO = {
  "metadados": {
    "title": "Forbion | Sistema de Gestão para Estética Automotiva",
    "description": "Agenda com vagas, pátio, comandas e link para o cliente agendar. Feito para estética automotiva, no celular e no computador. A partir de R$ 79 por mês."
  },
  "navbar": {
    "links": [
      {
        "rotulo": "Como funciona",
        "destino": "#placa"
      },
      {
        "rotulo": "Planos",
        "destino": "#planos"
      },
      {
        "rotulo": "Perguntas",
        "destino": "#perguntas"
      }
    ],
    "entrar": {
      "rotulo": "Entrar",
      "destino": "https://app.forbion.digital"
    },
    "assinar": {
      "rotulo": "Assinar",
      "destino": "#planos"
    }
  },
  "barraFixa": {
    "preco": "A partir de R$ 79/mês",
    "botao": {
      "rotulo": "Assinar",
      "destino": "#planos"
    }
  },
  "ordem": [
    "topo",
    "placa",
    "numeros",
    "dia",
    "planos",
    "depois",
    "quem",
    "perguntas",
    "fecho"
  ],
  "secoes": {
    "topo": {
      "id": "topo",
      "sobretitulo": "Sistema para estética automotiva",
      "titulo": "Sua estética inteira no celular.",
      "apoio": "Agenda com vagas, pátio, comandas e um link para o cliente agendar sozinho. A Forbion abre no celular e no computador, com a mesma conta.",
      "preco": "A partir de R$ 79 por mês",
      "botoes": [
        {
          "rotulo": "Assinar",
          "destino": "#planos",
          "tipo": "principal"
        },
        {
          "rotulo": "Tirar dúvida no WhatsApp",
          "destino": "https://wa.me/554791206366?text=Vi%20o%20site%20da%20Forbion%20e%20quero%20tirar%20uma%20d%C3%BAvida%20sobre%20os%20planos.",
          "tipo": "secundario"
        }
      ],
      "nota": "Mensal e sem fidelidade. A primeira cobrança acontece no dia em que você assina.",
      "itens": [],
      "legenda": "Tela do sistema, com dados de exemplo.",
      "alt": "Tela Início da Forbion no celular: recebido hoje, pendências e agenda do dia.",
      "alt_computador": "Tela Início da Forbion no computador.",
      "titulo_destaque": "no celular."
    },
    "placa": {
      "id": "placa",
      "sobretitulo": "Da placa ao pátio",
      "titulo": "O cliente voltou? Digite a placa e a ficha dele aparece.",
      "apoio": "Você escolhe o serviço e o horário, digita a placa e o sistema reconhece quem já passou pela sua loja. O agendamento sai com nome, carro e telefone preenchidos.",
      "itens": [
        "Escolha o serviço e o horário.",
        "Digite a placa do carro.",
        "O sistema avisa que ele já é cliente. Toque no nome.",
        "Agendamento criado. O carro entra na fila do pátio."
      ],
      "botoes": [],
      "nota": "Gravação de tela do sistema, com dados de exemplo. A busca encontra carros que já foram cadastrados. Carro novo você cadastra uma vez.",
      "placa_exemplo": "FBN2A26",
      "alt": "Gravação de tela: agendamento criado a partir da placa do carro.",
      "marcos_s": [
        0,
        3.8,
        6.9,
        11
      ]
    },
    "numeros": {
      "id": "numeros",
      "sobretitulo": "Uma estética de verdade, sem o nome",
      "titulo": "Números lidos no próprio sistema.",
      "apoio": "Estes três são de uma única estética que usa a Forbion no dia a dia.",
      "itens": [
        "comandas_uma_loja",
        "ritmo_mensal",
        "retorno"
      ],
      "apoio_2": "Somando as quatro estéticas de clientes com comanda registrada:",
      "itens_2": [
        "servicos_registrados",
        "clientes"
      ],
      "data": "Lido em 25/12/2026.",
      "nota_titulo": "Como contamos",
      "nota": "Lemos esses números no próprio sistema em 25/12/2026. Entram as quatro estéticas de clientes que têm comanda registrada, e uma delas responde por quase tudo. Cerca de um terço das comandas dessa loja veio da planilha que ela usava antes. Ficaram de fora a loja do dono da Forbion, a de demonstração e as que estão em teste. O nome fica guardado porque o dado é do cliente.",
      "botoes": []
    },
    "dia": {
      "id": "dia",
      "sobretitulo": "No celular e no computador",
      "titulo": "Um dia de loja, do agendamento ao pagamento.",
      "apoio": "A mesma conta abre no celular e no computador. Agenda, link da loja, pátio e comandas estão no plano Essencial.",
      "itens": [
        {
          "titulo": "O cliente agenda sozinho.",
          "texto": "Sua loja ganha um link com os serviços, os preços e os horários livres. O cliente escolhe e o pedido entra na sua agenda.",
          "midia": "loja-v1 (celular)"
        },
        {
          "titulo": "A agenda mostra as vagas.",
          "texto": "A agenda mostra quantas vagas livres tem em cada dia. Na hora de marcar, você vê quais horários já lotaram. Dá para ver a semana inteira de uma vez.",
          "midia": "agenda-v1 (celular) + pc-agenda (computador)"
        },
        {
          "titulo": "O pátio mostra cada carro.",
          "texto": "Na fila, no pátio ou pronto. Você vê a etapa de cada carro e avisa o cliente quando terminar, com a mensagem já escrita.",
          "midia": "etapa-v1 (celular) + pc-patio (computador)"
        },
        {
          "titulo": "O dia fecha com a conta feita.",
          "texto": "O Início mostra quanto entrou hoje, o que falta receber e o que precisa de você. As comandas do dia ficam em uma lista só.",
          "midia": "inicio-v1 (celular) + pc-inicio e pc-comandas (computador)"
        }
      ],
      "botoes": [],
      "nota": "Telas do sistema com dados de exemplo.",
      "alt_computador": "Tela Pátio da Forbion no computador, com os carros em três colunas."
    },
    "planos": {
      "id": "planos",
      "sobretitulo": "Planos",
      "titulo": "Dois planos mensais, sem fidelidade.",
      "apoio": "O Essencial cuida da rotina da loja. O Pro acrescenta relatórios, vistoria com fotos, orçamentos, clube de assinatura e pós-venda.",
      "planos": [
        {
          "nome": "Essencial",
          "preco": "R$ 79",
          "periodo": "por mês",
          "resumo": "A rotina da loja organizada.",
          "itens": [
            "Agenda com vagas por horário",
            "Link da loja para o cliente agendar",
            "Comandas e pátio",
            "Busca do cliente pela placa",
            "Clientes, veículos e serviços com preço por porte",
            "Estoque, equipe e comissão",
            "Despesas e o que sobrou no mês",
            "A receber, com a cobrança pronta para enviar no WhatsApp"
          ],
          "botao": {
            "rotulo": "Assinar o Essencial",
            "destino": "https://pay.cakto.com.br/3b4vdqb"
          }
        },
        {
          "nome": "Pro",
          "selo": "Mais completo",
          "preco": "R$ 129",
          "periodo": "por mês",
          "resumo": "Tudo do Essencial, mais:",
          "itens": [
            "Relatórios de faturamento, serviços e horários de pico",
            "Vistoria com fotos na entrada e na saída",
            "Orçamentos enviados pelo WhatsApp",
            "Clube de assinatura com controle de usos e o seu link de pagamento",
            "Pós-venda: retorno, garantia e a lista de quem sumiu"
          ],
          "botao": {
            "rotulo": "Assinar o Pro",
            "destino": "https://pay.cakto.com.br/3c23rs8_764829"
          }
        }
      ],
      "nota": "Mensal, sem fidelidade. Você cancela pelo WhatsApp quando quiser, sem multa. O pagamento é feito pela Cakto.",
      "so_no_pro": {
        "sobretitulo": "Só no Pro",
        "titulo": "A lista de quem sumiu.",
        "texto": "Cliente atendido nos últimos seis meses que passa de quinze dias sem voltar entra sozinho na lista de quem chamar. A mensagem já vem escrita e você envia do seu WhatsApp.",
        "midia": "sumiu-v1 (celular)",
        "alt": "Gravação de tela: lista de clientes a recuperar e a mensagem pronta."
      },
      "botoes": [
        {
          "rotulo": "Quero ajuda para escolher",
          "destino": "https://wa.me/554791206366?text=Vi%20o%20site%20da%20Forbion%20e%20quero%20ajuda%20para%20escolher%20o%20plano.",
          "tipo": "secundario"
        }
      ],
      "itens": []
    },
    "depois": {
      "id": "depois",
      "sobretitulo": "Depois de assinar",
      "titulo": "O que acontece depois que você assina.",
      "apoio": "",
      "itens": [
        "O pagamento é aprovado pela Cakto.",
        "Sua loja é criada e o login chega no e-mail que você usou no pagamento.",
        "Você entra pelo celular ou pelo computador, cadastra seus serviços e começa a agendar."
      ],
      "botoes": [
        {
          "rotulo": "Tirar dúvida no WhatsApp",
          "destino": "https://wa.me/554791206366?text=Vi%20o%20site%20da%20Forbion%20e%20quero%20tirar%20uma%20d%C3%BAvida%20antes%20de%20assinar.",
          "tipo": "secundario"
        }
      ],
      "nota": "Travou em algum passo? Chame no WhatsApp (47) 9120-6366."
    },
    "quem": {
      "id": "quem",
      "sobretitulo": "Quem está por trás",
      "titulo": "A Forbion tem empresa, CNPJ e contato direto.",
      "apoio": "A Forbion é um sistema da Fortuna Company, feito para estética automotiva.",
      "itens": [
        "FORTUNA COMPANY LTDA · CNPJ 54.367.635/0001-50",
        "Av. Paulista, 777, 15º andar, conj. 15, sala 1084, Bela Vista, São Paulo/SP, CEP 01311-914",
        "contato@forbion.digital · WhatsApp (47) 9120-6366",
        "Suporte por WhatsApp e e-mail em dias úteis.",
        "Os dados que você cadastra continuam sendo seus."
      ],
      "botoes": [
        {
          "rotulo": "Termos de Uso",
          "destino": "/terms",
          "tipo": "link"
        },
        {
          "rotulo": "Privacidade",
          "destino": "/privacy",
          "tipo": "link"
        }
      ],
      "nota": ""
    },
    "perguntas": {
      "id": "perguntas",
      "sobretitulo": "Perguntas",
      "titulo": "O que os donos de estética perguntam antes de assinar.",
      "apoio": "",
      "itens": [
        {
          "pergunta": "É cobrado hoje?",
          "resposta": "Sim. A cobrança é mensal e a primeira acontece no dia em que você assina."
        },
        {
          "pergunta": "Tem fidelidade?",
          "resposta": "Não tem. O plano é mensal e você cancela quando quiser."
        },
        {
          "pergunta": "Como eu cancelo?",
          "resposta": "Pelo WhatsApp (47) 9120-6366, a qualquer momento e sem multa. A próxima mensalidade não é cobrada e o acesso continua até o fim do mês já pago."
        },
        {
          "pergunta": "Como recebo o acesso?",
          "resposta": "Depois que o pagamento é aprovado, a loja é criada e o login chega no e-mail que você digitou no pagamento. Se você já tem conta com esse e-mail, entre com a mesma senha. Não chegou? Chame no WhatsApp (47) 9120-6366."
        },
        {
          "pergunta": "Funciona no celular e no computador?",
          "resposta": "Sim. A Forbion abre no navegador do celular e do computador, com a mesma conta."
        },
        {
          "pergunta": "Quem manda a mensagem para o cliente?",
          "resposta": "Você, do seu WhatsApp. A Forbion deixa a mensagem pronta e abre o seu WhatsApp com ela escrita."
        },
        {
          "pergunta": "Preciso da placa para atender?",
          "resposta": "Não. A placa serve para achar rápido quem já é cliente. Carro novo você cadastra uma vez, com ou sem placa."
        },
        {
          "pergunta": "Os meus dados ficam com quem?",
          "resposta": "Com você. Os dados que você cadastra continuam sendo seus, como está nos Termos de Uso."
        }
      ],
      "botoes": [],
      "nota": ""
    },
    "fecho": {
      "id": "fecho",
      "sobretitulo": "",
      "titulo": "Comece hoje por R$ 79 por mês.",
      "apoio": "Você assina, recebe o login por e-mail e começa a agendar.",
      "itens": [],
      "botoes": [
        {
          "rotulo": "Assinar o Essencial",
          "destino": "https://pay.cakto.com.br/3b4vdqb",
          "tipo": "principal"
        },
        {
          "rotulo": "Assinar o Pro por R$ 129",
          "destino": "https://pay.cakto.com.br/3c23rs8_764829",
          "tipo": "secundario"
        },
        {
          "rotulo": "Tirar dúvida no WhatsApp",
          "destino": "https://wa.me/554791206366?text=Vi%20o%20site%20da%20Forbion%20e%20quero%20tirar%20uma%20d%C3%BAvida%20sobre%20os%20planos.",
          "tipo": "link"
        }
      ],
      "nota": "Mensal, sem fidelidade. Você cancela pelo WhatsApp quando quiser, sem multa."
    }
  },
  "rodape": {
    "linhas": [
      "FORTUNA COMPANY LTDA · CNPJ 54.367.635/0001-50",
      "Av. Paulista, 777, 15º andar, conj. 15, sala 1084, Bela Vista, São Paulo/SP, CEP 01311-914",
      "contato@forbion.digital · WhatsApp (47) 9120-6366"
    ],
    "links": [
      {
        "rotulo": "Termos de Uso",
        "destino": "/terms"
      },
      {
        "rotulo": "Privacidade",
        "destino": "/privacy"
      },
      {
        "rotulo": "Blog",
        "destino": "/blog"
      },
      {
        "rotulo": "Entrar",
        "destino": "https://app.forbion.digital"
      }
    ],
    "colunas": {
      "solucoes": "Soluções",
      "site": "Site"
    },
    "instagram": {
      "rotulo": "Instagram",
      "destino": "https://instagram.com/forbion.digital"
    },
    "whatsapp": {
      "rotulo": "WhatsApp (47) 9120-6366",
      "destino": "https://wa.me/554791206366?text=Vi%20o%20site%20da%20Forbion%20e%20quero%20tirar%20uma%20d%C3%BAvida%20sobre%20os%20planos."
    }
  },
  "interface": {
    "tocar": "Ver funcionando",
    "pausar": "Pausar",
    "pular": "Pular para o conteúdo",
    "dia_rolagem": "Os quatro momentos do dia. Arraste para o lado.",
    "menu": "Menu",
    "inicio": "Forbion, página inicial",
    "navegacao": "Navegação principal"
  }
} as const;

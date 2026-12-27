// GERADO por scripts/gerar-conteudo.mjs a partir de entrega/texto.json (versão v3 · 26/12/2026 (rodada 3: vistoria com antes e depois, ressalva da planilha ao lado do número, menos repetição)). Não editar à mão: mude a fonte e gere de novo.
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
      "destino": "https://app.forbion.digital/auth/login"
    },
    "assinar": {
      "rotulo": "Assinar",
      "destino": "#planos"
    }
  },
  "barraFixa": {
    "preco": "A partir de R$ 79/mês",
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
      "preco": "A partir de R$ 79 por mês",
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
      "titulo_destaque": "no celular.",
      "apoio_destaque": [
        "no celular e no computador"
      ]
    },
    "placa": {
      "id": "placa",
      "sobretitulo": "Da placa ao pátio",
      "titulo": "O cliente voltou? Digite a placa e a ficha dele aparece.",
      "apoio": "O sistema reconhece quem já passou pela sua loja e o agendamento sai com nome, carro e telefone preenchidos.",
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
        4.7,
        6.9,
        11.3
      ],
      "titulo_destaque": "e a ficha dele aparece.",
      "apoio_destaque": [
        "nome, carro e telefone preenchidos"
      ]
    },
    "numeros": {
      "id": "numeros",
      "sobretitulo": "Uma estética de verdade, sem o nome",
      "titulo": "O que uma estética já registrou na Forbion.",
      "apoio": "O nome fica guardado porque o dado é dela. A conta inclui as comandas que ela trouxe da planilha antiga.",
      "itens": [
        "comandas_uma_loja",
        "ritmo_mensal",
        "retorno"
      ],
      "apoio_2": "Somando as quatro estéticas clientes que já registraram comanda:",
      "itens_2": [
        "servicos_registrados",
        "clientes"
      ],
      "data": "Números de 25/12/2026.",
      "nota_titulo": "Como contamos",
      "nota": "Lemos esses números no próprio sistema em 25/12/2026. Entram as quatro estéticas de clientes que têm comanda registrada, e uma delas responde por quase tudo. Cerca de um terço das comandas dessa loja veio da planilha que ela usava antes. Ficaram de fora a loja do dono da Forbion, a de demonstração e as que estão em teste.",
      "botoes": [],
      "titulo_destaque": "na Forbion."
    },
    "dia": {
      "id": "dia",
      "sobretitulo": "No celular e no computador",
      "titulo": "Um dia de loja, do agendamento ao caixa.",
      "apoio": "Agenda, link da loja, pátio e comandas estão no plano Essencial.",
      "itens": [
        {
          "titulo": "O cliente agenda sozinho.",
          "texto": "Sua loja ganha um link com serviços, preços e horários livres. O pedido entra na sua agenda.",
          "midia": "loja-v2 (celular)"
        },
        {
          "titulo": "A agenda mostra as vagas.",
          "texto": "Você vê quantas vagas livres tem em cada dia da semana e quais horários já lotaram.",
          "midia": "agenda-v2 (celular) + pc-agenda (computador)"
        },
        {
          "titulo": "O pátio mostra cada carro.",
          "texto": "Na fila, no pátio ou pronto. Quando termina, você avisa o cliente com a mensagem já escrita.",
          "midia": "etapa-v2 (celular) + pc-patio (computador)"
        },
        {
          "titulo": "A conta do dia fica à vista.",
          "texto": "O Início mostra quanto entrou hoje, o que falta receber e o que precisa de você.",
          "midia": "inicio-v2 (celular) + pc-inicio e pc-comandas (computador)"
        }
      ],
      "botoes": [],
      "nota": "Telas com dados de exemplo, em uma loja com o plano Pro. Vistoria, orçamentos e relatórios são do Pro.",
      "alt_computador": "Tela Pátio da Forbion no computador, com os carros em três colunas.",
      "titulo_destaque": "do agendamento ao caixa.",
      "apoio_destaque": [
        "plano Essencial"
      ]
    },
    "planos": {
      "id": "planos",
      "sobretitulo": "Planos",
      "titulo": "Dois planos mensais, sem fidelidade.",
      "apoio": "O Pro acrescenta relatórios, vistoria, orçamentos, mensalidade para o seu cliente e a lista de quem chamar de volta.",
      "planos": [
        {
          "nome": "Essencial",
          "preco": "R$ 79",
          "periodo": "por mês",
          "resumo": "Para tocar o dia da loja.",
          "itens": [
            "Agenda com vagas por horário",
            "Link da loja para o cliente agendar",
            "Comandas e pátio",
            "Busca do cliente pela placa",
            "Clientes, veículos e serviços com preço por tamanho do carro",
            "Estoque",
            "Equipe com login próprio e comissão",
            "Despesas e o que sobrou no mês",
            "Fiado anotado, com a cobrança pronta para enviar no WhatsApp"
          ],
          "botao": {
            "rotulo": "Assinar o Essencial",
            "destino": "https://pay.cakto.com.br/3b4vdqb"
          },
          "etiqueta": "Plano mensal"
        },
        {
          "nome": "Pro",
          "preco": "R$ 129",
          "periodo": "por mês",
          "resumo": "Tudo do Essencial, mais:",
          "itens": [
            "Relatórios de faturamento, serviços e horários de pico",
            "Vistoria com fotos na entrada e na saída",
            "Orçamentos enviados pelo WhatsApp",
            "Mensalidade para o seu cliente, com a conta dos usos e o seu link de pagamento",
            "Lista de quem chamar de volta: retorno, garantia e quem sumiu"
          ],
          "botao": {
            "rotulo": "Assinar o Pro",
            "destino": "https://pay.cakto.com.br/3c23rs8_764829"
          },
          "destaque": true,
          "etiqueta": "Plano mensal",
          "selo": "Mais completo"
        }
      ],
      "nota": "Você cancela pelo WhatsApp quando quiser, sem multa.",
      "so_no_pro": {
        "sobretitulo": "Só no Pro",
        "titulo": "A lista de quem sumiu.",
        "texto": "Quem foi atendido nos últimos seis meses e passa de quinze dias sem voltar entra sozinho na lista. A mensagem já vem escrita e você envia do seu WhatsApp.",
        "midia": "sumiu-v2 (celular)",
        "alt": "Gravação de tela: lista de clientes a recuperar e a mensagem pronta.",
        "titulo_destaque": "quem sumiu."
      },
      "botoes": [
        {
          "rotulo": "Quero ajuda para escolher",
          "destino": "https://wa.me/554791206366?text=Vi%20o%20site%20da%20Forbion%20e%20quero%20ajuda%20para%20escolher%20o%20plano.",
          "tipo": "secundario"
        }
      ],
      "itens": [],
      "titulo_destaque": "sem fidelidade.",
      "apoio_destaque": [
        "relatórios, vistoria, orçamentos"
      ],
      "vistoria": {
        "sobretitulo": "Também no Pro",
        "titulo": "Vistoria com foto na entrada e na saída.",
        "titulo_destaque": "na entrada e na saída.",
        "texto": "Você registra como o carro chegou e como saiu.",
        "antes": "Entrada",
        "depois": "Saída",
        "controle": "Arraste para comparar o carro na entrada e na saída",
        "alt": "O mesmo carro azul em um estúdio: coberto de barro na entrada, limpo e brilhando na saída.",
        "nota": "Imagem ilustrativa."
      },
      "teste": {
        "sobretitulo": "Quer testar antes?",
        "titulo": "Peça 7 dias grátis.",
        "titulo_destaque": "7 dias grátis.",
        "texto": "Deixe o nome da estética e o e-mail. A gente olha cada pedido e, quando libera, o acesso chega no seu e-mail. Sem cartão.",
        "campo_estetica": "Nome da estética",
        "campo_email": "E-mail da sua conta Google",
        "exemplo_estetica": "Ex.: Brilho Car",
        "exemplo_email": "voce@gmail.com",
        "enviar": "Pedir meu teste",
        "enviando": "Enviando",
        "privacidade": "Usamos seu e-mail só para responder a este pedido.",
        "ok_titulo": "Pedido recebido.",
        "ok_texto": "Se o seu teste for liberado, o acesso chega em {email}. Olhe também a caixa de spam.",
        "erro_estetica": "Escreva o nome da sua estética.",
        "erro_email": "Confira o e-mail digitado.",
        "erro_envio": "O pedido não foi enviado. Tente de novo ou chame no WhatsApp.",
        "erro_limite": "Muitos pedidos deste aparelho. Tente de novo em uma hora ou chame no WhatsApp."
      }
    },
    "depois": {
      "id": "depois",
      "sobretitulo": "Depois de assinar",
      "titulo": "O que acontece depois que você assina.",
      "apoio": "",
      "itens": [
        "Você paga na página da Cakto, que processa o pagamento. A Forbion não guarda os dados do seu cartão.",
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
      "nota": "Travou em algum passo?",
      "titulo_destaque": "depois que você assina.",
      "cenas": {
        "plano": "Essencial",
        "preco": "R$ 79",
        "pago": "Pagamento aprovado",
        "de": "Forbion",
        "assunto": "Seu login chegou"
      }
    },
    "quem": {
      "id": "quem",
      "sobretitulo": "Quem está por trás",
      "titulo": "Quem responde pela Forbion.",
      "apoio": "A Forbion é um sistema feito para estética automotiva.",
      "itens": [
        "Av. Paulista, 777, 15º andar, conj. 15, sala 1084, Bela Vista, São Paulo/SP, CEP 01311-914",
        "contato@forbion.digital · WhatsApp (47) 9120-6366",
        "Suporte por WhatsApp e e-mail em dias úteis.",
        "Os dados que você cadastra continuam sendo seus."
      ],
      "botoes": [
        {
          "rotulo": "Termos de Serviço",
          "destino": "/terms",
          "tipo": "link"
        },
        {
          "rotulo": "Privacidade",
          "destino": "/privacy",
          "tipo": "link"
        }
      ],
      "nota": "",
      "titulo_destaque": "pela Forbion.",
      "apoio_destaque": [
        "estética automotiva"
      ]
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
          "pergunta": "Posso testar antes de assinar?",
          "resposta": "Pode pedir. Deixe o nome da estética e o e-mail logo abaixo dos planos. A gente olha cada pedido e, quando libera, você recebe o acesso por e-mail: 7 dias grátis, sem cartão."
        },
        {
          "pergunta": "Tem fidelidade? Como eu cancelo?",
          "resposta": "Não tem fidelidade. Você cancela pelo WhatsApp (47) 9120-6366, a qualquer momento e sem multa. A próxima mensalidade não é cobrada e o acesso continua até o fim do mês já pago."
        },
        {
          "pergunta": "Posso mudar para o Pro depois?",
          "resposta": "Pode. Chame no WhatsApp (47) 9120-6366 antes de assinar de novo, para não ficar com duas cobranças."
        },
        {
          "pergunta": "Tenho planilha. Preciso digitar tudo?",
          "resposta": "Não precisa. Você cadastra os serviços uma vez e os clientes entram aos poucos, conforme cada carro chega: placa, nome e telefone. Na volta dele, é só digitar a placa."
        },
        {
          "pergunta": "Meus funcionários entram no preço?",
          "resposta": "Entram. O preço é por loja e cada funcionário tem o próprio login."
        },
        {
          "pergunta": "Como recebo o acesso?",
          "resposta": "Depois que o pagamento é aprovado, a loja é criada e o login chega no e-mail que você digitou no pagamento. Se você já usa a Forbion, pague com o mesmo e-mail da sua conta e entre como sempre entrou, por senha ou pelo Google. Não chegou? Chame no WhatsApp (47) 9120-6366."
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
          "pergunta": "Meus dados ficam com quem?",
          "resposta": "Com você. Se cancelar, você pode pedir uma cópia ou a exclusão dos dados pelo e-mail contato@forbion.digital."
        }
      ],
      "botoes": [
        {
          "rotulo": "Perguntar no WhatsApp",
          "destino": "https://wa.me/554791206366?text=Vi%20o%20site%20da%20Forbion%20e%20quero%20tirar%20uma%20d%C3%BAvida.",
          "tipo": "secundario"
        }
      ],
      "nota": "Ficou com outra dúvida?",
      "titulo_destaque": "antes de assinar."
    },
    "fecho": {
      "id": "fecho",
      "sobretitulo": "",
      "titulo": "Comece hoje com R$ 79 por mês.",
      "apoio": "Você assina, recebe o login por e-mail e começa a agendar.",
      "itens": [],
      "botoes": [
        {
          "rotulo": "Assinar o Essencial",
          "destino": "https://pay.cakto.com.br/3b4vdqb",
          "tipo": "principal"
        },
        {
          "rotulo": "Assinar o Pro por R$ 129",
          "destino": "https://pay.cakto.com.br/3c23rs8_764829",
          "tipo": "secundario"
        },
        {
          "rotulo": "Tirar dúvida no WhatsApp",
          "destino": "https://wa.me/554791206366?text=Vi%20o%20site%20da%20Forbion%20e%20quero%20tirar%20uma%20d%C3%BAvida%20sobre%20os%20planos.",
          "tipo": "link"
        }
      ],
      "nota": "Mensal, sem fidelidade.",
      "titulo_destaque": "Comece hoje com",
      "apoio_destaque": [
        "recebe o login por e-mail"
      ]
    }
  },
  "rodape": {
    "linhas": [
      "Av. Paulista, 777, 15º andar, conj. 15, sala 1084, Bela Vista, São Paulo/SP, CEP 01311-914",
      "contato@forbion.digital · WhatsApp (47) 9120-6366"
    ],
    "links": [
      {
        "rotulo": "Termos de Serviço",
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
        "destino": "https://app.forbion.digital/auth/login"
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
    "dia_rolagem": "Arraste para o lado: são quatro momentos do dia.",
    "menu": "Menu",
    "inicio": "Forbion, página inicial",
    "navegacao": "Navegação principal"
  }
} as const;

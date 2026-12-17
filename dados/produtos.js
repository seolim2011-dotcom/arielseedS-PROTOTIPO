/* Catálogo do site. Edite aqui nomes, categorias, imagens e descrições.
   - categoria: o "slug" de uma das CATEGORIAS abaixo (en = nome em inglês)
   - ficha.caracteristicas: lista de frases
   - ficha.dados: linhas da tabela (rotulo / valor)
   - ficha.tolerancias: codigo, descricao e nivel ("Alta (HR)", "Intermediária (IR)" ou vazio)
   - ficha.observacoes: avisos exibidos abaixo da ficha */

window.CATEGORIAS = [
  {
    "slug": "abobora",
    "nome": "Abóbora",
    "pai": null,
    "en": "Squash"
  },
  {
    "slug": "abobrinha",
    "nome": "Abobrinha",
    "pai": null,
    "en": "Zucchini"
  },
  {
    "slug": "alface",
    "nome": "Alface",
    "pai": null,
    "en": "Lettuce"
  },
  {
    "slug": "alface-americana",
    "nome": "Alface Americana",
    "pai": "alface",
    "en": "Iceberg Lettuce"
  },
  {
    "slug": "alface-crespa",
    "nome": "Alface Crespa",
    "pai": "alface",
    "en": "Leaf Lettuce"
  },
  {
    "slug": "alface-lisa",
    "nome": "Alface Lisa",
    "pai": "alface",
    "en": "Butterhead Lettuce"
  },
  {
    "slug": "alface-romana",
    "nome": "Alface Romana",
    "pai": "alface",
    "en": "Romaine Lettuce"
  },
  {
    "slug": "alface-mini",
    "nome": "Mini Alface",
    "pai": "alface",
    "en": "Mini Lettuce"
  },
  {
    "slug": "beterraba",
    "nome": "Beterraba",
    "pai": null,
    "en": "Beet"
  },
  {
    "slug": "brocolis",
    "nome": "Brócolis",
    "pai": null,
    "en": "Broccoli"
  },
  {
    "slug": "cebola",
    "nome": "Cebola",
    "pai": null,
    "en": "Onion"
  },
  {
    "slug": "cebolinha",
    "nome": "Cebolinha",
    "pai": null,
    "en": "Chives"
  },
  {
    "slug": "chicoria",
    "nome": "Chicória",
    "pai": null,
    "en": "Chicory"
  },
  {
    "slug": "coentro",
    "nome": "Coentro",
    "pai": null,
    "en": "Coriander"
  },
  {
    "slug": "couve-chinesa",
    "nome": "Couve Chinesa",
    "pai": null,
    "en": "Chinese Cabbage"
  },
  {
    "slug": "mamao",
    "nome": "Mamão",
    "pai": null,
    "en": "Papaya"
  },
  {
    "slug": "melancia",
    "nome": "Melancia",
    "pai": null,
    "en": "Watermelon"
  },
  {
    "slug": "melao",
    "nome": "Melão",
    "pai": null,
    "en": "Melon"
  },
  {
    "slug": "pepino-japones",
    "nome": "Pepino Japonês",
    "pai": null,
    "en": "Japanese Cucumber"
  },
  {
    "slug": "pimentao",
    "nome": "Pimentão",
    "pai": null,
    "en": "Bell Pepper"
  },
  {
    "slug": "porta-enxerto-pimentao",
    "nome": "Porta-Enxerto Pimentão",
    "pai": null,
    "en": "Pepper Rootstock"
  },
  {
    "slug": "porta-enxerto-tomate",
    "nome": "Porta-Enxerto Tomate",
    "pai": null,
    "en": "Tomato Rootstock"
  },
  {
    "slug": "quiabo",
    "nome": "Quiabo",
    "pai": null,
    "en": "Okra"
  },
  {
    "slug": "repolho-roxo",
    "nome": "Repolho Roxo",
    "pai": null,
    "en": "Red Cabbage"
  },
  {
    "slug": "rucula",
    "nome": "Rúcula",
    "pai": null,
    "en": "Arugula"
  },
  {
    "slug": "tomate",
    "nome": "Tomate",
    "pai": null,
    "en": "Tomato"
  },
  {
    "slug": "salsa",
    "nome": "Salsa",
    "pai": null,
    "en": "Parsley"
  }
];

window.PRODUTOS = [
  {
    "slug": "alface-americana-aroeira",
    "nome": "Alface Americana Aroeira",
    "categoria": "alface-americana",
    "imagens": [
      "assets/img/produtos/AROEIRA.webp"
    ],
    "tags": [
      "alface",
      "alface aroeira",
      "alfaceamericana",
      "ari-elseeds",
      "arielseeds",
      "aroeira",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta compacta, sendo ela ideal para hidroponia, porém muito bem aceita no plantio convencional (solo), pois pode ser realizado o plantio adensado, ganhando assim em produtividade",
        "Recomendado para comercialização em bandeja, cumbuca ou pacotinho",
        "Boa tolerância ao calor e chuvas",
        "Boa formação de cabeça e uniforme"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Americana Aroeira"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,25 x 0,25m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 90 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde intenso"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-americana-diamante",
    "nome": "Alface Americana Diamante",
    "categoria": "alface-americana",
    "imagens": [
      "assets/img/produtos/DIAMANTE.webp"
    ],
    "tags": [
      "alface",
      "alface diamante",
      "alfaceamericana",
      "ari-elseeds",
      "arielseeds",
      "diamante",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface americana ideal para o cultivo no outono/inverno",
        "Alface que atende tanto mercado in natura, como processado",
        "Excelente uniformidade",
        "Planta de porte grande e pesada",
        "Ótima sanidade, excelente tolerância a fusarium",
        "Aceita muito bem a oscilação de temperatura",
        "Parede da folha grossa e talo curto",
        "Excelente produtividade"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Americana Diamante"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,35 x 0,35 m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Fev – Ago"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "85 a 95 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde intenso"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-americana-frontline",
    "nome": "Alface Americana Frontline",
    "categoria": "alface-americana",
    "imagens": [
      "assets/img/produtos/FRONTLINE.webp"
    ],
    "tags": [
      "alface",
      "alfaceamericana",
      "alfacefrontline",
      "ari-elseeds",
      "arielseeds",
      "frontline",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface americana de verão",
        "Cabeça grande e pesada",
        "Ideal para processamento e mercado fresco",
        "Excelente padronização de cabeça",
        "Tolerância ao calor e chuva",
        "Talo curto",
        "Tolerante ao Fusarium"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Americana FRONTLINE"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,35 x 0,35 m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ago – Fev"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 90 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-americana-irene",
    "nome": "Alface Americana Irene",
    "categoria": "alface-americana",
    "imagens": [
      "assets/img/produtos/IRENE.webp"
    ],
    "tags": [
      "alface",
      "alfaceamericana",
      "alfaceirene",
      "americana",
      "ari-elseeds",
      "arielseeds",
      "irene",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface ideal para cultivo em regiões quentes",
        "Variedade precoce e com boa formação de cabeça",
        "Planta rústica, grande, boa sanidade foliar, adaptável a ambiente diversos",
        "Ótima tolerância ao pendoamento precoce"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Americana Irene"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,35 x 0,35m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ago – Fev | Regiões mais quente ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 85 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-americana-ironwood",
    "nome": "Alface Americana Ironwood",
    "categoria": "alface-americana",
    "imagens": [
      "assets/img/produtos/IRONWOOD.webp"
    ],
    "tags": [
      "alface",
      "alface ironwood",
      "alfaceamericana",
      "ari-elseeds",
      "arielseeds",
      "ironwood",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface americana de verão",
        "Cabeça grande e pesada, ideal para processamento e mercado fresco",
        "Excelente padronização de cabeça",
        "Tolerância ao calor e chuva",
        "Talo curto"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Americana Ironwood"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,30m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ago – Fev"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 90 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-americana-winslow",
    "nome": "Alface Americana Winslow",
    "categoria": "alface-americana",
    "imagens": [
      "assets/img/produtos/WINSLOW-1.webp"
    ],
    "tags": [
      "alface",
      "alfaceamericana",
      "alfacewinslow",
      "ari-elseeds",
      "arielseeds",
      "seeds",
      "semente",
      "sementes",
      "winslow"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface americana de verão",
        "Cabeça de porte grande e pesada",
        "Boa formação de saia (folhas baixeiras)",
        "Ideal para processamento e mercado in natura",
        "Excelente uniformidade e padronização de cabeça",
        "Tolerância as oscilações climáticas (calor e chuva)"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Americana Winslow"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,30m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ago – Fev | Regiões quentes ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 90 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-crespa-cristal",
    "nome": "Alface Crespa Cristal",
    "categoria": "alface-crespa",
    "imagens": [
      "assets/img/produtos/CRISTAL.webp"
    ],
    "tags": [
      "alface",
      "alfacecrespa",
      "alfacecristal",
      "ari-elseeds",
      "arielseeds",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface crespa grande de excelente estrutura e uniformidade",
        "Plantas com folhas eretas, de ótimo recorte e coloração verde",
        "Boa tolerância ao pendoamento precoce",
        "Bom Desempenho em produção Convencional (campo) e hidroponia",
        "Excelente pós-colheita, com menos perdas",
        "Atende tanto mercado in natura, como processado"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Crespa Cristal"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,30m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 90 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-amazonita",
    "nome": "Mini Alface Amazonita",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/AMAZONITA-01.webp",
      "assets/img/produtos/AMAZONITA-02.webp"
    ],
    "tags": [
      "alface",
      "alface amazonita",
      "alfaceamazonita",
      "amazonita",
      "ari-elseeds",
      "arielseeds",
      "minialface",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Material de cor verde clara com folhas do tipo tango, finas e tenras, de excelente aceitação no mercado e grande valor agregado",
        "“Planta multi leaf (múltiplas mini folhas)”",
        "Boa tolerância ao pendoamento",
        "Ótimo sabor"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Amazonita"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde intenso"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Tolerância ao Míldio",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "alface-crespa-pescada",
    "nome": "Alface Crespa Pescada",
    "categoria": "alface-crespa",
    "imagens": [
      "assets/img/produtos/PESCADA.webp"
    ],
    "tags": [
      "alface",
      "alfacecrespa",
      "alfacepescada",
      "ari-elseeds",
      "arielseeds",
      "pescada",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface crespa de ciclo precoce e planta de porte grande",
        "Excelente desempenho em hidroponia e produção convencional (campo)",
        "Ótima tolerância ao pendoamento precoce e queima de borda",
        "Sanidade muito boa no geral",
        "Muito boa crespicidade",
        "Número de folhas muito bom"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Crespa Pescada"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,35 x 0,35m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "70 a 80 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde claro"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "melancia-hibrida-solo",
    "nome": "Melancia Híbrida Solo",
    "categoria": "melancia",
    "imagens": [
      "assets/img/produtos/Melancia-Solo.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "hibrida",
      "melancia",
      "Melancia Solo",
      "melanciahibrida",
      "melanciasolo",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta Vigorosa com excelente cobertura foliar, protegendo os frutos da incidência do sol",
        "Frutos Tipo Crimson Sweet, redondo-ovalado de cor verde escuro e estrias em verde claro",
        "Polpa vermelho brilhante, de ótima textura e sabor",
        "Polpa firme",
        "Ótimo pós-colheita"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Melancia Híbrida Solo"
        },
        {
          "rotulo": "População/stand",
          "valor": "2.000 À 4.000 plantas/ha (dependendo da região)"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Verão no sul | Regiões quentes ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "70 dias em média"
        },
        {
          "rotulo": "Peso médio",
          "valor": "12 a 14 kg"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Co (Antracnose), Fon (Murcha de fusarium)), WMV (Watermelon mosaic virus (Virus do mosaico da melancia)). Tolerância: Co – Colletotrichum orbiculare (Antracnose) Fon – Fusarium oxysporum f. sp. Niveum (Murcha de Fusarium) WMV – Watermelon Mosaic Virus (Vírus do mosaico da melancia)",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "pepino-japones-hibrido-yamarashi",
    "nome": "Pepino Japonês Híbrido Yamarashi",
    "categoria": "pepino-japones",
    "imagens": [
      "assets/img/produtos/YAMARASHI-02.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "pepino",
      "pepinojapones",
      "pepinojaponêsyamarashi",
      "seeds",
      "sementes",
      "yamarashi"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta Rústica vigorosa e com boa brotação lateral",
        "Boa produtividade e cobertura de frutos",
        "Frutos Uniformes, brilhantes e crocantes"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Pepino Japonês Híbrido Yamarashi"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Primavera/Verão"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde escura com espinhos brancos"
        },
        {
          "rotulo": "Tamanho",
          "valor": "Comprimento do fruto: 18 a 22 cm"
        },
        {
          "rotulo": "Peso médio",
          "valor": "135g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Cca – Corynespora cassiicola (Mancha – alvo)",
          "nivel": ""
        },
        {
          "codigo": "",
          "descricao": "Px – Podosphaera xanthii (Oídio)",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "porta-enxerto-para-pimentao-hibrido-cronos",
    "nome": "Porta-Enxerto para Pimentão Híbrido Cronos",
    "categoria": "porta-enxerto-pimentao",
    "imagens": [
      "assets/img/produtos/PORTA-ENXERTO-CRONOS.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "cronos",
      "porta-enxerto",
      "porta-enxertopimentãocronos",
      "portaenxerto",
      "portaenxertopimentão"
    ],
    "ficha": {
      "caracteristicas": [
        "Habilidade especial: Caule profundo e robusto, de raízes fortes para facilitar a enxertia",
        "Este vigoroso porta-enxerto é resistênte a uma variedade de doenças transmitidas pelo solo e nematóides",
        "Use este porta-enxerto para enxertia em plantas de pimentão híbridas e observe o aumento significativo da vigor e produção",
        "O porta-enxerto também aumenta a tolerância a temperaturas variáveis",
        "Este porta-enxerto possui resistência a muitas doenças transmitidas pelo solo, conforme abaixo:",
        "TOLERÂNCIA ALTA: ToMV, V TOLERÂNCIA INTERMEDIÁRIA: Pc, B, TMV, PVY, M"
      ],
      "dados": [
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Fev – Ago | Regiões quentes ano todo"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Alta – Intermediária",
          "nivel": ""
        },
        {
          "codigo": "ToMV",
          "descricao": "Vírus do mosaico do tomate",
          "nivel": ""
        },
        {
          "codigo": "B (BW)",
          "descricao": "Murcha bacteriana de Ralstonia solanacearum",
          "nivel": ""
        },
        {
          "codigo": "Verticillium albo-atrum",
          "descricao": "Murcha por Verticillium albo-atrum",
          "nivel": ""
        },
        {
          "codigo": "P. Capsici",
          "descricao": "Podridão de raiz e fruto Buckeye (Phytophthora capsici)",
          "nivel": ""
        },
        {
          "codigo": "V (Va)",
          "descricao": "Verticillium wilt (murcha por Verticillium)",
          "nivel": ""
        },
        {
          "codigo": "Pc",
          "descricao": "Nematóides Meloidogyne",
          "nivel": ""
        },
        {
          "codigo": "PVY",
          "descricao": "Vírus do amarelecimento da batata (Potato Virus Yellow)",
          "nivel": ""
        },
        {
          "codigo": "M",
          "descricao": "Nematoides Meloidogyne",
          "nivel": ""
        }
      ],
      "observacoes": [
        "Esta variedade deve ser usada apenas como porta-enxerto, uma vez que os pequenos frutos verdes produzidos pelo porta-enxerto não são adequados para consumo."
      ]
    }
  },
  {
    "slug": "porta-enxerto-para-tomate-hibrido-tl02",
    "nome": "Porta-Enxerto para Tomate Híbrido TL02",
    "categoria": "porta-enxerto-tomate",
    "imagens": [
      "assets/img/produtos/PORTA-ENXERTO-TL02.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "porta-enxerto",
      "porta-enxertotomatetl02",
      "portaenxertomate",
      "seeds",
      "tl02",
      "tomate"
    ],
    "ficha": {
      "caracteristicas": [
        "Habilidade Especial: Forte resistência ao cancro bacteriano (BC) e murcha bacteriana (BW)",
        "Este vigoroso porta-enxerto é resistênte a uma série de doenças do solo e nematóides",
        "Utilize este porta-enxerto para enxertia em plantas de tomate híbridas e observe o aumento significativo de vigor e rendimento",
        "O porta-enxerto também aumenta a tolerância a variações de temperatura",
        "Este porta-enxerto possui resistência a várias doenças, conforme abaixo:",
        "TOLERÂNCIA ALTA: ToMV(Tm-2a), Va, Vd, Fol: 0-3, For, Pl, B(BW), BC",
        "TOLERÂNCIA INTERMEDIÁRIA: NematÓides das galhas (Ma, Mi, Mj)"
      ],
      "dados": [],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Alta – Intermediária ÉPOCA DE SEMEADURA: Regiões frias Fev – Ago | Regiões quentes ano todo",
          "nivel": ""
        },
        {
          "codigo": "ToMV",
          "descricao": "Vírus do mosaico do tomate",
          "nivel": ""
        },
        {
          "codigo": "B (BW)",
          "descricao": "Ralstonia solanacearum/Murcha bacteriana",
          "nivel": ""
        },
        {
          "codigo": "V (Va)",
          "descricao": "Murcha de Verticillium albo atrum",
          "nivel": ""
        },
        {
          "codigo": "V (Vd)",
          "descricao": "Murcha de Verticillium dahliae",
          "nivel": ""
        },
        {
          "codigo": "Fol 0-3",
          "descricao": "Fusarium oxysporum f.sp.lycopersici. Raças: 0, 1, 2 e 3",
          "nivel": ""
        },
        {
          "codigo": "For",
          "descricao": "Fusarium oxysporum f.sp.radicis; lycopersici/Murcha coronária e podridão radicular",
          "nivel": ""
        },
        {
          "codigo": "Pi",
          "descricao": "Pyrenochaeta lycopersicil/Podridão radicular coriácea",
          "nivel": ""
        },
        {
          "codigo": "BC",
          "descricao": "Bactéria Clavibacter michiganensis subsp michiganensis (Cmm)/Cancro bacteriano",
          "nivel": ""
        },
        {
          "codigo": "M",
          "descricao": "Nematoides Meloidogyne/Galhas das raízes (Ma, Mi, Mj)",
          "nivel": ""
        }
      ],
      "observacoes": [
        "Esta variedade deve ser usada apenas como porta-enxerto, uma vez que os pequenos frutos verdes produzidos pelo porta-enxerto não são adequados para consumo."
      ]
    }
  },
  {
    "slug": "cluster-tomate-penca-hibrido-ducatino",
    "nome": "Cluster (Tomate Penca) Híbrido Ducatino",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/DUCATINO-01.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "ducatino",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomateducatino"
    ],
    "ficha": {
      "caracteristicas": [
        "Crescimento Indeterminado",
        "Formato do cacho Espinha de peixe",
        "Cultivo protegido ou campo aberto",
        "Fixação alta do fruto à penca, mesmo depois de maduro",
        "Muito saboroso"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate Indeterminado Híbrido Ducatino Cluster (Tomate Penca)"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Fev – Ago | Regiões quentes ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "110 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho"
        },
        {
          "rotulo": "Número de frutos por penca",
          "valor": "8 a 18"
        },
        {
          "rotulo": "Peso do fruto",
          "valor": "8 a 12g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "N",
          "descricao": "Nematóide (Ma, Mi, Mj)",
          "nivel": ""
        },
        {
          "codigo": "F2",
          "descricao": "Fusarium 2",
          "nivel": ""
        },
        {
          "codigo": "On",
          "descricao": "Oídio",
          "nivel": ""
        },
        {
          "codigo": "Cf",
          "descricao": "Cladosporium (raça 1-5)",
          "nivel": ""
        },
        {
          "codigo": "ToMV",
          "descricao": "tomato Mosaic Virus",
          "nivel": ""
        },
        {
          "codigo": "TSWV",
          "descricao": "Tomato spotted wilt vírus ( Vira cabeça)",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "abobora-hibrida-jacira",
    "nome": "Abóbora Híbrida Jacira",
    "categoria": "abobora",
    "imagens": [
      "assets/img/produtos/JACIRA-01.webp"
    ],
    "tags": [
      "abóbora",
      "abóborahíbrida",
      "abóborajacira",
      "ari-elseeds",
      "arielseeds",
      "jacira",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta compacta com muito bom pegamento e cobertura de frutos",
        "Fruto tipo “Mini Paulista” com casca creme e estrias de coloração verde escura",
        "Polpa de coloração alaranjada escura, firme e com pequena cavidade de sementes na base",
        "Boa capacidade de transporte e armazenamento pós colheita"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Abóbora Híbrida Jacira"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "1,50 x 2,00m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Set – Jan | Regiões quentes ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "90 a 110 dias"
        },
        {
          "rotulo": "Peso médio",
          "valor": "800 a 1200grs"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-romana-verde-parma",
    "nome": "Alface Romana Verde Parma",
    "categoria": "alface-romana",
    "imagens": [
      "assets/img/produtos/ALFACE-PARMA.webp"
    ],
    "tags": [
      "alfaceparma",
      "alfaceparmaromanaverde",
      "alfaceromanaverde",
      "ari-elseeds",
      "arielseeds",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta de porte grande, pesada e excelente formação de cartucho",
        "Ótima aceitação, tanto mercado in natura, como processado (alto rendimento)",
        "Boa tolerância às chuvas e calor",
        "talo curto",
        "Destaca-se pelo sabor adocicado"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Romana Verde Parma"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,30m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde intenso"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "cebolinha-hibrida-anambe",
    "nome": "Cebolinha Híbrida Anambé",
    "categoria": "cebolinha",
    "imagens": [
      "assets/img/produtos/ANAMBE-02.webp"
    ],
    "tags": [
      "anambé",
      "ari-elseeds",
      "arielseeds",
      "cebolinha",
      "cebolinhaanambé",
      "cebolinhahíbrida",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Cebolinha de folhas híbrida",
        "Planta ereta, com bom perfolhamento na base",
        "Folhas de coloração escura e com boa cerosidade e tolerância a doenças foliares",
        "Boa adaptação para cultivo de solo ou hidroponia",
        "Apta para colheita por corte ou planta inteira com boa tolerância ao transporte"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Cebolinha Híbrida Anambé"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde escuro"
        },
        {
          "rotulo": "Tamanho",
          "valor": "35 a 40cm"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "coentro-long-standing",
    "nome": "Coentro Long Standing",
    "categoria": "coentro",
    "imagens": [
      "assets/img/produtos/LONG-STANDING-01.webp",
      "assets/img/produtos/LONG-STANDING-02.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "coentro",
      "coentro long standing",
      "long standing",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta rústica (ótima tolerância ao pendoamento) e muito volumosa",
        "Folhas largas e verdes escuras",
        "Ótima adaptação tanto campo, como hidroponia",
        "Baixa limpeza de folhas e ótimo rendimento",
        "Aroma intenso",
        "Boa tolerância às doenças"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Coentro Long Standing"
        },
        {
          "rotulo": "Semeio",
          "valor": "5 a 8 sementes por célula (quando semeado em bandeja), caso o semeio seja direto ao solo, pode ser utilizado 20 a 30 kilos de semente por hectare"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "50 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde intenso"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "tomate-indeterminado-cluster-hibrido-cruyff-14",
    "nome": "Tomate Indeterminado “Cluster” Híbrido CRUYFF 14",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/CRUYFF-14-01.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "Cruyff 14 Indeterminado",
      "cruyff14",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomatehibrido"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta de crescimento indeterminado com bom vigor",
        "Boa resistência Às principais doenças foliares",
        "Frutos tipo “cluster”, adaptados para colheita em pencas",
        "Frutos de tamanho médio, firmes e com boa retenção na penca",
        "Excelente sabor e textura"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate Indeterminado “Cluster” Híbrido CRUYFF 14"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano Todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "90 dias (após transplante)"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho"
        },
        {
          "rotulo": "Tamanho",
          "valor": "7,0 a 5,0cm"
        },
        {
          "rotulo": "Peso médio",
          "valor": "70 a 80g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "V2",
          "descricao": "Verticillium dahliae (Murcha de verticílio raças 1 e 2)",
          "nivel": ""
        },
        {
          "codigo": "N",
          "descricao": "Meloidogyne spp. (Nematoide das galhas)",
          "nivel": ""
        },
        {
          "codigo": "F2 = Fol",
          "descricao": "Fusarium oxysporum fsp. lycopersici (Fusarium raças 1 e 2)",
          "nivel": ""
        },
        {
          "codigo": "",
          "descricao": "TYLCV = Tomato Yellow Leaf Curl",
          "nivel": ""
        },
        {
          "codigo": "",
          "descricao": "Virus (Geminivirus)",
          "nivel": ""
        },
        {
          "codigo": "",
          "descricao": "TMV = Tobacco Mosaic Virus (Mosaico do Tabaco)",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "tomate-determinado-italiano-hibrido-eati-01030",
    "nome": "Tomate Determinado Italiano Híbrido EATI 01030",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/EATI-01030-01.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "EATI 01030",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomatedeterminadoitaliano",
      "tomatehibridodeterminado",
      "TomateHíbridoEATI 01030"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta de crescimento determinado com muito bom vigor vegetativo e boa cobertura dos frutos",
        "Frutos tipo “italiano”, com muito boa firmeza e tolerância ao transporte em grandes distâncias",
        "Coloração vermelho intenso e bom sabor"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate Determinado Italiano Híbrido EATI 01030"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "90 dias (após transplante)"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho"
        },
        {
          "rotulo": "Tamanho",
          "valor": "9,0 a 5,5cm (média)"
        },
        {
          "rotulo": "Peso médio",
          "valor": "200 a 220g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "V",
          "descricao": "Verticillium dahliae (Murcha de verticílio)",
          "nivel": ""
        },
        {
          "codigo": "N",
          "descricao": "Meloidogyne spp. (Nematoide das galhas)",
          "nivel": ""
        },
        {
          "codigo": "F2 = Fol",
          "descricao": "Fusarium oxysporum fsp. lycopersici, (Fusarium raças 1 e 2)",
          "nivel": ""
        },
        {
          "codigo": "TYLCV",
          "descricao": "Tomato Yellow Leaf Curl Virus (Geminivirus)",
          "nivel": ""
        },
        {
          "codigo": "TSWV",
          "descricao": "Tomato Spotted Wilt Virus (Vira-cabeça)",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "tomate-determinado-italiano-hibrido-eati-05040",
    "nome": "Tomate Determinado Italiano Híbrido EATI 05040",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/EATI-05040-01.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "EATI 05040",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomatedeterminadoitaliano",
      "tomateEATI05040"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta de crescimento determinado com muito bom vigor vegetativo e boa cobertura dos frutos",
        "Frutos tipo “italiano”, com muito boa firmeza e tolerância ao transporte em grandes distâncias",
        "Coloração vermelho intenso e bom sabor"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate Determinado Italiano Híbrido EATI 05040"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo, evitando épocas com excesso de chuvas"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "90 dias (após transplante)"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho"
        },
        {
          "rotulo": "Tamanho",
          "valor": "9,0 a 5,0cm (média)"
        },
        {
          "rotulo": "Peso médio",
          "valor": "190 a 210g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "V",
          "descricao": "Verticillium dahliae (Murcha de verticílio)",
          "nivel": ""
        },
        {
          "codigo": "N",
          "descricao": "Meloidogyne spp. (Nematoide das galhas)",
          "nivel": ""
        },
        {
          "codigo": "F2 = Fol",
          "descricao": "Fusarium oxysporum fsp. lycopersici, (Fusarium raças 1 e 2)",
          "nivel": ""
        },
        {
          "codigo": "TYLCV",
          "descricao": "Tomato Yellow Leaf Curl Virus (Geminivirus)",
          "nivel": ""
        },
        {
          "codigo": "TSWV",
          "descricao": "Tomato Spotted Wilt Virus (Vira-cabeça)",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "tomate-italiano-saladete-hibrido-pycui",
    "nome": "Tomate Italiano Saladete Híbrido Pycuí",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/PYCUI-02.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "pycui",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomatehibridoitaliano",
      "tomatepycui",
      "tomatesaladete"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta de crescimento determinado com muito bom vigor vegetativo e boa cobertura dos frutos",
        "Frutos tipo “italiano”, com muito boa firmeza e tolerância ao transporte em grandes distâncias",
        "Coloração vermelho intenso e bom sabor"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate Italiano Saladete Híbrido Pycuí"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Out – Jan | Regiões quente ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "90 a 100 dias após semeadura"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho intenso"
        },
        {
          "rotulo": "Tamanho",
          "valor": "9,0 a 4,5cm (média)"
        },
        {
          "rotulo": "Peso médio",
          "valor": "150 a 180g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "V",
          "descricao": "Verticillium dahliae (Murcha de verticílio)",
          "nivel": ""
        },
        {
          "codigo": "N",
          "descricao": "Meloidogyne spp. (Nematoide das galhas)",
          "nivel": ""
        },
        {
          "codigo": "F2 = Fol",
          "descricao": "Fusarium oxysporum fsp. lycopersici, (Fusarium raças 1 e 2)",
          "nivel": ""
        },
        {
          "codigo": "TYLCV",
          "descricao": "Tomato Yellow Leaf Curl Virus (Geminivirus)",
          "nivel": ""
        },
        {
          "codigo": "TSWV",
          "descricao": "Tomato Spotted Wilt Virus (Vira-cabeça)",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "tomate-saladete-hibrido-red-baron",
    "nome": "Tomate Saladete Híbrido Red Baron",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/RED-BARON-01.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "redbaron",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomatehibridosaladete",
      "tomateredbaron",
      "tomatesaladete"
    ],
    "ficha": {
      "caracteristicas": [
        "O tomate red baron é um fruto do tipo saladete com alto rendimento por planta",
        "Frutos com excelente padrão e firmeza da base ao ponteiro",
        "Ótimo rendimento por caixa"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate Saladete Híbrido Red Baron"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Fev – Ago | Regiões quente ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "100 a 110 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho"
        },
        {
          "rotulo": "Peso médio",
          "valor": "160 a 180g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "V",
          "descricao": "Verticillium dahliae (Murcha de verticilio raça 1)",
          "nivel": ""
        },
        {
          "codigo": "Ma",
          "descricao": "Meloidogyne arenaria",
          "nivel": ""
        },
        {
          "codigo": "Mi",
          "descricao": "Meloidogyne incognita",
          "nivel": ""
        },
        {
          "codigo": "Mj",
          "descricao": "Meloidogyne javanica",
          "nivel": ""
        },
        {
          "codigo": "F3 = Fol",
          "descricao": "Fusarium oxysporum fsp. lycopersici, (Fusarium raças 1,2 e 3)",
          "nivel": ""
        },
        {
          "codigo": "TYLCV",
          "descricao": "Tomato Yellow Leaf Curl Virus (Geminivirus)",
          "nivel": ""
        },
        {
          "codigo": "TSWV",
          "descricao": "Tomato Spotted Wilt Virus (Vira-cabeça)",
          "nivel": ""
        },
        {
          "codigo": "",
          "descricao": "PST = Pseudomonas syringae pv. tomato",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "tomate-grape-hibrido-frutilla",
    "nome": "Tomate Grape Híbrido Frutilla",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/FRUTILLA-01.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "frutilla",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomatefrutilla",
      "tomategrape",
      "tomategrapefrutilla"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta de crescimento indeterminado com muito bom vigor vegetativo e boa cobertura dos frutos",
        "Frutos tipo “italiano”, com muito boa firmeza e tolerância ao transporte em grandes distâncias",
        "Coloração vermelho intenso e bom sabor"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate grape híbrido"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Fev – Ago | Regiões quente ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "110 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho"
        },
        {
          "rotulo": "Peso médio",
          "valor": "15g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "TYLCV",
          "descricao": "Tomato Yellow Leaf Curl Virus (Geminivirus)",
          "nivel": ""
        },
        {
          "codigo": "TMV",
          "descricao": "Tobacco mosaic Virus",
          "nivel": ""
        },
        {
          "codigo": "TSWV",
          "descricao": "Tomato Spotted Wilt Virus",
          "nivel": ""
        },
        {
          "codigo": "",
          "descricao": "Va Verticillium albo-atrum",
          "nivel": ""
        },
        {
          "codigo": "",
          "descricao": "Vd Verticillium dahliae",
          "nivel": ""
        },
        {
          "codigo": "Fol 1-2",
          "descricao": "Fusarium oxysporum f.sp. lycopersici (raças 1 e 2)",
          "nivel": ""
        },
        {
          "codigo": "Ma",
          "descricao": "Meloidogyne arenaria",
          "nivel": ""
        },
        {
          "codigo": "Mi",
          "descricao": "Meloidogyne incognita",
          "nivel": ""
        },
        {
          "codigo": "Mj",
          "descricao": "Meloidogyne javanica",
          "nivel": ""
        },
        {
          "codigo": "Cf",
          "descricao": "Cladosporium fulvum",
          "nivel": ""
        },
        {
          "codigo": "Pn",
          "descricao": "Pseudoidium neolycopersici",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "chicoria-rossa-di-trevisso-precoce",
    "nome": "Chicória Rossa Di Trevisso Precoce",
    "categoria": "chicoria",
    "imagens": [
      "assets/img/produtos/CHICORIA-ROSSA-DI-TREVISSO-PRECOCE.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "chicoriaradicchi",
      "chicoriarossa",
      "chicóriarossaditrevissoprecoce",
      "radicchi",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Radicchio omogeneo, compatto, rosso intenso brilhante",
        "Compacto, homogêneo, cabeças vermelhas brilhantes"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Chicória Rossa Di Trevisso Precoce “radicchi” Vermelha"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "Precoce 65 A 70 dias"
        },
        {
          "rotulo": "Variedade com média",
          "valor": "20 a 22cm de altura"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Aparafusamento",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "chicoria-bella-rossa",
    "nome": "Chicória Bella Rossa",
    "categoria": "chicoria",
    "imagens": [
      "assets/img/produtos/CHICORIA-PALLA-ROSSA.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "bellarossa",
      "chicoriabella",
      "chicóriapallarossa",
      "pallarossa",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Cabeças vermelhas pesadas e profundas",
        "Variedade muito produtiva",
        "Planta com ótima formação de saia, proporcionando tamanho grande às cabeças",
        "Destinada ao mercado fresco (cumbuca ou bandeja) e processado"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Chicória roxa palla rossa radicchio vermelha"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "Precoce 80 A 85 dias"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "pepino-japones-hibrido-kuroobi",
    "nome": "Pepino Japonês Híbrido Kuroobi",
    "categoria": "pepino-japones",
    "imagens": [
      "assets/img/produtos/KUROOBI-1.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "kuroobi",
      "pepino",
      "pepinohibridokuroobi",
      "pepinojapones",
      "pepinokuroobi",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Tolerância a doenças complexas",
        "Esta variedade é o pepino japonês sem arrotos mais popular, tanto para campo aberto quanto para estufa",
        "Tipo de corte japonês",
        "Produção precoce e intensa",
        "Muito fácil de cultivar"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Pepino Japonês Híbrido Kuroobi"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias fev – ago | Regiões quentes ano todo"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde profundo brilhante"
        },
        {
          "rotulo": "Tamanho",
          "valor": "Comprimento do fruto 22 a 30cm"
        },
        {
          "rotulo": "Peso médio",
          "valor": "90 a 100g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Esta variedade caracteriza-se pela sua resistência a duas doenças principais",
          "nivel": ""
        },
        {
          "codigo": "",
          "descricao": "Possui alta resistência ao oídio (Sf) e à ferrugem de Corynespora e mancha alvo (Cca) e resistência intermediária ao ZYMV",
          "nivel": ""
        },
        {
          "codigo": "Sf",
          "descricao": "Oídio (Sphaerotheca fuliginea)",
          "nivel": "Alta (HR)"
        },
        {
          "codigo": "Cca",
          "descricao": "praga de Corynespora e mancha alvo (corynespora casicola)",
          "nivel": "Alta (HR)"
        },
        {
          "codigo": "ZYMV",
          "descricao": "vírus do mosaico amarelo de abobrinha (ZYMV)",
          "nivel": "Intermediária (IR)"
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "quiabo-hibrido-xingo",
    "nome": "Quiabo Híbrido Xingó",
    "categoria": "quiabo",
    "imagens": [
      "assets/img/produtos/XINGO.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "quiabo",
      "quiabohibrido",
      "quiabohibridoxingo",
      "quiaboxingo",
      "seeds",
      "sementes",
      "xingo"
    ],
    "ficha": {
      "caracteristicas": [
        "Alta produtividade",
        "Frutos eretos, formato padronizado e excelente coloração",
        "Planta compacta",
        "Sanidade muito boa no geral (planta e fruto)",
        "Planta compacta, entre-nós curtos, crescimento indeterminado e boa ramificação lateral",
        "Frutificação precoce, alto pegamento de frutos e produtiviodade",
        "Frutos de coloração verde claro, cilíndricos e pouca presença de espinhos"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Quiabo Híbrido Xingó"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo (evitando-se épocas/regiões mais frias)"
        },
        {
          "rotulo": "Início produção",
          "valor": "35 a 45 dias"
        },
        {
          "rotulo": "Tamanho",
          "valor": "16,0 x 2,0cm"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "melancia-hibrida-berlim",
    "nome": "Melancia Híbrida Berlim",
    "categoria": "melancia",
    "imagens": [
      "assets/img/produtos/BERLIM.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "berlim",
      "melanciaberlim",
      "melanciahibrida",
      "melanciahibridaberlim",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta compacta com bom pegamento de frutos",
        "Recomendado plantio com mudas e uso de polinizador",
        "Melancia triplóide, sem sementes (eventualmente pode formar algumas sementes)",
        "Frutos redondos, casca rajada e polpa de coloração amarela intensa"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Melancia híbrida berlim tipo triplóide"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões quentes ano todo e no verão região sul"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "70 dias (altas temperaturas) 95 (temperaturas amenas)"
        },
        {
          "rotulo": "Peso médio",
          "valor": "3,5 a 4,0kg"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "melao-hibrido-gold",
    "nome": "Melão Híbrido Gold",
    "categoria": "melao",
    "imagens": [
      "assets/img/produtos/GOLD.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "melaogold",
      "melaohibrido",
      "melaohibridogold",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Gold é uma planta vigorosa, com boa cobertura foliar para proteger os frutos da escaldadura (queima pelo sol) e ciclo precoce",
        "O fruto, de coloração amarelo-ouro uniforme, apresenta muito boa pós-colheita e tamanho ideal para o mercado",
        "Polpa firme e crocante, com brix elevado e sabor intenso"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Melão Híbrido Gold"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "65 a 70 dias"
        },
        {
          "rotulo": "Peso médio",
          "valor": "2,2 a 2,5kg"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mamao-hibrido-eamp0709",
    "nome": "Mamão Híbrido T. Nº1 EAMP0709",
    "categoria": "mamao",
    "imagens": [
      "assets/img/produtos/EAMP0709.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "EAMP0709",
      "mamaohibrido",
      "mamaohíbridoEAMP0709",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta alta e com crescimento vigoroso",
        "Muito bom pegamento de frutos",
        "Frutos alongados (padrão T. Nº1), muito uniformes",
        "Coloração interna alaranjada intensa, polpa firme e com brix elevado",
        "Boa pós-colheita e tolerância ao transporte"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mamão híbrido T. Nº1 EAMP 0709"
        },
        {
          "rotulo": "Tipo",
          "valor": "T. Nº1"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "2×2 a 2×2,5m"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "210 a 300 dias"
        },
        {
          "rotulo": "Peso médio",
          "valor": "1,3 a 1,5kg"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "repolho-roxo-hibrido-eg-purple-vein",
    "nome": "Repolho Roxo Híbrido Eg Purple Vein",
    "categoria": "repolho-roxo",
    "imagens": [
      "assets/img/produtos/EG-PURPLE-VEIN.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "repolhohibrido",
      "repolhoroxo",
      "Repolhoroxohíbridoegpurplevein",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Repolho roxo ciclo precoce",
        "Excelente uniformidade arredondado",
        "Cabeça compacta e pesada"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Repolho Roxo Híbrido Eg Purple Vein"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Peso médio",
          "valor": "2 a 2,5kg"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-americana-greise",
    "nome": "Alface Americana Greise",
    "categoria": "alface-americana",
    "imagens": [
      "assets/img/produtos/GREISE.webp"
    ],
    "tags": [
      "alface",
      "alfaceamericana",
      "alfacegreise",
      "ari-elseeds",
      "arielseeds",
      "greise",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface americana ideal para o cultivo no inverno",
        "Planta de porte grande e pesada, boa formação de saia (folhas baixeiras)",
        "Ideal para processamento e mercado fresco",
        "Excelente cobertura e sanidade foliar",
        "Ótima tolerância ao míldio (bremia lactucae)",
        "Talo curto"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Americana Greise"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,35 x 0,35 m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Fev – Ago"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "85 a 95 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde-intenso"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-crespa-onix",
    "nome": "Alface Crespa Ônix",
    "categoria": "alface-crespa",
    "imagens": [
      "assets/img/produtos/ONIX.webp"
    ],
    "tags": [
      "alface",
      "alfacecrespa",
      "alfacepescada",
      "ari-elseeds",
      "arielseeds",
      "pescada",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta muito firme, excelente pós colheita",
        "Possui ótimo número de folhas",
        "Muito boa sanidade foliar e crespicidade",
        "Ótima tolerância ao pendoamento precoce e queima de borda",
        "Maior tolerância às doenças",
        "Atende tanto plantio; convencional (campo) como hidroponia"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Crespa Ônix"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,30m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 90 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde escuro"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-lisa-itapema",
    "nome": "Alface Lisa Itapema",
    "categoria": "alface-lisa",
    "imagens": [
      "assets/img/produtos/ITAPEMA.webp"
    ],
    "tags": [
      "alface",
      "alfaceitapema",
      "alfacelisa",
      "ari-elseeds",
      "arielseeds",
      "itapema",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface de coloração verde-Clara, aveludada, macia, ótimo sabor",
        "Boa tolerância ao pendoamento",
        "Plantas de excelente tamanho e uniformidade",
        "Material precoce"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Lisa Itapema"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,30m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "65 a 80 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde claro"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-ana-maria",
    "nome": "Mini Alface Ana Maria",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/ANA-MARIA-MINI.webp"
    ],
    "tags": [
      "alface",
      "alfaceanamaria",
      "anamaria",
      "ari-elseeds",
      "arielseeds",
      "minialface",
      "minialfaceanamaria",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Mini Alface Romana Roxa",
        "planta rústica, compacta e de ótimo pós-colheita",
        "excelente formação de cartucho, folhas levemente arredondadas, formato de rosa e coloração roxA intensA brilhante",
        "Multi leaf (múltiplas folhas)",
        "melhor aproveitamento da área de plantio",
        "cultivo convencional (solo)",
        "ou hidroponia",
        "mercado diferenciado (in natura ou higienizados)",
        "excelente tolerância ao pendoamento",
        "talo curto",
        "além de saborosa, enfeita muito bem seu prato"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Romana Roxa"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Roxa"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "ao Míldio",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-beijupira",
    "nome": "Mini Alface Beijupirá",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/BEUJUPIRA-MINI.webp"
    ],
    "tags": [
      "alface",
      "AlfaceBeijupirá",
      "ari-elseeds",
      "arielseeds",
      "beijupiramini",
      "minialface",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta rústica, compacta e de ótimo pós-colheita",
        "Folhas repicadas",
        "Multi leaf (múltiplas folhas)",
        "Melhor aproveitamento da área de plantio",
        "Cultivo convencional (solo) ou hidroponia",
        "Mercado diferenciado (in natura ou higienizados – mix)"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Beijupirá"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Fev – Ago"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "55 a 65 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde Claro"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-bihai",
    "nome": "Mini Alface Bihai",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/BIHAI-MINI.webp"
    ],
    "tags": [
      "alface",
      "ari-elseeds",
      "arielseeds",
      "bihai",
      "minialface",
      "minialfacebihai",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta rústica, compacta e de ótimo pós colheita",
        "Folhas repicadas e coloração roxa",
        "Multi leaf (múltiplas folhas)",
        "Melhor aproveitamento da área de plantio",
        "Cultivo convencional (solo) ou hidroponia",
        "Mercado diferenciado (in natura ou higienizados – mix)",
        "Excelente tolerância ao pendoamento",
        "Par perfeito para a mini Alface Tango Beijupira (Verde-Clara)"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Tango Roxa"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Fev – Ago"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "55 a 65 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Roxa"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-congrio",
    "nome": "Mini Alface Congrio",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/CONGRIO-MINI.webp"
    ],
    "tags": [
      "alface",
      "ari-elseeds",
      "arielseeds",
      "congrio",
      "minialface",
      "minialfacecongrio",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Mini Alface Romana",
        "Planta rústica, compacta e de ótimo pós-colheita",
        "Excelente formação de cartucho, folhas no estilo canoa (ótimo para rechear) e coloração verde",
        "Multi leaf (múltiplas folhas)",
        "Melhor aproveitamento da área de plantio",
        "Cultivo convencional (solo) ou hidroponia",
        "Mercado diferenciado (in natura ou higienizados)",
        "Excelente tolerância ao pendoamento",
        "Talo curto"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Congrio"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-lenita",
    "nome": "Mini Alface Lenita",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/LENITA-MINI.webp"
    ],
    "tags": [
      "alface",
      "ari-elseeds",
      "arielseeds",
      "lenita",
      "minialface",
      "minialfacelenita",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta rústica, compacta e de ótimo pós-colheita",
        "Alface mimosa e coloração roxa brilhante",
        "Multi leaf (múltiplas folhas)",
        "Melhor aproveitamento da área de plantio",
        "Cultivo convencional (solo) ou hidroponia",
        "Mercado diferenciado (in natura ou higienizados – mix)",
        "Excelente tolerância ao pendoamento"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Lenita"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Fev – Ago"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "55 a 65 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Roxa"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-labiosa",
    "nome": "Mini Alface Labiosa",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/LABIOSA-MINI.webp"
    ],
    "tags": [
      "alface",
      "ari-elseeds",
      "arielseeds",
      "labiosa",
      "minialface",
      "minialfacelabiosa",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Mini Alface Romana",
        "Planta rústica, compacta e de ótimo pós-colheita",
        "Excelente formação de cartucho, folhas levemente enrugadas",
        "Multi leaf (múltiplas folhas)",
        "melhor aproveitamento da área de plantio",
        "Cultivo convencional (solo) ou hidroponia",
        "Mercado diferenciado (in natura ou higienizados)",
        "Excelente tolerância ao pendoamento",
        "Talo curto",
        "Par perfeito para a mini Alface Romana congrio"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Labiosa"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "55 a 65 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Roxa Intensa Brilhante"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-marchal",
    "nome": "Mini Alface Marchal",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/MARCHAL-MINI.webp"
    ],
    "tags": [
      "alface",
      "ari-elseeds",
      "arielseeds",
      "marchal",
      "minialface",
      "minialfacemarchal",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta compacta de cor verde-Escura com folhas bastante repicadas, de excelente aceitação no mercado e grande valor agregado",
        "Material multi leaf (múltiplas mini folhas)",
        "Produto diferenciado"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Marchal"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde Escura"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "mini-alface-povoa",
    "nome": "Mini Alface Povoa",
    "categoria": "alface-mini",
    "imagens": [
      "assets/img/produtos/POVOA-MINI.webp"
    ],
    "tags": [
      "alface",
      "ari-elseeds",
      "arielseeds",
      "minialface",
      "minialfacepovoa",
      "minipovoa",
      "povoa",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Mini romana de excelente sabor e de coloração verde-clara",
        "Recomenda-se a comercialização e consumo, apenas do coração, para agregar mais valor ao produto final;|",
        "Excelente aceitação no mercado e com ótimo sabor",
        "Gem = Forma coração compacto",
        "Sugestão Forma par perfeito com Labiosa"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mini Alface Romana Gem Povoa"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "beterraba-vino",
    "nome": "Beterraba Vino",
    "categoria": "beterraba",
    "imagens": [
      "assets/img/produtos/BETERRABA-VINO.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "beterraba",
      "beterrabavino",
      "seeds",
      "sementes",
      "vino"
    ],
    "ficha": {
      "caracteristicas": [
        "Altamente tolerante à mancha foliar cercospora",
        "moderadamente tolerante ao míldio e oídio",
        "Tolerante à rizoctonia",
        "Altura máxima da planta : 30-33 cm",
        "Hábito da folha: Totalmente ereto",
        "Cor da folha: Verde brilhante com algum vermelho",
        "Potencial de Rendimento Muito alto DE primeira qualidade"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Beterraba Vino"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 – 65 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho escuro"
        },
        {
          "rotulo": "Altura máxima",
          "valor": "30 – 33 cm"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "cebola-hibrida-tororo",
    "nome": "Cebola Híbrida Tororó",
    "categoria": "cebola",
    "imagens": [
      "assets/img/produtos/TORORO.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "cebola",
      "cebolahibrida",
      "cebolahibridatororo",
      "seeds",
      "sementes",
      "tororo"
    ],
    "ficha": {
      "caracteristicas": [
        "Cebola de dias curtos precoce",
        "Alta adaptação à plantios; adensados e boa tolerância à herbicidas",
        "Plantas eretas e com boa cerosidade",
        "Bulbos redondos, firmes e boa coloração de casca"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Cebola Híbrida Tororó"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Fev – Mai"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "135 dias (dependendo da região)"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "cebola-hibrida-chibante",
    "nome": "Cebola Híbrida Chibante",
    "categoria": "cebola",
    "imagens": [
      "assets/img/produtos/CHIBANTE.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "cebola",
      "cebolachibante",
      "cebolahibridachibante",
      "chibante",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Cebola de dias curtos",
        "Ciclo precoce",
        "Tolerância à herbicidas",
        "Folhas eretas e com excelente sanidade foliar",
        "Pele de cor escura, ideal para o mercado, apresentando um bom pós-colheita",
        "Bulbos com formato arredondado",
        "Possui alta produtividade"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Cebola Híbrida Chibante"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Mar – Mai"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "130 dias (dependendo da região)"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "rucula-giovana",
    "nome": "Rúcula Giovana",
    "categoria": "rucula",
    "imagens": [
      "assets/img/produtos/GIOVANA.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "rucula",
      "ruculagiovana",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta com desenvolvimento precoce e grande volume foliar, folhas tenras e ótima textura, possuindo alta produtividade",
        "Muito boa tolerância ao pendoamento precoce",
        "Muito saborosa",
        "Atendendo mercado em maço e pacotinho",
        "Excelente para produção hidropônica"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Rúcula Giovana"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,20 x 0,20"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "30 – 40 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde Intenso"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Tolerante ao pendoamento",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "mamao-hibrido-prsv-eamp0709",
    "nome": "Mamão Híbrido PRSV EAMP0709",
    "categoria": "mamao",
    "imagens": [
      "assets/img/produtos/MAMAO-PRSV-EAMP-0709.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "mamaohibrido",
      "mamaohíbridoPRSVEAMP0709",
      "PRSVEAMP0709",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta alta e crescimento vigoroso",
        "Bom pegamento de frutos",
        "Frutos alongados e uniformes (padrão T Nº1)",
        "Polpa firme de coloração alaranjada-intensa de ótimo sabor e elevado brix",
        "Excelente pós-colheita",
        "Tolerante PRSV (Papaya ringspot vírus)"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Mamão híbrido PRSV T. Nº1 EAMP 0709"
        },
        {
          "rotulo": "Tipo",
          "valor": "T. Nº1"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "2×2 a 2×2,5m"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "210 a 300 dias"
        },
        {
          "rotulo": "Peso médio",
          "valor": "1,3 a 1,5kg"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "abobrinha-hibrida-charbel",
    "nome": "Abobrinha Híbrida Charbel",
    "categoria": "abobrinha",
    "imagens": [
      "assets/img/produtos/CHARBEL.webp"
    ],
    "tags": [
      "abobrinhahibrida",
      "abobrinhahibridacharbel",
      "ari-elseeds",
      "arielseeds",
      "charbel",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta com muito boa resistência às viroses, com ótimo vigor, excelente porte (estrutura) e pecíolo com tamanho ideal para facilitar a colheita",
        "Possui alta produtividade",
        "Frutos tipo Caserta, pesados (maior rendimento quando comercializados por peso), com estrias bem definidas, coloração vibrante e brilhosa (dando sempre a sensação de recém colhido)",
        "Ótimo pós-colheita, polpa firme e espessa"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Abobrinha Híbrida Charbel"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo (evitando em regiões muito frias)"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "50 dias"
        },
        {
          "rotulo": "Peso médio",
          "valor": "180 – 200grs"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "melao-hibrido-rocky",
    "nome": "Melão Híbrido Rocky",
    "categoria": "melao",
    "imagens": [
      "assets/img/produtos/ROCKY.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "melaohibrido",
      "melaohibridorocky",
      "melaorocky",
      "seeds",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "O melão Rocky é uma planta de estrutura com frutificação uniforme e ciclo tardio",
        "Frutos de coloração amarelo claro, com tamanho ideal para exportação e excelente pós-colheita",
        "Fruto com pequena cavidade central, ótimo sabor, brix precoce e elevado"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Melão Híbrido Rocky"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 80 dias"
        },
        {
          "rotulo": "Peso médio",
          "valor": "1,5kg"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "tomate-indeterminado-saladete-hibrido-puglia",
    "nome": "Tomate Indeterminado Saladete Híbrido Puglia",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/PUGLIA-02.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomatehibrido",
      "tomateindetermidosaladete",
      "tomatepuglia"
    ],
    "ficha": {
      "caracteristicas": [
        "Tomate puglia é um fruto do tipo saladete com alto rendimento por planta",
        "Destaca-se pela excelente qualidade dos frutos"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate Indeterminado Saladete Híbrido Puglia"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Set – Fev | Regiões quentes: Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "100 – 110 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho"
        },
        {
          "rotulo": "Número de frutos por penca",
          "valor": "6 a 8"
        },
        {
          "rotulo": "Peso médio",
          "valor": "190g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "ToMV",
          "descricao": "",
          "nivel": "Alta (HR)"
        },
        {
          "codigo": "TSWV",
          "descricao": "",
          "nivel": "Alta (HR)"
        },
        {
          "codigo": "TYLCV",
          "descricao": "",
          "nivel": "Intermediária (IR)"
        },
        {
          "codigo": "ToBRFV",
          "descricao": "",
          "nivel": "Intermediária (IR)"
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "pimentao-hibrido-hathor",
    "nome": "Pimentão Híbrido Hathor",
    "categoria": "pimentao",
    "imagens": [
      "assets/img/produtos/HATHOR.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "hathor",
      "pimentaohathor",
      "pimentaohibrido",
      "pimentaohibridohathor"
    ],
    "ficha": {
      "caracteristicas": [
        "Excelente capacidade de pegamento, mesmo com baixa luminosidade, frio ou condições climáticas adversas",
        "Frutos com polpa muito grossa, pesados, lisos e com excelente coloração vermelho-brilhante e verde",
        "Alta produção e continuidade"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Pimentão Híbrido Hathor"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Ago – Fev | Regiões quentes ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "120 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde/Vermelho"
        },
        {
          "rotulo": "Peso médio",
          "valor": "250g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "Tobamovírus (Tm: 0)",
          "descricao": "",
          "nivel": "Alta (HR)"
        },
        {
          "codigo": "Vírus do bronzeado do tomateiro (TSWV)",
          "descricao": "",
          "nivel": "Intermediária (IR)"
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "pimentao-hibrido-zeus",
    "nome": "Pimentão Híbrido Zeus",
    "categoria": "pimentao",
    "imagens": [
      "assets/img/produtos/ZEUS.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "pimentaohibrido",
      "pimentaohibridozeus",
      "pimentaozeus",
      "zeus"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta ereta e com bom crescimento vegetativo",
        "Frutos cônicos, com excelente padronização de tamanho",
        "Frutos com coloração inicial verde, passando para amarelo (ZEUS-A), alaranjado (ZEUS-L) ou vermelho (ZEUS-V) quando maduro",
        "Sabor suave e levemente adocicado e com poucas sementes",
        "Ideais para consumo in natura (“snack fruits”)"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Pimentão Mini Zeus Doce"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Coloração",
          "valor": "Amarelo , Laranja ou Vermelho"
        },
        {
          "rotulo": "Tamanho",
          "valor": "6,0 x 3,0cm"
        },
        {
          "rotulo": "Peso médio",
          "valor": "6 a 8g"
        }
      ],
      "tolerancias": [],
      "observacoes": [
        "Cultivo protegido"
      ]
    }
  },
  {
    "slug": "alface-americana-fredonia",
    "nome": "Alface Americana Fredonia",
    "categoria": "alface-americana",
    "imagens": [
      "assets/img/produtos/FREDONIA.webp"
    ],
    "tags": [
      "alface",
      "alface fredonia",
      "alfaceamericana",
      "ari-elseeds",
      "arielseeds",
      "fredonia",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Alface americana de verão",
        "Cabeça de porte grande e pesada",
        "Boa formação de saia (folhas baixeiras)",
        "Ideal para processamento e mercado in natura",
        "Excelente uniformidade e padronização de cabeça",
        "Tolerate ás oscilações climáticas (calor e chuva)",
        "Tolerante ao fusarium"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Americana Fredonia"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,30 m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ago – Fev | Regiões quentes ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 90 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "salsa-bella",
    "nome": "Salsa Bella",
    "categoria": "salsa",
    "imagens": [
      "assets/img/produtos/SALSA-BELLA.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "bella",
      "salsa",
      "salsabella",
      "salsagrauda",
      "salsagraudabella",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Salsa graúda",
        "É uma planta rústica, com folhas grandes e largas",
        "Coloração verde intenso, porém vibrante excelente volume de planta",
        "Serve para corte e arranquio",
        "Alto rendimento de folhas e a doenças"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Salsa Graúda Bella"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "50 a 60 dias"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "salsa-lisa",
    "nome": "Salsa Lisa",
    "categoria": "salsa",
    "imagens": [
      "assets/img/produtos/SALSA-LISA.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "lisa",
      "salsa",
      "salsalisa",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta com folhas brilhantes",
        "Boa tolerância ao pendoamento",
        "Plantio o ano todo, porém ideal temperaturas mais amenas",
        "Atende mercado de maço ou pacotinho",
        "Excelente para produção hidropônica e campo",
        "Atende mercado de flocos e desidratado"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Salsa Lisa"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "55 dias"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "brocolis-hibrido-kennet",
    "nome": "Brocólis Hibrído Kennet",
    "categoria": "brocolis",
    "imagens": [
      "assets/img/produtos/BROCOLIS-KENNE.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "brocolis",
      "brocolishibrido",
      "brocoliskennet",
      "kennet",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Brócolis de inverno",
        "Planta com folhas eretas, coloração verde escuro e ótima cerosidade",
        "Cabeças uniformes, arredondadas (não permitindo acúmulo de água), granulometria pequena, ótima formação dos floretes",
        "Bom pós colheita"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Brócolis Hibrído Kinnet"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Mar – Jul"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "100 a 110 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde-escuro"
        },
        {
          "rotulo": "Tamanho",
          "valor": "Grande"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "couve-chinesa-f1-haru",
    "nome": "Couve Chinesa F1 Haru",
    "categoria": "couve-chinesa",
    "imagens": [
      "assets/img/produtos/COUVE-CHINESA-HARU.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "couvechinesa",
      "couvechinesaharu",
      "haru",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Formato ovalado, planta volumosa, uniforme e pesada, com excelente compactação",
        "Alta tolerância ao pendoamento precoce",
        "Folhas externas verde e internamente amarelo"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Couve Chinesa F1 Haru"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "80 dias"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "couve-chinesa-f1-tissy",
    "nome": "Couve Chinesa F1 Tissy",
    "categoria": "couve-chinesa",
    "imagens": [
      "assets/img/produtos/COUVE-CHINESA-TISSY.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "couvechinesa",
      "couvechinesatissy",
      "seeds",
      "semente",
      "sementes",
      "tissy"
    ],
    "ficha": {
      "caracteristicas": [],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Couve Chinesa F1 Tissy"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "75 a 85 dias"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Alta tolerância ao pendoamento precoce; Xanthomonas campestris, mildio",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "quiabo-flinn",
    "nome": "Quiabo Flinn",
    "categoria": "quiabo",
    "imagens": [
      "assets/img/produtos/FLINN.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "flinn",
      "quiabo",
      "quiaboflinn",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Frutos eretos, formato padronizado e excelente coloração",
        "Sanidade muito boa no geral (planta e fruto)",
        "Planta compacta, entre-nós curtos, crescimento",
        "Indeterminado e boa ramificação lateral",
        "Frutificação precoce, alto pegamento de frutos e produtividade",
        "Frutos de coloração verde-clara, cilíndricos e pouca presença de espinhos"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Quiabo Flinn"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo (evitando-se épocas/regiões mais frias)"
        },
        {
          "rotulo": "Início produção",
          "valor": "35 a 45 dias"
        },
        {
          "rotulo": "Tamanho",
          "valor": "16,0 x 2,0cm"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "tomate-italiano-saladete-hibrido-itan",
    "nome": "Tomate Italiano Saladete Híbrido Itan",
    "categoria": "tomate",
    "imagens": [
      "assets/img/produtos/ITAN-02.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "seeds",
      "semente",
      "sementes",
      "tomate",
      "tomatehibrido",
      "tomatehibridosaladete",
      "tomateitan",
      "tomatesaladete",
      "tomatesaladeteitan"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta excelente, com bom vigor e entre nó médio",
        "Altamente tolerante",
        "Incluindo o vírus rugoso, o que resulta em uma cultura saudável e equilibrada",
        "Destaca-se especialmente pela sua versatilidade de cultivo e facilidade de pegamento ao longo de todo o ciclo, com bom enchimento de frutos mesmo em condições de frio"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Tomate Italiano Saladete Híbrido Itan"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Regiões frias Set – Fev | Regiões quentes: Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "100 – 120 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Vermelho"
        },
        {
          "rotulo": "Peso médio",
          "valor": "160 a 180g"
        }
      ],
      "tolerancias": [
        {
          "codigo": "F",
          "descricao": "Fusarium oxysporum f. sp. radicis-lycopersici / Murcha coronária e podridão radicular",
          "nivel": ""
        },
        {
          "codigo": "FF",
          "descricao": "Fusarium oxysporum f. sp. lycopersici (raças 0, 1, 2 e 3)",
          "nivel": ""
        },
        {
          "codigo": "FFF",
          "descricao": "Fusarium oxysporum f. sp. lycopersici (raças 0, 1, 2 e 3)",
          "nivel": ""
        },
        {
          "codigo": "MJ",
          "descricao": "Fusarium oxysporum f. sp. lycopersici (raças 0, 1, 2 e 3)",
          "nivel": ""
        },
        {
          "codigo": "MI",
          "descricao": "Nematoides Meloidogyne (MA, MI, MJ) / Galhas das raízes",
          "nivel": ""
        },
        {
          "codigo": "MA",
          "descricao": "Meloidogyne arenaria",
          "nivel": ""
        },
        {
          "codigo": "VA",
          "descricao": "Verticillium albo-atrum / Murcha de verticílio",
          "nivel": ""
        },
        {
          "codigo": "VD",
          "descricao": "Verticillium dahliae / Murcha de verticílio",
          "nivel": ""
        },
        {
          "codigo": "TSWV",
          "descricao": "Tomato spotted wilt virus (Vira-cabeça)",
          "nivel": ""
        },
        {
          "codigo": "TMV",
          "descricao": "Tobacco mosaic virus (Mosaico do tabaco)",
          "nivel": ""
        },
        {
          "codigo": "TYLCV",
          "descricao": "Tomato yellow leaf curl virus (Geminivírus)",
          "nivel": ""
        },
        {
          "codigo": "ToBRFV",
          "descricao": "",
          "nivel": ""
        }
      ],
      "observacoes": []
    }
  },
  {
    "slug": "porta-enxerto-para-tomate-hibrido-tl022",
    "nome": "Porta-Enxerto para Tomate Híbrido TL022",
    "categoria": "porta-enxerto-tomate",
    "imagens": [
      "assets/img/produtos/PORTA-ENXERTO-TL02.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "porta-enxerto",
      "porta-enxertotomatetl022",
      "portaenxertomate",
      "seeds",
      "tl022",
      "tomate"
    ],
    "ficha": {
      "caracteristicas": [
        "Porta-enxerto para tomate",
        "Habilidade especial: forte tolerância ao cancro bacteriano (bc) e murcha bacteriana (bw)",
        "Este vigoroso porta-enxerto é tolerante a uma série de doenças do solo e nematóides",
        "Utilize este porta-enxerto para enxertia em plantas de tomate híbridas e observe o aumento significativo de vigor e rendimento",
        "O porta-enxerto também aumenta a tolerância a variações de temperatura",
        "Vigor médio"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Porta-enxerto para tomate"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Alta – Intermediária ÉPOCA DE SEMEADURA: Regiões frias Fev – Ago | Regiões quentes ano todo",
          "nivel": ""
        },
        {
          "codigo": "TMV",
          "descricao": "Vírus do mosaico do tomate",
          "nivel": ""
        },
        {
          "codigo": "Va",
          "descricao": "Verticillium albo-atrum / Murcha de verticílio",
          "nivel": ""
        },
        {
          "codigo": "Vd",
          "descricao": "Verticillium dahliae / Murcha de verticílio",
          "nivel": ""
        },
        {
          "codigo": "F",
          "descricao": "Fusarium oxysporum f. sp. radicis-lycopersici / Murcha coronária e podridão radicular",
          "nivel": ""
        },
        {
          "codigo": "FF",
          "descricao": "Fusarium oxysporum f. sp. lycopersici (raças 0, 1, 2 e 3)",
          "nivel": ""
        },
        {
          "codigo": "FFF",
          "descricao": "Fusarium oxysporum f. sp. lycopersici (raças 0, 1, 2 e 3)",
          "nivel": ""
        },
        {
          "codigo": "PI",
          "descricao": "Pyrenochaeta lycopersici / Podridão radicular coriácea",
          "nivel": ""
        },
        {
          "codigo": "B(BW)",
          "descricao": "Ralstonia solanacearum / Murcha bacteriana",
          "nivel": ""
        },
        {
          "codigo": "BC",
          "descricao": "Clavibacter michiganensis subsp. michiganensis (CMM) / Cancro bacteriano",
          "nivel": ""
        },
        {
          "codigo": "Mj",
          "descricao": "Nematoides Meloidogyne (MA, MI, MJ) / Galhas das raízes",
          "nivel": ""
        },
        {
          "codigo": "Mi",
          "descricao": "Nematoides Meloidogyne (MA, MI, MJ) / Galhas das raízes",
          "nivel": ""
        },
        {
          "codigo": "Ma",
          "descricao": "Nematoides Meloidogyne (MA, MI, MJ) / Galhas das raízes",
          "nivel": ""
        }
      ],
      "observacoes": [
        "Esta variedade deve ser usada apenas como porta-enxerto, uma vez que os pequenos frutos verdes produzidos pelo porta-enxerto não são adequados para consumo."
      ]
    }
  },
  {
    "slug": "porta-enxerto-para-tomate-hibrido-tl023",
    "nome": "Porta-Enxerto para Tomate Híbrido TL023",
    "categoria": "porta-enxerto-tomate",
    "imagens": [
      "assets/img/produtos/PORTA-ENXERTO-TL02.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "porta-enxerto",
      "porta-enxertotomatetl023",
      "portaenxertomate",
      "seeds",
      "TL023",
      "tomate"
    ],
    "ficha": {
      "caracteristicas": [
        "Porta-enxerto para tomate",
        "Habilidade especial: forte tolerância ao cancro bacteriano (bc) e murcha bacteriana (bw)",
        "Este vigoroso porta-enxerto é tolerante a uma série de doenças do solo e nematóides",
        "Utilize este porta-enxerto para enxertia em plantas de tomate híbridas e observe o aumento significativo de vigor e rendimento",
        "O porta-enxerto também aumenta a tolerância a variações de temperatura",
        "Vigor médio"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Porta-enxerto para tomate"
        }
      ],
      "tolerancias": [
        {
          "codigo": "",
          "descricao": "Alta – Intermediária ÉPOCA DE SEMEADURA: Regiões frias Fev – Ago | Regiões quentes ano todo",
          "nivel": ""
        },
        {
          "codigo": "TMV",
          "descricao": "Vírus do mosaico do tomate",
          "nivel": ""
        },
        {
          "codigo": "Va",
          "descricao": "Verticillium albo-atrum / Murcha de verticílio",
          "nivel": ""
        },
        {
          "codigo": "Vd",
          "descricao": "Verticillium dahliae / Murcha de verticílio",
          "nivel": ""
        },
        {
          "codigo": "F",
          "descricao": "Fusarium oxysporum f. sp. radicis-lycopersici / Murcha coronária e podridão radicular",
          "nivel": ""
        },
        {
          "codigo": "FF",
          "descricao": "Fusarium oxysporum f. sp. lycopersici (raças 0, 1, 2 e 3)",
          "nivel": ""
        },
        {
          "codigo": "FFF",
          "descricao": "Fusarium oxysporum f. sp. lycopersici (raças 0, 1, 2 e 3)",
          "nivel": ""
        },
        {
          "codigo": "PI",
          "descricao": "Pyrenochaeta lycopersici / Podridão radicular coriácea",
          "nivel": ""
        },
        {
          "codigo": "B(BW)",
          "descricao": "Ralstonia solanacearum / Murcha bacteriana",
          "nivel": ""
        },
        {
          "codigo": "BC",
          "descricao": "Clavibacter michiganensis subsp. michiganensis (CMM) / Cancro bacteriano",
          "nivel": ""
        },
        {
          "codigo": "Mj",
          "descricao": "Nematoides Meloidogyne (MA, MI, MJ) / Galhas das raízes",
          "nivel": ""
        },
        {
          "codigo": "Mi",
          "descricao": "Nematoides Meloidogyne (MA, MI, MJ) / Galhas das raízes",
          "nivel": ""
        },
        {
          "codigo": "Ma",
          "descricao": "Nematoides Meloidogyne (MA, MI, MJ) / Galhas das raízes",
          "nivel": ""
        }
      ],
      "observacoes": [
        "Esta variedade deve ser usada apenas como porta-enxerto, uma vez que os pequenos frutos verdes produzidos pelo porta-enxerto não são adequados para consumo."
      ]
    }
  },
  {
    "slug": "cebolinha-todo-ano",
    "nome": "Cebolinha Todo Ano",
    "categoria": "cebolinha",
    "imagens": [
      "assets/img/produtos/TODO-ANO.webp"
    ],
    "tags": [
      "ari-elseeds",
      "arielseeds",
      "cebolinha",
      "cebolinhatodoano",
      "seeds",
      "semente",
      "sementes",
      "todoano"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta ereta, com bom perfilhamento na base",
        "Folhas de coloração verde e com boa cerosidade e tolerância a doenças foliares",
        "Boa adaptação para cultivo de solo ou hidroponia",
        "Apta para colheita por corte ou planta inteira com boa tolerância ao transporte"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Cebolinha Todo Ano"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde"
        },
        {
          "rotulo": "Tamanho",
          "valor": "35 a 40cm"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  },
  {
    "slug": "alface-romana-verde-prospector",
    "nome": "Alface Romana Verde Prospector",
    "categoria": "alface-romana",
    "imagens": [
      "assets/img/produtos/ALFACE-PROSPECTOR.webp"
    ],
    "tags": [
      "alfaceprospector",
      "alfaceromanaverde",
      "alfaceromanaverdeprospector",
      "ari-elseeds",
      "arielseeds",
      "prospector",
      "romanaverde",
      "seeds",
      "semente",
      "sementes"
    ],
    "ficha": {
      "caracteristicas": [
        "Planta de porte grande, pesada e excelente formação de cartucho",
        "Alta tolerância ao míldio e ao pendoamento precoce",
        "Folha espessa e coloração verde clara"
      ],
      "dados": [
        {
          "rotulo": "Segmento",
          "valor": "Alface Romana Verde Prospector"
        },
        {
          "rotulo": "Espaçamento",
          "valor": "0,30 x 0,30m"
        },
        {
          "rotulo": "Época de semeadura",
          "valor": "Ano todo"
        },
        {
          "rotulo": "Ciclo médio",
          "valor": "60 a 70 dias"
        },
        {
          "rotulo": "Coloração",
          "valor": "Verde intenso"
        }
      ],
      "tolerancias": [],
      "observacoes": []
    }
  }
];

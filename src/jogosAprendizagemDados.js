// Desafios estáticos de demonstração, sem coleta de dados da criança.
export const JOGOS_APRENDIZAGEM = {
  "numeros": {
    "titulo": "Jogo dos números",
    "descricao": "Conte figuras, descubra o número que falta e resolva pequenas operações.",
    "simbolo": "🔢",
    "niveis": {
      "facil": [
        {
          "pergunta": "Quantas maçãs aparecem?",
          "ilustracao": "🍎",
          "resposta": "1",
          "alternativas": [
            "1",
            "2",
            "3"
          ],
          "dica": "Aponte para cada maçã enquanto conta."
        },
        {
          "pergunta": "Quantas estrelas aparecem?",
          "ilustracao": "⭐ ⭐",
          "resposta": "2",
          "alternativas": [
            "2",
            "3",
            "4"
          ],
          "dica": "Conte uma estrela de cada vez."
        },
        {
          "pergunta": "Quantos peixes aparecem?",
          "ilustracao": "🐟 🐟 🐟",
          "resposta": "3",
          "alternativas": [
            "2",
            "3",
            "5"
          ],
          "dica": "Conte os peixes, um por um."
        },
        {
          "pergunta": "Quantas flores aparecem?",
          "ilustracao": "🌼 🌼 🌼 🌼",
          "resposta": "4",
          "alternativas": [
            "3",
            "4",
            "5"
          ],
          "dica": "Toque mentalmente em cada flor ao contar."
        },
        {
          "pergunta": "Quantas bolas aparecem?",
          "ilustracao": "⚽ ⚽ ⚽ ⚽ ⚽",
          "resposta": "5",
          "alternativas": [
            "4",
            "5",
            "6"
          ],
          "dica": "Conte até cinco sem pressa."
        }
      ],
      "medio": [
        {
          "pergunta": "Qual número está faltando?",
          "ilustracao": "1 · 2 · ? · 4",
          "resposta": "3",
          "alternativas": [
            "2",
            "3",
            "5"
          ],
          "dica": "Os números estão aumentando de um em um."
        },
        {
          "pergunta": "Complete a sequência.",
          "ilustracao": "2 · 4 · ? · 8",
          "resposta": "6",
          "alternativas": [
            "5",
            "6",
            "7"
          ],
          "dica": "Conte de dois em dois."
        },
        {
          "pergunta": "Qual número vem no espaço vazio?",
          "ilustracao": "5 · ? · 7 · 8",
          "resposta": "6",
          "alternativas": [
            "4",
            "6",
            "9"
          ],
          "dica": "Qual número vem depois do cinco?"
        },
        {
          "pergunta": "Descubra o número escondido.",
          "ilustracao": "10 · 9 · ? · 7",
          "resposta": "8",
          "alternativas": [
            "6",
            "8",
            "9"
          ],
          "dica": "Os números estão diminuindo de um em um."
        },
        {
          "pergunta": "Qual número continua a sequência?",
          "ilustracao": "1 · 3 · ? · 7",
          "resposta": "5",
          "alternativas": [
            "4",
            "5",
            "6"
          ],
          "dica": "Conte os números ímpares: um, três..."
        }
      ],
      "dificil": [
        {
          "pergunta": "Quanto é dois mais um?",
          "ilustracao": "🍎 🍎  +  🍎",
          "resposta": "3",
          "alternativas": [
            "2",
            "3",
            "4",
            "5"
          ],
          "dica": "Junte todas as maçãs e conte."
        },
        {
          "pergunta": "Resolva a adição.",
          "ilustracao": "4 + 2 = ?",
          "resposta": "6",
          "alternativas": [
            "5",
            "6",
            "7",
            "8"
          ],
          "dica": "Comece no quatro e avance mais dois."
        },
        {
          "pergunta": "Resolva a subtração.",
          "ilustracao": "5 − 2 = ?",
          "resposta": "3",
          "alternativas": [
            "2",
            "3",
            "4",
            "5"
          ],
          "dica": "Imagine cinco objetos e retire dois."
        },
        {
          "pergunta": "Quanto é quatro mais quatro?",
          "ilustracao": "4 + 4 = ?",
          "resposta": "8",
          "alternativas": [
            "6",
            "7",
            "8",
            "9"
          ],
          "dica": "Junte dois grupos de quatro."
        },
        {
          "pergunta": "Resolva a conta.",
          "ilustracao": "9 − 3 = ?",
          "resposta": "6",
          "alternativas": [
            "5",
            "6",
            "7",
            "8"
          ],
          "dica": "Conte três números para trás a partir do nove."
        }
      ]
    }
  },
  "alfabeto": {
    "titulo": "Jogo do alfabeto",
    "descricao": "Descubra letras iniciais, complete a ordem alfabética e associe letras a palavras.",
    "simbolo": "🔤",
    "niveis": {
      "facil": [
        {
          "pergunta": "Qual é a primeira letra de ABELHA?",
          "ilustracao": "🐝 ABELHA",
          "resposta": "A",
          "alternativas": [
            "A",
            "E",
            "B"
          ],
          "dica": "Olhe para a primeira letra de ABELHA."
        },
        {
          "pergunta": "Qual é a primeira letra de BOLA?",
          "ilustracao": "⚽ BOLA",
          "resposta": "B",
          "alternativas": [
            "D",
            "B",
            "P"
          ],
          "dica": "A palavra BOLA começa com B."
        },
        {
          "pergunta": "Qual é a primeira letra de CASA?",
          "ilustracao": "🏠 CASA",
          "resposta": "C",
          "alternativas": [
            "C",
            "G",
            "S"
          ],
          "dica": "Observe a primeira letra de CASA."
        },
        {
          "pergunta": "Qual é a primeira letra de DADO?",
          "ilustracao": "🎲 DADO",
          "resposta": "D",
          "alternativas": [
            "B",
            "D",
            "O"
          ],
          "dica": "DADO começa com a letra D."
        },
        {
          "pergunta": "Qual é a primeira letra de ELEFANTE?",
          "ilustracao": "🐘 ELEFANTE",
          "resposta": "E",
          "alternativas": [
            "A",
            "E",
            "I"
          ],
          "dica": "A primeira letra aparece antes de L."
        }
      ],
      "medio": [
        {
          "pergunta": "Qual letra falta?",
          "ilustracao": "A · B · ? · D",
          "resposta": "C",
          "alternativas": [
            "C",
            "E",
            "F"
          ],
          "dica": "Conte as letras do início do alfabeto."
        },
        {
          "pergunta": "Qual letra vem entre G e I?",
          "ilustracao": "F · G · ? · I",
          "resposta": "H",
          "alternativas": [
            "H",
            "J",
            "L"
          ],
          "dica": "No alfabeto, H aparece depois de G."
        },
        {
          "pergunta": "Complete a sequência de letras.",
          "ilustracao": "L · M · ? · O",
          "resposta": "N",
          "alternativas": [
            "M",
            "N",
            "P"
          ],
          "dica": "Qual letra está entre M e O?"
        },
        {
          "pergunta": "Qual letra foi escondida?",
          "ilustracao": "P · Q · ? · S",
          "resposta": "R",
          "alternativas": [
            "R",
            "T",
            "U"
          ],
          "dica": "A letra R aparece depois de Q."
        },
        {
          "pergunta": "Qual letra vem depois de U?",
          "ilustracao": "T · U · ? · W",
          "resposta": "V",
          "alternativas": [
            "V",
            "Y",
            "X"
          ],
          "dica": "Observe a ordem T, U, V, W."
        }
      ],
      "dificil": [
        {
          "pergunta": "Qual palavra começa com M?",
          "ilustracao": "LETRA M",
          "resposta": "🍉 Melancia",
          "alternativas": [
            "🍉 Melancia",
            "⚽ Bola",
            "🏠 Casa",
            "🦆 Pato"
          ],
          "dica": "Procure uma palavra que comece com M."
        },
        {
          "pergunta": "Qual palavra começa com P?",
          "ilustracao": "LETRA P",
          "resposta": "🦆 Pato",
          "alternativas": [
            "🐱 Gato",
            "🦆 Pato",
            "🍎 Maçã",
            "☀️ Sol"
          ],
          "dica": "O som inicial de PATO é P."
        },
        {
          "pergunta": "Qual palavra começa com C?",
          "ilustracao": "LETRA C",
          "resposta": "🏠 Casa",
          "alternativas": [
            "🦋 Borboleta",
            "🏠 Casa",
            "🦁 Leão",
            "🐟 Peixe"
          ],
          "dica": "CASA começa com a letra C."
        },
        {
          "pergunta": "Qual palavra começa com S?",
          "ilustracao": "LETRA S",
          "resposta": "☀️ Sol",
          "alternativas": [
            "🍋 Limão",
            "🐻 Urso",
            "☀️ Sol",
            "🐝 Abelha"
          ],
          "dica": "SOL começa com S."
        },
        {
          "pergunta": "Qual palavra começa com T?",
          "ilustracao": "LETRA T",
          "resposta": "🐢 Tartaruga",
          "alternativas": [
            "🐶 Cachorro",
            "🐢 Tartaruga",
            "🐘 Elefante",
            "🐝 Abelha"
          ],
          "dica": "TARTARUGA começa com T."
        }
      ]
    }
  },
  "silabario": {
    "titulo": "Jogo do silabário",
    "descricao": "Observe as famílias silábicas e descubra como juntar sílabas para formar palavras.",
    "simbolo": "🗣️",
    "niveis": {
      "facil": [
        {
          "pergunta": "Qual é a primeira sílaba de BOLA?",
          "ilustracao": "⚽ BO-LA",
          "resposta": "BO",
          "alternativas": [
            "BA",
            "BO",
            "BU"
          ],
          "dica": "Leia a palavra devagar: BO-LA."
        },
        {
          "pergunta": "Qual é a primeira sílaba de GATO?",
          "ilustracao": "🐱 GA-TO",
          "resposta": "GA",
          "alternativas": [
            "GO",
            "GU",
            "GA"
          ],
          "dica": "Diga a primeira parte de GA-TO."
        },
        {
          "pergunta": "Qual é a primeira sílaba de PATO?",
          "ilustracao": "🦆 PA-TO",
          "resposta": "PA",
          "alternativas": [
            "PA",
            "PE",
            "PO"
          ],
          "dica": "Comece pronunciando PA-TO."
        },
        {
          "pergunta": "Qual é a primeira sílaba de CASA?",
          "ilustracao": "🏠 CA-SA",
          "resposta": "CA",
          "alternativas": [
            "CO",
            "CA",
            "CU"
          ],
          "dica": "A primeira parte de CA-SA é CA."
        },
        {
          "pergunta": "Qual é a primeira sílaba de DADO?",
          "ilustracao": "🎲 DA-DO",
          "resposta": "DA",
          "alternativas": [
            "DE",
            "DO",
            "DA"
          ],
          "dica": "Diga DA e depois DO."
        }
      ],
      "medio": [
        {
          "pergunta": "Qual sílaba completa BOLA?",
          "ilustracao": "⚽ BO + ?",
          "resposta": "LA",
          "alternativas": [
            "LE",
            "LA",
            "LO"
          ],
          "dica": "BOLA é formada por BO e LA."
        },
        {
          "pergunta": "Qual sílaba completa GATO?",
          "ilustracao": "🐱 GA + ?",
          "resposta": "TO",
          "alternativas": [
            "TA",
            "TU",
            "TO"
          ],
          "dica": "GA-TO: escute a segunda parte."
        },
        {
          "pergunta": "Qual sílaba completa CASA?",
          "ilustracao": "🏠 CA + ?",
          "resposta": "SA",
          "alternativas": [
            "SE",
            "SO",
            "SA"
          ],
          "dica": "CASA tem as sílabas CA e SA."
        },
        {
          "pergunta": "Qual sílaba completa PATO?",
          "ilustracao": "🦆 PA + ?",
          "resposta": "TO",
          "alternativas": [
            "TO",
            "TA",
            "TE"
          ],
          "dica": "Complete PA-TO."
        },
        {
          "pergunta": "Qual sílaba completa MALA?",
          "ilustracao": "🧳 MA + ?",
          "resposta": "LA",
          "alternativas": [
            "LI",
            "LA",
            "LU"
          ],
          "dica": "MALA é MA-LA."
        }
      ],
      "dificil": [
        {
          "pergunta": "Qual sílaba completa BONECA?",
          "ilustracao": "🪆 BO + NE + ?",
          "resposta": "CA",
          "alternativas": [
            "CO",
            "CA",
            "CU",
            "CE"
          ],
          "dica": "Separe em três partes: BO-NE-CA."
        },
        {
          "pergunta": "Qual sílaba completa MACACO?",
          "ilustracao": "🐒 MA + CA + ?",
          "resposta": "CO",
          "alternativas": [
            "CA",
            "CU",
            "CO",
            "CE"
          ],
          "dica": "Leia: MA-CA-CO."
        },
        {
          "pergunta": "Qual sílaba completa JANELA?",
          "ilustracao": "🪟 JA + NE + ?",
          "resposta": "LA",
          "alternativas": [
            "LE",
            "LI",
            "LO",
            "LA"
          ],
          "dica": "JANELA termina em LA."
        },
        {
          "pergunta": "Qual sílaba completa SAPATO?",
          "ilustracao": "👟 SA + PA + ?",
          "resposta": "TO",
          "alternativas": [
            "TA",
            "TE",
            "TO",
            "TU"
          ],
          "dica": "Pronuncie SA-PA-TO devagar."
        },
        {
          "pergunta": "Qual sílaba completa CADERNO?",
          "ilustracao": "📓 CA + DER + ?",
          "resposta": "NO",
          "alternativas": [
            "NA",
            "NE",
            "NI",
            "NO"
          ],
          "dica": "Leia as três partes: CA-DER-NO."
        }
      ]
    }
  },
  "vogais": {
    "titulo": "Jogo das vogais",
    "descricao": "Conheça A, E, I, O e U e descubra onde essas letras aparecem nas palavras.",
    "simbolo": "🅰️",
    "niveis": {
      "facil": [
        {
          "pergunta": "Qual vogal inicia ABELHA?",
          "ilustracao": "🐝 ABELHA",
          "resposta": "A",
          "alternativas": [
            "A",
            "E",
            "I"
          ],
          "dica": "ABELHA começa com A."
        },
        {
          "pergunta": "Qual vogal inicia ELEFANTE?",
          "ilustracao": "🐘 ELEFANTE",
          "resposta": "E",
          "alternativas": [
            "A",
            "E",
            "O"
          ],
          "dica": "ELEFANTE começa com E."
        },
        {
          "pergunta": "Qual vogal inicia ILHA?",
          "ilustracao": "🏝️ ILHA",
          "resposta": "I",
          "alternativas": [
            "I",
            "O",
            "U"
          ],
          "dica": "A primeira letra de ILHA é I."
        },
        {
          "pergunta": "Qual vogal inicia OVELHA?",
          "ilustracao": "🐑 OVELHA",
          "resposta": "O",
          "alternativas": [
            "E",
            "O",
            "A"
          ],
          "dica": "OVELHA começa com O."
        },
        {
          "pergunta": "Qual vogal inicia UVA?",
          "ilustracao": "🍇 UVA",
          "resposta": "U",
          "alternativas": [
            "I",
            "O",
            "U"
          ],
          "dica": "UVA começa com a vogal U."
        }
      ],
      "medio": [
        {
          "pergunta": "Qual vogal falta em CASA?",
          "ilustracao": "🏠 C _ S A",
          "resposta": "A",
          "alternativas": [
            "A",
            "E",
            "O"
          ],
          "dica": "Leia C-A-S-A."
        },
        {
          "pergunta": "Qual vogal falta em BOLA?",
          "ilustracao": "⚽ B _ L A",
          "resposta": "O",
          "alternativas": [
            "A",
            "O",
            "U"
          ],
          "dica": "O som inicial da primeira sílaba é BO."
        },
        {
          "pergunta": "Qual vogal falta em LIVRO?",
          "ilustracao": "📚 L _ V R O",
          "resposta": "I",
          "alternativas": [
            "I",
            "E",
            "O"
          ],
          "dica": "A primeira parte é LI."
        },
        {
          "pergunta": "Qual vogal falta em LUPA?",
          "ilustracao": "🔍 L _ P A",
          "resposta": "U",
          "alternativas": [
            "O",
            "U",
            "A"
          ],
          "dica": "O som inicial da palavra é LU."
        },
        {
          "pergunta": "Qual vogal falta em DEDO?",
          "ilustracao": "👆 D _ D O",
          "resposta": "E",
          "alternativas": [
            "I",
            "E",
            "A"
          ],
          "dica": "A primeira sílaba é DE."
        }
      ],
      "dificil": [
        {
          "pergunta": "Quais vogais completam PATO?",
          "ilustracao": "🦆 P _ T _",
          "resposta": "A e O",
          "alternativas": [
            "A e O",
            "O e A",
            "E e O",
            "A e U"
          ],
          "dica": "PATO é P-A-T-O."
        },
        {
          "pergunta": "Quais vogais completam BOLA?",
          "ilustracao": "⚽ B _ L _",
          "resposta": "O e A",
          "alternativas": [
            "A e O",
            "O e A",
            "U e A",
            "E e A"
          ],
          "dica": "BOLA é B-O-L-A."
        },
        {
          "pergunta": "Quais vogais completam LIVRO?",
          "ilustracao": "📖 L _ V R _",
          "resposta": "I e O",
          "alternativas": [
            "E e O",
            "I e O",
            "I e A",
            "O e I"
          ],
          "dica": "LIVRO tem I antes de O."
        },
        {
          "pergunta": "Quais vogais completam TUBO?",
          "ilustracao": "🧪 T _ B _",
          "resposta": "U e O",
          "alternativas": [
            "O e U",
            "U e A",
            "U e O",
            "A e O"
          ],
          "dica": "TUBO é T-U-B-O."
        },
        {
          "pergunta": "Quais vogais completam MESA?",
          "ilustracao": "🪑 M _ S _",
          "resposta": "E e A",
          "alternativas": [
            "A e E",
            "E e A",
            "I e A",
            "E e O"
          ],
          "dica": "MESA é M-E-S-A."
        }
      ]
    }
  },
  "animais": {
    "titulo": "Jogo dos animais",
    "descricao": "Reconheça animais, descubra suas características e explore onde vivem.",
    "simbolo": "🐾",
    "niveis": {
      "facil": [
        {
          "pergunta": "Que animal aparece na imagem?",
          "ilustracao": "🐶",
          "resposta": "Cachorro",
          "alternativas": [
            "Cachorro",
            "Gato",
            "Coelho"
          ],
          "dica": "Este animal costuma latir."
        },
        {
          "pergunta": "Qual é o nome desse animal?",
          "ilustracao": "🐱",
          "resposta": "Gato",
          "alternativas": [
            "Leão",
            "Gato",
            "Cachorro"
          ],
          "dica": "Este animal costuma miar."
        },
        {
          "pergunta": "Que animal tem uma tromba?",
          "ilustracao": "🐘",
          "resposta": "Elefante",
          "alternativas": [
            "Elefante",
            "Girafa",
            "Hipopótamo"
          ],
          "dica": "Ele tem uma tromba comprida."
        },
        {
          "pergunta": "Que animal aparece aqui?",
          "ilustracao": "🐟",
          "resposta": "Peixe",
          "alternativas": [
            "Pássaro",
            "Peixe",
            "Cachorro"
          ],
          "dica": "Ele nada dentro da água."
        },
        {
          "pergunta": "Que animal é conhecido por sua juba?",
          "ilustracao": "🦁",
          "resposta": "Leão",
          "alternativas": [
            "Tigre",
            "Leão",
            "Lobo"
          ],
          "dica": "Ele pode ter uma juba ao redor da cabeça."
        }
      ],
      "medio": [
        {
          "pergunta": "Qual animal costuma fazer miau?",
          "ilustracao": "🔊 MIAU",
          "resposta": "🐱 Gato",
          "alternativas": [
            "🐶 Cachorro",
            "🐱 Gato",
            "🐮 Vaca"
          ],
          "dica": "Escute a palavra: miau."
        },
        {
          "pergunta": "Qual animal tem listras pretas e brancas?",
          "ilustracao": "⚫ ⚪ ⚫ ⚪",
          "resposta": "🦓 Zebra",
          "alternativas": [
            "🐴 Cavalo",
            "🦓 Zebra",
            "🐘 Elefante"
          ],
          "dica": "Pense em um animal parecido com um cavalo, mas listrado."
        },
        {
          "pergunta": "Qual animal é conhecido pelo cocoricó?",
          "ilustracao": "🌅 COCORICÓ",
          "resposta": "🐓 Galo",
          "alternativas": [
            "🐓 Galo",
            "🦆 Pato",
            "🐸 Sapo"
          ],
          "dica": "O som costuma ser ouvido pela manhã."
        },
        {
          "pergunta": "Qual animal tem casco e costuma andar devagar?",
          "ilustracao": "🌿 CASCO",
          "resposta": "🐢 Tartaruga",
          "alternativas": [
            "🐰 Coelho",
            "🐢 Tartaruga",
            "🦋 Borboleta"
          ],
          "dica": "Ela carrega um casco protegendo parte do corpo."
        },
        {
          "pergunta": "Qual animal vive na água e usa nadadeiras?",
          "ilustracao": "🌊 NADADEIRAS",
          "resposta": "🐟 Peixe",
          "alternativas": [
            "🐱 Gato",
            "🐟 Peixe",
            "🐝 Abelha"
          ],
          "dica": "Escolha o animal aquático."
        }
      ],
      "dificil": [
        {
          "pergunta": "Qual animal é um mamífero que vive no mar?",
          "ilustracao": "🌊 MAMÍFERO",
          "resposta": "🐬 Golfinho",
          "alternativas": [
            "🐟 Peixe",
            "🐙 Polvo",
            "🐬 Golfinho",
            "🦀 Caranguejo"
          ],
          "dica": "Ele respira ar e amamenta os filhotes."
        },
        {
          "pergunta": "Qual destes animais é uma ave que não voa?",
          "ilustracao": "🐦 AVES",
          "resposta": "🐧 Pinguim",
          "alternativas": [
            "🦅 Águia",
            "🐧 Pinguim",
            "🕊️ Pombo",
            "🦜 Papagaio"
          ],
          "dica": "Ele é uma ave que nada muito bem."
        },
        {
          "pergunta": "Qual animal adulto surge depois da fase de lagarta?",
          "ilustracao": "🐛 → ?",
          "resposta": "🦋 Borboleta",
          "alternativas": [
            "🐶 Cachorro",
            "🦋 Borboleta",
            "🐱 Gato",
            "🐴 Cavalo"
          ],
          "dica": "A lagarta passa por metamorfose."
        },
        {
          "pergunta": "Qual animal produz mel e vive em colônias?",
          "ilustracao": "🍯 MEL",
          "resposta": "🐝 Abelha",
          "alternativas": [
            "🐝 Abelha",
            "🦋 Borboleta",
            "🐞 Joaninha",
            "🐜 Formiga"
          ],
          "dica": "Este inseto visita flores e pode produzir mel."
        },
        {
          "pergunta": "Qual destes animais é um anfíbio?",
          "ilustracao": "💦 🌿",
          "resposta": "🐸 Sapo",
          "alternativas": [
            "🐶 Cachorro",
            "🐱 Gato",
            "🐸 Sapo",
            "🐦 Pássaro"
          ],
          "dica": "O animal pode usar ambientes aquáticos e terrestres ao longo da vida."
        }
      ]
    }
  }
}

export const NIVEIS_APRENDIZAGEM = [
  { id: 'facil', titulo: 'Fácil', descricao: 'Reconhecimento e identificação' },
  { id: 'medio', titulo: 'Médio', descricao: 'Sequências e associações' },
  { id: 'dificil', titulo: 'Difícil', descricao: 'Desafios com mais etapas' }
]

export function buscarDesafio(tipo, nivel, indice) {
  const desafio = JOGOS_APRENDIZAGEM[tipo]?.niveis[nivel]?.[indice]
  if (!desafio) throw new RangeError('Jogo, nível ou desafio desconhecido.')
  // Alterne a posição das respostas, sem usar pontuação ou cronômetro.
  const alternativas = [...desafio.alternativas]
  const deslocamento = (indice * 2 + { facil: 1, medio: 2, dificil: 3 }[nivel]) % alternativas.length
  return {
    ...desafio,
    alternativas: [...alternativas.slice(deslocamento), ...alternativas.slice(0, deslocamento)]
  }
}

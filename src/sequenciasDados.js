// Cartões visuais organizados para atividades sem pontuação ou cronômetro.
export const SITUACOES_LOGICAS = [
  {
    "id": "lanche",
    "titulo": "Antes do lanche",
    "descricao": "O que vem primeiro?",
    "dica": "Pense no que fazemos para cuidar da higiene antes de comer.",
    "etapas": [
      {
        "id": "lavar",
        "nome": "Lavar as mãos",
        "figura": "lavar"
      },
      {
        "id": "lanchar",
        "nome": "Fazer o lanche",
        "figura": "lanchar"
      }
    ]
  },
  {
    "id": "planta",
    "titulo": "Cuidar de uma planta",
    "descricao": "Coloque as ações na ordem em que acontecem.",
    "dica": "A semente vem antes da planta crescer.",
    "etapas": [
      {
        "id": "semente",
        "nome": "Colocar a semente",
        "figura": "semente"
      },
      {
        "id": "regar",
        "nome": "Regar a terra",
        "figura": "regar"
      },
      {
        "id": "crescer",
        "nome": "A planta cresce",
        "figura": "crescer"
      }
    ]
  },
  {
    "id": "higiene",
    "titulo": "Lavar as mãos",
    "descricao": "Organize as etapas para lavar e secar as mãos.",
    "dica": "Primeiro molhamos as mãos. A toalha fica para o final.",
    "etapas": [
      {
        "id": "molhar",
        "nome": "Molhar as mãos",
        "figura": "molhar"
      },
      {
        "id": "sabonete",
        "nome": "Passar sabonete",
        "figura": "sabonete"
      },
      {
        "id": "enxaguar",
        "nome": "Enxaguar",
        "figura": "enxaguar"
      },
      {
        "id": "secar",
        "nome": "Secar as mãos",
        "figura": "secar"
      }
    ]
  },
  {
    "id": "dentes",
    "titulo": "Escovar os dentes",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Comece preparando a escova; termine guardando os materiais.",
    "etapas": [
      {
        "id": "dentes-0",
        "nome": "Pegar a escova de dentes",
        "emoji": "🪥"
      },
      {
        "id": "dentes-1",
        "nome": "Colocar pasta de dente",
        "emoji": "🧴"
      },
      {
        "id": "dentes-2",
        "nome": "Escovar os dentes",
        "emoji": "😁"
      },
      {
        "id": "dentes-3",
        "nome": "Enxaguar a boca e guardar",
        "emoji": "💧"
      }
    ]
  },
  {
    "id": "mochila",
    "titulo": "Organizar a mochila",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Primeiro separamos os materiais que serão usados na escola.",
    "etapas": [
      {
        "id": "mochila-0",
        "nome": "Conferir o material necessário",
        "emoji": "📋"
      },
      {
        "id": "mochila-1",
        "nome": "Separar cadernos e livros",
        "emoji": "📒"
      },
      {
        "id": "mochila-2",
        "nome": "Guardar o estojo e os cadernos",
        "emoji": "✏️"
      },
      {
        "id": "mochila-3",
        "nome": "Fechar a mochila",
        "emoji": "🎒"
      }
    ]
  },
  {
    "id": "desenho",
    "titulo": "Fazer um desenho",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "O desenho vem depois de escolher os materiais.",
    "etapas": [
      {
        "id": "desenho-0",
        "nome": "Pegar o papel",
        "emoji": "📄"
      },
      {
        "id": "desenho-1",
        "nome": "Escolher os lápis",
        "emoji": "🖍️"
      },
      {
        "id": "desenho-2",
        "nome": "Fazer o desenho",
        "emoji": "🎨"
      },
      {
        "id": "desenho-3",
        "nome": "Guardar os materiais",
        "emoji": "🧺"
      }
    ]
  },
  {
    "id": "livro",
    "titulo": "Ler um livro",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Antes de ler é preciso escolher e abrir o livro.",
    "etapas": [
      {
        "id": "livro-0",
        "nome": "Escolher um livro",
        "emoji": "📚"
      },
      {
        "id": "livro-1",
        "nome": "Abrir o livro",
        "emoji": "📖"
      },
      {
        "id": "livro-2",
        "nome": "Ler ou observar as imagens",
        "emoji": "👀"
      },
      {
        "id": "livro-3",
        "nome": "Guardar o livro",
        "emoji": "📚"
      }
    ]
  },
  {
    "id": "brinquedos",
    "titulo": "Guardar os brinquedos",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Primeiro juntamos o que está espalhado.",
    "etapas": [
      {
        "id": "brinquedos-0",
        "nome": "Juntar os brinquedos",
        "emoji": "🧸"
      },
      {
        "id": "brinquedos-1",
        "nome": "Separar brinquedos por tipo",
        "emoji": "🧩"
      },
      {
        "id": "brinquedos-2",
        "nome": "Colocar os brinquedos na caixa",
        "emoji": "📦"
      }
    ]
  },
  {
    "id": "lancheira",
    "titulo": "Preparar a lancheira",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Escolha e organize os alimentos antes de fechar a lancheira.",
    "etapas": [
      {
        "id": "lancheira-0",
        "nome": "Higienizar as frutas",
        "emoji": "🚰"
      },
      {
        "id": "lancheira-1",
        "nome": "Escolher o lanche",
        "emoji": "🍎"
      },
      {
        "id": "lancheira-2",
        "nome": "Guardar os alimentos na lancheira",
        "emoji": "🥪"
      },
      {
        "id": "lancheira-3",
        "nome": "Fechar a lancheira",
        "emoji": "🧺"
      }
    ]
  },
  {
    "id": "pintura",
    "titulo": "Pintar uma figura",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Primeiro preparamos o material; depois guardamos tudo.",
    "etapas": [
      {
        "id": "pintura-0",
        "nome": "Escolher um desenho",
        "emoji": "🖼️"
      },
      {
        "id": "pintura-1",
        "nome": "Separar as tintas ou lápis",
        "emoji": "🎨"
      },
      {
        "id": "pintura-2",
        "nome": "Colorir o desenho",
        "emoji": "🖍️"
      },
      {
        "id": "pintura-3",
        "nome": "Guardar os materiais",
        "emoji": "🧺"
      }
    ]
  },
  {
    "id": "animal",
    "titulo": "Dar comida ao animal de estimação",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Com ajuda de um adulto, organize as etapas de alimentação do animal.",
    "etapas": [
      {
        "id": "animal-0",
        "nome": "Separar a ração adequada",
        "emoji": "🐕"
      },
      {
        "id": "animal-1",
        "nome": "Colocar a ração no recipiente",
        "emoji": "🥣"
      },
      {
        "id": "animal-2",
        "nome": "Oferecer o alimento ao animal",
        "emoji": "🐶"
      },
      {
        "id": "animal-3",
        "nome": "Guardar a ração",
        "emoji": "📦"
      }
    ]
  },
  {
    "id": "fruta",
    "titulo": "Preparar uma fruta para comer",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "A fruta deve ser higienizada antes de comer.",
    "etapas": [
      {
        "id": "fruta-0",
        "nome": "Escolher a fruta",
        "emoji": "🍌"
      },
      {
        "id": "fruta-1",
        "nome": "Lavar a fruta quando adequado",
        "emoji": "🚰"
      },
      {
        "id": "fruta-2",
        "nome": "Preparar com ajuda se necessário",
        "emoji": "🍽️"
      },
      {
        "id": "fruta-3",
        "nome": "Comer a fruta",
        "emoji": "😋"
      }
    ]
  },
  {
    "id": "horta",
    "titulo": "Plantar na horta",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "A semente é colocada antes de regarmos.",
    "etapas": [
      {
        "id": "horta-0",
        "nome": "Preparar a terra",
        "emoji": "🪴"
      },
      {
        "id": "horta-1",
        "nome": "Colocar a semente",
        "emoji": "🌱"
      },
      {
        "id": "horta-2",
        "nome": "Cobrir com terra",
        "emoji": "🧑‍🌾"
      },
      {
        "id": "horta-3",
        "nome": "Regar com cuidado",
        "emoji": "💧"
      },
      {
        "id": "horta-4",
        "nome": "Observar o crescimento",
        "emoji": "🌻"
      }
    ]
  },
  {
    "id": "escola",
    "titulo": "Fazer uma atividade escolar",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Leia ou escute as orientações antes de começar.",
    "etapas": [
      {
        "id": "escola-0",
        "nome": "Ouvir ou ler a proposta",
        "emoji": "👂"
      },
      {
        "id": "escola-1",
        "nome": "Separar os materiais",
        "emoji": "📚"
      },
      {
        "id": "escola-2",
        "nome": "Realizar a atividade",
        "emoji": "✏️"
      },
      {
        "id": "escola-3",
        "nome": "Conferir o que fez",
        "emoji": "✅"
      },
      {
        "id": "escola-4",
        "nome": "Guardar os materiais",
        "emoji": "🎒"
      }
    ]
  },
  {
    "id": "sono",
    "titulo": "Preparar-se para dormir",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Organize uma possível rotina tranquila para dormir.",
    "etapas": [
      {
        "id": "sono-0",
        "nome": "Guardar os brinquedos",
        "emoji": "🧸"
      },
      {
        "id": "sono-1",
        "nome": "Vestir o pijama",
        "emoji": "👕"
      },
      {
        "id": "sono-2",
        "nome": "Escovar os dentes",
        "emoji": "🪥"
      },
      {
        "id": "sono-3",
        "nome": "Preparar o ambiente",
        "emoji": "🌙"
      },
      {
        "id": "sono-4",
        "nome": "Deitar para descansar",
        "emoji": "🛏️"
      }
    ]
  },
  {
    "id": "sanduiche",
    "titulo": "Preparar um sanduíche",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Lave as mãos e organize os alimentos antes de montar.",
    "etapas": [
      {
        "id": "sanduiche-0",
        "nome": "Lavar as mãos",
        "emoji": "🧼"
      },
      {
        "id": "sanduiche-1",
        "nome": "Separar o pão e os ingredientes",
        "emoji": "🍞"
      },
      {
        "id": "sanduiche-2",
        "nome": "Colocar o recheio com ajuda",
        "emoji": "🧀"
      },
      {
        "id": "sanduiche-3",
        "nome": "Fechar o sanduíche",
        "emoji": "🥪"
      },
      {
        "id": "sanduiche-4",
        "nome": "Guardar o que sobrou",
        "emoji": "🧊"
      }
    ]
  },
  {
    "id": "parque",
    "titulo": "Preparar um passeio ao parque",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Primeiro separe o necessário para sair.",
    "etapas": [
      {
        "id": "parque-0",
        "nome": "Escolher roupas adequadas",
        "emoji": "👕"
      },
      {
        "id": "parque-1",
        "nome": "Calçar os sapatos",
        "emoji": "👟"
      },
      {
        "id": "parque-2",
        "nome": "Pegar a garrafa de água",
        "emoji": "💧"
      },
      {
        "id": "parque-3",
        "nome": "Sair acompanhado",
        "emoji": "🚶"
      },
      {
        "id": "parque-4",
        "nome": "Brincar no parque",
        "emoji": "🛝"
      },
      {
        "id": "parque-5",
        "nome": "Voltar para casa",
        "emoji": "🏠"
      }
    ]
  },
  {
    "id": "pausa",
    "titulo": "Fazer uma pausa quando necessário",
    "descricao": "Coloque as ações na ordem de uma situação do dia a dia.",
    "dica": "Cada criança pode pedir pausa do seu jeito. Esta é apenas uma possibilidade de sequência.",
    "etapas": [
      {
        "id": "pausa-0",
        "nome": "Perceber que preciso parar",
        "emoji": "🧠"
      },
      {
        "id": "pausa-1",
        "nome": "Pedir ou indicar uma pausa",
        "emoji": "🙋"
      },
      {
        "id": "pausa-2",
        "nome": "Ir a um lugar tranquilo se quiser",
        "emoji": "🪑"
      },
      {
        "id": "pausa-3",
        "nome": "Retomar quando estiver preparado",
        "emoji": "💜"
      }
    ]
  }
]

export function embaralharEtapas(situacao, aleatorio = Math.random) {
  const ids = situacao.etapas.map(etapa => etapa.id)
  for (let i = ids.length - 1; i > 0; i--) {
    const sorteado = Math.floor(aleatorio() * (i + 1))
    ;[ids[i], ids[sorteado]] = [ids[sorteado], ids[i]]
  }
  if (ids.every((id, indice) => id === situacao.etapas[indice].id)) {
    ids.reverse()
  }
  return ids
}

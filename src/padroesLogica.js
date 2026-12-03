export const FORMAS = {
  "circulo": {
    "nome": "Círculo"
  },
  "triangulo": {
    "nome": "Triângulo"
  },
  "quadrado": {
    "nome": "Quadrado"
  },
  "estrela": {
    "nome": "Estrela"
  },
  "coracao": {
    "nome": "Coração"
  }
}

export const CORES = {
  "roxo": {
    "nome": "roxo",
    "hex": "#9062CC"
  },
  "azul": {
    "nome": "azul",
    "hex": "#4389D9"
  },
  "verde": {
    "nome": "verde",
    "hex": "#3EAA88"
  },
  "amarelo": {
    "nome": "amarelo",
    "hex": "#F0B642"
  }
}

export const DESAFIOS = {
  "facil": [
    {
      "titulo": "Duas formas se alternando",
      "formas": [
        "circulo",
        "triangulo"
      ],
      "cores": [
        "roxo"
      ],
      "quantidade": 6,
      "lacuna": 4,
      "dica": "O círculo e o triângulo aparecem um depois do outro. Qual vem agora?"
    },
    {
      "titulo": "Descubra o próximo desenho",
      "formas": [
        "quadrado",
        "estrela"
      ],
      "cores": [
        "azul"
      ],
      "quantidade": 6,
      "lacuna": 5,
      "dica": "Observe: quadrado, estrela, quadrado, estrela..."
    },
    {
      "titulo": "O que falta no meio?",
      "formas": [
        "coracao",
        "circulo"
      ],
      "cores": [
        "verde"
      ],
      "quantidade": 6,
      "lacuna": 3,
      "dica": "As duas figuras se revezam, mesmo quando uma fica escondida."
    },
    {
      "titulo": "Continue a alternância",
      "formas": [
        "triangulo",
        "estrela"
      ],
      "cores": [
        "amarelo"
      ],
      "quantidade": 6,
      "lacuna": 5,
      "dica": "Veja qual forma aparece em todas as posições pares."
    }
  ],
  "medio": [
    {
      "titulo": "Três formas em sequência",
      "formas": [
        "circulo",
        "triangulo",
        "quadrado"
      ],
      "cores": [
        "roxo"
      ],
      "quantidade": 7,
      "lacuna": 6,
      "dica": "O grupo de três formas se repete na mesma ordem."
    },
    {
      "titulo": "Duas iguais e uma diferente",
      "formas": [
        "coracao",
        "coracao",
        "triangulo"
      ],
      "cores": [
        "verde"
      ],
      "quantidade": 8,
      "lacuna": 5,
      "dica": "Observe o grupo: coração, coração, triângulo."
    },
    {
      "titulo": "Descubra o desenho escondido",
      "formas": [
        "quadrado",
        "estrela",
        "estrela"
      ],
      "cores": [
        "azul"
      ],
      "quantidade": 8,
      "lacuna": 6,
      "dica": "O grupo começa com um quadrado e termina com duas estrelas."
    },
    {
      "titulo": "Formas em grupos",
      "formas": [
        "estrela",
        "circulo",
        "quadrado"
      ],
      "cores": [
        "amarelo"
      ],
      "quantidade": 8,
      "lacuna": 5,
      "dica": "Conte os grupos de três: estrela, círculo, quadrado."
    }
  ],
  "dificil": [
    {
      "titulo": "Formas e cores alternadas",
      "formas": [
        "circulo",
        "triangulo"
      ],
      "cores": [
        "roxo",
        "roxo",
        "azul",
        "azul"
      ],
      "quantidade": 8,
      "lacuna": 6,
      "dica": "As formas se alternam. As cores aparecem de duas em duas: roxo, roxo, azul, azul."
    },
    {
      "titulo": "Dois ritmos diferentes",
      "formas": [
        "estrela",
        "estrela",
        "quadrado"
      ],
      "cores": [
        "verde",
        "amarelo"
      ],
      "quantidade": 9,
      "lacuna": 7,
      "dica": "As formas seguem estrela, estrela, quadrado; as cores alternam verde e amarelo."
    },
    {
      "titulo": "O último símbolo",
      "formas": [
        "coracao",
        "circulo",
        "quadrado"
      ],
      "cores": [
        "roxo",
        "verde"
      ],
      "quantidade": 9,
      "lacuna": 8,
      "dica": "As formas repetem um grupo de três e as cores alternam a cada cartão."
    },
    {
      "titulo": "Complete duas regras",
      "formas": [
        "triangulo",
        "quadrado"
      ],
      "cores": [
        "azul",
        "verde",
        "amarelo"
      ],
      "quantidade": 10,
      "lacuna": 8,
      "dica": "Uma regra alterna triângulo e quadrado. A outra repete azul, verde e amarelo."
    }
  ]
}

export function criarPeca(forma, cor) {return {id:forma+"-"+cor,forma,cor};}

export function embaralhar(opcoes, aleatorio=Math.random) {
 const copia=[...opcoes];
 for(let i=copia.length-1;i>0;i--){
   const j=Math.floor(aleatorio()*(i+1));
   [copia[i],copia[j]]=[copia[j],copia[i]];
 }
 return copia;
}

export function construirDesafio(nivel,indice,aleatorio=Math.random) {
 const config=DESAFIOS[nivel]?.[indice];
 if(!config)throw new RangeError("Nível ou desafio desconhecido.");
 const sequencia=Array.from({length:config.quantidade},(_,i)=>criarPeca(config.formas[i%config.formas.length],config.cores[i%config.cores.length]));
 const correta=sequencia[config.lacuna];
 const outraForma=config.formas.find(f=>f!==correta.forma) || Object.keys(FORMAS).find(f=>f!==correta.forma);
 const outraCor=config.cores.find(c=>c!==correta.cor) || Object.keys(CORES).find(c=>c!==correta.cor);
 let opcoes;
 if(nivel==="facil"){
   opcoes=[correta,criarPeca(outraForma,correta.cor)];
 }else if(nivel==="medio"){
   const alternativas=[...new Set([...config.formas,...Object.keys(FORMAS)])].filter(f=>f!==correta.forma).slice(0,2);
   opcoes=[correta,...alternativas.map(f=>criarPeca(f,correta.cor))];
 }else{
   opcoes=[correta,criarPeca(correta.forma,outraCor),criarPeca(outraForma,correta.cor),criarPeca(outraForma,outraCor)];
 }
 return {...config,nivel,indice,sequencia,resposta:correta,opcoes:embaralhar(opcoes,aleatorio)};
}

// Catálogo fictício da prancha de Comunicação Aumentativa e Alternativa (CAA).
// Ícones emoji são provisórios; para uso real, validar pictogramas com profissionais e usuários.
export const categoriasCAA = [
  { id: 'emocoes', nome: 'Emoções', simbolo: '💜' },
  { id: 'necessidades', nome: 'Necessidades', simbolo: '💬' },
  { id: 'dor', nome: 'Dor e corpo', simbolo: '🤕' },
  { id: 'acoes', nome: 'Ações', simbolo: '🧩' },
  { id: 'objetos', nome: 'Objetos', simbolo: '🎒' }
]
export const cartoesCAA = [
  { id:'feliz', categoria:'emocoes', nome:'Feliz', simbolo:'😊', cor:'#fff0b3' },
  { id:'triste', categoria:'emocoes', nome:'Triste', simbolo:'😢', cor:'#dbebff' },
  { id:'bravo', categoria:'emocoes', nome:'Bravo', simbolo:'😠', cor:'#ffe0d8' },
  { id:'medo', categoria:'emocoes', nome:'Com medo', simbolo:'😨', cor:'#e8dcff' },
  { id:'calmo', categoria:'emocoes', nome:'Calmo', simbolo:'😌', cor:'#dcf4e5' },
  { id:'ansioso', categoria:'emocoes', nome:'Ansioso', simbolo:'😰', cor:'#ffdfeb' },
  { id:'cansado', categoria:'emocoes', nome:'Cansado', simbolo:'😴', cor:'#ede3d8' },
  { id:'animado', categoria:'emocoes', nome:'Animado', simbolo:'🤩', cor:'#fff1c6' },
  { id:'agua', categoria:'necessidades', nome:'Água', simbolo:'💧', cor:'#d8efff' },
  { id:'dor', categoria:'necessidades', nome:'Estou com dor', simbolo:'🤕', cor:'#ffe8db' },
  { id:'banheiro', categoria:'necessidades', nome:'Banheiro', simbolo:'🚻', cor:'#e2eaf3' },
  { id:'ajuda', categoria:'necessidades', nome:'Ajuda', simbolo:'🙋', cor:'#ffe7d7' },
  { id:'pausa', categoria:'necessidades', nome:'Pausa', simbolo:'🪑', cor:'#e7e2ff' },
  { id:'comer', categoria:'necessidades', nome:'Comer', simbolo:'🍎', cor:'#f3ebc4' },
  { id:'brincar', categoria:'acoes', nome:'Brincar', simbolo:'🧩', cor:'#dff5e8' },
  { id:'estudar', categoria:'acoes', nome:'Estudar', simbolo:'📖', cor:'#e2edff' },
  { id:'esperar', categoria:'acoes', nome:'Esperar', simbolo:'⏳', cor:'#fff1cd' },
  { id:'parar', categoria:'acoes', nome:'Parar', simbolo:'✋', cor:'#ffe5dc' },
  { id:'sim', categoria:'acoes', nome:'Sim', simbolo:'✅', cor:'#def3e3' },
  { id:'nao', categoria:'acoes', nome:'Não', simbolo:'❌', cor:'#ffe0e0' },
  { id:'livro', categoria:'objetos', nome:'Livro', simbolo:'📚', cor:'#ebe1ff' },
  { id:'tablet', categoria:'objetos', nome:'Tablet', simbolo:'📱', cor:'#d8f3ef' },
  { id:'lapis', categoria:'objetos', nome:'Lápis', simbolo:'✏️', cor:'#ffedd4' },
  { id:'bola', categoria:'objetos', nome:'Bola', simbolo:'⚽', cor:'#e9f5d5' }
]
export const frasesCAA = [
  { id:'feliz', texto:'Eu estou feliz', tokens:['Eu','estou','Feliz'] },
  { id:'triste', texto:'Eu estou triste', tokens:['Eu','estou','Triste'] },
  { id:'ajuda', texto:'Eu preciso de ajuda', tokens:['Eu','preciso de','Ajuda'] },
  { id:'agua', texto:'Eu quero água', tokens:['Eu','quero','Água'] },
  { id:'pausa', texto:'Eu preciso de uma pausa', tokens:['Eu','preciso de uma','Pausa'] }
]
export function montarMensagem(tokens) {
  return tokens.map(token=>typeof token==='string'?token:token.nome).join(' ').trim()
}


// Cada local é expresso com sua preposição, evitando frases ambíguas.
export const gruposCorpoCAA = [
  { id: 'cabeca', titulo: 'Cabeça e rosto' },
  { id: 'tronco', titulo: 'Pescoço e tronco' },
  { id: 'bracos', titulo: 'Braços e mãos' },
  { id: 'pernas', titulo: 'Pernas e pés' }
]

export const partesCorpoCAA = [
  { id: 'cabeca', nome: 'cabeça', preposicao: 'na', grupo: 'cabeca', simbolo: '🧑', cor: '#f4e5ff' },
  { id: 'olho', nome: 'olho', preposicao: 'no', grupo: 'cabeca', simbolo: '👁️', cor: '#e2efff' },
  { id: 'ouvido', nome: 'ouvido', preposicao: 'no', grupo: 'cabeca', simbolo: '👂', cor: '#ffe7db' },
  { id: 'boca', nome: 'boca', preposicao: 'na', grupo: 'cabeca', simbolo: '👄', cor: '#ffe2e9' },
  { id: 'dente', nome: 'dente', preposicao: 'no', grupo: 'cabeca', simbolo: '🦷', cor: '#edf0ff' },
  { id: 'garganta', nome: 'garganta', preposicao: 'na', grupo: 'cabeca', simbolo: '🗣️', cor: '#ffeadb' },
  { id: 'pescoco', nome: 'pescoço', preposicao: 'no', grupo: 'tronco', simbolo: '🧣', cor: '#dff5ec' },
  { id: 'peito', nome: 'peito', preposicao: 'no', grupo: 'tronco', simbolo: '🫁', cor: '#e6edff' },
  { id: 'barriga', nome: 'barriga', preposicao: 'na', grupo: 'tronco', simbolo: '👤', cor: '#ffecd7' },
  { id: 'costas', nome: 'costas', preposicao: 'nas', grupo: 'tronco', simbolo: '🔙', cor: '#e5f3ed' },
  { id: 'ombro', nome: 'ombro', preposicao: 'no', grupo: 'bracos', simbolo: '🧍', cor: '#ebe4ff' },
  { id: 'braco', nome: 'braço', preposicao: 'no', grupo: 'bracos', simbolo: '💪', cor: '#ffebda' },
  { id: 'cotovelo', nome: 'cotovelo', preposicao: 'no', grupo: 'bracos', simbolo: '🦴', cor: '#ebf2fd' },
  { id: 'mao', nome: 'mão', preposicao: 'na', grupo: 'bracos', simbolo: '✋', cor: '#e5f6e8' },
  { id: 'dedo', nome: 'dedo', preposicao: 'no', grupo: 'bracos', simbolo: '👆', cor: '#fce6eb' },
  { id: 'quadril', nome: 'quadril', preposicao: 'no', grupo: 'pernas', simbolo: '🧍', cor: '#f6e8fd' },
  { id: 'perna', nome: 'perna', preposicao: 'na', grupo: 'pernas', simbolo: '🦵', cor: '#e4f0ff' },
  { id: 'joelho', nome: 'joelho', preposicao: 'no', grupo: 'pernas', simbolo: '🦵', cor: '#eaf2e8' },
  { id: 'tornozelo', nome: 'tornozelo', preposicao: 'no', grupo: 'pernas', simbolo: '🦴', cor: '#fce8d6' },
  { id: 'pe', nome: 'pé', preposicao: 'no', grupo: 'pernas', simbolo: '🦶', cor: '#f2e9fd' }
]

export function montarMensagemDor(ids = [], naoSeiOnde = false, queroAjuda = false) {
  const partes = [...new Set(ids)].map(id => partesCorpoCAA.find(parte => parte.id === id)).filter(Boolean)
  let frase = 'Estou com dor'
  if (naoSeiOnde) {
    frase += ', mas não sei onde dói'
  } else if (partes.length) {
    const localizacoes = partes.map(parte => parte.preposicao + ' ' + parte.nome)
    frase += ' ' + localizacoes.join(' e ')
  }
  frase += '.'
  if (queroAjuda) frase += ' Preciso de ajuda.'
  return frase
}

// Catálogo fictício da prancha de Comunicação Aumentativa e Alternativa (CAA).
// Ícones emoji são provisórios; para uso real, validar pictogramas com profissionais e usuários.
export const categoriasCAA = [
  { id: 'emocoes', nome: 'Emoções', simbolo: '💜' },
  { id: 'necessidades', nome: 'Necessidades', simbolo: '💬' },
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

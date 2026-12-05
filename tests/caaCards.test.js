import test from 'node:test'
import assert from 'node:assert/strict'
import {
  cartoesCAA, categoriasCAA, frasesCAA, montarMensagem,
  partesCorpoCAA, gruposCorpoCAA, montarMensagemDor
} from '../src/caaCards.js'

test('categorias e cartões de comunicação sem duplicidades', () => {
  const categorias = new Set(categoriasCAA.map(item=>item.id))
  assert.equal(categoriasCAA.length,5)
  assert.ok(categorias.has('dor'))
  assert.ok(cartoesCAA.length>=20)
  assert.ok(cartoesCAA.every(item=>categorias.has(item.categoria)&&item.nome&&item.simbolo))
  assert.equal(new Set(cartoesCAA.map(item=>item.id)).size,cartoesCAA.length)
})
test('monta mensagens com cartões e frases pré-definidas',()=>{
  assert.equal(montarMensagem([cartoesCAA[0],cartoesCAA[1]]),'Feliz Triste')
  assert.equal(montarMensagem(frasesCAA[0].tokens),'Eu estou Feliz')
  assert.equal(montarMensagem([]),'')
})
test('cartões de dor incluem partes do corpo e locais com gênero correto', () => {
  const ids = new Set(partesCorpoCAA.map(parte => parte.id))
  const grupos = new Set(gruposCorpoCAA.map(grupo => grupo.id))
  assert.equal(ids.size, partesCorpoCAA.length)
  assert.ok(partesCorpoCAA.length>=18)
  assert.ok(partesCorpoCAA.every(parte => grupos.has(parte.grupo) && parte.simbolo && parte.nome && ['na','no','nas','nos'].includes(parte.preposicao)))
  assert.equal(montarMensagemDor(['cabeca']), 'Estou com dor na cabeça.')
  assert.equal(montarMensagemDor(['braco','barriga']), 'Estou com dor no braço e na barriga.')
  assert.equal(montarMensagemDor(['costas','pe']), 'Estou com dor nas costas e no pé.')
})
test('dor pode ser comunicada sem identificar o local ou com pedido de ajuda',()=>{
  assert.equal(montarMensagemDor(), 'Estou com dor.')
  assert.equal(montarMensagemDor([], true), 'Estou com dor, mas não sei onde dói.')
  assert.equal(montarMensagemDor([], true, true), 'Estou com dor, mas não sei onde dói. Preciso de ajuda.')
  assert.equal(montarMensagemDor(['pe','pe']), 'Estou com dor no pé.')
  assert.equal(montarMensagemDor(['desconhecida'], false, true), 'Estou com dor. Preciso de ajuda.')
})

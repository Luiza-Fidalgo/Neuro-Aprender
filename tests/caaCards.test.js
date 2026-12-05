import test from 'node:test'
import assert from 'node:assert/strict'
import {cartoesCAA,categoriasCAA,frasesCAA,montarMensagem} from '../src/caaCards.js'
test('todos os cartões pertencem a categorias existentes e têm nomes únicos',()=>{
 const categorias = new Set(categoriasCAA.map(item=>item.id))
 assert.equal(categoriasCAA.length,4)
 assert.ok(cartoesCAA.length>=20)
 assert.ok(cartoesCAA.every(item=>categorias.has(item.categoria)&&item.nome&&item.simbolo))
 assert.equal(new Set(cartoesCAA.map(item=>item.id)).size,cartoesCAA.length)
})
test('monta mensagens com cartões e frases pré-definidas',()=>{
 assert.equal(montarMensagem([cartoesCAA[0],cartoesCAA[1]]),'Feliz Triste')
 assert.equal(montarMensagem(frasesCAA[0].tokens),'Eu estou Feliz')
 assert.equal(montarMensagem([]),'')
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { CORES, DESAFIOS, FORMAS, construirDesafio } from '../src/padroesLogica.js'

for (const [nivel, quantidadeOpcoes] of Object.entries({ facil: 2, medio: 3, dificil: 4 })) {
  test('todos os desafios do nível ' + nivel + ' têm sequência e resposta únicas', () => {
    for (let indice = 0; indice < DESAFIOS[nivel].length; indice++) {
      const desafio = construirDesafio(nivel, indice, () => 0.42)
      assert.equal(desafio.sequencia.length, desafio.quantidade)
      assert.ok(desafio.lacuna > 0 && desafio.lacuna < desafio.quantidade)
      assert.equal(desafio.resposta.id, desafio.sequencia[desafio.lacuna].id)
      assert.equal(desafio.opcoes.length, quantidadeOpcoes)
      assert.equal(new Set(desafio.opcoes.map(peca => peca.id)).size, quantidadeOpcoes)
      assert.equal(desafio.opcoes.filter(peca => peca.id === desafio.resposta.id).length, 1)
      for (const [posicao, peca] of desafio.sequencia.entries()) {
        assert.equal(peca.forma, desafio.formas[posicao % desafio.formas.length])
        assert.equal(peca.cor, desafio.cores[posicao % desafio.cores.length])
        assert.ok(FORMAS[peca.forma])
        assert.ok(CORES[peca.cor])
      }
    }
  })
}
test('níveis e desafios desconhecidos são rejeitados', () => {
  assert.throws(() => construirDesafio('outro', 0), RangeError)
  assert.throws(() => construirDesafio('facil', -1), RangeError)
  assert.throws(() => construirDesafio('medio', 99), RangeError)
})
test('alternativas podem ser embaralhadas sem alterar a resposta', () => {
  const primeiro = construirDesafio('dificil', 0, () => 0)
  const segundo = construirDesafio('dificil', 0, () => .9)
  assert.equal(primeiro.resposta.id, segundo.resposta.id)
  assert.deepEqual(primeiro.opcoes.map(o => o.id).sort(), segundo.opcoes.map(o => o.id).sort())
})

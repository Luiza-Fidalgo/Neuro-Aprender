import test from 'node:test'
import assert from 'node:assert/strict'
import { JOGOS_APRENDIZAGEM, NIVEIS_APRENDIZAGEM, buscarDesafio } from '../src/jogosAprendizagemDados.js'

test('cinco jogos e três níveis por jogo', () => {
  assert.equal(Object.keys(JOGOS_APRENDIZAGEM).length, 5)
  assert.deepEqual(NIVEIS_APRENDIZAGEM.map(item => item.id), ['facil', 'medio', 'dificil'])
})

test('todos os 225 desafios possuem respostas únicas, opções e dicas', () => {
  let contagem = 0
  for (const [tipo, jogo] of Object.entries(JOGOS_APRENDIZAGEM)) {
    for (const nivel of NIVEIS_APRENDIZAGEM.map(item => item.id)) {
      assert.equal(jogo.niveis[nivel].length, 15, tipo + ':' + nivel)
      for (const indice of jogo.niveis[nivel].keys()) {
        contagem++
        const desafio = buscarDesafio(tipo, nivel, indice)
        assert.ok(desafio.pergunta && desafio.ilustracao && desafio.dica)
        assert.equal(desafio.alternativas.length, nivel === 'dificil' ? 4 : 3)
        assert.equal(new Set(desafio.alternativas).size, desafio.alternativas.length)
        assert.equal(desafio.alternativas.filter(opcao => opcao === desafio.resposta).length, 1)
      }
    }
  }
  assert.equal(contagem, 225)
})

test('alternativas mudam de posição sem alterar a resposta', () => {
  for (const nivel of ['facil', 'medio', 'dificil']) {
    const desafio = buscarDesafio('numeros', nivel, 0)
    const original = JOGOS_APRENDIZAGEM.numeros.niveis[nivel][0]
    assert.equal(desafio.resposta, original.resposta)
    assert.deepEqual([...desafio.alternativas].sort(), [...original.alternativas].sort())
    assert.notEqual(desafio.alternativas, original.alternativas)
  }
})

test('jogos ou níveis desconhecidos retornam erro', () => {
  assert.throws(() => buscarDesafio('desconhecido', 'facil', 0), RangeError)
  assert.throws(() => buscarDesafio('numeros', 'desconhecido', 0), RangeError)
  assert.throws(() => buscarDesafio('animais', 'facil', 99), RangeError)
})

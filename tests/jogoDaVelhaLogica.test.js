import test from 'node:test'
import assert from 'node:assert/strict'
import { LINHAS_VITORIA, novoJogo, realizarJogada, verificarResultado, escolherJogadaComputador } from '../src/jogoDaVelhaLogica.js'

test('começa com nove casas vazias e vez de X', () => {
  const jogo = novoJogo()
  assert.equal(jogo.turno, 'X')
  assert.equal(jogo.tabuleiro.length, 9)
  assert.ok(jogo.tabuleiro.every(casa => casa === null))
})

test('alternância de X e O e proibição de repetir casa', () => {
  const inicio = novoJogo()
  const primeiro = realizarJogada(inicio, 0)
  assert.equal(primeiro.tabuleiro[0], 'X')
  assert.equal(primeiro.turno, 'O')
  const invalido = realizarJogada(primeiro, 0)
  assert.equal(invalido, primeiro)
  const segundo = realizarJogada(primeiro, 1)
  assert.equal(segundo.tabuleiro[1], 'O')
  assert.equal(segundo.turno, 'X')
  assert.equal(inicio.tabuleiro[0], null)
})

test('identifica vitória em cada uma das oito linhas', () => {
  for (const linha of LINHAS_VITORIA) {
    const tabuleiro = Array(9).fill(null)
    linha.forEach(indice => { tabuleiro[indice] = 'X' })
    const resultado = verificarResultado(tabuleiro)
    assert.equal(resultado.vencedor, 'X')
    assert.deepEqual(resultado.linha, linha)
    assert.equal(resultado.encerrado, true)
  }
})

test('identifica empate, sem vencedor', () => {
  const resultado = verificarResultado(['X','O','X','X','O','O','O','X','X'])
  assert.equal(resultado.vencedor, null)
  assert.equal(resultado.empate, true)
  assert.equal(resultado.encerrado, true)
})

test('impede novas jogadas após uma vitória ou casas fora do tabuleiro', () => {
  const vitoria = { tabuleiro: ['X','X','X','O','O',null,null,null,null], turno: 'O' }
  assert.equal(realizarJogada(vitoria, 5), vitoria)
  assert.equal(realizarJogada(novoJogo(), -1).turno, 'X')
  assert.equal(realizarJogada(novoJogo(), 9).turno, 'X')
})

test('computador escolhe jogada vencedora quando possível', () => {
  assert.equal(escolherJogadaComputador(['O','O',null,'X','X',null,null,null,null]), 2)
})

test('computador bloqueia vitória de X', () => {
  assert.equal(escolherJogadaComputador(['X','X',null,null,'O',null,null,null,null]), 2)
})

test('computador ocupa centro e não joga se a partida terminou', () => {
  assert.equal(escolherJogadaComputador(Array(9).fill(null)), 4)
  assert.equal(escolherJogadaComputador(['X','X','X',null,null,null,null,null,null]), -1)
})

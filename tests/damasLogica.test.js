import test from 'node:test'
import assert from 'node:assert/strict'
import { criarPartida, movimentosLegais, aplicarMovimento, resultadoPartida, escolherMovimentoComputador, posicao } from '../src/damasLogica.js'

const pedra=(lado,dama=false)=>({lado,dama})
const partida=(tabuleiro,turno='branca',tamanho=8)=>({tamanho,tabuleiro,turno,lances:0,quietasDama:0})
const vazio=()=>Array(64).fill(null)

test('tabuleiros iniciais: clássico 8×8 e iniciante 6×6',()=>{
 const classico=criarPartida('classico'),iniciante=criarPartida('iniciante')
 assert.equal(classico.tamanho,8)
 assert.equal(classico.tabuleiro.filter(p=>p?.lado==='branca').length,12)
 assert.equal(classico.tabuleiro.filter(p=>p?.lado==='preta').length,12)
 assert.equal(iniciante.tamanho,6)
 assert.equal(iniciante.tabuleiro.filter(p=>p?.lado==='branca').length,6)
 assert.equal(iniciante.tabuleiro.filter(p=>p?.lado==='preta').length,6)
})
test('pedras movem uma casa para a frente',()=>{
 const t=vazio();t[posicao(8,4,3)]=pedra('branca')
 const m=movimentosLegais(t,8,'branca')
 assert.deepEqual(m.map(x=>x.caminho[0]).sort(),[posicao(8,3,2),posicao(8,3,4)].sort())
})
test('captura obrigatória, inclusive para trás, remove peça capturada',()=>{
 const t=vazio();t[posicao(8,4,3)]=pedra('branca');t[posicao(8,5,4)]=pedra('preta')
 const m=movimentosLegais(t,8,'branca')
 assert.equal(m.length,1)
 assert.deepEqual(m[0].tomadas,[posicao(8,5,4)])
 const proxima=aplicarMovimento(partida(t),m[0])
 assert.equal(proxima.tabuleiro[posicao(8,5,4)],null)
 assert.equal(proxima.tabuleiro[posicao(8,6,5)].lado,'branca')
})
test('lei da maioria elimina capturas menores',()=>{
 const t=vazio()
 t[posicao(8,5,0)]=pedra('branca')
 t[posicao(8,4,1)]=pedra('preta')
 t[posicao(8,2,3)]=pedra('preta')
 t[posicao(8,5,4)]=pedra('branca')
 t[posicao(8,4,5)]=pedra('preta')
 const m=movimentosLegais(t,8,'branca')
 assert.ok(m.length>0)
 assert.ok(m.every(x=>x.tomadas.length===2))
 assert.ok(m.every(x=>x.origem===posicao(8,5,0)))
})
test('dama voadora captura a distância com casas de pouso múltiplas',()=>{
 const t=vazio();t[posicao(8,4,3)]=pedra('branca',true);t[posicao(8,2,5)]=pedra('preta')
 const m=movimentosLegais(t,8,'branca')
 assert.ok(m.length>=2)
 assert.ok(m.every(x=>x.tomadas.includes(posicao(8,2,5))))
})
test('coroação na última fileira e bloqueio de lance inválido',()=>{
 const t=vazio();t[posicao(8,1,2)]=pedra('branca')
 const p=partida(t)
 assert.equal(aplicarMovimento(p,{origem:0,caminho:[1],tomadas:[]}),p)
 const n=aplicarMovimento(p,movimentosLegais(t,8,'branca')[0])
 assert.ok(n.tabuleiro.some((peca,i)=>i<8&&peca?.dama))
})
test('fim se adversário sem peças ou sem movimentos',()=>{
 const t=vazio();t[posicao(8,4,3)]=pedra('branca')
 assert.equal(resultadoPartida(partida(t)).vencedor,'branca')
})
test('computador seleciona lance legal',()=>{
 const p={...criarPartida('classico'),turno:'preta'}
 const m=escolherMovimentoComputador(p)
 assert.ok(movimentosLegais(p.tabuleiro,p.tamanho,p.turno).some(x=>JSON.stringify(x)===JSON.stringify(m)))
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { FASES_MEMORIA, figurasDaFase } from '../src/memoriaFases.js'

test('12 fases com dois a oito pares',()=>{
 assert.equal(FASES_MEMORIA.length,12)
 assert.equal(FASES_MEMORIA[0],2)
 assert.equal(FASES_MEMORIA.at(-1),8)
 assert.ok(FASES_MEMORIA.every((n,i)=>n>=2&&n<=8&&(i===0||n>=FASES_MEMORIA[i-1])))
})
test('cada fase usa símbolos únicos e muda o conjunto de figuras',()=>{
 const figuras=Array.from({length:10},(_,id)=>({id}))
 for(let fase=0;fase<FASES_MEMORIA.length;fase++){
  const selecionadas=figurasDaFase(figuras,fase)
  assert.equal(selecionadas.length,FASES_MEMORIA[fase])
  assert.equal(new Set(selecionadas.map(f=>f.id)).size,selecionadas.length)
 }
 assert.notDeepEqual(figurasDaFase(figuras,0),figurasDaFase(figuras,1))
})
test('rejeita fases inexistentes',()=>{
 assert.throws(()=>figurasDaFase([1,2],-1),RangeError)
 assert.throws(()=>figurasDaFase([1,2],11),RangeError)
})

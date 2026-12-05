import test from 'node:test'
import assert from 'node:assert/strict'
import { SITUACOES_LOGICAS, embaralharEtapas } from '../src/sequenciasDados.js'

test('18 fases com ordem e cartões únicos',()=>{
 assert.equal(SITUACOES_LOGICAS.length,18)
 assert.equal(new Set(SITUACOES_LOGICAS.map(s=>s.id)).size,18)
 for(const s of SITUACOES_LOGICAS){
  assert.ok(s.titulo&&s.dica&&s.descricao)
  assert.ok(s.etapas.length>=2 && s.etapas.length<=6)
  assert.equal(new Set(s.etapas.map(etapa=>etapa.id)).size,s.etapas.length)
  assert.ok(s.etapas.every(etapa=>etapa.figura||etapa.emoji))
 }
})
test('as cartas iniciam fora da ordem certa e não perdem nenhuma etapa',()=>{
 for(const s of SITUACOES_LOGICAS){
  const ids=embaralharEtapas(s,()=>.99)
  assert.deepEqual([...ids].sort(),s.etapas.map(e=>e.id).sort())
  assert.ok(ids.some((id,i)=>id!==s.etapas[i].id))
 }
})

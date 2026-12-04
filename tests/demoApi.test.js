import test from 'node:test'
import assert from 'node:assert/strict'
import { createDemoApi, DEMO_STORAGE_KEY } from '../src/demoApi.js'

function armazenamento() {
  const mapa = new Map()
  return {
    getItem: chave => mapa.get(chave) ?? null,
    setItem: (chave, valor) => mapa.set(chave, valor),
    get key() { return DEMO_STORAGE_KEY }
  }
}

test('inicia sem login, com perfis e registros inteiramente fictícios', () => {
  const api = createDemoApi(armazenamento())
  assert.equal(api.request('/session').authenticated, true)
  const perfis = api.request('/profiles').profiles
  assert.equal(perfis.length, 2)
  assert.ok(perfis.every(p => p.code.includes('DEMO')))
  assert.equal(api.request('/records?profile_id=1').records.length, 1)
})

test('permite criar perfis, registra sessões e persiste no navegador', () => {
  const store = armazenamento()
  const api = createDemoApi(store)
  const criado = api.request('/profiles', { method:'POST', body:{ code:'PERFIL-DEMO-03' } })
  assert.equal(typeof criado.id, 'number')
  const novo = api.request('/records', { method:'POST', body: {
    profileId: criado.id, date:'2026-12-03', activity:'Jogo da velha',
    participation:'Participou com apoio', notes:'Registro inteiramente fictício'
  }})
  assert.equal(typeof novo.id, 'number')
  const reiniciado = createDemoApi(store)
  assert.equal(reiniciado.request('/records?profile_id=' + criado.id).records.length, 1)
  assert.equal(reiniciado.request('/profiles').profiles.find(p => p.id === criado.id).records_count, 1)
})

test('ao excluir perfil exclui registros vinculados; reset restaura exemplos', () => {
  const api = createDemoApi(armazenamento())
  assert.equal(api.request('/profiles/1', { method:'DELETE' }).deleted, true)
  assert.equal(api.request('/profiles').profiles.length, 1)
  assert.throws(() => api.request('/records?profile_id=1'), /não encontrado/)
  api.reset()
  assert.equal(api.request('/profiles').profiles.length, 2)
  assert.equal(api.request('/records?profile_id=1').records.length, 1)
})

test('valida campos e permite excluir registro de acompanhamento', () => {
  const api = createDemoApi(armazenamento())
  assert.throws(() => api.request('/profiles',{method:'POST',body:{code:'perfil-demo-01'}}), /já cadastrado/)
  assert.throws(() => api.request('/records',{method:'POST',body:{
    profileId:1, date:'2026-02-31',activity:'Jogo da memória',
    participation:'Participou com autonomia',notes:''
  }}), /Confira os dados/)
  assert.equal(api.request('/records/1',{method:'DELETE'}).deleted,true)
  assert.equal(api.request('/records?profile_id=1').records.length,0)
})

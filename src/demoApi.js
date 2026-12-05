// Dados EXCLUSIVAMENTE fictícios para demonstrações do NeuroAprender.
// Nenhuma chamada de rede é realizada por este adaptador.
export const DEMO_STORAGE_KEY = 'neuroaprender-demo-v1'

const ATIVIDADES = [
  'Jogo da velha', 'Jogo de damas', 'Jogo da memória',
  'Sequência lógica', 'Complete o padrão', 'Jogo dos números', 'Jogo do alfabeto',
  'Jogo do silabário', 'Jogo das vogais', 'Jogo dos animais', 'Rotina visual', 'Outra atividade'
]
const PARTICIPACOES = [
  'Participou com autonomia', 'Participou com apoio',
  'Fez uma pausa', 'Não concluiu a proposta'
]

function exemplos() {
  return {
    profiles: [
      { id: 1, code: 'PERFIL-DEMO-01' },
      { id: 2, code: 'PERFIL-DEMO-02' }
    ],
    records: [
      {
        id: 1, profile_id: 1, session_date: '2026-12-01',
        activity: 'Jogo da memória', participation: 'Participou com apoio',
        notes: 'Exemplo fictício: realizou a atividade com orientação.'
      },
      {
        id: 2, profile_id: 2, session_date: '2026-12-02',
        activity: 'Complete o padrão', participation: 'Participou com autonomia',
        notes: 'Exemplo fictício: explorou o nível fácil.'
      }
    ],
    nextProfileId: 3,
    nextRecordId: 3
  }
}

function erro(mensagem) {
  throw new Error(mensagem)
}

export function createDemoApi(storage = null) {
  let memoria = null

  function carregar() {
    if (memoria) return memoria
    try {
      const bruto = storage?.getItem(DEMO_STORAGE_KEY)
      if (bruto) {
        const dados = JSON.parse(bruto)
        if (Array.isArray(dados.profiles) && Array.isArray(dados.records) &&
            Number.isSafeInteger(dados.nextProfileId) && Number.isSafeInteger(dados.nextRecordId)) {
          memoria = dados
          return memoria
        }
      }
    } catch {
      // Navegador sem armazenamento disponível: permanece somente em memória.
    }
    memoria = exemplos()
    return memoria
  }

  function salvar(dados) {
    memoria = dados
    try { storage?.setItem(DEMO_STORAGE_KEY, JSON.stringify(dados)) }
    catch { /* Dados temporários continuam disponíveis até atualizar a página. */ }
  }

  function reset() {
    salvar(exemplos())
  }

  function request(path, { method = 'GET', body } = {}) {
    if (path === '/session' && method === 'GET') return { authenticated: true, csrfToken: null }
    if (path === '/login' || path === '/logout') return { authenticated: true, csrfToken: null }

    const dados = carregar()

    if (path === '/profiles' && method === 'GET') {
      const profiles = dados.profiles.map(perfil => ({
        ...perfil,
        records_count: dados.records.filter(registro => registro.profile_id === perfil.id).length
      })).sort((a, b) => b.id - a.id)
      return { profiles }
    }

    if (path === '/profiles' && method === 'POST') {
      const code = String(body?.code ?? '').trim().replace(/\s+/g, ' ')
      if (code.length < 2 || code.length > 30) erro('Use um identificador entre 2 e 30 caracteres.')
      if (dados.profiles.some(perfil => perfil.code.toLowerCase() === code.toLowerCase())) {
        erro('Identificador já cadastrado.')
      }
      const perfil = { id: dados.nextProfileId++, code }
      dados.profiles.push(perfil)
      salvar(dados)
      return perfil
    }

    const perfilDelete = /^\/profiles\/([1-9]\d*)$/.exec(path)
    if (perfilDelete && method === 'DELETE') {
      const id = Number(perfilDelete[1])
      if (!dados.profiles.some(perfil => perfil.id === id)) erro('Perfil não encontrado.')
      dados.profiles = dados.profiles.filter(perfil => perfil.id !== id)
      dados.records = dados.records.filter(registro => registro.profile_id !== id)
      salvar(dados)
      return { deleted: true }
    }

    if (path.startsWith('/records?') && method === 'GET') {
      const id = Number(new URLSearchParams(path.split('?')[1]).get('profile_id'))
      if (!Number.isSafeInteger(id) || id < 1) erro('Informe um perfil válido.')
      if (!dados.profiles.some(perfil => perfil.id === id)) erro('Perfil não encontrado.')
      return {
        records: dados.records.filter(registro => registro.profile_id === id)
          .sort((a, b) => b.session_date.localeCompare(a.session_date) || b.id - a.id)
      }
    }

    if (path === '/records' && method === 'POST') {
      const id = Number(body?.profileId)
      const date = String(body?.date ?? '')
      const activity = String(body?.activity ?? '')
      const participation = String(body?.participation ?? '')
      const notes = String(body?.notes ?? '').trim()
      const dataValida = /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        !Number.isNaN(Date.parse(date)) &&
        new Date(date + 'T00:00:00Z').toISOString().slice(0, 10) === date
      if (!Number.isSafeInteger(id) || id < 1 || !dataValida ||
          !ATIVIDADES.includes(activity) || !PARTICIPACOES.includes(participation) ||
          notes.length > 240) erro('Confira os dados da sessão.')
      if (!dados.profiles.some(perfil => perfil.id === id)) erro('Perfil não encontrado.')
      const registro = {
        id: dados.nextRecordId++, profile_id: id,
        session_date: date, activity, participation, notes
      }
      dados.records.push(registro)
      salvar(dados)
      return { id: registro.id }
    }

    const registroDelete = /^\/records\/([1-9]\d*)$/.exec(path)
    if (registroDelete && method === 'DELETE') {
      const id = Number(registroDelete[1])
      if (!dados.records.some(registro => registro.id === id)) erro('Registro não encontrado.')
      dados.records = dados.records.filter(registro => registro.id !== id)
      salvar(dados)
      return { deleted: true }
    }

    erro('Operação indisponível na demonstração.')
  }

  return { request, reset }
}

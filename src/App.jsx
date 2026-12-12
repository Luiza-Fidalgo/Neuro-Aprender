import React, { useEffect, useState } from 'react'
import Associacao from './Associacao'
import JogoDaVelha from './JogoDaVelha'
import Damas from './Damas'
import Cobrinha from './Cobrinha'
import { EncaixeFormas, Genius, LiguePontos } from './NovosJogos'
import SequenciaLogica from './SequenciaLogica'
import CompletarPadrao from './CompletarPadrao'
import JogosAprendizagem from './JogosAprendizagem'
import RotinaVisual from './RotinaVisual'
import ComunicacaoVisual from './ComunicacaoVisual'
import Perfis from './Perfis'
import Materiais from './Materiais'
import Espaco from './Espaco'
import NovasAreas, { novasAreas } from './NovasAreas'
import './refinamento.css'
const paginasExtras = ["Histórias sociais","Cantinho da calma","Criador de rotinas","Criador de atividades","Conquistas","Painel pedagógico","Central de acessibilidade"]
import Acompanhamento from './Acompanhamento'
import Login from './Login'
import * as api from './api'
import { LogoCerebro, IconeMenu, IlustracaoBoasVindas } from './IdentidadeNeuro'

const gruposMenu = [["Principal",["Início"]],["Espaço da criança",["Atividades","Rotinas visuais","Agenda visual","Comunicação visual","Prancha personalizável","Histórias sociais","Cantinho da calma","Atividades sensoriais","Habilidades cotidianas","Conquistas"]],["Espaço do professor",["Materiais pedagógicos","Criador de atividades","Atividades adaptadas","Criador de rotinas","Meu livro personalizado","PEI","Perfis","Acompanhamento","Painel pedagógico","Modo apresentação"]],["Espaço da família",["Orientações para famílias"]],["Configurações",["Central de acessibilidade","Modo offline"]]]
const paginas = [
  { nome: 'Início', simbolo: '⌂' },
  { nome: 'Atividades', simbolo: '✦' },
  { nome: 'Rotinas visuais', simbolo: '▦' },
  { nome: 'Comunicação visual', simbolo: '♡' },
  { nome: 'Materiais pedagógicos', simbolo: '▤' },
  { nome: 'Perfis', simbolo: '♙' },
  { nome: 'Acompanhamento', simbolo: '▥' },
  ...paginasExtras.map(nome=>({nome,simbolo:'✦'}))
]

const recursos = [
  { titulo: 'Materiais pedagógicos', texto: '35 recursos para professores, com atividades e cartões para impressão.', pagina: 'Materiais pedagógicos', simbolo: '▤', classe: 'lilas' },
  {
    titulo: 'Atividades pedagógicas',
    texto: 'Quatorze jogos pedagógicos com níveis e atividades visuais, incluindo números, letras e animais.',
    pagina: 'Atividades',
    simbolo: '✦',
    classe: 'amarelo'
  },
  {
    titulo: 'Rotinas visuais',
    texto: 'Rotinas interativas, com pausa e acompanhamento das etapas.',
    pagina: 'Rotinas visuais',
    simbolo: '▦',
    classe: 'lilas'
  },
  {
    titulo: 'Comunicação visual',
    texto: 'Cartões de emoções, necessidades e dor, com seleção de partes do corpo e mensagens visuais.',
    pagina: 'Comunicação visual',
    simbolo: '♡',
    classe: 'azul'
  },
  {
    titulo: 'Perfis de acompanhamento',
    texto: 'Organize perfis fictícios para testes com acesso restrito.',
    pagina: 'Perfis',
    simbolo: '♙',
    classe: 'verde'
  },
  {
    titulo: 'Acompanhamento',
    texto: 'Registre atividades, participação e observações sem guardar dados pessoais.',
    pagina: 'Acompanhamento',
    simbolo: '▥',
    classe: 'rosa'
  }
]

function App() {
  const [menuAberto,setMenuAberto]=useState(false)
  const [conquistas,setConquistas]=useState([])
  const [contraste,setContraste]=useState(false)
  const [foco,setFoco]=useState(false)
  function conquistar(t){setConquistas(v=>v.includes(t)?v:[...v,t])}
  const [paginaAtual, setPaginaAtual] = useState('Início')
  const [painelAcessibilidade, setPainelAcessibilidade] = useState(false)
  const [textoAmpliado, setTextoAmpliado] = useState(false)
  const [reduzirAnimacoes, setReduzirAnimacoes] = useState(false)
  const [atividadeAtual, setAtividadeAtual] = useState('velha')
  const [perfis, setPerfis] = useState([])
  const [sessoes, setSessoes] = useState([])
  const [selecionadoId, setSelecionadoId] = useState('')
  const [autenticado, setAutenticado] = useState(false)
  const [verificando, setVerificando] = useState(true)
  const [erroServidor, setErroServidor] = useState('')
  const [carregando, setCarregando] = useState(false)

  useEffect(() => {
    let ativo = true
    api.setUnauthorizedHandler(() => {
      setAutenticado(false)
      setPerfis([])
      setSessoes([])
      setSelecionadoId('')
    })
    async function iniciar() {
      try {
        const sessao = await api.getSession()
        if (ativo && sessao.authenticated) {
          const resposta = await api.listProfiles()
          if (!ativo) return
          setPerfis(resposta.profiles.map(normalizarPerfil))
          setAutenticado(true)
        }
      } catch (erro) {
        if (ativo) setErroServidor(erro.message)
      } finally {
        if (ativo) setVerificando(false)
      }
    }
    iniciar()
    return () => { ativo = false; api.setUnauthorizedHandler(null) }
  }, [])

  function normalizarPerfil(item) {
    return { id: String(item.id), codigo: item.code, quantidade: Number(item.records_count || 0) }
  }

  function abrirPagina(nome) {
    setPaginaAtual(nome)
    setMenuAberto(false)
    if(nome==='Atividades') conquistar('Explorei uma atividade')
    if(nome==='Materiais pedagógicos') conquistar('Conheci os materiais')
    setErroServidor('')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  async function entrar(usuario, senha) {
    await api.login(usuario, senha)
    try {
      const resposta = await api.listProfiles()
      setPerfis(resposta.profiles.map(normalizarPerfil))
      setAutenticado(true)
      setErroServidor('')
    } catch (erro) {
      api.resetSession()
      setAutenticado(false)
      throw erro
    }
  }

  async function reiniciarDemonstracao() {
    if (!window.confirm('Restaurar os perfis e registros fictícios de exemplo? Todas as alterações feitas nesta demonstração serão apagadas.')) return
    api.resetDemoData()
    setSessoes([])
    setSelecionadoId('')
    const resposta = await api.listProfiles()
    setPerfis(resposta.profiles.map(normalizarPerfil))
    setErroServidor('')
    abrirPagina('Perfis')
  }

  async function sair() {
    try { await api.logout() }
    catch (erro) {
      setErroServidor(erro.message)
      return
    }
    api.resetSession()
    setAutenticado(false)
    setPerfis([])
    setSessoes([])
    setSelecionadoId('')
    abrirPagina('Início')
  }

  async function adicionarPerfil(codigo) {
    const novo = await api.createProfile(codigo)
    const perfil = normalizarPerfil(novo)
    setPerfis(anteriores => [perfil, ...anteriores])
    await selecionarPerfil(perfil.id)
  }

  async function removerPerfil(id) {
    await api.deleteProfile(id)
    setPerfis(anteriores => anteriores.filter(perfil => perfil.id !== id))
    setSessoes(anteriores => anteriores.filter(sessao => sessao.perfilId !== id))
    if (selecionadoId === id) setSelecionadoId('')
  }

  async function selecionarPerfil(id) {
    setSelecionadoId(id)
    setSessoes([])
    if (!id) return
    setCarregando(true)
    setErroServidor('')
    try {
      const resposta = await api.listRecords(id)
      setSessoes(resposta.records.map(item => ({
        id: String(item.id), perfilId: String(item.profile_id),
        data: item.session_date, atividade: item.activity,
        participacao: item.participation, observacao: item.notes
      })))
    } catch (erro) {
      setErroServidor(erro.message)
    } finally {
      setCarregando(false)
    }
  }

  async function adicionarSessao(registro) {
    const resposta = await api.createRecord({
      profileId: Number(registro.perfilId),
      date: registro.data,
      activity: registro.atividade,
      participation: registro.participacao,
      notes: registro.observacao
    })
    setSessoes(anteriores => [{
      ...registro, id: String(resposta.id)
    }, ...anteriores])
    setPerfis(anteriores => anteriores.map(perfil =>
      perfil.id === registro.perfilId ? { ...perfil, quantidade: perfil.quantidade + 1 } : perfil))
  }

  async function excluirSessao(id) {
    await api.deleteRecord(id)
    const sessao = sessoes.find(item => item.id === id)
    setSessoes(anteriores => anteriores.filter(item => item.id !== id))
    if (sessao) {
      setPerfis(anteriores => anteriores.map(perfil =>
        perfil.id === sessao.perfilId ? { ...perfil, quantidade: Math.max(0, perfil.quantidade - 1) } : perfil))
    }
  }

  return (
    <div className={'app' + (textoAmpliado ? ' texto-ampliado' : '') + (reduzirAnimacoes ? ' sem-animacoes' : '') + (contraste?' alto-contraste':'') + (foco?' modo-foco':'')}>
      <aside className={"menu-lateral"+(menuAberto?" na-menu-aberto":"")}>
        <div className="marca">
          <span className="marca-simbolo"><LogoCerebro /></span>
          <span>Neuro<span>Aprender</span></span>
        </div>
        <button className="na-menu-toggle" type="button" aria-expanded={menuAberto} aria-controls="menu-principal" onClick={()=>setMenuAberto(v=>!v)}>{menuAberto?"Fechar menu":"☰ Explorar áreas"}</button>
        <nav id="menu-principal" aria-label="Menu principal">
          {gruposMenu.map(([grupo,nomes])=><React.Fragment key={grupo}><p className="menu-grupo-titulo">{grupo}</p>{nomes.map(nome=>({nome})).map((pagina) => (
            <button
              key={pagina.nome}
              className={'menu-item ' + (paginaAtual === pagina.nome ? 'selecionado' : '')}
              onClick={() => abrirPagina(pagina.nome)}
              aria-current={paginaAtual === pagina.nome ? 'page' : undefined}
              type="button"
            >
              <span className="menu-icone"><IconeMenu pagina={pagina.nome} /></span>
              {pagina.nome}
            </button>
          ))}</React.Fragment>)}
        </nav>
        <div className="menu-acessibilidade">
          <button type="button" className="menu-acesso-botao"
            aria-expanded={painelAcessibilidade} aria-controls="painel-acessibilidade"
            onClick={() => setPainelAcessibilidade(aberto => !aberto)}>
            <span aria-hidden="true">⚙</span> Acessibilidade
          </button>
          {painelAcessibilidade && (
            <div className="menu-acesso-painel" id="painel-acessibilidade">
              <button type="button" aria-pressed={textoAmpliado}
                onClick={() => setTextoAmpliado(atual => !atual)}>
                Texto maior <span>{textoAmpliado ? 'Ativado' : 'Desativado'}</span>
              </button>
              <button type="button" aria-pressed={reduzirAnimacoes}
                onClick={() => setReduzirAnimacoes(atual => !atual)}>
                Reduzir animações <span>{reduzirAnimacoes ? 'Ativado' : 'Desativado'}</span>
              </button>
            </div>
          )}
        </div>
        <p className="menu-rodape">Um passo de cada vez.</p>
      </aside>

      <div className="area-principal">
        <header className="topo">
          <span className="topo-titulo"><LogoCerebro /> NeuroAprender</span>
          <span className="topo-info">
            {api.MODO_DEMO ? (
              <span className="demo-topo">
                <span className="demo-rotulo">Modo demonstração</span>
                <button type="button" className="botao-texto" onClick={reiniciarDemonstracao}>Restaurar exemplos</button>
              </span>
            ) : autenticado ? <button type="button" className="botao-texto" onClick={sair}>Sair da conta</button> : 'Versão de desenvolvimento'}
          </span>
        </header>

        <main className="conteudo">
          {erroServidor && <div className="alerta-privacidade" role="alert">{erroServidor}</div>}
          {paginaAtual === 'Início' && (
            <>
              <section className="destaque">
                <div>
                  <p className="sobrelinha">Bem-vinda ao NeuroAprender</p>
                  <h1>Bem-vindo ao <span className="destaque-marca">NeuroAprender!</span></h1>
                  <p className="descricao">Um espaço de aprendizagem inclusivo, com atividades visuais, lúdicas e adaptáveis. Cada conquista no seu ritmo!</p>
                  <button className="botao-principal" onClick={() => abrirPagina('Atividades')} type="button">
                    <span aria-hidden="true">▶</span> Começar agora
                  </button>
                </div>
                <div className="arte-destaque"><IlustracaoBoasVindas /></div>
              </section>
              <div className="titulo-bloco">
                <h2>Um espaço para cada pessoa</h2>
                <p>Escolha uma área para conhecer o projeto.</p>
              </div>
              <section className="na-portais" aria-label="Espaços do NeuroAprender">{[
['crianca','Espaço da criança','Brincar, descobrir e aprender no seu ritmo.','Atividades'],
['professor','Espaço do professor','Planejar, adaptar e construir novas possibilidades.','Materiais pedagógicos'],
['familia','Espaço da família','Acolher e apoiar a aprendizagem em casa.','Orientações para famílias']
].map(([classe,titulo,descricao,pagina])=><article className={'na-portal '+classe} key={classe}><svg viewBox="0 0 90 80" aria-hidden="true"><rect x="7" y="7" width="76" height="66" rx="22" fill={classe==='crianca'?'#d9c3fa':classe==='professor'?'#c5e4ec':'#f8d9ae'}/>{classe==='crianca'?<><circle cx="45" cy="31" r="16" fill="#b87950"/><path d="M29 30q-4-24 16-24t16 24q-10-2-16-11-6 9-16 11" fill="#49302b"/><path d="M22 70q0-23 23-23t23 23" fill="#8154c4"/><circle cx="39" cy="32" r="2" fill="#30234c"/><circle cx="51" cy="32" r="2" fill="#30234c"/><path d="M40 39q5 5 10 0" fill="none" stroke="#30234c" strokeWidth="2"/></>:classe==='professor'?<><path d="M16 24q17-6 29 5 12-11 29-5v34q-17-6-29 5-12-11-29-5Z" fill="white" stroke="#38788d" strokeWidth="3"/><path d="M45 29v34M24 35l13 3m16 0 13-3M24 44l13 3m16 0 13-3" stroke="#38788d" strokeWidth="2" fill="none"/></>:<><circle cx="30" cy="30" r="12" fill="#ad6b46"/><circle cx="60" cy="30" r="12" fill="#e1a97e"/><path d="M13 67q0-23 17-23t17 23M43 67q0-23 17-23t17 23" fill="#a66b44"/><path d="M45 55c-14-9-13-20-5-20 3 0 5 2 5 4 0-2 2-4 5-4 8 0 9 11-5 20" fill="#fff"/></>}</svg><h3>{titulo}</h3><p>{descricao}</p><button onClick={()=>abrirPagina(pagina)}>Explorar espaço →</button></article>)}</section>
              <div className="titulo-bloco"><h2>Recursos em destaque</h2><p>Encontre ferramentas para o seu dia a dia.</p></div>
              <section className="grade-recursos" aria-label="Áreas do projeto">
                {recursos.map((recurso) => (
                  <article className={'recurso recurso-tema-' + recurso.classe} key={recurso.pagina}>
                    <span className={'recurso-icone ' + recurso.classe} aria-hidden="true"><IconeMenu pagina={recurso.pagina} /></span>
                    <h3>{recurso.titulo}</h3>
                    <p>{recurso.texto}</p>
                    <button className="link-acao" onClick={() => abrirPagina(recurso.pagina)} type="button">
                      {recurso.pagina === 'Atividades' ? 'Começar atividades' : 'Explorar'} <span aria-hidden="true">→</span>
                    </button>
                  </article>
                ))}
              </section>
              <p className="nota-inicio">{api.MODO_DEMO ? 'Demonstração com dados totalmente fictícios, salvos apenas neste navegador. Não use dados pessoais reais.' : 'O acompanhamento exige login e configuração do servidor. Durante os testes, utilize somente dados fictícios.'}</p>
            </>
          )}

          {paginaAtual === 'Atividades' && (
            <section className="pagina-secao">
              <p className="sobrelinha">Atividades pedagógicas</p>
              <h1>Aprender com atividades visuais.</h1>
              <p className="descricao">Explore quatorze jogos visuais, com atividades de raciocínio, alfabetização e descoberta, com atividades no seu ritmo. Cada atividade pode ser mediada por um profissional.</p>
              <p className="atividades-grupo-titulo">Raciocínio e sequências</p>
              <div className="seletor-atividades" role="group" aria-label="Jogos de raciocínio e sequências">
                <button type="button" aria-pressed={atividadeAtual === 'velha'} onClick={() => setAtividadeAtual('velha')}>
                  Jogo da velha
                </button>
                <button type="button" aria-pressed={atividadeAtual === 'damas'} onClick={() => setAtividadeAtual('damas')}>
                  Jogo de damas
                </button>
                <button type="button" aria-pressed={atividadeAtual === 'cobrinha'} onClick={() => setAtividadeAtual('cobrinha')}>🐍 Jogo da cobrinha</button>
                <button type="button" aria-pressed={atividadeAtual === 'associacao'} onClick={() => setAtividadeAtual('associacao')}>
                  Jogo da memória
                </button>
                <button type="button" aria-pressed={atividadeAtual === 'sequencia'} onClick={() => setAtividadeAtual('sequencia')}>
                  Sequência lógica
                </button>
                <button type="button" aria-pressed={atividadeAtual === 'padrao'} onClick={() => setAtividadeAtual('padrao')}>
                  Complete o padrão
                </button>
              </div>
              <p className="atividades-grupo-titulo">Percepção visual e memória</p>
              <div className="seletor-atividades" role="group" aria-label="Jogos de percepção visual e memória">
                {[['encaixe','Encaixe de formas'],['genius','Genius'],['pontos','Ligue os pontos']].map(([id,nome])=><button type="button" key={id} aria-pressed={atividadeAtual===id} onClick={()=>setAtividadeAtual(id)}>{nome}</button>)}
              </div>
              <p className="atividades-grupo-titulo">Alfabetização e descobertas</p>
              <div className="seletor-atividades" role="group" aria-label="Jogos de alfabetização e descobertas">
                {[
                  { id: 'numeros', nome: '🔢 Números' },
                  { id: 'alfabeto', nome: '🔤 Alfabeto' },
                  { id: 'silabario', nome: '🗣️ Silabário' },
                  { id: 'vogais', nome: '🅰️ Vogais' },
                  { id: 'animais', nome: '🐾 Animais' }
                ].map(jogo => (
                  <button type="button" key={jogo.id} aria-pressed={atividadeAtual === jogo.id}
                    onClick={() => setAtividadeAtual(jogo.id)}>{jogo.nome}</button>
                ))}
              </div>
              {['numeros', 'alfabeto', 'silabario', 'vogais', 'animais'].includes(atividadeAtual)
                ? <JogosAprendizagem key={atividadeAtual} tipo={atividadeAtual} />
                : atividadeAtual === 'velha' ? <JogoDaVelha />
                : atividadeAtual === 'damas' ? <Damas />
                : atividadeAtual === 'cobrinha' ? <Cobrinha />
                : atividadeAtual === 'encaixe' ? <EncaixeFormas />
                : atividadeAtual === 'genius' ? <Genius />
                : atividadeAtual === 'pontos' ? <LiguePontos />
                : atividadeAtual === 'associacao' ? <Associacao />
                : atividadeAtual === 'sequencia' ? <SequenciaLogica />
                : <CompletarPadrao />}
            </section>
          )}

          {paginaAtual === 'Rotinas visuais' && (
            <section className="pagina-secao">
              <p className="sobrelinha">Rotinas visuais</p>
              <h1>Uma etapa de cada vez.</h1>
              <p className="descricao">Escolha uma rotina visual de exemplo. As marcações são temporárias e não identificam nenhuma criança.</p>
              <RotinaVisual />
            </section>
          )}

          {paginaAtual === 'Comunicação visual' && <ComunicacaoVisual />}
          {paginaAtual === 'Materiais pedagógicos' && <Materiais />}
          {novasAreas.includes(paginaAtual) && <NovasAreas key={paginaAtual} tipo={paginaAtual} abrirPagina={abrirPagina}/>}
          {paginasExtras.includes(paginaAtual) && (paginaAtual==='Painel pedagógico'&&!autenticado ? <Login onEntrar={entrar}/> : <Espaco key={paginaAtual} tipo={paginaAtual} sessoes={sessoes} perfis={perfis} conquistas={conquistas} onConquista={conquistar} textoAmpliado={textoAmpliado} reduzirAnimacoes={reduzirAnimacoes} setTextoAmpliado={setTextoAmpliado} setReduzirAnimacoes={setReduzirAnimacoes} contraste={contraste} setContraste={setContraste} foco={foco} setFoco={setFoco}/>)}

          {paginaAtual === 'Perfis' && (verificando ? <div className="estado-vazio">Verificando acesso...</div> : !autenticado ? <Login onEntrar={entrar} /> : (
            <Perfis
              modoDemo={api.MODO_DEMO}
              perfis={perfis}
              selecionadoId={selecionadoId}
              sessoes={sessoes}
              onAdicionar={adicionarPerfil}
              onSelecionar={selecionarPerfil}
              onRemover={removerPerfil}
            />
          ))}

          {paginaAtual === 'Acompanhamento' && (verificando ? <div className="estado-vazio">Verificando acesso...</div> : !autenticado ? <Login onEntrar={entrar} /> : (
            <Acompanhamento
              modoDemo={api.MODO_DEMO}
              perfis={perfis}
              selecionadoId={selecionadoId}
              sessoes={sessoes}
              onSelecionar={selecionarPerfil}
              carregando={carregando}
              onAdicionar={adicionarSessao}
              onExcluir={excluirSessao}
              onAbrirPerfis={() => abrirPagina('Perfis')}
            />
          ))}
        </main>
      </div>
    </div>
  )
}

export default App

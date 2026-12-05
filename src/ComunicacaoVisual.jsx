import React, { useState } from 'react'
import {
  cartoesCAA, categoriasCAA, frasesCAA, montarMensagem,
  gruposCorpoCAA, partesCorpoCAA, montarMensagemDor
} from './caaCards'
import './comunicacao-visual.css'

const CARTAO_DOR = { id: 'dor', nome: 'Estou com dor', simbolo: '🤕' }

export default function ComunicacaoVisual() {
  const [categoria, setCategoria] = useState('emocoes')
  const [mensagem, setMensagem] = useState([])
  const [modoDor, setModoDor] = useState(false)
  const [locaisDor, setLocaisDor] = useState([])
  const [naoSeiOnde, setNaoSeiOnde] = useState(false)
  const [queroAjuda, setQueroAjuda] = useState(false)
  const [avisoAudio, setAvisoAudio] = useState('')

  const texto = modoDor ? montarMensagemDor(locaisDor, naoSeiOnde, queroAjuda) : montarMensagem(mensagem)
  const cartoes = cartoesCAA.filter(cartao => cartao.categoria === categoria)
  const escolhidas = locaisDor.map(id => partesCorpoCAA.find(p => p.id === id)).filter(Boolean)
  const pecasMensagem = modoDor
    ? [CARTAO_DOR, ...escolhidas.map(parte => ({
        id: parte.id, nome: parte.preposicao + ' ' + parte.nome, simbolo: parte.simbolo
      })), ...(naoSeiOnde ? [{ id:'naosei', nome:'Não sei onde dói', simbolo:'❔' }] : []),
      ...(queroAjuda ? [{ id:'ajuda', nome:'Preciso de ajuda', simbolo:'🙋' }] : [])]
    : mensagem

  function iniciarDor() {
    setCategoria('dor')
    setModoDor(true)
    setMensagem([])
    setLocaisDor([])
    setNaoSeiOnde(false)
    setQueroAjuda(false)
    setAvisoAudio('')
  }

  function escolherCategoria(id) {
    if (id === 'dor') {
      if (!modoDor) iniciarDor()
      else setCategoria('dor')
    } else {
      setCategoria(id)
    }
  }

  function selecionarParte(id) {
    setModoDor(true)
    setNaoSeiOnde(false)
    setLocaisDor(anterior =>
      anterior.includes(id) ? anterior.filter(atual => atual !== id) : [...anterior, id]
    )
  }

  function indicarLocalDesconhecido() {
    setModoDor(true)
    setLocaisDor([])
    setNaoSeiOnde(atual => !atual)
  }

  function adicionar(cartao) {
    if (cartao.id === 'dor') {
      iniciarDor()
      return
    }
    setModoDor(false)
    setLocaisDor([])
    setNaoSeiOnde(false)
    setQueroAjuda(false)
    setMensagem(anterior => anterior.length < 12 ? [...anterior, cartao] : anterior)
  }

  function frasePronta(frase) {
    setModoDor(false)
    setLocaisDor([])
    setNaoSeiOnde(false)
    setQueroAjuda(false)
    setMensagem(frase.tokens)
  }

  function limpar() {
    setModoDor(false)
    setLocaisDor([])
    setNaoSeiOnde(false)
    setQueroAjuda(false)
    setMensagem([])
    setAvisoAudio('')
  }

  function desfazer() {
    if (!modoDor) {
      setMensagem(atual => atual.slice(0, -1))
    } else if (queroAjuda) {
      setQueroAjuda(false)
    } else if (naoSeiOnde) {
      setNaoSeiOnde(false)
    } else if (locaisDor.length) {
      setLocaisDor(atual => atual.slice(0, -1))
    } else {
      limpar()
    }
  }

  function ouvirMensagem() {
    if (!texto) return
    if (typeof window === 'undefined' || !('speechSynthesis' in window) ||
        typeof window.SpeechSynthesisUtterance !== 'function') {
      setAvisoAudio('A leitura em voz alta não está disponível neste navegador.')
      return
    }
    window.speechSynthesis.cancel()
    const fala = new window.SpeechSynthesisUtterance(texto)
    fala.lang = 'pt-BR'
    fala.rate = 0.85
    fala.onerror = () => setAvisoAudio('Não foi possível reproduzir a mensagem. Ela continua visível na tela.')
    window.speechSynthesis.speak(fala)
    setAvisoAudio('')
  }

  return (
    <section className="pagina-secao cv-pagina" aria-labelledby="titulo-caa">
      <p className="sobrelinha">Comunicação Aumentativa e Alternativa (CAA)</p>
      <h1 id="titulo-caa">Comunicar também é aprender.</h1>
      <p className="descricao">Escolha cartões e construa uma mensagem visual para expressar emoções, necessidades e desconfortos. A criança pode indicar o que sente no próprio ritmo.</p>

      <div className="cv-aviso" role="note">
        <strong>Prancha de demonstração</strong>
        <p>Imagens ilustrativas, sem dados pessoais ou registro das respostas. Os sentimentos e as sensações devem ser comunicados pela própria criança, sem interpretações automáticas.</p>
      </div>

      <button className="cv-dor-destaque" type="button" onClick={iniciarDor} aria-label="Quero comunicar que estou com dor e escolher onde dói">
        <span className="cv-dor-emblema" aria-hidden="true">🤕</span>
        <span>
          <strong>Estou com dor</strong>
          <small>Toque aqui para contar onde está doendo.</small>
        </span>
        <span className="cv-dor-seta" aria-hidden="true">→</span>
      </button>

      <section className="cv-prancha" aria-labelledby="titulo-prancha">
        <div className="cv-prancha-topo">
          <h2 id="titulo-prancha">Minha mensagem</h2>
          <div className="cv-controles">
            <button className="botao-secundario" type="button" disabled={!pecasMensagem.length} onClick={desfazer}>Desfazer</button>
            <button className="botao-secundario" type="button" disabled={!pecasMensagem.length} onClick={limpar}>Limpar</button>
            <button className="botao-principal" type="button" disabled={!texto} onClick={ouvirMensagem}>🔊 Ouvir mensagem</button>
          </div>
        </div>
        <div className="cv-mensagem" aria-live="polite" role="status">
          {pecasMensagem.length === 0 ? <p>Toque nos cartões abaixo para montar uma mensagem.</p> : (
            <div className="cv-mensagem-pecas">
              {pecasMensagem.map((item, indice) => (
                <span className="cv-peca" key={item.id ? item.id + '-' + indice : indice}>
                  {typeof item === 'string' ? null : <span aria-hidden="true">{item.simbolo}</span>}
                  <span>{typeof item === 'string' ? item : item.nome}</span>
                </span>
              ))}
            </div>
          )}
        </div>
        <p className="cv-leitura"><strong>Mensagem:</strong> {texto || '—'}</p>
        {avisoAudio && <p role="status" className="cv-audio-aviso">{avisoAudio}</p>}
        <div className="cv-frases">
          <h3>Mensagens de exemplo</h3>
          <div className="cv-frases-lista">
            {frasesCAA.map(frase => <button key={frase.id} className="cv-frase-botao" type="button" onClick={() => frasePronta(frase)}>{frase.texto}</button>)}
          </div>
        </div>
      </section>

      <section className="cv-catalogo" aria-labelledby="titulo-cartoes">
        <h2 id="titulo-cartoes">Escolha seus cartões</h2>
        <div className="cv-categorias" role="group" aria-label="Categorias de comunicação">
          {categoriasCAA.map(item => (
            <button type="button" key={item.id} aria-pressed={categoria === item.id}
              className={categoria === item.id ? 'ativo' : ''}
              onClick={() => escolherCategoria(item.id)}>
              <span aria-hidden="true">{item.simbolo}</span> {item.nome}
            </button>
          ))}
        </div>

        {categoria === 'dor' ? (
          <div className="cv-secao-dor" aria-labelledby="cv-dor-titulo">
            <h3 id="cv-dor-titulo">Onde está doendo?</h3>
            <p className="cv-orientacao">Escolha uma ou mais partes do corpo. Você também pode dizer que não sabe onde dói. Não existe resposta certa ou errada.</p>
            {gruposCorpoCAA.map(grupo => (
              <fieldset className="cv-corpo-grupo" key={grupo.id}>
                <legend>{grupo.titulo}</legend>
                <div className="cv-grade cv-grade-corpo">
                  {partesCorpoCAA.filter(parte => parte.grupo === grupo.id).map(parte => {
                    const ativa = locaisDor.includes(parte.id)
                    return (
                      <button type="button" className={'cv-cartao cv-cartao-corpo' + (ativa ? ' selecionado' : '')}
                        key={parte.id} style={{ backgroundColor: parte.cor }}
                        aria-pressed={ativa} aria-label={'Dor ' + parte.preposicao + ' ' + parte.nome}
                        onClick={() => selecionarParte(parte.id)}>
                        <span className="cv-emoji" aria-hidden="true">{parte.simbolo}</span>
                        <span>{parte.nome.charAt(0).toUpperCase() + parte.nome.slice(1)}</span>
                        {ativa && <span className="cv-selecionado-indicador" aria-hidden="true">✓ Escolhido</span>}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            ))}
            <div className="cv-dor-outras">
              <button className="cv-naosei" type="button" aria-pressed={naoSeiOnde}
                onClick={indicarLocalDesconhecido}>❔ Não sei onde dói</button>
              <button className="cv-naosei" type="button" aria-pressed={queroAjuda}
                onClick={() => setQueroAjuda(atual => !atual)}>🙋 Preciso de ajuda</button>
            </div>
            <p className="cv-dor-orientacao">Se a criança indicar dor, acolha a comunicação e avise um adulto responsável. A prancha não identifica a causa nem a gravidade da dor.</p>
          </div>
        ) : (
          <>
            {categoria === 'emocoes' && <p className="cv-orientacao">Como você está se sentindo? Não existe resposta certa ou errada. Você pode escolher, mudar ou não responder.</p>}
            <div className="cv-grade">
              {cartoes.map(cartao => (
                <button type="button" className="cv-cartao" key={cartao.id}
                  style={{backgroundColor:cartao.cor}} onClick={() => adicionar(cartao)}
                  aria-label={'Adicionar à mensagem: ' + cartao.nome}>
                  <span className="cv-emoji" aria-hidden="true">{cartao.simbolo}</span>
                  <span>{cartao.nome}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <p className="nota-demonstracao">Os símbolos são representações provisórias para validação pedagógica. Esta prancha não substitui avaliação individualizada de CAA, orientação de saúde ou a mediação de profissionais.</p>
    </section>
  )
}

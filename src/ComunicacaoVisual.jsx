import React, { useState } from 'react'
import { cartoesCAA, categoriasCAA, frasesCAA, montarMensagem } from './caaCards'
import './comunicacao-visual.css'

export default function ComunicacaoVisual() {
  const [categoria, setCategoria] = useState('emocoes')
  const [mensagem, setMensagem] = useState([])
  const texto = montarMensagem(mensagem)
  const cartoes = cartoesCAA.filter(cartao => cartao.categoria === categoria)

  function adicionar(cartao) {
    setMensagem(anterior => anterior.length < 12 ? [...anterior, cartao] : anterior)
  }

  function frasePronta(frase) {
    setMensagem(frase.tokens)
  }

  return (
    <section className="pagina-secao cv-pagina" aria-labelledby="titulo-caa">
      <p className="sobrelinha">Comunicação Aumentativa e Alternativa (CAA)</p>
      <h1 id="titulo-caa">Comunicar também é aprender.</h1>
      <p className="descricao">Escolha cartões e construa uma mensagem visual para expressar emoções, escolhas e necessidades. Cada criança pode se comunicar no próprio ritmo.</p>

      <div className="cv-aviso" role="note">
        <strong>Prancha de demonstração</strong>
        <p>Imagens ilustrativas e frases de exemplo, sem dados pessoais nem registro de respostas. As emoções devem ser expressas pela própria criança, sem interpretação automática do que ela sente.</p>
      </div>

      <section className="cv-prancha" aria-labelledby="titulo-prancha">
        <div className="cv-prancha-topo">
          <h2 id="titulo-prancha">Minha mensagem</h2>
          <div className="cv-controles">
            <button className="botao-secundario" type="button" disabled={!mensagem.length} onClick={() => setMensagem(atual => atual.slice(0,-1))}>Desfazer</button>
            <button className="botao-secundario" type="button" disabled={!mensagem.length} onClick={() => setMensagem([])}>Limpar</button>
          </div>
        </div>
        <div className="cv-mensagem" aria-live="polite" role="status">
          {mensagem.length === 0 ? <p>Toque nos cartões abaixo para montar uma mensagem.</p> : (
            <div className="cv-mensagem-pecas">
              {mensagem.map((item,indice) => (
                <span className="cv-peca" key={indice}>
                  {typeof item === 'string' ? null : <span aria-hidden="true">{item.simbolo}</span>}
                  <span>{typeof item === 'string' ? item : item.nome}</span>
                </span>
              ))}
            </div>
          )}
        </div>
        <p className="cv-leitura"><strong>Mensagem:</strong> {texto || '—'}</p>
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
            <button type="button" key={item.id} aria-pressed={categoria === item.id} className={categoria === item.id ? 'ativo' : ''}
              onClick={() => setCategoria(item.id)}>
              <span aria-hidden="true">{item.simbolo}</span> {item.nome}
            </button>
          ))}
        </div>
        {categoria === 'emocoes' && <p className="cv-orientacao">Como você está se sentindo? Não existe resposta certa ou errada. Você pode escolher, mudar ou não responder.</p>}
        <div className="cv-grade">
          {cartoes.map(cartao => (
            <button type="button" className="cv-cartao" key={cartao.id} style={{backgroundColor:cartao.cor}}
              onClick={() => adicionar(cartao)} aria-label={'Adicionar à mensagem: ' + cartao.nome}>
              <span className="cv-emoji" aria-hidden="true">{cartao.simbolo}</span>
              <span>{cartao.nome}</span>
            </button>
          ))}
        </div>
      </section>
      <p className="nota-demonstracao">Os símbolos são representações provisórias para validação pedagógica. Esta prancha não substitui avaliação individualizada de CAA nem a mediação de profissionais.</p>
    </section>
  )
}

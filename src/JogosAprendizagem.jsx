import React, { useState } from 'react'
import { JOGOS_APRENDIZAGEM, NIVEIS_APRENDIZAGEM, buscarDesafio } from './jogosAprendizagemDados'
import './jogos-aprendizagem.css'

export default function JogosAprendizagem({ tipo }) {
  const jogo = JOGOS_APRENDIZAGEM[tipo]
  const [nivel, setNivel] = useState('facil')
  const [indice, setIndice] = useState(0)
  const [resposta, setResposta] = useState('')
  const [dicaAberta, setDicaAberta] = useState(false)

  const desafios = jogo.niveis[nivel]
  const desafio = buscarDesafio(tipo, nivel, indice)
  const acertou = resposta === desafio.resposta
  const errou = resposta !== '' && !acertou
  const ultimo = indice === desafios.length - 1
  const progresso = indice + (acertou ? 1 : 0)

  function reiniciar(novoNivel = nivel) {
    setNivel(novoNivel)
    setIndice(0)
    setResposta('')
    setDicaAberta(false)
  }

  function proximo() {
    if (!acertou || ultimo) return
    setIndice(atual => atual + 1)
    setResposta('')
    setDicaAberta(false)
  }

  const mensagem = acertou
    ? ultimo
      ? 'Muito bem! Você concluiu este nível. Pode jogar novamente ou escolher outro nível.'
      : 'Muito bem! Você encontrou a resposta. Vamos ao próximo desafio?'
    : errou
      ? 'Vamos tentar outra vez? Observe a atividade ou veja a dica.'
      : 'Observe as figuras e escolha uma resposta.'

  return (
    <section className="jogo-container fund-container" aria-labelledby="fund-titulo">
      <div className="jogo-cabecalho">
        <div>
          <p className="sobrelinha">Aprender brincando</p>
          <h2 id="fund-titulo">{jogo.simbolo} {jogo.titulo}</h2>
          <p>{jogo.descricao} Não há cronômetro, competição ou perda de pontos.</p>
        </div>
        <div className="dificuldade">
          <label htmlFor={'fund-nivel-' + tipo}>Nível de dificuldade</label>
          <select id={'fund-nivel-' + tipo} value={nivel}
            onChange={evento => reiniciar(evento.target.value)}>
            {NIVEIS_APRENDIZAGEM.map(opcao => (
              <option key={opcao.id} value={opcao.id}>{opcao.titulo} — {opcao.descricao}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="fund-topo">
        <div>
          <span className="fund-etiqueta">{NIVEIS_APRENDIZAGEM.find(item => item.id === nivel).titulo}</span>
          <h3>Desafio {indice + 1} de {desafios.length}</h3>
        </div>
        <span className="fund-contador">{progresso} de {desafios.length} concluídos</span>
      </div>
      <progress className="fund-progresso" value={progresso} max={desafios.length}
        aria-label={'Desafios concluídos no ' + jogo.titulo} />

      <div className="fund-pergunta-cartao">
        <p className="fund-pergunta">{desafio.pergunta}</p>
        <div className="fund-visual" role="img" aria-label={'Ilustração ou sequência: ' + desafio.ilustracao}>
          {desafio.ilustracao}
        </div>
      </div>

      <h3 className="fund-alternativas-titulo">Escolha uma resposta</h3>
      <div className="fund-opcoes" role="group" aria-label="Alternativas do desafio">
        {desafio.alternativas.map(opcao => (
          <button key={opcao} type="button"
            className={'fund-opcao' + (resposta === opcao ? (acertou ? ' correta' : ' tentativa') : '')}
            onClick={() => setResposta(opcao)}
            disabled={acertou}
            aria-pressed={resposta === opcao}>
            {opcao}
          </button>
        ))}
      </div>

      <p className={'fund-mensagem' + (acertou ? ' sucesso' : '')}
        role="status" aria-live="polite">{mensagem}</p>
      {dicaAberta && <p className="fund-dica" role="note"><strong>Dica:</strong> {desafio.dica}</p>}

      <div className="fund-acoes">
        {acertou && !ultimo && (
          <button className="botao-principal" type="button" onClick={proximo}>Próximo desafio →</button>
        )}
        {acertou && ultimo && (
          <button className="botao-principal" type="button" onClick={() => reiniciar()}>Jogar este nível novamente</button>
        )}
        <button type="button" className="botao-secundario" onClick={() => reiniciar()}>Recomeçar nível</button>
        <button type="button" className="botao-texto" onClick={() => setDicaAberta(atual => !atual)}>
          {dicaAberta ? 'Esconder dica' : 'Ver dica'}
        </button>
      </div>
      <p className="nota-demonstracao">Atividade educativa de demonstração, com questões previamente definidas. As respostas não são enviadas ao servidor nem associadas a perfis. O professor pode acompanhar a brincadeira.</p>
    </section>
  )
}

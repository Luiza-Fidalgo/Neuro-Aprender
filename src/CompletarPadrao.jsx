import React, { useMemo, useState } from 'react'
import { CORES, DESAFIOS, FORMAS, construirDesafio } from './padroesLogica'

const NIVEIS = [
  { id: 'facil', nome: 'Fácil', detalhe: 'Duas formas · 2 alternativas' },
  { id: 'medio', nome: 'Médio', detalhe: 'Grupos de três · 3 alternativas' },
  { id: 'dificil', nome: 'Difícil', detalhe: 'Formas e cores · 4 alternativas' }
]

function FiguraPadrao({ peca, somenteIcone = false }) {
  const cor = CORES[peca.cor]
  const titulo = FORMAS[peca.forma].nome + (somenteIcone ? '' : ' ' + cor.nome)
  const contorno = '#38245c'
  const formas = {
    circulo: <circle cx="40" cy="40" r="25" fill={cor.hex} stroke={contorno} strokeWidth="2.7" />,
    quadrado: <rect x="17" y="17" width="46" height="46" rx="6" fill={cor.hex} stroke={contorno} strokeWidth="2.7" />,
    triangulo: <polygon points="40,12 69,65 11,65" stroke={contorno} strokeWidth="2.7" strokeLinejoin="round" fill={cor.hex} />,
    estrela: <polygon points="40,9 49,30 72,31 55,46 61,69 40,57 19,69 25,46 8,31 31,30" fill={cor.hex} stroke={contorno} strokeWidth="2.5" strokeLinejoin="round" />,
    coracao: <path d="M40 66 12 40C-1 24 11 11 25 13c7 1 12 6 15 11 3-5 8-10 15-11 14-2 26 11 13 27Z" fill={cor.hex} stroke={contorno} strokeWidth="2.7" strokeLinejoin="round" />
  }
  return <span className="padrao-figura-wrap">
    <svg viewBox="0 0 80 80" className="padrao-figura" role="img" aria-label={titulo}>{formas[peca.forma]}</svg>
    {!somenteIcone && <span className="padrao-nome">{FORMAS[peca.forma].nome}<small>{cor.nome}</small></span>}
  </span>
}

export default function CompletarPadrao() {
  const [nivel, setNivel] = useState('facil')
  const [indice, setIndice] = useState(0)
  const [respostaEscolhida, setRespostaEscolhida] = useState(null)
  const [mostrarDica, setMostrarDica] = useState(false)
  const desafio = useMemo(() => construirDesafio(nivel, indice), [nivel, indice])
  const acertou = respostaEscolhida === desafio.resposta.id
  const incorreta = respostaEscolhida && !acertou
  const ultimoDesafio = indice === DESAFIOS[nivel].length - 1
  const nivelAtual = NIVEIS.find(item => item.id === nivel)

  function reiniciar(novoNivel = nivel) {
    setNivel(novoNivel)
    setIndice(0)
    setRespostaEscolhida(null)
    setMostrarDica(false)
  }

  function proximo() {
    if (!acertou || ultimoDesafio) return
    setIndice(atual => atual + 1)
    setRespostaEscolhida(null)
    setMostrarDica(false)
  }

  function responder(peca) {
    if (acertou) return
    setRespostaEscolhida(peca.id)
  }

  const mensagem = acertou
    ? ultimoDesafio
      ? 'Parabéns! Você completou todos os padrões deste nível.'
      : 'Muito bem! Você encontrou a peça que faltava. Pode continuar!'
    : incorreta
      ? 'Ainda não é essa. Observe as figuras e tente novamente.'
      : 'Escolha a figura que completa o espaço com ponto de interrogação.'

  return <section className="jogo-container padrao-container" aria-labelledby="titulo-completar-padrao">
    <div className="jogo-cabecalho">
      <div>
        <p className="sobrelinha">Atividade 05</p>
        <h2 id="titulo-completar-padrao">Complete o padrão</h2>
        <p>Observe a sequência e descubra qual figura está faltando. Sem cronômetro, sem perder pontos e no seu ritmo.</p>
      </div>
      <div className="dificuldade">
        <label htmlFor="nivel-padrao">Nível de dificuldade</label>
        <select id="nivel-padrao" value={nivel} onChange={e => reiniciar(e.target.value)}>
          {NIVEIS.map(item => <option key={item.id} value={item.id}>{item.nome} — {item.detalhe}</option>)}
        </select>
      </div>
    </div>
    <div className="padrao-topo-desafio">
      <div>
        <span className="padrao-etiqueta">{nivelAtual.nome} · Desafio {indice + 1} de {DESAFIOS[nivel].length}</span>
        <h3>{desafio.titulo}</h3>
      </div>
      <span className="padrao-progresso">{indice + (acertou ? 1 : 0)} de {DESAFIOS[nivel].length} completos</span>
    </div>
    <progress className="padrao-barra" value={indice + (acertou ? 1 : 0)} max={DESAFIOS[nivel].length} aria-label="Progresso dos padrões neste nível" />

    <div className="padrao-cartoes" role="group" aria-label="Sequência com uma peça faltando">
      {desafio.sequencia.map((peca, posicao) =>
        <div className={'padrao-cartao' + (posicao === desafio.lacuna ? ' padrao-lacuna' : '') + (posicao === desafio.lacuna && acertou ? ' padrao-revelado' : '')} key={posicao}>
          {posicao === desafio.lacuna && !acertou ?
            <div className="padrao-interrogacao" aria-label={'Posição ' + (posicao + 1) + ': peça faltando'}>?</div> :
            <FiguraPadrao peca={peca} />}
          <small className="padrao-posicao">Posição {posicao + 1}</small>
        </div>
      )}
    </div>
    <h3 className="padrao-subtitulo">Qual peça completa a sequência?</h3>
    <div className="padrao-opcoes" role="group" aria-label="Escolha a peça que falta">
      {desafio.opcoes.map((peca, i) => (
        <button
          type="button" key={peca.id}
          className={'padrao-opcao' + (respostaEscolhida === peca.id ? (acertou ? ' acertou' : ' tentou') : '')}
          onClick={() => responder(peca)}
          disabled={acertou}
          aria-label={'Opção ' + (i + 1) + ': ' + FORMAS[peca.forma].nome + ' ' + CORES[peca.cor].nome}
          aria-pressed={respostaEscolhida === peca.id}
        >
          <FiguraPadrao peca={peca} />
        </button>
      ))}
    </div>
    <p className={'padrao-mensagem' + (acertou ? ' positiva' : '')} role="status" aria-live="polite">{mensagem}</p>
    {mostrarDica && <p className="padrao-dica" role="note"><strong>Dica:</strong> {desafio.dica}</p>}
    <div className="padrao-acoes">
      {!ultimoDesafio && <button className="botao-principal" type="button" disabled={!acertou} onClick={proximo}>Próximo padrão →</button>}
      {ultimoDesafio && acertou && <button className="botao-principal" type="button" onClick={() => reiniciar()}>Refazer este nível</button>}
      <button className="botao-secundario" type="button" onClick={() => reiniciar()}>Recomeçar nível</button>
      <button className="botao-texto" type="button" onClick={() => setMostrarDica(visivel => !visivel)}>
        {mostrarDica ? 'Esconder dica' : 'Ver dica'}
      </button>
    </div>
    <p className="nota-demonstracao">Atividade pedagógica demonstrativa: as respostas não são enviadas ao servidor nem vinculadas a perfis.</p>
  </section>
}

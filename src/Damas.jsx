import React, { useEffect, useMemo, useState } from 'react'
import {
  criarPartida, movimentosLegais, aplicarMovimento,
  resultadoPartida, escolherMovimentoComputador, linha
} from './damasLogica'

const NOMES = { branca: 'Claras', preta: 'Escuras' }
const LETRAS = 'ABCDEFGH'

export default function Damas() {
  const [nivel, setNivel] = useState('iniciante')
  const [modo, setModo] = useState('computador')
  const [partida, setPartida] = useState(() => criarPartida('iniciante'))
  const [selecionada, setSelecionada] = useState(null)
  const [trajeto, setTrajeto] = useState([])

  const status = useMemo(() => resultadoPartida(partida), [partida])
  const movimentos = useMemo(
    () => movimentosLegais(partida.tabuleiro, partida.tamanho, partida.turno),
    [partida]
  )
  const turnoComputador = modo === 'computador' && partida.turno === 'preta' && !status.encerrada
  const origens = [...new Set(movimentos.map(m => m.origem))]
  const candidatos = selecionada === null ? [] : movimentos.filter(m =>
    m.origem === selecionada && trajeto.every((p, i) => m.caminho[i] === p)
  )
  const destinos = [...new Set(candidatos.filter(m => m.caminho.length > trajeto.length).map(m => m.caminho[trajeto.length]))]
  const capturaObrigatoria = movimentos.length > 0 && movimentos[0].tomadas.length > 0

  const visual = partida.tabuleiro.slice()
  if (selecionada !== null && trajeto.length) {
    visual[trajeto.at(-1)] = partida.tabuleiro[selecionada]
    visual[selecionada] = null
  }

  useEffect(() => {
    if (!turnoComputador) return
    const temporizador = window.setTimeout(() => {
      setPartida(atual => {
        if (atual.turno !== 'preta' || resultadoPartida(atual).encerrada) return atual
        const escolhido = escolherMovimentoComputador(atual)
        return escolhido ? aplicarMovimento(atual, escolhido) : atual
      })
      setSelecionada(null)
      setTrajeto([])
    }, 600)
    return () => window.clearTimeout(temporizador)
  }, [turnoComputador, partida, modo])

  function reiniciar(novoNivel = nivel, novoModo = modo) {
    setNivel(novoNivel)
    setModo(novoModo)
    setPartida(criarPartida(novoNivel))
    setSelecionada(null)
    setTrajeto([])
  }

  function clicarCasa(indice) {
    if (turnoComputador || status.encerrada) return
    if (selecionada === null) {
      if (origens.includes(indice)) { setSelecionada(indice); setTrajeto([]) }
      return
    }
    if (destinos.includes(indice)) {
      const novoTrajeto = [...trajeto, indice]
      const completo = candidatos.find(m => m.caminho.length === novoTrajeto.length &&
        novoTrajeto.every((p, i) => m.caminho[i] === p))
      if (completo) {
        setPartida(atual => aplicarMovimento(atual, completo))
        setSelecionada(null)
        setTrajeto([])
      } else {
        setTrajeto(novoTrajeto)
      }
      return
    }
    if (trajeto.length === 0 && origens.includes(indice)) {
      setSelecionada(indice === selecionada ? null : indice)
    }
  }

  function aviso() {
    if (status.encerrada) {
      if (status.empate) return 'A partida terminou empatada. Podemos jogar outra?'
      if (modo === 'computador') return status.vencedor === 'branca'
        ? 'Muito bem! Você venceu esta partida.'
        : 'O computador venceu. Que tal tentar novamente?'
      return 'Fim de partida! As peças ' + NOMES[status.vencedor].toLowerCase() + ' venceram.'
    }
    if (turnoComputador) return 'É a vez do computador. Observe a jogada.'
    if (selecionada !== null && trajeto.length) return 'Continue a captura: escolha uma das casas destacadas.'
    if (selecionada !== null) return 'Escolha uma casa destacada para mover a peça.'
    if (capturaObrigatoria) return 'Há uma captura obrigatória. Selecione uma peça destacada.'
    return 'Vez das peças ' + NOMES[partida.turno].toLowerCase() + '. Selecione uma peça destacada.'
  }

  const claras = partida.tabuleiro.filter(p => p?.lado === 'branca').length
  const escuras = partida.tabuleiro.filter(p => p?.lado === 'preta').length

  return (
    <section className="jogo-container damas-container" aria-labelledby="titulo-damas">
      <div className="jogo-cabecalho">
        <div>
          <p className="sobrelinha">Atividade 02</p>
          <h2 id="titulo-damas">Jogo de damas</h2>
          <p>Escolha uma peça e depois uma casa destacada. As capturas são obrigatórias, e cada pessoa joga no próprio ritmo.</p>
        </div>
      </div>
      <div className="damas-opcoes">
        <div className="dificuldade">
          <label htmlFor="nivel-damas">Tabuleiro</label>
          <select id="nivel-damas" value={nivel} onChange={e => reiniciar(e.target.value, modo)}>
            <option value="iniciante">Iniciante · 6 × 6</option>
            <option value="classico">Clássico · 8 × 8</option>
          </select>
        </div>
        <div className="dificuldade">
          <label htmlFor="modo-damas">Modo de jogo</label>
          <select id="modo-damas" value={modo} onChange={e => reiniciar(nivel, e.target.value)}>
            <option value="computador">Contra o computador</option>
            <option value="dupla">Duas pessoas</option>
          </select>
        </div>
      </div>

      <div className="damas-layout">
        <div className="damas-area-tabuleiro">
          <div className="damas-tabuleiro" style={{ gridTemplateColumns: 'repeat(' + partida.tamanho + ', minmax(0, 1fr))' }}
            role="group" aria-label={'Tabuleiro de damas com ' + partida.tamanho + ' linhas e ' + partida.tamanho + ' colunas'}>
            {visual.map((peca, indice) => {
              const l = linha(partida.tamanho, indice)
              const c = indice % partida.tamanho
              const jogavel = (l + c) % 2 === 1
              if (!jogavel) return <span className="damas-casa clara" aria-hidden="true" key={indice} />
              const selecionado = indice === selecionada && trajeto.length === 0 ||
                trajeto.length > 0 && indice === trajeto.at(-1)
              const destino = destinos.includes(indice)
              const origem = origens.includes(indice) && selecionada === null
              const habilitada = !status.encerrada && !turnoComputador && (destino || origem ||
                (trajeto.length === 0 && origens.includes(indice)))
              const nomePeca = peca ? (peca.dama ? 'dama' : 'pedra') + ' ' + (peca.lado === 'branca' ? 'clara' : 'escura') : 'vazia'
              return (
                <button key={indice} type="button" className={'damas-casa escura' +
                  (selecionado ? ' selecionada' : '') + (destino ? ' destino' : '') + (origem ? ' origem' : '')}
                  onClick={() => clicarCasa(indice)} disabled={!habilitada}
                  aria-label={'Casa ' + LETRAS[c] + (partida.tamanho - l) + ': ' + nomePeca +
                    (destino ? ', movimento permitido' : '') + (selecionado ? ', selecionada' : '')}>
                  {peca && <span aria-hidden="true" className={'damas-peca ' + peca.lado + (peca.dama ? ' rainha' : '')}>
                    {peca.dama && <span className="damas-coroa">♛</span>}
                  </span>}
                  {destino && !peca && <span className="damas-alvo" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
          <p className="damas-legenda">As peças claras jogam primeiro. No computador, você joga com as claras.</p>
        </div>
        <div className="damas-painel">
          <p className="sobrelinha">Sua partida</p>
          <p className="damas-status" role="status" aria-live="polite">{aviso()}</p>
          <div className="damas-contadores">
            <span><span className="damas-bolinha branca" /> Claras <strong>{claras}</strong></span>
            <span><span className="damas-bolinha preta" /> Escuras <strong>{escuras}</strong></span>
          </div>
          <div className="damas-acoes">
            <button className="botao-secundario" type="button" onClick={() => reiniciar()}>Reiniciar partida</button>
            {selecionada !== null && <button className="botao-texto" type="button"
              onClick={() => { setSelecionada(null); setTrajeto([]) }}>Cancelar seleção</button>}
          </div>
          <div className="damas-regras">
            <strong>Como jogar</strong>
            <p>As pedras andam uma casa na diagonal para frente, mas podem capturar para trás. Ao chegar à última linha, a pedra vira dama e pode percorrer várias casas na diagonal.</p>
            <p>Se houver mais de uma captura possível, é obrigatório realizar a sequência que capture mais peças.</p>
          </div>
        </div>
      </div>
      <p className="nota-demonstracao">Versão pedagógica experimental. No modo iniciante, o tabuleiro é reduzido. Ainda não há registro automático dos resultados nem todas as regras especiais de empate.</p>
    </section>
  )
}

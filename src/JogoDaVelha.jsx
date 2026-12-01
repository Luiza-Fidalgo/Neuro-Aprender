import React, { useEffect, useState } from 'react'
import { escolherJogadaComputador, novoJogo, realizarJogada, verificarResultado } from './jogoDaVelhaLogica'

const linhas = ['primeira', 'segunda', 'terceira']
const colunas = ['primeira', 'segunda', 'terceira']

export default function JogoDaVelha() {
  const [modo, setModo] = useState('computador')
  const [jogo, setJogo] = useState(novoJogo)
  const resultado = verificarResultado(jogo.tabuleiro)
  const turnoComputador = modo === 'computador' && jogo.turno === 'O' && !resultado.encerrado

  useEffect(() => {
    if (!turnoComputador) return
    const temporizador = window.setTimeout(() => {
      setJogo((anterior) => {
        if (anterior.turno !== 'O' || verificarResultado(anterior.tabuleiro).encerrado) return anterior
        const posicao = escolherJogadaComputador(anterior.tabuleiro)
        return posicao === -1 ? anterior : realizarJogada(anterior, posicao)
      })
    }, 550)
    return () => window.clearTimeout(temporizador)
  }, [turnoComputador, jogo])

  function reiniciar() {
    setJogo(novoJogo())
  }

  function trocarModo(novoModo) {
    setModo(novoModo)
    setJogo(novoJogo())
  }

  function escolherCasa(indice) {
    if (turnoComputador) return
    setJogo((anterior) => realizarJogada(anterior, indice))
  }

  function mensagemStatus() {
    if (resultado.vencedor) {
      if (modo === 'computador') {
        return resultado.vencedor === 'X'
          ? 'Você completou três símbolos! Muito bem!'
          : 'O computador completou três símbolos. Vamos tentar novamente?'
      }
      return 'O jogador ' + (resultado.vencedor === 'X' ? '1 (X)' : '2 (O)') + ' venceu!'
    }
    if (resultado.empate) return 'Empate! Todas as casas foram preenchidas. Que tal outra partida?'
    if (turnoComputador) return 'Vez do computador. Observe a jogada.'
    if (modo === 'computador') return 'Sua vez! Escolha uma casa para marcar X.'
    return 'Vez do jogador ' + (jogo.turno === 'X' ? '1 (X)' : '2 (O)') + '.'
  }

  return (
    <section className="jogo-container velha-container" aria-labelledby="titulo-jogo-velha">
      <div className="jogo-cabecalho">
        <div>
          <p className="sobrelinha">Atividade 01</p>
          <h2 id="titulo-jogo-velha">Jogo da velha</h2>
          <p>Complete uma linha com três símbolos iguais: na horizontal, na vertical ou na diagonal. Sem cronômetro.</p>
        </div>
        <div className="dificuldade">
          <label htmlFor="modo-jogo-velha">Como deseja jogar?</label>
          <select id="modo-jogo-velha" value={modo} onChange={(evento) => trocarModo(evento.target.value)}>
            <option value="computador">Contra o computador</option>
            <option value="dupla">Com outra pessoa</option>
          </select>
        </div>
      </div>

      <div className="velha-layout">
        <div className="velha-area-tabuleiro">
          <p className="velha-legenda">Tabuleiro 3 × 3</p>
          <div className="velha-tabuleiro" role="group" aria-label="Tabuleiro de jogo da velha, três linhas e três colunas">
            {jogo.tabuleiro.map((simbolo, indice) => {
              const vencedora = resultado.linha.includes(indice)
              const indisponivel = Boolean(simbolo) || resultado.encerrado || turnoComputador
              return (
                <button
                  className={'velha-casa' + (simbolo === 'X' ? ' marca-x' : simbolo === 'O' ? ' marca-o' : '') + (vencedora ? ' vencedora' : '')}
                  type="button"
                  key={indice}
                  onClick={() => escolherCasa(indice)}
                  disabled={indisponivel}
                  aria-label={'Linha ' + linhas[Math.floor(indice / 3)] + ', coluna ' + colunas[indice % 3] + ': ' +
                    (simbolo === 'X' ? 'X' : simbolo === 'O' ? 'O' : 'vazia') +
                    (vencedora ? ', parte da linha vencedora' : '')}
                >
                  <span aria-hidden="true">{simbolo || ''}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="velha-painel">
          <span className="velha-painel-etiqueta">Sua partida</span>
          <p className="velha-status" role="status" aria-live="polite">{mensagemStatus()}</p>
          <div className="velha-jogadores">
            <span><strong className="velha-chip-x">X</strong> {modo === 'computador' ? 'Você' : 'Jogador 1'}</span>
            <span><strong className="velha-chip-o">O</strong> {modo === 'computador' ? 'Computador' : 'Jogador 2'}</span>
          </div>
          <button className="botao-secundario" type="button" onClick={reiniciar}>Jogar novamente</button>
          <p className="velha-ajuda">Dica: observe as linhas e tente formar três símbolos antes do outro jogador.</p>
        </div>
      </div>
      <p className="nota-demonstracao">As partidas são apenas atividades pedagógicas de demonstração. Não há placar ou registro automático de resultados.</p>
    </section>
  )
}

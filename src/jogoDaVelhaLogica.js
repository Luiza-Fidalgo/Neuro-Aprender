export const LINHAS_VITORIA = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]

export function novoJogo() {
  return { tabuleiro: Array(9).fill(null), turno: 'X' }
}

export function verificarResultado(tabuleiro) {
  for (const linha of LINHAS_VITORIA) {
    const [a, b, c] = linha
    if (tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
      return { vencedor: tabuleiro[a], linha, empate: false, encerrado: true }
    }
  }
  const empate = tabuleiro.every(Boolean)
  return { vencedor: null, linha: [], empate, encerrado: empate }
}

export function realizarJogada(jogo, posicao) {
  if (!Number.isInteger(posicao) || posicao < 0 || posicao >= 9 ||
    jogo.tabuleiro[posicao] || verificarResultado(jogo.tabuleiro).encerrado) {
    return jogo
  }
  const tabuleiro = [...jogo.tabuleiro]
  tabuleiro[posicao] = jogo.turno
  return { tabuleiro, turno: jogo.turno === 'X' ? 'O' : 'X' }
}

export function escolherJogadaComputador(tabuleiro) {
  if (verificarResultado(tabuleiro).encerrado) return -1
  const disponiveis = tabuleiro.map((casa, indice) => casa ? -1 : indice).filter(indice => indice >= 0)
  if (!disponiveis.length) return -1

  // O computador tenta vencer, depois bloquear e, por fim, ocupar posições estratégicas.
  for (const simbolo of ['O', 'X']) {
    for (const indice of disponiveis) {
      const simulacao = [...tabuleiro]
      simulacao[indice] = simbolo
      if (verificarResultado(simulacao).vencedor === simbolo) return indice
    }
  }
  if (disponiveis.includes(4)) return 4
  for (const indice of [0, 2, 6, 8]) {
    if (disponiveis.includes(indice)) return indice
  }
  return disponiveis[0]
}

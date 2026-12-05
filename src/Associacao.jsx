import React, { useEffect, useState } from 'react'
import { FASES_MEMORIA, figurasDaFase } from './memoriaFases'

const figuras = [
  { id: 'sol', nome: 'Sol' },
  { id: 'casa', nome: 'Casa' },
  { id: 'maca', nome: 'Maçã' },
  { id: 'flor', nome: 'Flor' },
  { id: 'borboleta', nome: 'Borboleta', emoji: '🦋' },
  { id: 'estrela', nome: 'Estrela', emoji: '⭐' },
  { id: 'gato', nome: 'Gato', emoji: '🐱' },
  { id: 'bola', nome: 'Bola', emoji: '⚽' },
  { id: 'arvore', nome: 'Árvore', emoji: '🌳' },
  { id: 'pato', nome: 'Pato', emoji: '🦆' }
]

function Figura({ tipo }) {
  const desenhos = {
    sol: (
      <>
        <circle cx="32" cy="32" r="13" fill="#ffd778" stroke="#9b6b12" strokeWidth="2.5" />
        <path d="M32 5v9M32 50v9M5 32h9M50 32h9M13 13l7 7M44 44l7 7M51 13l-7 7M20 44l-7 7" stroke="#e3a128" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
    casa: (
      <>
        <path d="M10 29 32 10l22 19" fill="none" stroke="#8650be" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 27v27h32V27" fill="#e6d3fa" stroke="#8650be" strokeWidth="3" strokeLinejoin="round" />
        <path d="M27 54V39h10v15" fill="#fff" stroke="#8650be" strokeWidth="3" strokeLinejoin="round" />
        <rect x="39" y="33" width="6" height="7" rx="1" fill="#9ddbe8" />
      </>
    ),
    maca: (
      <>
        <path d="M33 20c-7-7-20-3-22 9-3 15 6 28 16 26 4-1 6-1 10 0 11 2 19-12 16-25-3-12-15-16-20-10Z" fill="#f28b87" stroke="#ac454d" strokeWidth="3" />
        <path d="M32 21c0-7 2-11 6-15" fill="none" stroke="#70502f" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M35 16c3-7 11-7 16-4-3 6-10 9-16 4Z" fill="#83c69c" stroke="#4a9060" strokeWidth="2" />
      </>
    ),
    flor: (
      <>
        <path d="M32 36v23M32 48c-10-1-13-6-13-10 8-1 12 2 13 10ZM32 52c8-2 11-6 12-11-7-1-11 3-12 11Z" fill="#9ad4ab" stroke="#3c956f" strokeWidth="2.5" strokeLinecap="round" />
        <g fill="#e6b6f5" stroke="#9856b7" strokeWidth="2">
          <circle cx="32" cy="16" r="10" /><circle cx="18" cy="26" r="10" />
          <circle cx="46" cy="26" r="10" /><circle cx="23" cy="42" r="10" />
          <circle cx="41" cy="42" r="10" />
        </g>
        <circle cx="32" cy="29" r="9" fill="#ffdb81" stroke="#b58426" strokeWidth="2.5" />
      </>
    )
  }

  if (!desenhos[tipo]) return <span className="memoria-emoji" aria-hidden="true">{figuras.find(figura => figura.id === tipo)?.emoji || '✨'}</span>
  return <svg className="figura-jogo" viewBox="0 0 64 64" aria-hidden="true" focusable="false">{desenhos[tipo]}</svg>
}

function criarBaralho(fase) {
  const cartas = figurasDaFase(figuras, fase).flatMap((figura) => [
    { chave: figura.id + '-1', ...figura },
    { chave: figura.id + '-2', ...figura }
  ])

  // Fisher-Yates: cada nova partida começa com as cartas embaralhadas.
  for (let indice = cartas.length - 1; indice > 0; indice--) {
    const sorteado = Math.floor(Math.random() * (indice + 1))
    ;[cartas[indice], cartas[sorteado]] = [cartas[sorteado], cartas[indice]]
  }
  return cartas
}

export default function Associacao() {
  const [fase, setFase] = useState(0)
  const quantidade = FASES_MEMORIA[fase]
  const [cartas, setCartas] = useState(() => criarBaralho(0))
  const [viradas, setViradas] = useState([])
  const [encontrados, setEncontrados] = useState([])
  const [mensagem, setMensagem] = useState('Vire duas cartas para encontrar figuras iguais.')
  const terminou = encontrados.length === quantidade

  useEffect(() => {
    if (viradas.length !== 2) return

    const primeira = cartas.find((carta) => carta.chave === viradas[0])
    const segunda = cartas.find((carta) => carta.chave === viradas[1])
    if (!primeira || !segunda) return

    if (primeira.id === segunda.id) {
      setEncontrados((anteriores) => [...anteriores, primeira.id])
      setViradas([])
      setMensagem(
        encontrados.length + 1 === quantidade
          ? 'Muito bem! Todos os pares foram encontrados. Você pode jogar novamente.'
          : 'Par encontrado! Continue no seu ritmo.'
      )
      return
    }

    setMensagem('As figuras são diferentes. Observe as duas cartas.')
    const temporizador = window.setTimeout(() => {
      setViradas([])
      setMensagem('Escolha outras duas cartas para continuar.')
    }, 1300)

    // Ao trocar a quantidade ou reiniciar, o temporizador anterior é cancelado.
    return () => window.clearTimeout(temporizador)
  }, [viradas, cartas, quantidade])

  function virarCarta(carta) {
    if (viradas.length === 2 || encontrados.includes(carta.id) || viradas.includes(carta.chave)) return
    setViradas((anteriores) => [...anteriores, carta.chave])
    if (viradas.length === 0) setMensagem('Agora escolha mais uma carta.')
  }

  function reiniciar(novaFase = fase) {
    setFase(novaFase)
    setCartas(criarBaralho(novaFase))
    setViradas([])
    setEncontrados([])
    setMensagem('Vire duas cartas para encontrar figuras iguais.')
  }

  return (
    <section className="jogo-container" aria-labelledby="titulo-memoria">
      <div className="jogo-cabecalho">
        <div>
          <p className="sobrelinha">Atividade 03</p>
          <h2 id="titulo-memoria">Jogo da memória</h2>
          <p>Vire duas cartas por vez. Encontre as figuras iguais para formar os pares. Sem cronômetro e sem penalidades.</p>
        </div>
        <div className="dificuldade">
          <label htmlFor="fase-memoria">Escolha a fase</label>
          <select id="fase-memoria" value={fase} onChange={(evento) => reiniciar(Number(evento.target.value))}>
            {FASES_MEMORIA.map((pares, indice) => (
              <option key={indice} value={indice}>Fase {indice + 1} — {pares} pares</option>
            ))}
          </select>
        </div>
      </div>

      <div className="jogo-progresso">
        <span>Fase {fase + 1} de {FASES_MEMORIA.length} · {encontrados.length} de {quantidade} pares encontrados</span>
        <progress value={encontrados.length} max={quantidade} aria-label="Progresso do jogo da memória" />
      </div>

      <div className="memoria-grade memoria-grade-expandida" role="group" aria-label="Cartas do jogo da memória">
        {cartas.map((carta, indice) => {
          const encontrada = encontrados.includes(carta.id)
          const aberta = encontrada || viradas.includes(carta.chave)
          return (
            <button
              className={'memoria-carta' + (aberta ? ' virada' : '') + (encontrada ? ' encontrada' : '')}
              key={carta.chave}
              type="button"
              onClick={() => virarCarta(carta)}
              disabled={encontrada || viradas.length === 2}
              aria-label={
                encontrada
                  ? 'Carta ' + (indice + 1) + ': ' + carta.nome + ', par encontrado'
                  : aberta
                    ? 'Carta ' + (indice + 1) + ': ' + carta.nome
                    : 'Carta ' + (indice + 1) + ', virada para baixo'
              }
            >
              <span className="memoria-carta-conteudo" aria-hidden="true">
                {aberta ? (
                  <>
                    <Figura tipo={carta.id} />
                    <span className="memoria-nome">{carta.nome}</span>
                    {encontrada && <span className="memoria-marcador">✓</span>}
                  </>
                ) : (
                  <span className="memoria-verso">
                    <span className="memoria-verso-simbolo">✦</span>
                    <span className="memoria-verso-texto">Neuro</span>
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      <div className="jogo-rodape">
        <p className={'mensagem-jogo' + (terminou ? ' concluido' : '')} role="status" aria-live="polite">{mensagem}</p>
        <div className="memoria-acoes">
          <button className="botao-secundario" type="button" onClick={() => reiniciar()}>Jogar novamente</button>
          {terminou && fase < FASES_MEMORIA.length - 1 && (
            <button className="botao-principal" type="button" onClick={() => reiniciar(fase + 1)}>Próxima fase →</button>
          )}
          {terminou && fase === FASES_MEMORIA.length - 1 && (
            <button className="botao-principal" type="button" onClick={() => reiniciar(0)}>Voltar à primeira fase</button>
          )}
        </div>
      </div>
      <p className="nota-demonstracao">São 12 fases com aumento progressivo de pares. As cartas são embaralhadas a cada partida, sem guardar resultados individuais.</p>
    </section>
  )
}

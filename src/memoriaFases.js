export const FASES_MEMORIA = [2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 8]

export function figurasDaFase(figuras, fase) {
  if (!Number.isInteger(fase) || fase < 0 || fase >= FASES_MEMORIA.length) throw new RangeError('Fase inválida.')
  const quantidade = FASES_MEMORIA[fase]
  if (figuras.length < quantidade) throw new RangeError('Figuras insuficientes para esta fase.')
  const inicio = fase % figuras.length
  return [...figuras.slice(inicio), ...figuras.slice(0, inicio)].slice(0, quantidade)
}

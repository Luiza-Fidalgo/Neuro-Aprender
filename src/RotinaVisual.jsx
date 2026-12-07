import React, { useState } from 'react'

const rotinas = {
 'Minha chegada': ['🚪 Chegar','🎒 Guardar a mochila','🧼 Lavar as mãos','📚 Começar a atividade'],
 'Minha manhã': ['🛏️ Acordar','🪥 Escovar os dentes','👕 Vestir a roupa','🥛 Tomar café'],
 'Na escola': ['🎒 Organizar materiais','📖 Estudar','🍎 Lanche','🧩 Brincar','🏠 Voltar para casa'],
 'Minha higiene': ['🚿 Tomar banho','🧼 Lavar as mãos','🪥 Escovar os dentes','👕 Trocar de roupa'],
 'Minha alimentação': ['🧼 Lavar as mãos','🍽️ Preparar a mesa','🥗 Comer','💧 Beber água','🧹 Organizar a mesa'],
 'Meus estudos': ['📚 Separar materiais','✏️ Fazer atividade','☕ Fazer pausa','🎒 Guardar materiais'],
 'Hora de dormir': ['🛁 Tomar banho','🪥 Escovar os dentes','🌙 Vestir pijama','📖 Ler uma história','🛏️ Dormir'],
 'Personalizada': []
}
export default function RotinaVisual() {
  const [rotina,setRotina] = useState('Minha chegada')
  const [personalizada,setPersonalizada] = useState([])
  const [nova,setNova] = useState('')
  const etapas = (rotina === 'Personalizada' ? personalizada : rotinas[rotina]).map((texto,id)=>({id,titulo:texto,detalhe:'Uma etapa de cada vez'}))
  const [concluidas, setConcluidas] = useState([])
  const [emPausa, setEmPausa] = useState(false)
  const todasConcluidas = etapas.length > 0 && concluidas.length === etapas.length

  function alternarEtapa(id) {
    if (emPausa) return
    setConcluidas((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter((atual) => atual !== id)
        : [...anteriores, id]
    )
  }

  function reiniciar() {
    setConcluidas([])
    setEmPausa(false)
  }

  return (
    <section className="rotina-container" aria-labelledby="titulo-rotina">
      <div className="rotina-topo">
        <div>
          <p className="sobrelinha">Exemplo de rotina</p>
          <h2 id="titulo-rotina">{rotina}</h2>
          <p>Toque em cada etapa ao concluí-la. É possível fazer uma pausa ou desmarcar qualquer etapa.</p>
        </div>
        <div className="contador-rotina">{concluidas.length} de {etapas.length} etapas</div>
      </div>

      <div className="seletor-atividades" role="group" aria-label="Escolher rotina">{Object.keys(rotinas).map(nome=><button key={nome} type="button" aria-pressed={rotina===nome} onClick={()=>{setRotina(nome);reiniciar()}}>{nome}</button>)}</div>
      {rotina==='Personalizada' && <form onSubmit={e=>{e.preventDefault();if(nova.trim()){setPersonalizada(v=>[...v,nova.trim()]);setNova('')}}}><label>Nova etapa <input value={nova} onChange={e=>setNova(e.target.value)} maxLength={80}/></label><button className="botao-secundario" type="submit">Adicionar etapa</button><button type="button" className="botao-texto" onClick={()=>{setPersonalizada([]);reiniciar()}}>Limpar etapas</button></form>}
      <p role="status">Próxima etapa: {etapas.find(e=>!concluidas.includes(e.id))?.titulo || (etapas.length?'Tudo concluído!':'Adicione uma etapa')}</p>
      <progress className="rotina-progresso" value={concluidas.length} max={Math.max(1,etapas.length)} aria-label="Etapas concluídas da rotina" />

      <ol className="etapas-rotina">
        {etapas.map((etapa, indice) => {
          const concluida = concluidas.includes(etapa.id)
          return (
            <li key={etapa.id}>
              <button
                type="button"
                className={'etapa-botao' + (concluida ? ' etapa-concluida' : '')}
                onClick={() => alternarEtapa(etapa.id)}
                aria-pressed={concluida}
                disabled={emPausa}
              >
                <span className="etapa-numero" aria-hidden="true">{concluida ? '✓' : indice + 1}</span>
                <span className="etapa-texto">
                  <strong>{etapa.titulo}</strong>
                  <small>{etapa.detalhe}</small>
                </span>
                <span className="etapa-estado">{concluida ? 'Concluída' : 'Marcar como feita'}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className="rotina-rodape">
        <div className="rotina-acoes">
          <button className="botao-secundario" type="button" onClick={() => setEmPausa((atual) => !atual)}>
            {emPausa ? 'Retomar atividade' : 'Fazer uma pausa'}
          </button>
          <button className="botao-texto" type="button" onClick={reiniciar}>Reiniciar rotina</button>
        </div>
        <p className="mensagem-rotina" role="status" aria-live="polite">
          {emPausa
            ? 'Pausa iniciada. As etapas ficam disponíveis novamente ao retomar.'
            : todasConcluidas
              ? 'Todas as etapas foram concluídas.'
              : 'Siga as etapas no seu ritmo.'}
        </p>
      </div>
      <p className="nota-demonstracao">Esta é uma rotina de exemplo. As marcações não são guardadas após sair da página.</p>
    </section>
  )
}

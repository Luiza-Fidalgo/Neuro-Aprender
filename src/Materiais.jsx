import React,{useState} from 'react'
import './materiais.css'
const grupos=[
 ['Atividades','📝','Alfabetização e raciocínio',[
 ['Vogais','Circule as vogais em cada linha.','A B E F I M O P U|C A D E G I L O R U|U T O S I N E B A'],
 ['Contagem','Conte os símbolos e escreva a quantidade.','● ● ● = ____|★ ★ ★ ★ ★ = ____|■ ■ = ____|♥ ♥ ♥ ♥ = ____'],
 ['Associação','Ligue cada palavra à figura correspondente.','Gato — 🐶|Cachorro — 🍎|Maçã — 🐱|Sol — ☀'],
 ['Sequências','Desenhe os dois próximos símbolos.','● ■ ● ■ ____ ____|▲ ▲ ★ ▲ ▲ ★ ____ ____|1 2 3 1 2 3 ____ ____'],
 ['Coordenação motora','Trace os caminhos e copie as formas.','· · · · · · · · · ·|○ ○ ○ ○ __________|△ △ △ △ __________|□ □ □ □ __________']]],
 ['Rotinas visuais','📅','Organização e autonomia',[
 ['Chegada à escola','Recorte e organize os cartões na ordem combinada.','🚪 Chegar|🎒 Guardar mochila|🧼 Lavar mãos|📚 Preparar materiais|👋 Cumprimentar'],
 ['Higiene','Organize a sequência de higiene.','💧 Molhar mãos|🧼 Usar sabonete|🤲 Esfregar|💧 Enxaguar|🧻 Secar'],
 ['Alimentação','Escolha os cartões adequados à rotina.','🧼 Lavar mãos|🍽 Preparar mesa|🥗 Comer|💧 Beber água|🧹 Organizar'],
 ['Estudo','Combine as etapas com o estudante.','📚 Separar materiais|✏ Fazer atividade|⏸ Pausa|✓ Conferir|🎒 Guardar'],
 ['Transições','Mostre o que acontece agora e depois.','▶ Agora: ______|➡ Depois: ______|⏸ Pausa|✓ Terminei|❓ Mudança de plano']]],
 ['Comunicação','💬','Expressão e comunicação alternativa',[
 ['Necessidades','Aponte ou entregue o cartão escolhido.','💧 Quero água|🍽 Quero comer|🚻 Banheiro|⏸ Quero pausa|🙋 Preciso de ajuda|✋ Não quero'],
 ['Escolhas','Ofereça opções e respeite a resposta.','✓ Sim|✗ Não|❓ Não sei|🔁 Mais|✓ Terminei|⏳ Espere'],
 ['Sala de aula','Use os cartões para comunicar ações.','📖 Ler|✏ Escrever|👂 Ouvir|🧩 Brincar|🙋 Perguntar|🤝 Juntos'],
 ['Dor e conforto','Permita apontar sem presumir o significado.','Cabeça|Barriga|Braço|Perna|Não sei onde dói|Preciso de ajuda'],
 ['Prancha básica','Combine cartões para formar mensagens.','Eu quero|Eu preciso|Eu gosto|Eu não gosto|Ajuda|Pausa|Água|Brincar']]],
 ['Emoções','💜','Expressão socioemocional',[
 ['Como estou?','Escolha uma expressão ou indique outra.','🙂 Feliz|😢 Triste|😠 Irritado|😨 Assustado|😌 Calmo|❓ Não sei'],
 ['Situações','Converse sobre diferentes sentimentos possíveis.','Um amigo chegou.|Meu brinquedo quebrou.|O ambiente ficou barulhento.|Uma atividade mudou.'],
 ['Meu conforto','Escolha estratégias que funcionam para você.','Lugar tranquilo|Pedir ajuda|Fazer pausa|Beber água|Movimentar-se|Outra: ____'],
 ['Intensidade','Marque como se sente, se desejar.','Pouco ○|Médio ○ ○|Muito ○ ○ ○|Não sei'],
 ['Meu dia','Desenhe ou escreva como foi o dia.','Hoje gostei de: __________|Foi difícil: __________|Precisei de: __________|Amanhã quero: __________']]],
 ['Planejamento','📋','Organização pedagógica',[
 ['Plano de atividade','Preencha antes da atividade.','Objetivo: __________|Materiais: __________|Etapas: __________|Apoios: __________|Como observar: __________'],
 ['Ficha de observação','Registre fatos observáveis, sem rótulos.','Data: __________|Contexto: __________|Participação: __________|Apoios oferecidos: __________|Próximos passos: __________'],
 ['Adaptação de atividade','Planeje alternativas de acesso e resposta.','Barreira observada: __________|Objetivo mantido: __________|Adaptação: __________|Resposta alternativa: __________'],
 ['Acompanhamento semanal','Registre avanços e necessidades de apoio.','Segunda: __________|Terça: __________|Quarta: __________|Quinta: __________|Sexta: __________'],
 ['Planejamento individualizado','Modelo de apoio, não substitui documentos oficiais.','Interesses: __________|Habilidades: __________|Objetivo: __________|Estratégias: __________|Revisão: __________']]],
 ['Jogos impressos','🧩','Memória e associação',[
 ['Memória de formas','Recorte, embaralhe e encontre os pares.','●|■|▲|★|♥|◆|●|■|▲|★|♥|◆'],
 ['Dominó de quantidades','Recorte cada cartão e associe número à quantidade.','1 / ●●|2 / ●●●|3 / ●●●●|4 / ●●●●●|5 / ●'],
 ['Bingo de letras','Marque as letras sorteadas pelo professor.','A|E|I|O|U|B|C|D|F'],
 ['Classificação','Recorte e agrupe por categoria.','🍎 Maçã|🐱 Gato|👕 Camisa|🍌 Banana|🐶 Cachorro|👖 Calça'],
 ['Jogo da velha','Use lápis ou fichas para jogar em dupla.','□|□|□|□|□|□|□|□|□']]],
 ['Biblioteca','📚','Orientações para professores',[
 ['Educação inclusiva','Guia breve de planejamento.','Identifique barreiras à participação.|Ofereça diferentes formas de acesso e resposta.|Observe preferências individuais.|Revise os apoios com a equipe escolar.'],
 ['Rotinas previsíveis','Guia breve de uso de rotinas.','Combine a sequência com o estudante.|Mostre mudanças antecipadamente quando possível.|Ofereça pausas.|Respeite escolhas e revise a rotina.'],
 ['Comunicação alternativa','Guia introdutório de CAA.','Disponibilize formas de comunicação acessíveis.|Modele o uso dos cartões sem exigir imitação.|Respeite recusas e outras formas de expressão.|Valide os símbolos com a equipe especializada.'],
 ['Acessibilidade pedagógica','Guia de adaptação de materiais.','Use contraste e texto legível.|Evite excesso de estímulos.|Ofereça alternativas ao arraste e à escrita.|Permita tempo flexível.'],
 ['Observação pedagógica','Guia de registro responsável.','Descreva fatos e contexto.|Registre apoios e respostas observadas.|Evite inferir diagnósticos.|Proteja dados pessoais e compartilhe apenas com autorização.']]]
]
const materiais=grupos.flatMap(([categoria,icone,objetivo,lista])=>lista.map(([titulo,instrucao,conteudo],i)=>({id:categoria+i,categoria,icone,objetivo,titulo,instrucao,conteudo:conteudo.split('|')})))
export default function Materiais(){
 const [busca,B]=useState(''),[cat,C]=useState('Todas'),[ativo,A]=useState(null),[mono,M]=useState(false)
 const filtrados=materiais.filter(m=>(cat==='Todas'||m.categoria===cat)&&[m.titulo,m.categoria,m.objetivo].join(' ').toLocaleLowerCase('pt-BR').includes(busca.toLocaleLowerCase('pt-BR')))
 return <section className="pagina-secao materiais"><div className="materiais-hero"><p className="sobrelinha">Espaço do professor</p><h1>Ensinar é incluir.</h1><p>35 recursos originais para apoiar a educação inclusiva. Escolha, visualize e imprima.</p></div><label>Buscar materiais <input type="search" value={busca} onChange={e=>B(e.target.value)} placeholder="Ex.: rotina, vogais, emoções"/></label><div className="seletor-atividades" role="group" aria-label="Categorias">{['Todas',...grupos.map(g=>g[0])].map(c=><button key={c} aria-pressed={cat===c} onClick={()=>{C(c);A(null)}}>{c}</button>)}</div><p role="status">{filtrados.length} materiais encontrados</p><div className="materiais-grade">{filtrados.map(m=><article key={m.id} className="recurso"><span aria-hidden="true" className="materiais-icone">{m.icone}</span><small>{m.categoria}</small><h3>{m.titulo}</h3><p>{m.objetivo}</p><p>{m.instrucao}</p><button className="botao-secundario" onClick={()=>A(m)}>Visualizar material</button></article>)}</div>{ativo&&<div className="materiais-modal" role="dialog" aria-modal="false" aria-label={ativo.titulo}><div className="materiais-controles"><button className="botao-secundario" onClick={()=>A(null)}>Fechar</button><label><input type="checkbox" checked={mono} onChange={e=>M(e.target.checked)}/> Preto e branco</label><button className="botao-principal" onClick={()=>window.print()}>Imprimir / salvar PDF</button></div><article className={'materiais-folha'+(mono?' mono':'')}><header>NeuroAprender · {ativo.categoria}</header><h2>{ativo.titulo}</h2><p><strong>Objetivo:</strong> {ativo.objetivo}</p><p>{ativo.instrucao}</p><p>Complexidade: introdutória, adaptável ao estudante.</p><div className={'materiais-itens '+(['Rotinas visuais','Comunicação','Emoções','Jogos impressos'].includes(ativo.categoria)?'cartoes':'')}>{ativo.conteudo.map((t,i)=><div key={i}>{t}</div>)}</div><footer>Material demonstrativo original. Validação pedagógica recomendada. Não registre dados pessoais nesta plataforma.</footer></article></div>}<p className="nota-demonstracao">Materiais de apoio, não substituem avaliação individualizada. Os guias são introdutórios; consulte a equipe escolar e as orientações oficiais aplicáveis.</p></section>
}

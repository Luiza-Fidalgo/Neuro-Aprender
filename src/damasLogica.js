export const DIRECOES = [[-1,-1],[-1,1],[1,-1],[1,1]]

export function dentro(tamanho,l,c){return l>=0&&c>=0&&l<tamanho&&c<tamanho}

export function posicao(tamanho,l,c){return l*tamanho+c}

export function linha(tamanho,idx){return Math.floor(idx/tamanho)}

export function coluna(tamanho,idx){return idx%tamanho}

export function criarPartida(nivel="classico"){
 const tamanho=nivel==="iniciante"?6:8;
 const fileiras=nivel==="iniciante"?2:3;
 const tabuleiro=Array(tamanho*tamanho).fill(null);
 for(let l=0;l<fileiras;l++)for(let c=0;c<tamanho;c++)if((l+c)%2===1)tabuleiro[posicao(tamanho,l,c)]={lado:"preta",dama:false};
 for(let l=tamanho-fileiras;l<tamanho;l++)for(let c=0;c<tamanho;c++)if((l+c)%2===1)tabuleiro[posicao(tamanho,l,c)]={lado:"branca",dama:false};
 return {tamanho,tabuleiro,turno:"branca",lances:0,quietasDama:0};
}

export function capturasDaPeca(tabuleiro,tamanho,origem){
 const peca=tabuleiro[origem];
 if(!peca)return[];
 const saidas=[];
 function explorar(atual,tab,posAtual,caminho,tomadas){
  const possibilidades=[];
  const l=linha(tamanho,posAtual),c=coluna(tamanho,posAtual);
  if(!peca.dama){
   for(const [dl,dc] of DIRECOES){
    const lm=l+dl,cm=c+dc,ld=l+2*dl,cd=c+2*dc;
    if(!dentro(tamanho,lm,cm)||!dentro(tamanho,ld,cd))continue;
    const alvo=posicao(tamanho,lm,cm),dest=posicao(tamanho,ld,cd);
    if(tab[alvo]&&tab[alvo].lado!==peca.lado&&!tomadas.includes(alvo)&&!tab[dest])possibilidades.push({dest,alvo});
   }
  } else {
   for(const [dl,dc] of DIRECOES){
    let lm=l+dl,cm=c+dc;
    while(dentro(tamanho,lm,cm)){
     const alvo=posicao(tamanho,lm,cm);
     if(!tab[alvo]){lm+=dl;cm+=dc;continue}
     if(tab[alvo].lado===peca.lado||tomadas.includes(alvo))break;
     let ld=lm+dl,cd=cm+dc;
     while(dentro(tamanho,ld,cd)&&!tab[posicao(tamanho,ld,cd)]){
      possibilidades.push({dest:posicao(tamanho,ld,cd),alvo});
      ld+=dl;cd+=dc;
     }
     break;
    }
   }
  }
  if(possibilidades.length===0){
   if(tomadas.length)saidas.push({origem,caminho,tomadas});
   return;
  }
  for(const {dest,alvo} of possibilidades){
   const simulacao=tab.slice();
   simulacao[posAtual]=null;
   simulacao[dest]=peca;
   // Peças capturadas permanecem bloqueando a diagonal até acabar o lance.
   explorar(origem,simulacao,dest,[...caminho,dest],[...tomadas,alvo]);
  }
 }
 explorar(origem,tabuleiro,origem,[],[]);
 return saidas;
}

export function movimentosLegais(tabuleiro,tamanho,lado){
 const capturas=[];
 for(let i=0;i<tabuleiro.length;i++){
  if(tabuleiro[i]?.lado===lado)capturas.push(...capturasDaPeca(tabuleiro,tamanho,i));
 }
 if(capturas.length){
  const maior=Math.max(...capturas.map(m=>m.tomadas.length));
  return capturas.filter(m=>m.tomadas.length===maior);
 }
 const movimentos=[];
 for(let i=0;i<tabuleiro.length;i++){
  const peca=tabuleiro[i];if(!peca||peca.lado!==lado)continue;
  const l=linha(tamanho,i),c=coluna(tamanho,i);
  for(const [dl,dc] of DIRECOES){
   if(!peca.dama && ((lado==="branca"&&dl!==-1)||(lado==="preta"&&dl!==1)))continue;
   let proxL=l+dl,proxC=c+dc;
   while(dentro(tamanho,proxL,proxC)&&!tabuleiro[posicao(tamanho,proxL,proxC)]){
    movimentos.push({origem:i,caminho:[posicao(tamanho,proxL,proxC)],tomadas:[]});
    if(!peca.dama)break;
    proxL+=dl;proxC+=dc;
   }
  }
 }
 return movimentos;
}

export function aplicarMovimento(partida,movimento){
 const permitidos=movimentosLegais(partida.tabuleiro,partida.tamanho,partida.turno);
 const valido=permitidos.find(m=>m.origem===movimento?.origem&&m.caminho.join(",")===movimento?.caminho?.join(",")&&m.tomadas.join(",")===movimento?.tomadas?.join(","));
 if(!valido)return partida;
 const tabuleiro=partida.tabuleiro.slice();
 const peca=tabuleiro[valido.origem];
 tabuleiro[valido.origem]=null;
 for(const capturada of valido.tomadas)tabuleiro[capturada]=null;
 const destino=valido.caminho.at(-1);
 const coroou=linha(partida.tamanho,destino)===(peca.lado==="branca"?0:partida.tamanho-1);
 tabuleiro[destino]={...peca,dama:peca.dama||coroou};
 return {
  ...partida,tabuleiro,
  turno:partida.turno==="branca"?"preta":"branca",
  lances:partida.lances+1,
  quietasDama:peca.dama&&valido.tomadas.length===0?partida.quietasDama+1:0
 };
}

export function resultadoPartida(partida){
 const brancas=partida.tabuleiro.filter(p=>p?.lado==="branca").length;
 const pretas=partida.tabuleiro.filter(p=>p?.lado==="preta").length;
 if(!brancas)return {encerrada:true,vencedor:"preta",empate:false};
 if(!pretas)return {encerrada:true,vencedor:"branca",empate:false};
 if(!movimentosLegais(partida.tabuleiro,partida.tamanho,partida.turno).length)
  return {encerrada:true,vencedor:partida.turno==="branca"?"preta":"branca",empate:false};
 if(partida.quietasDama>=40)return {encerrada:true,vencedor:null,empate:true};
 return {encerrada:false,vencedor:null,empate:false};
}

export function avaliarTabuleiro(partida){
 let pontos=0;
 for(let i=0;i<partida.tabuleiro.length;i++){
  const p=partida.tabuleiro[i];if(!p)continue;
  const sinal=p.lado==="preta"?1:-1;
  const l=linha(partida.tamanho,i),c=coluna(partida.tamanho,i);
  const centro=1-(Math.abs(l-(partida.tamanho-1)/2)+Math.abs(c-(partida.tamanho-1)/2))/(partida.tamanho-1);
  pontos+=sinal*((p.dama?3.5:1)+centro*.1);
 }
 return pontos;
}

export function escolherMovimentoComputador(partida){
 const disponiveis=movimentosLegais(partida.tabuleiro,partida.tamanho,partida.turno);
 if(!disponiveis.length)return null;
 let melhor=disponiveis[0],melhorPontuacao=-Infinity;
 for(const movimento of disponiveis){
  const proxima=aplicarMovimento(partida,movimento);
  const fim=resultadoPartida(proxima);
  let valor=fim.encerrada?(fim.vencedor==="preta"?10000:fim.vencedor==="branca"?-10000:0):avaliarTabuleiro(proxima)*8;
  if(!fim.encerrada){
   const respostas=movimentosLegais(proxima.tabuleiro,proxima.tamanho,proxima.turno);
   let pior=Infinity;
   for(const resposta of respostas.slice(0,32)){
    const proximaResposta=aplicarMovimento(proxima,resposta);
    const sub=resultadoPartida(proximaResposta);
    const aval=sub.encerrada?(sub.vencedor==="preta"?10000:sub.vencedor==="branca"?-10000:0):avaliarTabuleiro(proximaResposta)*8;
    if(aval<pior)pior=aval;
   }
   if(pior!==Infinity)valor=valor*.2+pior*.8;
  }
  valor+=(movimento.tomadas.length*.1);
  if(valor>melhorPontuacao){melhorPontuacao=valor;melhor=movimento}
 }
 return melhor;
}

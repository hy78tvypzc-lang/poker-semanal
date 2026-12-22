/* Poker Semanal, parte 3 de 4: perfil, rivalidades, conquistas e estatísticas. */

/* ===== conquistas: cada uma é uma ficha de coleção ===== */
const COR_F={vinho:["#a92b4e","#5d1128"],preto:["#40363a","#120d0f"],azul:["#2f5bb0","#132b60"],verde:["#24905e","#0c472c"],roxo:["#7540a6","#341955"],ouro:["#f0cd74","#9a6a1e"]};
const TXT=(t,s,y=17)=>`<text x="12" y="${y}" text-anchor="middle" font-family="Indice,serif" font-weight="800" font-size="${s}" fill="TINTA">${t}</text>`;
const CHAMA='<path d="M13.2 1.5c.5 3.8-1.5 5.5-3.1 7.4-.9 1.1-1.6 2.3-1.5 3.8-1-.6-1.6-1.7-1.7-3C5 11.5 4 13.5 4 15.5 4 19.7 7.5 22.5 12 22.5s8-2.9 8-7.1c0-3.3-1.9-5.5-3.5-7.6-.2 1.5-.8 2.5-1.8 3.2.3-3.5.3-7-1.5-9.5z" fill="TINTA"/>';
const FURO=(t)=>`<text x="12" y="20.3" text-anchor="middle" font-family="Indice,serif" font-weight="800" font-size="10.5" fill="FUNDO">${t}</text>`;
const CQ={
  alvo:["vinho",'<g fill="none" stroke="TINTA" stroke-width="2.3"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5"/></g><circle cx="12" cy="12" r="1.9" fill="TINTA"/>'],
  fogo3:["preto",CHAMA+FURO(3)],fogo5:["vinho",CHAMA+FURO(5)],
  coroa:["roxo",'<path d="M4.5 17.5 2.5 7l5.3 4.2L12 4l4.2 7.2L21.5 7l-2 10.5zM4.5 19h15v2.2h-15z" fill="TINTA"/>'],
  volta:["verde",'<path d="M2.5 6.5c1.3 9.5 6 14 10.3 10.3 2.7-2.4 4.3-6.3 7.2-10.3M13.7 6.1l6.7-.6.6 6.6" fill="none" stroke="TINTA" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'],
  cem:["verde",TXT(100,14.5,17)],
  quadra:["azul",'<g fill="TINTA" stroke="FUNDO" stroke-width=".8">'+[-33,-11,11,33].map(g=>`<rect x="8.3" y="2" width="7.4" height="12" rx="1.3" transform="rotate(${g} 12 21)"/>`).join("")+'</g>'],
  sf:["azul",'<g fill="TINTA" stroke="FUNDO" stroke-width=".7">'+[0,1,2,3,4].map(i=>`<rect x="${1+i*4.1}" y="${13-i*2.7}" width="5.6" height="8.6" rx="1.1"/>`).join("")+'</g>'],
  royal:["preto",'<path d="M7.7 8.2 6.7 2.7l2.9 2.2L12 1l2.4 3.9 2.9-2.2-1 5.5z" fill="TINTA"/><path d="M12 9.5c-2.5 2.7-4.8 4.3-4.8 6.6 0 1.4 1 2.3 2.3 2.3.9 0 1.6-.4 2-1-.1 1.1-.6 2-1.4 2.7h3.8c-.8-.7-1.3-1.6-1.4-2.7.4.6 1.1 1 2 1 1.3 0 2.3-.9 2.3-2.3 0-2.3-2.3-3.9-4.8-6.6z" fill="TINTA" transform="translate(0 1.3)"/>'],
  estrela:["vinho",'<path d="m12 1.8 3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3 1.8 9.3l7.1-.9z" fill="TINTA"/>'],
  taca:["ouro",'<path d="M6.5 5H3v1.6c0 2.7 1.9 4.6 4.5 4.6M17.5 5H21v1.6c0 2.7-1.9 4.6-4.5 4.6" fill="none" stroke="TINTA" stroke-width="1.9"/><path d="M6 2.5h12v6.2c0 3.8-2.6 6.3-6 6.3S6 12.5 6 8.7zM10.6 14.5h2.8V18h-2.8zM6.8 18h10.4v3.5H6.8z" fill="TINTA"/>'],
  agenda:["roxo",'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5" fill="none" stroke="TINTA" stroke-width="2.3"/><path d="M3 9.5h18M8 2v4.5M16 2v4.5M8.3 15l2.7 2.6 4.8-5" fill="none" stroke="TINTA" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'],
  dez:["verde",TXT(10,17.5,18)],vinte5:["preto",TXT(25,17.5,18)]};
function fichaCq(q){
  const[c,ic]=CQ[q.k],[a,b]=COR_F[c],P=2*Math.PI;
  if(!q.ok)return `<svg class="f" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" class="fv"/><circle cx="40" cy="40" r="33" class="ft"/>${q.p?`<circle cx="40" cy="40" r="33" fill="none" stroke="#d3a245" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(P*33*q.p).toFixed(1)} 300" transform="rotate(-90 40 40)"/>`:""}<g transform="translate(24.4 24.4) scale(1.3)">${ic.replaceAll("TINTA","currentColor").replaceAll("FUNDO","var(--anel0)")}</g></svg>`;
  return `<svg class="f" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="41" r="38" fill="${b}"/><circle cx="40" cy="39.5" r="38" fill="${a}"/><circle cx="40" cy="39.5" r="33" fill="none" stroke="#fff6dc" stroke-width="10" stroke-dasharray="11.5 14.418" transform="rotate(-10 40 39.5)"/><circle cx="40" cy="39.5" r="28" fill="url(#ouroh)"/><circle cx="40" cy="39.5" r="25.5" fill="${b}"/><circle cx="40" cy="38" r="24" fill="${a}" opacity=".55"/>
    <g transform="translate(24.4 23.9) scale(1.3)">${ic.replaceAll("TINTA",c==="ouro"?"#4a0d1f":"url(#ouro)").replaceAll("FUNDO",b)}</g><path d="M9 30C14 13 31 4 49 8" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"/></svg>`;
}
const cq=q=>`<li class="cq${q.ok?"":" falta"}">${fichaCq(q)}<b>${q.t}${q.x?` <span class="x">×${q.x}</span>`:""}</b><small>${q.ok?q.d:q.pt||q.d}</small></li>`;

/* ===== rivalidades ===== */
const placarD=(d,cl="")=>`<strong class="${cl}"><span class="${cor(d.va-d.vb)}">${d.va}</span><i>×</i><span class="${cor(d.vb-d.va)}">${d.vb}</span></strong>`;
const juntos=d=>`${pl(d.n,"noite","noites")} juntos${d.e?`, ${pl(d.e,"empate","empates")}`:""}`;
function noitesDe(d,ir){
  const A_=esc(nome(d.a)),B_=esc(nome(d.b));
  return `<div class="noites"><p class="soma-d"><span>${A_} ${valor(d.ta)}</span><span>${B_} ${valor(d.tb)}</span><span>Diferença ${valor(cent(d.ta-d.tb))}</span></p><table><thead><tr><th scope="col">Dia</th><th scope="col">${A_}</th><th scope="col">${B_}</th><th scope="col">Levou</th></tr></thead><tbody>${[...d.L].reverse().map(x=>`<tr><td><a href="#jogo-${x.s.id}">${dm(x.s.date)}</a></td><td class="${cor(x.a)}">${centavos(x.a)}</td><td class="${cor(x.b)}">${centavos(x.b)}</td><td>${x.a>x.b?A_:x.b>x.a?B_:"empate"}</td></tr>`).join("")}</tbody></table>${ir?`<a class="elo" href="#perfil-${d.b}">Ver perfil de ${B_}</a>`:""}</div>`;
}
const barraVD=d=>`<span class="vd" aria-hidden="true">${[["g",d.va],["e",d.e],["p",d.vb]].filter(x=>x[1]).map(([c,n])=>`<i class="${c}" style="flex:${n}"></i>`).join("")}</span>`;
function secaoRivais(id){
  const R=rivais(id),T=R.filter(d=>d.n>=3),eu=esc(nome(id));if(!R.length)return`<p class="nota">As rivalidades aparecem quando ${eu} jogar com alguém do ranking.</p>`;
  const s=d=>d.va-d.vb,pega=f=>[...T].sort(f)[0],rival=pega((x,y)=>(y.n-2*Math.abs(s(y)))-(x.n-2*Math.abs(s(x)))||y.n-x.n),fr=pega((x,y)=>s(y)-s(x)||y.n-x.n),ca=pega((x,y)=>s(x)-s(y)||y.n-x.n);
  const lado=i=>`<span>${quem(i,72)}${esc(nome(i))}</span>`,b=rival&&esc(nome(rival.b));
  const ficha=(t,d,ok,nada)=>ok?`<a class="peca" href="#perfil-${d.b}"><small>${t}</small>${rosto(d.b,54)}<b>${esc(nome(d.b))}</b><small>${d.va} × ${d.vb} em ${d.n} noites</small></a>`:`<span class="peca nada"><small>${t}</small><b>Ninguém</b><small>${nada}</small></span>`;
  return `${rival?`<h3>Maior rival</h3><div class="placa face">${lado(id)}<div>${placarD(rival)}<small>${juntos(rival)}</small></div>${lado(rival.b)}
      <p class="nota">${s(rival)?`${s(rival)>0?eu:b} está na frente por ${Math.abs(s(rival))}.`:"Tudo igual entre os dois."} Nessas noites, ${eu} fez ${valor(rival.ta)} e ${b} fez ${valor(rival.tb)}.</p></div>
    <div class="fc">${ficha("Freguês",fr,s(fr)>0,"não ganha de ninguém no confronto")}${ficha("Carrasco",ca,s(ca)<0,"não perde pra ninguém no confronto")}</div>`:""}
    <h3>Contra cada um</h3>${corta(R,6,"todosR").map(d=>`<details class="riv" ${S.abre["d"+d.b]?"open":""} data-k="d${d.b}"><summary class="vl">${rosto(d.b,42)}<span class="txt"><b>${esc(nome(d.b))}</b><small>${pl(d.n,"noite","noites")}${d.e?`, ${pl(d.e,"empate","empates")}`:""}</small></span>${barraVD(d)}<span class="pl"><span class="mais">${d.va}</span>–<span class="menos">${d.vb}</span></span></summary>${noitesDe(d,true)}</details>`).join("")}${R.length>6?`<button class="elo" data-f="abre" data-k="todosR">${S.abre.todosR?"Mostrar menos":`Ver os ${R.length} adversários`}</button>`:""}
    <p class="nota">Em cada noite, leva quem terminou com o resultado melhor, mesmo que os dois tenham perdido. Toque num nome pra ver noite a noite.</p>`;
}

/* ===== perfil ===== */
const FACES=["A","K","Q","J","10","9","8","7","6","5","4","3","2"];
V.perfil=id=>{
  if(!S.pronto)return ESPERA();
  if(!S.gente.has(id))return NAO_ACHEI();
  const J=semanais(),meus=J.map(s=>({s,e:deles(s,id)})).filter(x=>x.e),conv=convidado(id),F=ordem().filter(s=>fora(s)&&deles(s,id)).reverse(),n=meus.length;
  const k=temporadas().find(k=>ranking(k).linhas.length),achou=R=>R.findIndex(p=>p.id===id)+1,pg=achou(ranking(null).linhas),pt=k?achou(ranking(k).linhas):0;
  const R=meus.map(x=>res(x.e)),total=cent(R.reduce((a,b)=>a+b,0)),v=R.filter(r=>r>0).length,d=R.filter(r=>r<0).length,P=corridas(J)[id],ag=P&&P.agora,rec=t=>P?Math.max(0,...P.C.filter(c=>c.t===t).map(tam)):0;
  const metal=!conv&&pt&&pt<4&&(ranking(k).linhas[pt-1].total>0||pt>1)?METAL[pt-1]:"marfim",face=conv?"":FACES[(pt||pg)-1]||(pt||pg?"2":"");
  const lug=conv?["Convidado"]:[pg&&`${pg}º no geral`,pt&&`${pt}º em ${nomeTri(k)}`].filter(Boolean);
  const topo_=`<div class="cartao"><div class="carta ${metal} ${corNaipe(id)}"><span class="fundo" aria-hidden="true">${naipe(naipeDe(id))}</span>${carta(id,face,
    `<h1 tabindex="-1">${esc(nome(id))}${ag&&ag.t>0?quente(tam(ag)):""}${pessoa(id).inteiro!==nome(id)?`<small>${esc(pessoa(id).inteiro.replace(nome(id),"").trim())}</small>`:""}</h1>${lug.length?`<span class="lugares">${lug.map(t=>`<span>${t}</span>`).join("")}</span>`:n?`<span class="lugares"><span>${n} de ${MIN} jogos pro ranking</span></span>`:""}${n?valor(total):""}`,pt===1&&metal!=="marfim")}</div></div>`;
  const foraJ=F.length?`<section class="painel"><h2>Fora da mesa semanal</h2><ul class="linhas">${corta(F,3,"fora").map(s=>noiteDele(s,id)).join("")}</ul>${maisBt(F,3,"fora")}<p class="nota">Não contam no ranking.</p></section>`:"";
  if(!n)return tela(`${topo_}<p class="nota" style="text-align:center;margin-top:20px">${esc(nome(id))} ainda não jogou na mesa semanal.</p>${foraJ}`,"estreita");
  const B=meus.map(x=>buyins(x.e,x.s)),nb=B.reduce((a,b)=>a+b,0),inv=meus.reduce((t,x,i)=>t+B[i]*vale(x.s),0),rcp=nb-n,ord=[...meus].sort((a,b)=>res(b.e)-res(a.e)),me=ord[0],pi=ord.at(-1),pc=Math.round(total/inv*100);
  const t=(tt,val,sub,href="",cl="")=>`<${href?`a href="${href}"`:"div"} class="tile peca ${cl}"><small>${tt}</small><strong>${val}</strong><small>${sub}</small></${href?"a":"div"}>`,C=conv?[]:conquistas(id),oks=C.filter(q=>q.ok);
  const seg=(k,tt,i)=>`<button data-f="ir" data-a="${k}">${ico(i)}${tt}</button>`;
  return tela(`${topo_}
    ${conv?"":`<nav class="sub" aria-label="Partes do perfil">${seg("p-num","Números","resumo")}${seg("p-riv","Rivais","versus")}${seg("p-con","Conquistas","medalha")}${seg("p-noi","Noites","noites")}</nav>`}
    <div class="duo"><div>
    <section class="painel" id="p-num"><h2>Números</h2><div class="tiles">
      ${t("Jogos",n,`<span class="mais">${v}V</span> <span class="menos">${d}D</span>${n-v-d?` ${n-v-d}E`:""}`)}${t("No lucro",Math.round(v/n*100)+"%",`média de ${valor(cent(total/n))}`)}
      ${t("Sequência atual",ag?`<span class="${cor(ag.t)}">${pl(tam(ag),"noite","noites")}</span>`:"Zerada",`${ag?ag.t>0?"no lucro. ":"no prejuízo. ":""}Recorde: <span class="nb">${rec(1)}V e ${rec(-1)}D</span>`)}${t("Retorno",`<span class="${cor(pc)}">${sinal(pc)}${Math.abs(pc)}%</span>`,`sobre R$ ${inteiro(inv)} em buy-ins`)}
      ${t("Buy-ins",nb,`${inteiro(nb/n)} por jogo, ${pl(rcp,"recompra","recompras")}`)}${conv?"":t("Presença",Math.round(n/J.length*100)+"%",`${n} de ${J.length} noites`)}
      ${t("Melhor noite",valor(res(me.e)),dm(me.s.date),"#jogo-"+me.s.id)}${n>1?t("Pior noite",valor(res(pi.e)),dm(pi.s.date),"#jogo-"+pi.s.id):""}</div></section>
    ${conv?"":`<section class="painel" id="p-riv"><h2>Rivalidades</h2>${secaoRivais(id)}</section>`}</div><div>
    ${conv?"":`<section class="painel" id="p-con"><div class="cab"><h2>Conquistas</h2><span class="etq">${oks.length} de ${C.length}</span></div><ul class="colecao">${[...oks,...C.filter(q=>!q.ok).sort((a,b)=>b.p-a.p)].map(cq).join("")}</ul></section>`}
    <section class="painel" id="p-noi"><h2>Noite a noite</h2>${n>1?`<p class="leitura" id="leitura" aria-live="polite"></p><div class="grafico" id="barras"></div>`:""}
      <ul class="linhas" style="margin-top:14px">${corta([...meus].reverse(),6,"hist").map(x=>noiteDele(x.s,id)).join("")}</ul>${maisBt(meus,6,"hist")}</section>${foraJ}</div></div>`);
};
function noiteDele(s,id){const L=placar(s),e=deles(s,id),p=L.indexOf(e)+1,b=buyins(e,s);return `<li><a class="linha peca" href="#jogo-${s.id}"><span class="dia">${diaSem(s)}<b>${s.date?data(s.date).getDate():"?"}</b></span><span class="txt"><b>${p}º de ${L.length}</b><small>${s.date?maiusc(MES[+s.date.slice(5,7)-1]):""}, ${pl(b,"buy-in","buy-ins")}</small></span>${valor(res(e))}</a></li>`}
const corta=(l,n,k)=>S.abre[k]?l:l.slice(0,n);
const maisBt=(l,n,k)=>l.length>n?`<button class="elo" data-f="abre" data-k="${k}">${S.abre[k]?"Mostrar menos":`Ver as ${l.length} noites`}</button>`:"";
A.abre=b=>{S.abre[b.dataset.k]=!S.abre[b.dataset.k];desenha()};
A.ir=b=>{const a=$("#"+b.dataset.a);if(a)a.scrollIntoView({behavior:calmo()?"auto":"smooth",block:"start"})};
DEPOIS.perfil=(novo,id)=>{
  $$(".riv").forEach(d=>d.ontoggle=()=>S.abre[d.dataset.k]=d.open);barras(id);
  const f=$(".cartao .foto");if(f&&FOTOS[id]){f.setAttribute("role","button");f.tabIndex=0;f.setAttribute("aria-label",`Ampliar foto de ${nome(id)}`);f.onclick=()=>{const l=$("#luz");l.innerHTML=`<img alt="${esc(nome(id))}" src="fotos/${FOTOS[id]}.jpg"><div><button class="bt pq" id="ff">Fechar</button></div>`;$("#ff").onclick=()=>l.close();l.showModal()};f.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f.onclick()}}}
  marcaParte();
};
/* a parte do perfil que está na tela acende na barrinha */
function marcaParte(){
  const B=$$(".sub [data-a]");if(!B.length)return;const y=innerHeight*.38;let on=B[0];
  const L=B.map(b=>({b,t:$("#"+b.dataset.a).getBoundingClientRect().top})).sort((a,b)=>a.t-b.t);L.forEach(x=>{if(x.t<y)on=x.b});if(L.every(x=>x.t>=y))on=null;
  B.forEach(b=>b===on?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current"));
}
addEventListener("scroll",marcaParte,{passive:true});
/* barras: cada noite. linha: o saldo somado. A mesma régua pros dois */
function barras(id){
  const el=$("#barras");if(!el)return;const M=semanais().map(s=>({s,e:deles(s,id)})).filter(x=>x.e),n=M.length,W=el.clientWidth,H=180,T=12,B=24,r=M.map(x=>res(x.e));let t=0;const ac=r.map(x=>t=cent(t+x));
  const mn=Math.min(0,...r,...ac),mx=Math.max(0,...r,...ac),y=v=>T+(mx-v)*(H-T-B)/(mx-mn||1),w=W/n,x=i=>w*(i+.5),lb=Math.min(26,w*.6),salto=Math.ceil(36/w);
  el.innerHTML=`<svg class="g barrado" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Resultado de cada noite e saldo somado de ${esc(nome(id))}"><rect id="col" y="0" width="${w.toFixed(1)}" height="${H-B+4}" rx="6" class="col"/>
    ${r.map((v,i)=>v?`<rect x="${(x(i)-lb/2).toFixed(1)}" y="${y(Math.max(0,v)).toFixed(1)}" width="${lb.toFixed(1)}" height="${Math.max(2,Math.abs(y(0)-y(v))).toFixed(1)}" rx="3" class="${v>0?"bg":"bp"}"/>`:"").join("")}
    <line class="zero-l" x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}"/><polyline style="--c0:${tom(id)}" points="${ac.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}" stroke-width="2.8"/>${ac.map((v,i)=>`<circle class="pt" style="--c0:${tom(id)}" cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4"/>`).join("")}
    ${M.map((m,i)=>(n-1-i)%salto?"":`<text x="${Math.min(W-17,Math.max(17,x(i))).toFixed(1)}" y="${H-5}" text-anchor="middle">${dm(m.s.date)}</text>`).join("")}</svg>`;
  const ler=i=>{i=Math.max(0,Math.min(n-1,i));$("#col").setAttribute("x",(i*w).toFixed(1));$("#leitura").innerHTML=`<b>${dm(M[i].s.date)}</b> ${valor(r[i])} na noite, saldo de ${valor(ac[i])}`},g=$("svg",el);
  g.onpointerdown=g.onpointermove=e=>{if(e.type==="pointerdown"||e.buttons||e.pointerType==="mouse")ler(Math.floor((e.clientX-g.getBoundingClientRect().left)/w))};ler(n-1);
}

/* ===== estatísticas ===== */
const SUB=[["resumo","Resumo","resumo"],["grafico","Gráfico","linha"],["presenca","Presença","agenda"],["recordes","Recordes","trofeu"],["conquistas","Conquistas","medalha"]],EST={};
V.estatisticas=id=>{
  if(!S.pronto)return ESPERA();
  if(!semanais().length)return espera_("Estatísticas","Os números aparecem depois da primeira noite.");
  const a=EST[id]?id:"resumo";
  return tela(`<h1 class="so-leitor" tabindex="-1">Estatísticas</h1><nav class="sub" aria-label="Estatísticas">${SUB.map(([k,t,i])=>`<a href="#estatisticas-${k}" data-f="aba" ${k===a?'aria-current="page"':""}>${ico(i)}${t}</a>`).join("")}</nav>${EST[a]()}`);
};
A.aba=(b,e)=>{e.preventDefault();S.troca=true;vai(b.getAttribute("href"),true);const a=$(".sub [aria-current]");if(a)a.focus({preventScroll:true})};
const escopo=()=>S.escopo==="geral"?null:temporadas()[0]||null;
const alterna=(op,atual,f,rotulo)=>`<div class="alterna" role="group" aria-label="${rotulo}">${op.map(([k,t])=>`<button data-f="${f}" data-k="${k}" aria-pressed="${k===atual}">${t}</button>`).join("")}</div>`;
const porEscopo=()=>alterna([["temp","Temporada"],["geral","Geral"]],S.escopo,"escopo","Período");
A.escopo=b=>{S.escopo=b.dataset.k;S.corte=null;desenha()};

EST.resumo=()=>{
  const k=escopo(),B=balanco(k),n=B.jogos.length,todos=B.jogos.reduce((t,s)=>t+s.entries.length,0),q=id=>`<span class="quem">${rosto(id,34)}${esc(nome(id))}</span>`,j=s=>"#jogo-"+s.id,pf=id=>"#perfil-"+id;
  const c=(cl,t,id,val,sub,href)=>`<a class="tile peca ${cl}" href="${href}"><small>${t}</small>${id?q(id):""}<strong>${val}</strong><small>${sub}</small></a>`,L=B.linhas,P=corridas(semanais()),ag=t=>Object.entries(P).filter(([id,p])=>p.agora&&p.agora.t===t).map(([id,p])=>[id,tam(p.agora)]).sort((a,b)=>b[1]-a[1])[0],hot=ag(1),cold=ag(-1),inv=[...L,...B.espera].filter(p=>p.n>1&&!p.d).sort((a,b)=>b.n-a.n)[0];
  const F=[L[0]&&[COROA,`<b>${esc(nome(L[0].id))}</b> ${k&&encerrada(k)?"venceu a temporada":k?"lidera a temporada":"lidera no geral"} com ${valor(cent(L[0].total))}${L[1]?`, ${reais(L[0].total-L[1].total)} à frente de <b>${esc(nome(L[1].id))}</b>`:""}.`],
    inv&&[`<span class="fogo gelo">${ico("ok")}</span>`,`<b>${esc(nome(inv.id))}</b> ainda não saiu no prejuízo em ${inv.n} noites.`],
    hot&&hot[1]>1&&[`<span class="fogo">${FOGO}</span>`,`<b>${esc(nome(hot[0]))}</b> está há ${hot[1]} noites seguidas no lucro.`],cold&&cold[1]>1&&[`<span class="fogo gelo">${GELO}</span>`,`<b>${esc(nome(cold[0]))}</b> perdeu as últimas ${cold[1]} noites. Tá devendo uma virada.`],
    [fichaCq({k:"dez",ok:true}),`Em média, cada jogador compra <b>${inteiro(B.nb/B.lugares)}</b> buy-ins por noite.`]].filter(Boolean);
  return `<section class="painel"><div class="cab"><h2>Resumo</h2>${porEscopo()}</div>
      <div class="placa"><div class="grandao">R$ ${inteiro(B.grana)}</div><p class="nota">já rodaram na mesa ${k?`em ${nomeTri(k)}`:"desde o começo"}</p><div class="infos"><span><b>${n}</b> noites</span><span><b>${B.nb}</b> buy-ins</span><span><b>${inteiro(todos/n)}</b> por noite</span></div></div>
      <div class="tiles q" style="margin-top:12px">${B.melhor.v>0?c("g","Maior vitória",B.melhor.id,valor(B.melhor.v),`em ${dm(B.melhor.s.date)}`,j(B.melhor.s)):""}${B.pior.v<0?c("p","Maior derrota",B.pior.id,valor(B.pior.v),`em ${dm(B.pior.s.date)}`,j(B.pior.s)):""}
        ${c(B.alta[1]<0?"p":"g","Em alta",B.alta[0],valor(B.alta[1]),`nos últimos ${B.ultimos} jogos`,pf(B.alta[0]))}${B.regular?c("g","Mais regular",B.regular.id,Math.round(B.regular.v/B.regular.n*100)+"%",`lucro em ${B.regular.v} de ${B.regular.n}`,pf(B.regular.id)):""}
        ${c("o","Mais presente",B.presente[0],pl(B.presente[1],"noite","noites"),`de ${n}`,pf(B.presente[0]))}${c("o","Mais buy-ins",B.compra[0],B.compra[1]+" buy-ins",`R$ ${inteiro(B.inv[B.compra[0]])} investidos`,pf(B.compra[0]))}
        ${c("o","Maior mesa","","R$ "+inteiro(B.noite.b*vale(B.noite.s)),`${B.noite.b} buy-ins, ${B.noite.n} jogadores em ${dm(B.noite.s.date)}`,j(B.noite.s))}${B.rec&&B.rec.b>1?c("o","Mais recompras numa noite",B.rec.id,B.rec.b+" buy-ins",`em ${dm(B.rec.s.date)}`,j(B.rec.s)):""}</div></section>
    <section class="painel"><h2>Curiosidades</h2><ul class="linhas duo-l">${F.map(([i,t])=>`<li class="curio peca">${i}<span>${t}</span></li>`).join("")}</ul></section>`;
};

/* gráfico: o saldo de cada um depois de cada noite */
const serie=(id,J)=>{let t=0;return[0,...J.map(s=>{const e=deles(s,id);return t=cent(t+(e?res(e):0))})]};
const comEscopo=()=>temporadas().length>1;
EST.grafico=()=>{
  const k=escopo(),{lista,jogos}=numeros(k?s=>s.date&&tri(s.date)===k:null),P=lista.filter(p=>p.n).sort((a,b)=>b.total-a.total),conv=jogos.some(s=>s.entries.some(e=>convidado(e.playerId)));
  const cel=v=>v==null?`<td class="vazio">·</td>`:`<td class="${cor(v)}">${curto(cent(v))}</td>`,outros=s=>{const l=s.entries.filter(e=>convidado(e.playerId));return l.length?l.reduce((t,e)=>t+res(e),0):null};
  return `<section class="painel"><h2>Saldo acumulado</h2><div class="botoes">${alterna([["linhas","Todos juntos"],["cada","Um por um"]],S.modo,"modo","Jeito de ver")}${comEscopo()?porEscopo():""}</div>
      ${S.modo==="cada"?`<div class="multi" id="multi"></div><p class="nota">Todos na mesma régua, começando do zero. Toque em alguém pra abrir o perfil.</p>`:`<div class="grafico" id="graf"></div><div id="lista-n"></div><p class="nota">Arraste no gráfico pra voltar no tempo. Toque num nome pra destacar a linha.</p>`}</section>
    <section class="painel"><h2>Tabela completa</h2><p class="nota" style="margin-bottom:12px">Resultado de cada noite, em reais. O ponto é quem não jogou.</p><div class="rola" tabindex="0" role="region" aria-label="Tabela de resultados"><table class="tabela"><thead><tr><th scope="col">Noite</th>${P.map(p=>`<th scope="col">${rosto(p.id,32)}${esc(nome(p.id))}</th>`).join("")}${conv?`<th scope="col">Convidados</th>`:""}</tr></thead><tbody>
      <tr class="soma"><th scope="row">Total</th>${P.map(p=>cel(p.total)).join("")}${conv?cel(jogos.reduce((t,s)=>t+(outros(s)||0),0)):""}</tr>
      ${[...jogos].reverse().map(s=>`<tr><th scope="row"><a href="#jogo-${s.id}">${dm(s.date)}</a></th>${P.map(p=>{const e=deles(s,p.id);return cel(e?res(e):null)}).join("")}${conv?cel(outros(s)):""}</tr>`).join("")}</tbody></table></div></section>`;
};
A.modo=b=>{S.modo=b.dataset.k;desenha()};
A.foca=b=>{S.foco=S.foco===b.dataset.id?null:b.dataset.id;grafico()};
function grafico(){
  if($("#multi"))return umPorUm();
  const el=$("#graf");if(!el)return;const k=escopo(),{lista,jogos:J}=numeros(k?s=>s.date&&tri(s.date)===k:null),n=J.length,jogou=lista.filter(p=>p.n),freq=jogou.filter(p=>p.n>=MIN),P=freq.length>1?freq:jogou,W=el.clientWidth,FT=26,D=56,E=36,T=16,B=24,H=Math.max(W<560?320:380,P.length*(FT+1)+T+B);
  const L=P.map(p=>({id:p.id,v:serie(p.id,J)})),tudo=L.flatMap(l=>l.v);let mn=Math.min(0,...tudo),mx=Math.max(0,...tudo);const f=(mx-mn)*.04||10;mn-=f;mx+=f;
  const x=i=>E+i*(W-E-D)/n,y=v=>T+(mx-v)*(H-T-B)/(mx-mn),passo=[50,100,200,250,500,1000,2000,5000].find(p=>(mx-mn)/p<=6)||10000,marcas=[];for(let t=Math.ceil(mn/passo)*passo;t<=mx;t+=passo)marcas.push(t);
  let ult="",onde_=-99;const meses=J.map((s,i)=>{const m=(s.date||"").slice(5,7),X=x(i+1);if(!m||m===ult)return"";ult=m;if(X-onde_<27)return"";onde_=X;return `<text x="${Math.min(x(i+1),W-D-10).toFixed(1)}" y="${H-5}" text-anchor="middle">${MES[+m-1].slice(0,3)}</text>`}).join("");
  /* as fotos na ponta das linhas, afastadas pra não se cobrirem */
  const pts=[...L].sort((a,b)=>b.v[n]-a.v[n]).map(l=>({id:l.id,y0:y(l.v[n]),y:y(l.v[n])}));for(let r=0;r<60;r++)for(let i=1;i<pts.length;i++){const d=FT+1-(pts[i].y-pts[i-1].y);if(d>0){pts[i-1].y-=d/2;pts[i].y+=d/2}}
  const sobe=Math.max(0,FT/2+1-pts[0].y),desce=Math.max(0,pts.at(-1).y-(H-FT/2-1));pts.forEach(p=>p.y+=sobe-desce);for(let i=1;i<pts.length;i++)if(pts[i].y-pts[i-1].y<FT)pts[i].y=pts[i-1].y+FT;
  const foco=S.foco&&L.some(l=>l.id===S.foco)?S.foco:null,ap=id=>foco&&foco!==id?' style="opacity:.16"':"",ordemL=[...L].sort((a,b)=>(a.id===foco)-(b.id===foco));
  el.innerHTML=`<svg class="g" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Saldo de cada jogador depois de cada noite">
    ${marcas.map(t=>`<line class="${t?"grade-l":"zero-l"}" x1="${E}" x2="${W-D}" y1="${y(t)}" y2="${y(t)}"/><text x="${E-7}" y="${y(t)+4}" text-anchor="end">${t?(t>0?"+":"−")+Math.abs(t):"0"}</text>`).join("")}${meses}<line class="mira" id="mira" y1="${T-6}" y2="${H-B}"/>
    ${ordemL.map(l=>{const p=pts.find(q=>q.id===l.id);return `<g${ap(l.id)}><polyline style="--c0:${tom(l.id)}" stroke-width="${foco===l.id?4:2.4}" points="${l.v.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}"/><polyline class="lig" style="--c0:${tom(l.id)}" stroke-width="1.3" stroke-opacity=".6" points="${x(n).toFixed(1)},${p.y0.toFixed(1)} ${W-D+16},${p.y.toFixed(1)} ${W-FT-4},${p.y.toFixed(1)}"/>${J.map((s,i)=>deles(s,l.id)&&((W-E-D)/n>=11||foco===l.id&&(W-E-D)/n>=7)?`<circle class="pt" style="--c0:${tom(l.id)}" cx="${x(i+1).toFixed(1)}" cy="${y(l.v[i+1]).toFixed(1)}" r="${foco===l.id?4.5:3}"/>`:"").join("")}</g>`}).join("")}</svg>
    ${pts.map(p=>`<button class="ponta" data-f="foca" data-id="${p.id}" aria-label="Destacar ${esc(nome(p.id))}" style="top:${(p.y-FT/2).toFixed(1)}px${foco&&foco!==p.id?";opacity:.35":""}">${rosto(p.id,FT-4)}</button>`).join("")}`;
  const mostra=i=>{i=Math.max(0,Math.min(n,i));S.corte=i===n?null:i;const s=J[i-1];["x1","x2"].forEach(a=>$("#mira").setAttribute(a,x(i)));
    $("#lista-n").innerHTML=`<h3>${s?`Depois da noite de ${dm(s.date)}`:"Antes da primeira noite"}</h3><div class="lista-n">${L.map(l=>({id:l.id,v:l.v[i]})).sort((a,b)=>b.v-a.v).map((p,j)=>{const e=s&&deles(s,p.id);return `<button data-f="foca" data-id="${p.id}" aria-pressed="${foco===p.id}"><span class="pos">${j+1}</span>${rosto(p.id,28)}<span class="txt"><b>${esc(nome(p.id))}</b><small>${e?`${curto(res(e))} na noite`:s?"não jogou":"&nbsp;"}</small></span>${valor(p.v)}</button>`}).join("")}</div>`};
  const g=$("svg",el),onde=e=>Math.round((e.clientX-g.getBoundingClientRect().left-E)/((W-E-D)/n));
  g.onpointerdown=g.onpointermove=e=>{if(e.type==="pointerdown"||e.buttons||e.pointerType==="mouse"){const i=onde(e);if(i<=n)mostra(i)}};mostra(S.corte==null?n:S.corte);
}
function umPorUm(){
  const el=$("#multi"),k=escopo(),{lista,jogos:J}=numeros(k?s=>s.date&&tri(s.date)===k:null),P=lista.filter(p=>p.n).sort((a,b)=>b.total-a.total),L=P.map(p=>({p,v:serie(p.id,J)})),t=L.flatMap(l=>l.v),mn=Math.min(0,...t),mx=Math.max(0,...t),n=J.length,W=150,H=72,x=i=>3+i*(W-6)/n,y=v=>4+(mx-v)*(H-8)/(mx-mn||1);
  el.innerHTML=L.map(({p,v})=>`<a class="peca grafico" href="#perfil-${p.id}"><header>${rosto(p.id,32)}<span><b>${esc(nome(p.id))}</b>${valor(cent(p.total))}</span></header><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><line class="zero-l" x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" vector-effect="non-scaling-stroke"/><polyline style="--c0:${tom(p.id)}" stroke-width="2.8" vector-effect="non-scaling-stroke" points="${v.map((q,i)=>`${x(i).toFixed(1)},${y(q).toFixed(1)}`).join(" ")}"/></svg></a>`).join("");
}
let largura=innerWidth;addEventListener("resize",()=>{if(innerWidth!==largura){largura=innerWidth;grafico();barras(rota().id)}});

/* presença: quanto cada um aparece e em que noites */
EST.presenca=()=>{
  const k=escopo(),{lista,jogos:J}=numeros(k?s=>s.date&&tri(s.date)===k:null),n=J.length,P=lista.filter(p=>p.n).map(p=>{const v=J.map(s=>!!deles(s,p.id));let sg=0;for(let i=n-1;i>=0&&v[i];i--)sg++;return{...p,v,sg,u:v.lastIndexOf(true)}}).sort((a,b)=>b.n-a.n||b.u-a.u),as=P.filter(p=>p.n===P[0].n),largo=n>14;
  return `<section class="painel"><div class="cab"><h2>Presença</h2>${porEscopo()}</div>
      <div class="tiles tres"><div class="tile peca"><small>Noites</small><strong>${n}</strong></div><div class="tile peca"><small>Por noite</small><strong>${inteiro(J.reduce((t,s)=>t+s.entries.length,0)/n)}</strong><small>jogadores</small></div><a class="tile peca" href="#perfil-${as[0].id}"><small>${as.length>1?"Mais assíduos":"Mais assíduo"}</small><strong>${as.slice(0,2).map(p=>esc(nome(p.id))).join(" e ")}</strong><small>${as.length>2?`e mais ${as.length-2}, `:""}${as[0].n} de ${n}</small></a></div>
      <div class="freq" style="margin-top:20px">${P.map(p=>`<a href="#perfil-${p.id}">${rosto(p.id,40)}<b>${esc(nome(p.id))}<small>${p.n} de ${n}${p.sg>1?`, ${p.sg} seguidas`:""}</small></b><span class="pc">${Math.round(p.n/n*100)}%</span><span class="tr"><i style="width:${p.n/n*100}%"></i></span></a>`).join("")}</div>
      <p class="nota">Seguidas são as noites em sequência na mesa, até a mais recente.</p></section>
    <section class="painel"><h2>Presença por jogo</h2><div class="${largo?"rola-x":""}" id="rola-p"><table class="presenca${largo?" larga":""}" style="--n:${n}"><thead><tr><th scope="col"><span class="so-leitor">Jogador</span></th>${J.map(s=>`<th scope="col"><a href="#jogo-${s.id}">${dm(s.date)}</a></th>`).join("")}</tr></thead>
      <tbody>${P.map(p=>`<tr><th scope="row"><a href="#perfil-${p.id}">${rosto(p.id,26)}${esc(nome(p.id))}</a></th>${p.v.map(v=>`<td>${v?`<i class="s" style="--anel:${tom(p.id)}"><span class="so-leitor">jogou</span></i>`:"<i></i>"}</td>`).join("")}</tr>`).join("")}</tbody>
      <tfoot><tr><th scope="row">Na mesa</th>${J.map(s=>`<td>${s.entries.length}</td>`).join("")}</tr></tfoot></table></div><p class="nota">Cada coluna é uma noite. Bolinha cheia é quem jogou. Toque numa data pra ver a mesa.${J.some(s=>s.entries.some(e=>convidado(e.playerId)))?" O total conta os convidados.":""}</p></section>`;
};

/* recordes, sequências e duplas */
EST.recordes=()=>{
  const J=semanais(),E=J.flatMap(s=>fixos(s).map(e=>({s,id:e.playerId,r:res(e)}))),u=J.at(-1),nv=s=>s===u?` <span class="novo">novo</span>`:"",P=corridas(J);
  const bloco=(t,L,cl)=>L.length?`<h3>${t}</h3><a class="rec1 ${cl}" href="#jogo-${L[0].s.id}">${rosto(L[0].id,56)}<span class="txt"><b>${esc(nome(L[0].id))}</b><small>${dm(L[0].s.date)}${nv(L[0].s)}</small></span>${valor(L[0].r)}</a>${L.slice(1).map((x,i)=>`<a class="rec2" href="#jogo-${x.s.id}"><span class="medalha ${["m2","m3"][i]}">${i+2}</span>${rosto(x.id,32)}<b>${esc(nome(x.id))}<small>${dm(x.s.date)}${nv(x.s)}</small></b>${valor(x.r)}</a>`).join("")}`:"";
  const sq=(t,tipo,agora)=>{const m=maiorCorrida(P,tipo,agora);return `<button class="${tipo>0?"":"p"}" data-f="corrida" data-t="${tipo}" data-a="${agora?1:""}" ${m.n?"":"disabled"}><small>${t}</small><strong>${m.n}${m.n>1?`<i class="fogo${tipo>0?"":" gelo"}">${tipo>0?FOGO:GELO}</i>`:""}</strong><span>${m.l.length===1?`${rosto(m.l[0].id,28)}${esc(nome(m.l[0].id))}`:m.l.length?`${pilha(m.l.map(x=>x.id),28,3)}`:"Ninguém"}</span></button>`};
  const vezes=(t,sin,cl)=>{const c={};J.forEach(s=>daNoite(s,sin).forEach(id=>c[id]=(c[id]||0)+1));const L=Object.entries(c).sort((a,b)=>b[1]-a[1]||(P[a[0]].L.length-P[b[0]].L.length)).slice(0,3),jg=id=>pl(P[id].L.length,"jogo","jogos");if(!L.length)return"";
    return `<h3>${t}</h3><button class="rec1 ${cl}" data-f="topoDa" data-id="${L[0][0]}" data-t="${sin}">${rosto(L[0][0],56)}<span class="txt"><b>${esc(nome(L[0][0]))}</b><small>em ${jg(L[0][0])}</small></span><span class="num ${cor(sin)}">${L[0][1]}×</span></button>${L.slice(1).map(([id,v])=>`<button class="rec2" data-f="topoDa" data-id="${id}" data-t="${sin}"><span class="pos">${L.findIndex(x=>x[1]===v)+1}º</span>${rosto(id,32)}<b>${esc(nome(id))}<small>em ${jg(id)}</small></b><span class="num ${cor(sin)}">${v}×</span></button>`).join("")}`};
  const D=duplas().slice(0,8);
  return `<div class="duo"><section class="painel"><h2>Recordes de uma noite</h2>${bloco("Maiores vitórias",E.filter(x=>x.r>0).sort((a,b)=>b.r-a.r).slice(0,3),"")}${bloco("Maiores derrotas",E.filter(x=>x.r<0).sort((a,b)=>a.r-b.r).slice(0,3),"p")}</section>
    <section class="painel"><h2>Sequências</h2><div class="seqs" style="margin-top:0">${sq("Maior sequência de vitórias",1)}${sq("Maior sequência de derrotas",-1)}${sq("Vitórias seguidas agora",1,true)}${sq("Derrotas seguidas agora",-1,true)}</div>
      ${vezes("Mais vezes o maior ganhador da noite",1,"")}${vezes("Mais vezes o maior perdedor da noite",-1,"p")}<p class="nota">Toque pra ver jogo a jogo. Faltar não quebra a sequência, empatar quebra.</p></section></div>
    ${D.length?`<section class="painel"><h2>Rivalidades</h2><div class="duo-l">${D.map(d=>`<details class="riv" data-k="${d.a}|${d.b}" ${S.abre[d.a+"|"+d.b]?"open":""}><summary class="vs"><span>${rosto(d.a,42)}${esc(nome(d.a))}</span>${placarD(d).replace("</strong>",`<small>${pl(d.n,"noite","noites")}${d.e?`, ${pl(d.e,"empate","empates")}`:""}</small></strong>`)}<span>${rosto(d.b,42)}${esc(nome(d.b))}</span></summary>${noitesDe(d)}</details>`).join("")}</div><p class="nota">As duplas que mais jogaram juntas. Em cada noite, leva quem terminou com o resultado melhor. Toque numa dupla pra ver noite a noite.</p></section>`:""}`;
};
A.corrida=b=>{
  const t=+b.dataset.t,agora=!!b.dataset.a,P=corridas(semanais()),m=maiorCorrida(P,t,agora);
  abreFolha(`${agora?"Sequência atual":"Maior sequência"} de ${t>0?"vitórias":"derrotas"}`,m.l.map(({id,c})=>{const L=P[id].L,g=L.slice(c.ini,c.fim+1);
    return `<div class="seq-d"><a class="rec2" href="#perfil-${id}">${rosto(id,50)}<b>${esc(nome(id))}<small style="display:block;margin:0">${dm(g[0].s.date)} até ${agora?"agora":dm(g.at(-1).s.date)}</small></b>${valor(cent(g.reduce((a,x)=>a+x.r,0)))}</a>
      <div class="todas" role="img" aria-label="${L.length} jogos, ${g.length} na sequência">${L.map((x,i)=>`<i class="${x.r>0?"g":x.r<0?"p":"e"}${i>=c.ini&&i<=c.fim?" on":""}"></i>`).join("")}</div>
      ${g.map((x,i)=>`<a class="rec2 fina" href="#jogo-${x.s.id}"><span class="pos">${i+1}</span><b>${porExtenso(x.s.date)}</b>${valor(x.r)}</a>`).join("")}
      ${agora?`<p class="nota">${t>0?`Se ganhar a próxima, vai pra ${tam(c)+1} seguidas.`:"Se ganhar a próxima, a sequência acaba."}</p>`:""}</div>`}).join("")+`<p class="nota">Cada quadradinho é um jogo da pessoa. O contorno dourado marca a sequência.</p>`);
};

A.topoDa=b=>{
  const{id,t}=b.dataset,G=semanais().filter(s=>daNoite(s,+t).includes(id)).reverse(),r=s=>res(deles(s,id));
  abreFolha(+t>0?"Maior ganhador da noite":"Maior perdedor da noite",`<a class="rec2" href="#perfil-${id}">${rosto(id,50)}<b>${esc(nome(id))}<small style="display:block;margin:0">${G.length} vezes</small></b>${valor(cent(G.reduce((a,s)=>a+r(s),0)))}</a>${G.map(s=>`<a class="rec2 fina" href="#jogo-${s.id}"><b>${porExtenso(s.date)}<small>${s.entries.length} jogadores</small></b>${valor(r(s))}</a>`).join("")}`);
};

/* conquistas de todo mundo e mãos premiadas */
EST.conquistas=()=>{
  const P=numeros().lista.filter(p=>p.n).map(p=>({id:p.id,C:conquistas(p.id)})).map(p=>({...p,q:p.C.filter(c=>c.ok).length})).sort((a,b)=>b.q-a.q),tot=P[0].C.length;
  const L=P[0].C.map(({k,t,d},i)=>({k,t,d,tem:P.filter(p=>p.C[i].ok).map(p=>({id:p.id,x:p.C[i].x}))})),H=maosRaras(ordem()).reverse(),G={};
  H.forEach(o=>{const g=G[o.id]||(G[o.id]={id:o.id,quadra:0,sf:0,royal:0,v:0});g[o.tipo]++;g.v=cent(g.v+o.premio)});const GL=Object.values(G).sort((a,b)=>b.royal*100+b.sf*10+b.quadra-(a.royal*100+a.sf*10+a.quadra)||b.v-a.v),z=v=>v||`<span class="zero">–</span>`;
  return `<div class="duo"><section class="painel"><h2>Quem tem mais</h2><div class="freq">${corta(P,5,"colec").map(p=>`<a href="#perfil-${p.id}">${rosto(p.id,40)}<b>${esc(nome(p.id))}</b><span class="pc">${p.q} de ${tot}</span><span class="tr"><i style="width:${p.q/tot*100}%"></i></span></a>`).join("")}</div>${P.length>5?`<button class="elo" data-f="abre" data-k="colec">${S.abre.colec?"Mostrar menos":`Ver os ${P.length} jogadores`}</button>`:""}</section>
    <section class="painel"><h2>Mãos premiadas</h2>${GL.length?`<table class="premios"><thead><tr><th></th><th scope="col">Quadra</th><th scope="col">Straight flush</th><th scope="col">Royal</th><th scope="col">Prêmio</th></tr></thead><tbody>${GL.map(g=>`<tr><td><a href="#perfil-${g.id}">${rosto(g.id,32)}${esc(nome(g.id))}</a></td><td>${z(g.quadra)}</td><td>${z(g.sf)}</td><td>${z(g.royal)}</td><td>${g.v?`<span class="mais">${curtoR(g.v)}</span>`:z()}</td></tr>`).join("")}</tbody></table>
      <h3>Histórico</h3>${H.map(o=>`<a class="rec2 fina" href="#jogo-${o.s.id}"><span class="quando">${dm(o.s.date)}</span>${rosto(o.id,28)}<b>${esc(nome(o.id))}<small>${MAO[o.tipo]}</small></b>${o.premio?`<span class="num mais">${curtoR(o.premio)}</span>`:`<small class="quando">antes da regra</small>`}</a>`).join("")}`:`<p class="nota">Nenhuma mão rara anotada ainda.</p>`}<p class="nota">Vem das mãos anotadas em cada jogo. O prêmio do art. 21 vale desde 02/12/2026.</p></section></div>
    <section class="painel"><h2>As ${tot} conquistas</h2><ul class="cqs duo-l">${L.map(q=>`<li><button class="linha peca${q.tem.length?"":" falta"}" data-f="conquista" data-k="${q.k}" ${q.tem.length?"":"disabled"}>${fichaCq({k:q.k,ok:q.tem.length})}<span class="txt"><b>${q.t}</b><small>${maiusc(q.d)}</small>${q.tem.length?`<span class="tem">${pilha(q.tem.map(x=>x.id),26,7)}</span>`:`<small class="ng">Ninguém ainda</small>`}</span></button></li>`).join("")}</ul></section>`;
};
A.conquista=b=>{
  const k=b.dataset.k,L=numeros().lista.filter(p=>p.n).map(p=>({id:p.id,q:conquistas(p.id).find(c=>c.k===k)})),tem=L.filter(x=>x.q.ok).sort((a,b)=>b.q.x-a.q.x),perto=L.filter(x=>!x.q.ok&&x.q.p>=.5).sort((a,b)=>b.q.p-a.q.p).slice(0,4),q=L[0].q;
  abreFolha(q.t,`<div class="cq grande">${fichaCq({k,ok:true})}<small>${maiusc(q.d)}</small></div><h3>${pl(tem.length,"pessoa tem","pessoas têm")}</h3>${tem.map(x=>`<a class="rec2" href="#perfil-${x.id}">${rosto(x.id,38)}<b>${esc(nome(x.id))}</b>${x.q.x?`<span class="num x">${x.q.x} vezes</span>`:""}</a>`).join("")}${perto.length?`<h3>Quase lá</h3>${perto.map(x=>`<a class="rec2" href="#perfil-${x.id}">${rosto(x.id,38)}<b>${esc(nome(x.id))}</b><small class="quando">${x.q.pt}</small></a>`).join("")}`:""}`);
};
DEPOIS.estatisticas=(novo,id)=>{
  grafico();$$(".riv").forEach(d=>d.ontoggle=()=>S.abre[d.dataset.k]=d.open);
  const r=$("#rola-p.rola-x");if(r)r.scrollLeft=r.scrollWidth;
};
/* folha que sobe de baixo com os detalhes */
function abreFolha(t,html){const d=$("#folha");d.innerHTML=`<section class="painel" tabindex="-1"><div class="cab"><h2>${t}</h2><button class="quadro" data-f="fecha" aria-label="Fechar">${ico("x")}</button></div>${html}</section>`;if(!d.open)d.showModal();const p=$(".painel",d);p.focus({preventScroll:true});p.scrollTop=0}
A.fecha=()=>$("#folha").close();

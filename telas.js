/* Poker Semanal, parte 2 de 4: cabeçalho, ranking, campeões, jogos, mesa e contas. */
const V={},A={},DEPOIS={};

/* ===== desenhos (os degradês #ouro e #ouroh moram no index.html) ===== */
const TRACO='stroke="#7d5312" stroke-width="1.5" stroke-linejoin="round"';
const COROA=`<svg class="coroa" viewBox="0 0 72 54" aria-hidden="true"><path d="M13 43C18 30 27 25 36 25s18 5 23 18z" fill="#7a1530"/><path d="M10 44 5 15l16 13L36 5l15 23 16-13-5 29z" fill="url(#ouro)" ${TRACO}/><g fill="#fff0bd" stroke="#7d5312" stroke-width="1.2"><circle cx="5" cy="13" r="3.6"/><circle cx="36" cy="5" r="4.2"/><circle cx="67" cy="13" r="3.6"/></g><rect x="9" y="42" width="54" height="9.5" rx="2.5" fill="url(#ouroh)" ${TRACO}/><circle cx="36" cy="46.7" r="2.9" fill="#c4213a"/><circle cx="22" cy="46.7" r="2.3" fill="#2a5fb8"/><circle cx="50" cy="46.7" r="2.3" fill="#1f8a52"/></svg>`;
const trofeu=c=>`<svg class="${c}" viewBox="0 0 64 64" aria-hidden="true"><path d="M17 12H7v5c0 7 5 12 12 12M47 12h10v5c0 7-5 12-12 12" fill="none" stroke="#c08c2c" stroke-width="4.5"/><path d="M28 38h8v9h-8z" fill="#a87a2c"/><path d="M16 6h32v16c0 10-7 17-16 17S16 32 16 22z" fill="url(#ouroh)" ${TRACO}/><path d="M21 46h22v5H21zM16 51h32v8H16z" fill="url(#ouroh)" ${TRACO}/><path d="m32 12 2.7 5.6 6.1.8-4.5 4.2 1.2 6-5.5-3-5.5 3 1.2-6-4.5-4.2 6.1-.8z" fill="#8f1f3d"/></svg>`;
const FOGO=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 1.5c.5 3.8-1.5 5.5-3.1 7.4-.9 1.1-1.6 2.3-1.5 3.8-1-.6-1.6-1.7-1.7-3C5 11.5 4 13.5 4 15.5 4 19.7 7.5 22.5 12 22.5s8-2.9 8-7.1c0-3.3-1.9-5.5-3.5-7.6-.2 1.5-.8 2.5-1.8 3.2.3-3.5.3-7-1.5-9.5z"/></svg>`;
const GELO=`<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 3.8l3 2.5 3-2.5M9 20.2l3-2.5 3 2.5M3 11l3.7-1.7-.6-4M21 13l-3.7 1.7.6 4M17.9 5.3l-.6 4L21 11M6.1 18.7l.6-4L3 13"/></svg>`;
const quente=n=>n>=3?` <span class="fogo" title="${n} noites seguidas no lucro">${FOGO}${n}</span>`:"";
const quem=(id,t)=>`<a href="#perfil-${id}">${rosto(id,t)}</a>`;
const pilha=(ids,t=24,max=6)=>`<span class="pilha">${ids.slice(0,max).map(id=>rosto(id,t)).join("")}</span>${ids.length>max?`<span>+${ids.length-max}</span>`:""}`;

/* ===== menu e botões fixos ===== */
const PAI={perfil:"#ranking",jogo:"#jogos",contas:"#jogos",novo:"#jogos"};      // telas que abrem por cima de uma aba e têm o botão de fechar
const LARGO=matchMedia("(min-width:1100px)");                                   // no computador o menu fica sempre aberto do lado
function menu(aberto){
  const b=$("#menu-bt");document.body.classList.toggle("menu-on",aberto);b.setAttribute("aria-expanded",aberto);b.setAttribute("aria-label",aberto?"Fechar o menu":"Abrir o menu");$("#menu").inert=!aberto&&!LARGO.matches;
}
A.menu=()=>menu(!document.body.classList.contains("menu-on"));
LARGO.addEventListener("change",()=>menu(false));
function fixos_(){                              // acerta o que fica fora da página: aba acesa, fechar e ficha de registrar
  const{v}=rota(),f=$("#fechar"),dono=ABA[v];
  $$("#menu a").forEach(a=>a.getAttribute("href")==="#"+dono?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));$("#menu .so-edita").hidden=!S.edita;
  f.hidden=!PAI[v];if(PAI[v])f.href=PAI[v];$("#ficha").hidden=!S.edita||!!PAI[v]||v==="ajustes";
}
{let y=0,t;const rola=()=>{const n=scrollY,f=$("#ficha");document.body.classList.toggle("rolou",n>76);if(Math.abs(n-y)>6){f.classList.toggle("some",n>y&&n>60);y=n}clearTimeout(t);t=setTimeout(()=>f.classList.remove("some"),900)};addEventListener("scroll",rola,{passive:true})}
{const m=$("#menu");let x=null;m.addEventListener("touchstart",e=>x=e.touches[0].clientX,{passive:true});m.addEventListener("touchend",e=>{if(x!==null&&e.changedTouches[0].clientX-x<-50)menu(false);x=null})}   // empurrar pro lado fecha
addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("menu-on")){menu(false);$("#menu-bt").focus()}});

const tela=(miolo,cl="")=>`<div class="w ${cl}">${miolo}</div>`;
const recado=(t,p,extra="")=>tela(`<h1 class="titulao" tabindex="-1">${t}</h1><p class="nota">${p}</p>${extra}`);
const NAO_ACHEI=()=>recado("Não achei essa página","Ela pode ter sido apagada.");

/* ===== ranking ===== */
const METAL=["ouro-m","prata-m","bronze-m"];
const corNaipe=id=>"co".includes(naipeDe(id))?"v":"";
/* a carta do jogador: só no perfil */
function carta(id,l,miolo,coroa){
  const c=`${l}${naipe(naipeDe(id))}`;
  return `<span class="canto" aria-hidden="true">${c}</span><span class="foto">${coroa?COROA:""}${rosto(id,96)}</span>${miolo}<span class="canto b" aria-hidden="true">${c}</span><span class="brilho"></span>`;
}
/* o pódio: três pilhas de fichas em cima da mesa. Cada ficha é um cilindro visto um pouco de cima, com os gomos na borda */
const FICHA_P=[["#d9a83f","#7a1c36","#f3d27a"],["#d5d9e2","#2b3a5e","#f7f8fb"],["#b96f3b","#fff1d8","#dd9a63"]];   // corpo, gomo, luz
function pilhaFichas(i,n){
  const X=50,RX=45,RY=13.5,E=10.5,[c,g,luz]=FICHA_P[i],H=n*E+RY*2+3,f=v=>v.toFixed(1),r=sorteio("pilha"+i);
  const ponto=(x,y,a,k=1)=>[f(x+RX*k*Math.cos(a)),f(y+RY*k*Math.sin(a))].join(" ");
  let o="";
  for(let q=0;q<n;q++){
    const x=X+(q?(r()-.5)*3.4:0),b=H-RY-1.5-q*E,y=b-E,gira=r()*Math.PI/3;let gomos="",topo="";
    for(let a=gira-Math.PI/3;a<Math.PI;a+=Math.PI/3){const a0=Math.max(0,a),a1=Math.min(Math.PI,a+.42);if(a1-a0<.04)continue;
      gomos+=`<path fill="${g}" d="M${ponto(x,y,a0)}A${RX} ${RY} 0 0 1 ${ponto(x,y,a1)}L${ponto(x,b,a1)}A${RX} ${RY} 0 0 0 ${ponto(x,b,a0)}z"/>`}
    if(q===n-1){for(let k=0;k<6;k++){const a=gira+k*Math.PI/3;topo+=`<path fill="${g}" d="M${ponto(x,y,a)}A${RX} ${RY} 0 0 1 ${ponto(x,y,a+.42)}L${ponto(x,y,a+.42,.76)}A${f(RX*.76)} ${f(RY*.76)} 0 0 0 ${ponto(x,y,a,.76)}z"/>`}
      topo+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(RX*.7)}" ry="${f(RY*.7)}" fill="${luz}" fill-opacity=".45" stroke="${g}" stroke-opacity=".55" stroke-width=".8"/>`}
    const lado=`M${f(x-RX)} ${f(y)}A${RX} ${RY} 0 0 0 ${f(x+RX)} ${f(y)}V${f(b)}A${RX} ${RY} 0 0 1 ${f(x-RX)} ${f(b)}z`;
    o+=`<g class="fp" style="--i:${q}"><path fill="${c}" d="${lado}"/>${gomos}<path fill="url(#fpsombra)" d="${lado}"/><path d="M${f(x-RX)} ${f(b)}A${RX} ${RY} 0 0 0 ${f(x+RX)} ${f(b)}" fill="none" stroke="#1d0509" stroke-opacity=".5" stroke-width=".9"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${RX}" ry="${RY}" fill="${c}"/>${topo}<ellipse cx="${f(x)}" cy="${f(y)}" rx="${RX}" ry="${RY}" fill="none" stroke="${luz}" stroke-opacity=".8" stroke-width=".9"/></g>`}
  return `<span class="pilha-f"><svg viewBox="0 0 100 ${f(H)}" aria-hidden="true">${o}</svg><i>${i+1}</i></span>`;
}
/* L: [{id,v,sub}], do primeiro ao terceiro */
function podioMesa(L,cl,fichas,fotos){
  return `<div class="tribuna ${cl}"><span class="raios"></span><span class="tampo"></span>${L.map((p,i)=>`<a class="t${i+1}" href="#perfil-${p.id}" style="--d:${[.75,.38,.05][i]}s;--n:${fichas[i]}"><span class="cabeca"><span class="cab-p">${!i&&p.v>0?COROA:""}${rosto(p.id,fotos[i?1:0])}</span><b>${esc(nome(p.id))}</b>${valor(p.v)}${p.sub?`<small>${p.sub}</small>`:""}</span>${pilhaFichas(i,fichas[i])}</a>`).join("")}</div>`;
}
const podioGeral=(L,fechado)=>podioMesa(L.slice(0,3).map(p=>({id:p.id,v:cent(p.total),sub:`${p.v} de ${p.n} no lucro`})),fechado?"fechada":"",[9,6,4],[96,70]);
const podioVazio=()=>`<div class="tribuna vazia" aria-hidden="true"><span class="raios"></span><span class="tampo"></span>${[0,1,2].map(i=>`<span class="t${i+1}"><span class="cabeca"><span class="cab-p"><span class="rosto" style="--s:${i?70:96}px"></span></span></span>${pilhaFichas(i,[9,6,4][i])}</span>`).join("")}</div>`;
const espera_=(t,p)=>tela(`<section class="painel" style="text-align:center"><h1 class="fita" tabindex="-1">${t}</h1>${podioVazio()}<p class="legenda">${p}</p></section>`);
const ESPERA=()=>espera_("Embaralhando",S.demora?"Tá demorando mais que o normal. Confira a sua internet.":"Buscando os jogos da mesa.");
const mini=(t,id,val,sub,href)=>`<a class="mini peca" href="${href}">${rosto(id,44)}<span class="txt"><small>${t}</small><b>${esc(nome(id))}</b></span><span class="dir">${val}<small>${sub}</small></span></a>`;
const vd=p=>{const e=p.n-p.v-p.d;return `${pl(p.n,"jogo","jogos")} <span class="nb"><span class="mais">${p.v}V</span> <span class="menos">${p.d}D</span>${e?` ${e}E`:""}</span>`};
V.ranking=()=>{
  if(S.semBanco&&document.documentElement.classList.contains("netlify"))return espera_("Sem os jogos","A ligação com o banco não abriu. Atualize a página.");
  if(S.semBanco)return espera_("Entre na sua conta","Os jogos ficam salvos no Claude. Entre na sua conta pra ver o ranking.");
  if(!S.pronto)return ESPERA();
  if(!semanais().length)return espera_("Nenhum jogo ainda",S.edita?"Toque na ficha com o + pra registrar a primeira noite.":"O ranking aparece depois da primeira noite.");
  if(S.temporada===undefined)S.temporada=temporadaDoDia();
  const G=balanco(null),lid=G.linhas[0],ult=G.jogos.at(-1),w=placar(ult)[0],rg=G.regular;
  const k=S.temporada,{linhas,espera,jogos}=balanco(k),mexeu=subiu(jogos,linhas),P=corridas(semanais()),seq=id=>P[id]&&P[id].agora&&P[id].agora.t>0?tam(P[id].agora):0;
  const pod=linhas.length>1?3:0,resto=linhas.slice(pod),mostra=S.abre.rank?resto:resto.slice(0,5),fechado=!S.abriu&&!calmo()&&"IntersectionObserver"in window
  const linha=(p,i)=>{const m=mexeu[p.id];return `<li><a class="linha peca" href="#perfil-${p.id}"><span class="pos">${i+pod+1}${jogos.length<2?"":m===undefined?`<span class="mv novo_">novo</span>`:`<span class="mv ${cor(m)}" ${m?`aria-label="${m>0?"subiu":"caiu"} ${Math.abs(m)}"`:'aria-label="mesma posição"'}>${m>0?"▲"+m:m<0?"▼"+-m:"–"}</span>`}</span>${rosto(p.id,52)}
    <span class="txt"><b>${esc(pessoa(p.id).inteiro)}${quente(seq(p.id))}</b><small>${vd(p)}</small></span><span class="dir">${valor(cent(p.total))}${forma(p.id,jogos)}</span></a></li>`};
  return tela(`<h1 class="so-leitor" tabindex="-1">Ranking</h1>
    <section class="painel"><h2>Visão geral</h2>
      ${lid?`<a class="placa geral" href="#perfil-${lid.id}"><span class="cab-p">${COROA}${rosto(lid.id,94)}</span><span class="txt"><small>Líder geral</small><b>${esc(nome(lid.id))}</b>${valor(cent(lid.total))}<small class="vd_">${vd(lid)}</small></span></a>`:""}
      <div class="minis">${mini("Em alta",G.alta[0],valor(G.alta[1]),`últimos ${G.ultimos} jogos`,"#perfil-"+G.alta[0])}${mini("Último jogo",w.playerId,valor(res(w)),`venceu em ${dm(ult.date)}`,"#jogo-"+ult.id)}${rg?mini("Mais regular",rg.id,`<span class="num mais">${Math.round(rg.v/rg.n*100)}%</span>`,`no lucro em ${rg.v} de ${rg.n}`,"#perfil-"+rg.id):""}</div></section>
    <section class="painel"><h2>${k?`Temporada ${nomeTri(k)}`:"Ranking geral"}</h2>${periodos(k)}
      ${jogos.length>1&&linhas.length?`<p class="nota">Setas comparam com o ranking antes da última noite (${dm(jogos.at(-1).date)}).</p>`:""}
      ${pod?podioGeral(linhas,fechado):linhas.length?"":`<div class="caixa"><p class="nota">Ninguém tem ${MIN} jogos ainda${k?" nessa temporada":""}.</p></div>`}
      ${mostra.length?`<ol class="linhas" start="${pod+1}">${mostra.map(linha).join("")}</ol>`:""}${resto.length>5?`<button class="mais-bt" data-f="abre" data-k="rank">${S.abre.rank?"Mostrar menos":`Ver todos os ${linhas.length} jogadores`}</button>`:""}
      ${espera.length?`<div class="caixa"><small>Ainda sem ${MIN} jogos</small><div class="gentes">${espera.map(p=>`<a href="#perfil-${p.id}">${rosto(p.id,30)}<span>${esc(nome(p.id))} <em>${p.n} de ${MIN}</em></span></a>`).join("")}</div></div>`:""}
      ${resto.length?`<p class="nota">V é noite no lucro, D é noite no prejuízo. As bolinhas são os últimos 5 jogos de cada um, e a maior é o mais recente.</p>`:""}</section>`);
};
/* k: temporada, ou null pro geral */
const periodos=k=>`<div class="pils dentro" role="group" aria-label="Período"><button class="pil" data-f="periodo" data-k="" aria-pressed="${k===null}">Geral</button>${temporadas().map(q=>`<button class="pil" data-f="periodo" data-k="${q}" aria-pressed="${q===k}">${nomeTri(q)}</button>`).join("")}</div>`;
const CERTO='<svg viewBox="0 0 12 12"><path d="M2.5 6.3 5 8.8l4.6-5"/></svg>',ERRADO='<svg viewBox="0 0 12 12"><path d="M3 3l6 6M9 3l-6 6"/></svg>',IGUAL='<svg viewBox="0 0 12 12"><path d="M3 6h6"/></svg>';
function forma(id,jogos){
  const r=jogos.map(s=>deles(s,id)).filter(Boolean).slice(-5).map(res),g=r.filter(x=>x>0).length;
  return `<span class="forma" role="img" aria-label="Últimos ${r.length} jogos: ${g} no lucro">${Array(5-r.length).fill("<i></i>").join("")}${r.map(x=>`<i class="${x>0?"g":x<0?"p":"e"}">${x>0?CERTO:x<0?ERRADO:IGUAL}</i>`).join("")}</span>`;
}
function subiu(jogos,linhas){                   // compara com o ranking antes da última noite
  if(jogos.length<2)return{};
  const t={},c={};jogos.slice(0,-1).forEach(s=>fixos(s).forEach(e=>{t[e.playerId]=(t[e.playerId]||0)+res(e);c[e.playerId]=(c[e.playerId]||0)+1}));
  const antes=Object.keys(t).filter(id=>c[id]>=MIN).sort((a,b)=>t[b]-t[a]),o={};
  linhas.forEach((p,i)=>{const j=antes.indexOf(p.id);if(j>=0)o[p.id]=j-i});return o;
}
A.periodo=b=>{S.temporada=b.dataset.k||null;if(rota().v!=="ranking")return vai("#ranking");desenha()};
DEPOIS.ranking=()=>{
  centraliza($(".pils"));clearTimeout(S.tRec);S.tRec=setTimeout(recordeNovo,calmo()?600:3400);
  const T=$(".tribuna.fechada");if(S.olho)S.olho.disconnect();if(!T)return;          // as fichas empilham quando o pódio aparece na tela, uma vez por visita
  S.olho=new IntersectionObserver(l=>{if(!l.some(x=>x.isIntersecting))return;S.olho.disconnect();S.abriu=true;S.abrindo=Date.now()+2700;T.classList.replace("fechada","abrir");
    $$(".num",T).forEach((n,i)=>conta(n,cent(ranking(S.temporada).linhas[i].total),[1350,800,350][i]))},{threshold:.35});S.olho.observe(T);
};
function conta(el,v,espera){el.textContent=din(0);setTimeout(()=>{const t0=performance.now(),passo=t=>{if(!el.isConnected)return;const k=Math.min(1,(t-t0)/900),e=1-(1-k)**3;el.textContent=k<1?din(cent(v*e)):din(v);if(k<1)requestAnimationFrame(passo)};requestAnimationFrame(passo)},espera)}
/* festa do recorde: uma vez por noite nova, em cada aparelho */
function recordeNovo(){
  const s=semanais().at(-1);if(rota().v!=="ranking"||!s||$("dialog[open]"))return;const r=recordesDaNoite(s);if(!r.length)return;
  try{if(localStorage.getItem("rec_seen")===s.id)return;localStorage.setItem("rec_seen",s.id)}catch{return}
  abreFolha("Recorde novo",`<div class="placa campeao" style="margin-top:0!important">${trofeu("trofeu")}${r.map(t=>`<p class="festa">${esc(t)}</p>`).join("")}<p class="nota">Na noite de ${dm(s.date)}</p></div><a class="bt ouro todo" href="#jogo-${s.id}" style="margin-top:14px">Ver a mesa</a>`);confete();
}
const centraliza=p=>{const on=p&&$("[aria-pressed=true],[aria-current]",p);if(on)p.scrollLeft=on.offsetLeft-p.clientWidth/2+on.offsetWidth/2};

/* ===== campeões ===== */
const LOURO=(()=>{const f=(a,r,g,t)=>`<path d="M0 0C4.5-5 4.5-13 0-19-4.5-13-4.5-5 0 0z" transform="translate(${(84+r*Math.cos(a*Math.PI/180)).toFixed(1)} ${(84+r*Math.sin(a*Math.PI/180)).toFixed(1)}) rotate(${g}) scale(${t})"/>`;
  let l="";for(let i=0;i<9;i++){const a=112+i*15.5,t=(1-.045*i).toFixed(2);l+=f(a,65,a-28,t)+f(a+6,66,a+48,t)}
  const lado=`<path d="M78 149C38 143 14 112 19 74c2-14 7-26 15-36" fill="none" stroke="#a87a2c" stroke-width="2"/>${l}`;
  return `<svg class="l" viewBox="0 0 168 168" aria-hidden="true"><g fill="url(#ouroh)" stroke="#8a6014" stroke-width=".7">${lado}<g transform="translate(168) scale(-1 1)">${lado}</g></g></svg>`})();
const campeaVista=()=>{const ks=temporadas().filter(k=>ranking(k).linhas.length);return S.campea&&ks.includes(S.campea)?S.campea:ks[0]};
V.campeoes=()=>{
  if(!S.pronto)return ESPERA();
  const ks=temporadas().filter(k=>ranking(k).linhas.length),q=campeaVista();
  if(!q)return recado("Campeões","O primeiro campeão aparece aqui quando a temporada acabar.");
  const B=balanco(q),[c,...r]=B.linhas,fim=encerrada(q),faltam=Math.round((data(fimTri(q))-data(hoje()))/864e5);
  const t=(k,v,sub="",id="")=>`<${id?`a href="#perfil-${id}"`:"div"} class="tile peca"><small>${k}</small><strong>${v}</strong>${sub?`<small>${sub}</small>`:""}</${id?"a":"div"}>`;
  return tela(`<div class="duo t"><section>
    <div class="placa campeao" style="margin-top:16px"><h1 class="fita" tabindex="-1">${fim?"Campeão":"Líder"} ${nomeTri(q)}</h1>
      <a href="#perfil-${c.id}"><div class="louro">${LOURO}${rosto(c.id,104)}${fim?trofeu("trofeu"):COROA}</div><div class="cz">${esc(nome(c.id))}</div>${valor(cent(c.total),"grana")}</a>
      <p class="nota">${pl(c.n,"jogo","jogos")}, ${c.v} no lucro${fim?"":faltam>0?`. Faltam ${pl(faltam,"dia","dias")} pra fechar`:". Fecha hoje"}</p>${fim?`<button class="bt ouro todo" data-f="cerimonia" data-k="${q}" style="margin-top:15px">Ver a cerimônia</button>`:""}</div>
    ${r.length?`<ol class="linhas" start="2" style="margin-top:12px">${r.slice(0,2).map((p,i)=>`<li><a class="linha peca" href="#perfil-${p.id}"><span class="pos"><span class="medalha ${["m2","m3"][i]}">${i+2}</span></span>${rosto(p.id,44)}<span class="txt"><b>${esc(nome(p.id))}</b><small>${i?"terceiro lugar":"vice"}, ${pl(p.n,"jogo","jogos")}</small></span>${valor(cent(p.total))}</a></li>`).join("")}</ol>`:""}</section>
    <section><section class="painel"><h2>A temporada em números</h2><div class="tiles">
      ${t("Noites",B.jogos.length,`${inteiro(B.lugares/B.jogos.length)} do ranking por noite`)}${t("Na mesa","R$ "+inteiro(B.grana),`${B.nb} buy-ins`)}
      ${B.melhor&&B.melhor.v>0?t("Maior vitória",valor(B.melhor.v),`${esc(nome(B.melhor.id))} em ${dm(B.melhor.s.date)}`,B.melhor.id):""}${t("Mais regular",esc(nome(B.regular.id)),`${Math.round(B.regular.v/B.regular.n*100)}% no lucro`,B.regular.id)}
      ${t("Mais presente",esc(nome(B.presente[0])),`${B.presente[1]} de ${B.jogos.length} noites`,B.presente[0])}${t("Mais buy-ins",esc(nome(B.compra[0])),`${B.compra[1]} buy-ins`,B.compra[0])}</div>
      <button class="bt todo" data-f="periodo" data-k="${q}" style="margin-top:14px">Ver o ranking dessa temporada</button></section>
    <section class="painel"><h2>Hall dos campeões</h2><ul class="linhas">${ks.map(k=>{const[a,b]=ranking(k).linhas;return `<li><button class="linha peca" data-f="campea" data-k="${k}" aria-pressed="${k===q}"><span class="pos">${encerrada(k)?trofeu("t"):""}</span>${rosto(a.id,44)}<span class="txt"><b>${esc(nome(a.id))}</b><small>${nomeTri(k)}${encerrada(k)?b?`, vice ${esc(nome(b.id))}`:"":", em andamento"}</small></span>${valor(cent(a.total))}</button></li>`}).join("")}</ul></section></section></div>`);
};
A.campea=b=>{S.campea=b.dataset.k;desenha();scrollTo({top:0,behavior:calmo()?"auto":"smooth"});confete()};
DEPOIS.campeoes=novo=>{                         // a cerimônia abre sozinha uma vez por visita
  const q=campeaVista();if(!novo||!q||!encerrada(q)||calmo())return;
  try{if(sessionStorage.getItem("poker_festa"))return;sessionStorage.setItem("poker_festa","1")}catch{if(S.festejou)return;S.festejou=true}
  setTimeout(()=>{if(rota().v==="campeoes"&&!$("dialog[open]"))festa(q)},300);
};
function confete(){                             // chuva curta no recorde e ao trocar de campeão
  const f=$(".campeao");if(!f||calmo()||!f.animate||!$(".campeao .trofeu"))return;
  const L=f.clientWidth,H=Math.min(innerHeight,f.clientHeight+260);
  for(let i=0;i<46;i++){const d=document.createElement("span"),n="ecop"[i%4],papel=i%3;d.className="confete";d.innerHTML=papel?"":naipe(n);
    d.style.cssText=`left:${Math.random()*L}px;`+(papel?`width:${5+Math.random()*5}px;height:${9+Math.random()*7}px;border-radius:1.5px;background:${["#e9c56c","#a4274a","#fff0bd","#d3a245"][i%4]}`:`font-size:${14+Math.random()*12}px;color:${"co".includes(n)?"#c4213a":"#c79a45"}`);f.append(d);
    d.animate([{transform:"translateY(-30px)",opacity:1},{opacity:1,offset:.75},{transform:`translate(${(Math.random()-.5)*150}px,${H}px) rotate(${(Math.random()-.5)*900}deg)`,opacity:0}],{duration:1900+Math.random()*1500,delay:Math.random()*500,easing:"cubic-bezier(.25,.45,.6,1)",fill:"both"}).onfinish=()=>d.remove()}
}

/* ===== jogos ===== */
const diaSem=s=>s.date?SEM[data(s.date).getDay()].slice(0,3).toLowerCase():"";
const maiusc=t=>t?t[0].toUpperCase()+t.slice(1):t;
const podio=s=>podioMesa(placar(s).slice(0,3).map(e=>({id:e.playerId,v:res(e)})),"noite",[7,5,3],[84,62]);
const infos=(s,cl="",curta)=>{const nb=s.entries.reduce((t,e)=>t+buyins(e,s),0);return `<div class="infos ${cl}"><span>${pl(s.entries.length,"jogador","jogadores")}</span><span>buy-in R$ ${vale(s)}</span><span>${pl(nb,"buy-in","buy-ins")}</span>${curta?"":`<span>R$ ${inteiro(nb*vale(s))} na mesa</span>`}</div>`};
const quantoFalta=()=>{const ab=emAberto();return{ab,total:cent(ab.reduce((t,x)=>t+x.v,0)),dev:new Set(ab.map(x=>x.from)).size}};
V.jogos=()=>{
  if(!S.pronto)return ESPERA();
  const J=ordem().reverse(),W=semanais(),ult=W.at(-1)||J[0],{ab,total,dev}=quantoFalta();
  if(!ult)return espera_("Nenhum jogo ainda",S.edita?"Toque na ficha com o + pra registrar a primeira noite.":"As noites aparecem aqui.");
  const linha=s=>{const w=placar(s)[0],falta=pagamentos(s).filter(x=>!x.pago).length,d=s.date?data(s.date):null,ids=placar(s).map(e=>e.playerId);
    return `<li><a class="linha peca" href="#jogo-${s.id}"><span class="dia">${diaSem(s)}<b>${d?d.getDate():"?"}</b></span><span class="txt"><span class="g1">${trofeu("t")}<span>${esc(nome(w.playerId))}</span>${valor(res(w))}</span><span class="g2">${pilha(ids,24,5)}${falta?`<span class="selo">${falta} a pagar</span>`:`<span class="nb fora-p">${pl(ids.length,"jogador","jogadores")}</span>`}</span></span>${ico("vai")}</a></li>`};
  const meses=[];J.filter(s=>!fora(s)).forEach(s=>{const d=s.date?data(s.date):null,m=d?`${MES[d.getMonth()]} de ${d.getFullYear()}`:"sem data";if(!meses.length||meses.at(-1).m!==m)meses.push({m,l:[]});meses.at(-1).l.push(s)});
  const F=J.filter(fora);
  return tela(`<h1 class="so-leitor" tabindex="-1">Jogos</h1>
    ${ab.length?`<a class="aviso-p" href="#contas"><svg class="gr" viewBox="0 0 40 40" aria-hidden="true"><g ${TRACO}><ellipse cx="17" cy="30" rx="13" ry="5.5" fill="url(#ouroh)"/><ellipse cx="17" cy="25" rx="13" ry="5.5" fill="url(#ouroh)"/><ellipse cx="17" cy="20" rx="13" ry="5.5" fill="url(#ouro)"/></g><circle cx="29" cy="12" r="9.5" fill="#8f1f3d" stroke="#e9c56c" stroke-width="1.5"/><path d="M29 7v6M29 16.5v.2" stroke="#fff0bd" stroke-width="2.6" stroke-linecap="round"/></svg><span class="txt"><b>${reais(total)} em aberto</b><small>${pl(ab.length,"pagamento","pagamentos")} de ${pl(dev,"pessoa","pessoas")}. Veja quem deve pra quem.</small></span>${ico("vai")}</a>`:""}
    <div class="duo"><section class="painel"><h2>Último jogo</h2><p class="titulo-d">${porExtenso(ult.date)}</p>${infos(ult,"dois")}${podio(ult)}<a class="bt ouro todo" href="#jogo-${ult.id}">Ver a mesa</a></section>
    ${emJogo()}</div>
    <section class="painel"><h2>Todos os jogos</h2>${meses.map(({m,l})=>`<h3 class="mes">${maiusc(m)}</h3><ul class="linhas duo-l">${l.map(linha).join("")}</ul>`).join("")}</section>
    ${F.length?`<section class="painel"><h2>Fora da mesa semanal</h2><ul class="linhas duo-l">${F.map(linha).join("")}</ul><p class="nota">Ficam guardados, mas não contam no ranking.</p></section>`:""}`);
};
/* o que está em jogo na próxima noite */
function emJogo(){
  const h=tri(hoje()),k=!encerrada(h)&&ranking(h).linhas.length?h:null,{linhas:L}=ranking(k);if(L.length<2)return"";
  const P=corridas(semanais()),seq=(t,min)=>Object.entries(P).filter(([id,p])=>p.agora&&p.agora.t===t&&tam(p.agora)>=min).map(([id,p])=>[id,tam(p.agora)]).sort((a,b)=>b[1]-a[1]),hot=seq(1,2),cold=seq(-1,3);
  const perto=L.map((p,i)=>i?{i,p,a:L[i-1],g:cent(L[i-1].total-p.total)}:null).filter(x=>x&&x.g<=60).sort((a,b)=>a.g-b.g).slice(0,3).sort((a,b)=>a.i-b.i);
  const [lid,vice]=L,falta=cent(lid.total-vice.total),pos=lid.total>0?Math.max(8,Math.min(78,vice.total/lid.total*100)):50;
  const apertada=perto.length?perto.reduce((m,x)=>x.g<m.g?x:m):null,outras=perto.filter(x=>x!==apertada),lado=(p,n)=>`<a href="#perfil-${p.id}">${rosto(p.id,76)}<b>${esc(nome(p.id))}</b><small>${n}º lugar</small></a>`;
  const rec={1:maiorCorrida(P,1).n,[-1]:maiorCorrida(P,-1).n};
  const serie=([id,n],q)=>`<a class="serie ${q>0?"q":"f"}" href="#perfil-${id}">${rosto(id,46)}<strong>${n}${q>0?FOGO:GELO}</strong><b>${esc(nome(id))}</b><small>${n>=rec[q]?`Mais uma ${q>0?"vitória":"derrota"} e o recorde da mesa vai pra ${n+1}`:q>0?`Mais uma e são ${n+1} vitórias seguidas`:`Precisa ganhar pra parar em ${n} derrotas`}</small></a>`;
  return `<section class="painel jogo-v"><h2>O que está em jogo</h2>
    ${apertada?`<div class="placa duelo"><p>Briga mais apertada</p><div class="frente">${lado(apertada.p,apertada.i+1)}<span class="vao"><strong>${apertada.g?reais(apertada.g):"Empate"}</strong><small>${apertada.g?"de diferença":"no saldo"}</small></span>${lado(apertada.a,apertada.i)}</div><p class="fala"><b>${esc(nome(apertada.p.id))}</b> ${apertada.g?`toma o ${apertada.i}º lugar se terminar a noite mais de ${reais(apertada.g)} à frente de ${esc(nome(apertada.a.id))}`:`e ${esc(nome(apertada.a.id))} decidem o ${apertada.i}º lugar`}</p></div>`:""}
    ${outras.map(x=>`<div class="disputa peca"><a href="#perfil-${x.p.id}">${rosto(x.p.id,44)}<span><b>${esc(nome(x.p.id))}</b><small>${x.i+1}º</small></span></a><span class="meio-d">${x.g?`${reais(x.g)}<small>de diferença</small>`:"empate"}</span><a href="#perfil-${x.a.id}"><span><b>${esc(nome(x.a.id))}</b><small>${x.i}º</small></span>${rosto(x.a.id,44)}</a></div>`).join("")}
    <h3>${k?"Corrida pela coroa da temporada":"Corrida pela coroa do geral"}</h3>
    <div class="corrida-c" style="--p:${pos.toFixed(1)}%"><span class="trilho"><i></i></span><a class="v" href="#perfil-${vice.id}" aria-label="${esc(nome(vice.id))}">${rosto(vice.id,42)}</a><a class="l" href="#perfil-${lid.id}" aria-label="${esc(nome(lid.id))}">${COROA}${rosto(lid.id,54)}</a></div>
    <p class="fala-c">${falta?`<b>${esc(nome(vice.id))}</b> está a <b>${reais(falta)}</b> de <b>${esc(nome(lid.id))}</b>`:`<b>${esc(nome(vice.id))}</b> e <b>${esc(nome(lid.id))}</b> estão empatados na ponta`}</p>
    ${hot.length||cold.length?`<h3>Séries que podem crescer ou acabar</h3><div class="series">${hot.map(x=>serie(x,1)).join("")}${cold.map(x=>serie(x,-1)).join("")}</div>`:""}</section>`;
}

/* ===== contas em aberto ===== */
const caixinha=x=>`<button class="ck" data-f="pagar" data-s="${esc(x.s.id)}" data-k="${esc(x.k)}" aria-pressed="${x.pago}" aria-label="${esc(nome(x.from))} pagou ${reais(x.v)} pra ${esc(nome(x.to))}" ${S.edita?"":"disabled"}><i>${ico("ok")}</i></button>`;
const chavePix=x=>S.pix[x.to]&&!x.pago?`<button class="pix" data-f="copia" data-t="${esc(S.pix[x.to])}" data-m="Chave Pix de ${esc(nome(x.to))} copiada">${ico("copia")}Copiar Pix de ${esc(nome(x.to))}</button>`:"";
const curtoR=v=>"R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2});
V.contas=()=>{
  if(!S.pronto)return ESPERA();
  const{ab,total,dev}=quantoFalta(),por={};ab.forEach(x=>(por[x.from]=por[x.from]||[]).push(x));
  const G=Object.entries(por).map(([id,l])=>({id,l,t:cent(l.reduce((a,x)=>a+x.v,0))})).sort((a,b)=>b.t-a.t);
  return tela(`<div class="placa" style="margin-top:16px"><h1 class="fita" tabindex="-1">Contas em aberto</h1><div class="grandao">${ab.length?curtoR(total):"Tudo pago"}</div><p class="nota">${ab.length?`${pl(ab.length,"pagamento","pagamentos")} de ${pl(dev,"pessoa","pessoas")}${S.edita?". Toque no quadradinho quando o Pix for feito.":""}`:"Ninguém deve nada pra ninguém."}</p></div>
    ${G.length?`<section class="painel"><h2>Quem deve</h2>${G.map(g=>`<div class="devedor"><div class="deve">${quem(g.id,42)}<span>${esc(nome(g.id))}</span><span class="num menos">${curtoR(g.t)}</span></div>${g.l.map(x=>`<div class="paga">${caixinha(x)}${rosto(x.to,34)}<span class="txt"><b>pra ${esc(nome(x.to))}</b><small>jogo de <a href="#jogo-${x.s.id}">${dm(x.s.date)}</a></small></span><span class="num">${curtoR(x.v)}</span></div>${chavePix(x)}`).join("")}</div>`).join("")}</section>
    ${S.edita?`<button class="bt todo" data-f="quitar" style="margin-top:18px">Marcar tudo como pago</button>`:""}`:""}`,"estreita");
};
async function grava(s,muda){const doc={...s,...muda};["id","legacy","fixed"].forEach(k=>delete doc[k]);await S.db.collection("sessions").doc(s.id).set(doc)}
async function pagar(sid,k,sim){
  const s=jogo(sid);if(!s)return;const antes=s.paid,paid={...(s.paid||{})};sim?paid[k]=Date.now():delete paid[k];
  s.paid=paid;desenha();try{await grava(s,{paid})}catch(e){s.paid=antes;desenha();aviso(erro(e))}
}
A.pagar=b=>{const sim=b.getAttribute("aria-pressed")!=="true",{s,k}=b.dataset;pagar(s,k,sim);if(sim&&rota().v==="contas")aviso("Marcado como pago","Desfazer",()=>pagar(s,k,false))};
A.quitar=b=>certeza(b,"Toque de novo pra confirmar",async()=>{
  b.disabled=true;const por=new Map();emAberto().forEach(x=>por.set(x.s,[...(por.get(x.s)||[]),x.k]));
  try{for(const[s,ks]of por){const paid={...(s.paid||{})};ks.forEach(k=>paid[k]=Date.now());await grava(s,{paid})}aviso("Tudo marcado como pago")}catch(e){aviso(erro(e))}b.disabled=false});

/* ===== um jogo ===== */
function bordo(seed){                           // cinco cartas no meio, sempre com uma mão boa
  const r=sorteio(seed),R="23456789TJQKA".split(""),N=["e","c","o","p"],mist=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},um=a=>a[Math.floor(r()*a.length)];
  const x=r();let c;
  if(x<.25){const n=um(N);let q,ix;do{q=mist(R).slice(0,5);ix=q.map(v=>R.indexOf(v)).sort((a,b)=>a-b)}while(ix[4]-ix[0]===4);c=q.map(v=>[v,n])}
  else if(x<.5){const[a,b]=mist(R);c=[...mist(N).slice(0,3).map(n=>[a,n]),...mist(N).slice(0,2).map(n=>[b,n])]}
  else if(x<.75){const[a,b]=mist(R);c=[...N.map(n=>[a,n]),[b,um(N)]]}
  else{const n=um(N),i=Math.floor(r()*10);c=(i?R.slice(i-1,i+4):["A","2","3","4","5"]).map(v=>[v,n])}
  return `<div class="bordo" aria-hidden="true">${mist(c).map(([v,n])=>`<span class="${"co".includes(n)?"v":""}">${v==="T"?"10":v}${naipe(n)}<em></em></span>`).join("")}</div>`;
}
const registrado=s=>{const d=new Date(Number(s.registeredAt));return `Registrado em ${d.toLocaleDateString("pt-BR")} às ${d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})}`};
const volta360=(i,n,r,g=0)=>{const a=-Math.PI/2+2*Math.PI*i/n+g;return `left:${(50+r*Math.cos(a)).toFixed(2)}%;top:${(50+r*Math.sin(a)).toFixed(2)}%`};
const naDireita=(i,n)=>i/n>.12&&i/n<.38?" dir":"";      // na ponta direita o ×2 vai pro outro lado do rosto, senão sai da tela
const COPOS=Array.from({length:8},(_,i)=>`<i class="copo" style="${volta360(i+.5,8,34.8)}"></i>`).join("");
function mesa(s){
  const es=placar(s),N=es.length||1;
  return `<div class="mesa"><div class="madeira"></div>${COPOS}<div class="pano"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="62" fill="none" stroke="#f3cf7a" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="5 4"/></svg></div>
    <div class="meio">${bordo(s.id+"|"+(s.date||""))}<b>R$ ${inteiro(naMesa(s))}</b><small>na mesa</small></div>
    ${es.map((e,i)=>{const r=sorteio(s.id+"|"+i+"|"+e.playerId),j=m=>(r()*2-1)*m,d=j(.05),g=-90+360*i/N+90+j(20),ab=5+r()*14;
      return `<span class="duas" data-g="${g.toFixed(1)}" style="${volta360(i,N,23.6,d)};transform:translate(-50%,-50%) rotate(${g.toFixed(1)}deg)" aria-hidden="true"><i style="transform:translate(-2px,0) rotate(${(-ab/2).toFixed(1)}deg)"></i><i style="transform:translate(2px,${j(2).toFixed(1)}px) rotate(${(ab/2).toFixed(1)}deg)"></i></span>`}).join("")}
    ${es.map((e,i)=>{const r=res(e),b=buyins(e,s);return `<a class="senta${!i&&r>0?" venceu":""}${naDireita(i,N)}" href="#perfil-${e.playerId}" style="${volta360(i,N,43.6)}">${!i&&r>0?COROA:""}${rosto(e.playerId,N>9?44:50)}${b>1?`<span class="vezes" aria-label="${b} buy-ins">×${b}</span>`:""}<span class="tag"><b>${esc(nome(e.playerId))}</b><span class="num ${cor(r)}">${curto(r)}</span></span></a>`}).join("")}</div>`;
}
const ZAP='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4.1 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>';
const chavesGrupo=P=>{const ids=[...new Set(P.filter(x=>!x.pago&&S.pix[x.to]).map(x=>x.to))];return ids.length?`<h3>Chaves Pix pro grupo</h3>${ids.map(id=>`<div class="briga">${rosto(id,34)}<span class="txt"><b>${esc(nome(id))}</b><small class="chv">${esc(S.pix[id])}</small></span><button class="bt pq" data-f="copia" data-t="${esc(S.pix[id])}" data-m="Chave Pix de ${esc(nome(id))} copiada">Copiar</button></div>`).join("")}<p class="nota">Mande cada chave numa mensagem separada. Aí é só segurar a mensagem e copiar.</p>`:""};
V.jogo=id=>{
  if(!S.pronto)return ESPERA();
  const s=jogo(id);if(!s)return NAO_ACHEI();
  const J=ordem(),i=J.indexOf(s),ant=J[i-1],pro=J[i+1],es=placar(s),P=pagamentos(s),pagos=P.filter(x=>x.pago).length,rec=recordesDaNoite(s),soma=cent(es.reduce((t,e)=>t+res(e),0)),H=s.hands||[],conv=es.filter(e=>convidado(e.playerId)&&!fora(s)).map(e=>nome(e.playerId));
  const teto=Math.max(1,...es.map(e=>Math.abs(res(e))));
  return tela(`<h1 class="titulao" tabindex="-1">${porExtenso(s.date)}</h1>
    ${infos(s,"centro-inf",true)}
    <div class="duo t"><div><nav class="troca" aria-label="Outras noites">${ant?`<a class="pil" href="#jogo-${ant.id}" data-f="trocar" aria-label="Jogo anterior, ${dm(ant.date)}">${ico("volta")}${dm(ant.date)}</a>`:"<span></span>"}${pro?`<a class="pil" href="#jogo-${pro.id}" data-f="trocar" aria-label="Próximo jogo, ${dm(pro.date)}">${dm(pro.date)}${ico("vai")}</a>`:""}</nav>${mesa(s)}
      ${fora(s)?`<p class="marco peca"><span>Jogo fora da mesa semanal: não conta no ranking.</span></p>`:""}${rec.map(t=>`<p class="marco peca">${trofeu("")}<span>${esc(t)}</span></p>`).join("")}
      ${soma?`<p class="marco peca"><span>A soma da mesa não fecha: ${din(soma)}. Confira as fichas em Editar jogo.</span></p>`:""}
      <section class="painel"><h2>Resultado da mesa</h2><ol class="linhas placar">${es.map((e,i)=>{const r=res(e),b=buyins(e,s),l=(Math.abs(r)/teto*50).toFixed(1);return `<li><a class="linha peca" href="#perfil-${e.playerId}"><span class="pos">${i+1}</span>${rosto(e.playerId,36)}<span class="txt"><b>${esc(nome(e.playerId))}${b>1?`<em>×${b}</em>`:""}</b></span><span class="medidor" aria-hidden="true">${r?`<i class="${r>0?"g":"p"}" style="width:${l}%"></i>`:""}</span><span class="num ${cor(r)}">${curto(r)}</span></a></li>`}).join("")}</ol>
        <p class="nota">×2 quer dizer 2 buy-ins na noite.${conv.length?` ${esc(conv.join(" e "))} ${conv.length===1?"jogou como convidado e não entra":"jogaram como convidados e não entram"} no ranking.`:""}</p></section></div>
    <div>${P.length?`<section class="painel"><div class="cab"><h2>Acerto de contas</h2><span class="etq">${pagos} de ${P.length}</span></div><div class="quanto${pagos===P.length?" ok":""}"><i style="width:${pagos/P.length*100}%"></i></div>
        <div id="pagas">${P.map(x=>`<div class="paga${x.pago?" feito":""}">${caixinha(x)}<a class="de" href="#perfil-${x.from}">${rosto(x.from,32)}<span>${esc(nome(x.from))}</span></a><span class="seta">${curtoR(x.v)}</span><a class="pra" href="#perfil-${x.to}"><span>${esc(nome(x.to))}</span>${rosto(x.to,32)}</a></div>${chavePix(x)}`).join("")}</div>
        <p class="nota">${pagos===P.length?"Tudo pago.":S.edita?"Toque no quadradinho quando o Pix for feito.":"O quadradinho verde é conta paga."}</p></section>`:""}
      <section class="painel"><h2>Mandar no grupo</h2><div class="copiar"><a class="bt ouro todo" href="https://wa.me/?text=${encodeURIComponent(resumoTexto(s))}" target="_blank" rel="noopener">${ZAP}Abrir no WhatsApp</a><button class="bt todo" data-f="resumo">${ico("copia")}Copiar imagem e texto</button><button class="elo" data-f="texto">Copiar só o texto</button></div><img id="previa-img" alt="Resumo do jogo em imagem">${chavesGrupo(P)}</section>
      <section class="painel"><h2>Mãos e anotações</h2>
        ${s.notes||H.length?`<ul class="notas">${s.notes?`<li><span>${esc(s.notes)}</span></li>`:""}${H.map((h,k)=>`<li><span>${esc(h.text)}</span>${S.edita?`<button data-f="tiraMao" data-i="${k}" aria-label="Apagar anotação">${ico("x")}</button>`:""}</li>`).join("")}</ul>`:S.edita?"":`<p class="nota">Nada anotado nessa noite.</p>`}
        ${S.edita?`<div class="anotar"><input id="anota" maxlength="200" placeholder="Ex.: Bentes fez quadra" aria-label="Nova anotação" enterkeyhint="done"><button class="bt" data-f="anotar">Anotar</button></div>`:""}</section>
      <section class="painel"><h2>Fotos</h2><div class="fotos" id="fotos">${S.edita?`<label>${ico("foto")}Adicionar<input type="file" accept="image/*" multiple id="maisfotos"></label>`:""}</div></section>
      ${S.edita?`<div class="fim"><a class="bt" href="#novo-${s.id}">Editar jogo</a><button class="bt perigo" data-f="apagar" data-s="${esc(s.id)}">Apagar jogo</button></div>`:""}${s.registeredAt?`<p class="nota" style="text-align:center;margin-top:14px">${registrado(s)}</p>`:""}</div></div>`);
};
A.trocar=(b,e)=>{S.troca=true;vai(b.getAttribute("href"),true);e.preventDefault()};
A.anotar=async()=>{const s=jogo(rota().id),i=$("#anota"),t=i.value.trim().slice(0,200);if(!s||!t)return i.focus();
  try{i.value="";await grava(s,{hands:[...(s.hands||[]),{text:t,at:Date.now()}]});aviso("Anotado")}catch(e){i.value=t;aviso(erro(e))}};
A.tiraMao=b=>certeza(b,"Apagar?",async()=>{const s=jogo(rota().id);try{await grava(s,{hands:(s.hands||[]).filter((_,k)=>k!==+b.dataset.i)})}catch(e){aviso(erro(e))}});
A.apagar=b=>certeza(b,"Toque de novo pra apagar",async()=>{const id=b.dataset.s,r=S.db.collection("sessions").doc(id);
  try{OLD.sessions.some(x=>x.id===id)?await r.set({deleted:true}):await r.delete();aviso("Jogo apagado");S.jogos=S.jogos.filter(s=>s.id!==id);volta("#jogos")}catch(e){aviso(erro(e))}});
A.copia=async b=>copiar(b.dataset.t,b.dataset.m);
A.texto=()=>copiar(resumoTexto(jogo(rota().id)),"Texto copiado. É só colar no grupo.");
A.resumo=async()=>{
  const s=jogo(rota().id),txt=resumoTexto(s),img=S.img&&S.img.id===s.id?S.img.b:desenhaResumo(s);
  const mostra=async()=>{const im=$("#previa-img");if(im)try{im.src=URL.createObjectURL(await img);im.style.display="block"}catch{}};
  try{await navigator.clipboard.write([new ClipboardItem({"image/png":img,"text/plain":new Blob([txt],{type:"text/plain"})})]);aviso("Imagem e texto copiados. É só colar no grupo.")}
  catch{try{await navigator.clipboard.writeText(txt);aviso("Copiei o texto. Pra mandar a imagem, segure nela aqui embaixo.")}catch{aviso("Seu navegador não deixou copiar. Segure na imagem aqui embaixo.")}}
  mostra();
};
DEPOIS.jogo=(novo,id)=>{
  const s=jogo(id);if(!s)return;fotos(s.id);
  const i=$("#anota");if(i)i.onkeydown=e=>{if(e.key==="Enter")A.anotar()};
  const f=$("#maisfotos");if(f)f.onchange=()=>f.files.length&&mandaFotos(s.id,f.files);
  if(novo){distribui($(".mesa"));clearTimeout(S.tImg);S.tImg=setTimeout(()=>{desenhaResumo(s).then(b=>S.img={id:s.id,b}).catch(()=>{})},2600)}
  const m=$(".mesa");let x0=null,y0=0;            // arrastar pro lado troca de noite
  m.ontouchstart=e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY};
  m.ontouchend=e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)<60||Math.abs(dx)<1.5*Math.abs(dy))return;
    const J=ordem(),v=J[J.indexOf(jogo(id))+(dx<0?1:-1)];if(v){S.troca=true;vai("#jogo-"+v.id,true)}};
};
/* cartas distribuídas como na mesa: uma por vez, no sentido horário, duas voltas; depois flop, turn e river */
function distribui(m){
  if(!m||calmo()||!m.animate)return;
  const R=m.getBoundingClientRect(),cx=R.left+R.width/2,cy=R.top+R.height/2,maos=$$(".duas",m),N=maos.length,passo=N>8?65:80;
  maos.forEach((h,i)=>{const g=+h.dataset.g*Math.PI/180;$$("i",h).forEach((c,v)=>{const b=c.getBoundingClientRect(),x=cx-(b.left+b.width/2),y=cy-(b.top+b.height/2),F=c.style.transform;
    c.animate([{transform:`translate(${x*Math.cos(g)+y*Math.sin(g)}px,${-x*Math.sin(g)+y*Math.cos(g)}px) rotate(${(i%2?1:-1)*170}deg) ${F}`,opacity:0},{opacity:1,offset:.08},{transform:F,opacity:1}],{duration:280,delay:200+(v*N+i)*passo,easing:"cubic-bezier(.15,.7,.3,1)",fill:"both"})})});
  let t=200+2*N*passo+320;S.abrindo=Date.now()+t+1800;const B=$$(".bordo span",m);
  const vira=(c,d)=>{c.animate([{transform:"translateY(-26px) scaleX(1)",opacity:0},{transform:"none",opacity:1,offset:.4},{transform:"scaleX(1)",offset:.55},{transform:"scaleX(0)",offset:.72},{transform:"scaleX(1)",opacity:1}],{duration:560,delay:d,fill:"both",easing:"ease-out"});
    $("em",c).animate([{opacity:1},{opacity:1,offset:.71},{opacity:0,offset:.72},{opacity:0}],{duration:560,delay:d,fill:"both"})};
  B.slice(0,3).forEach((c,i)=>vira(c,t+i*70));t+=720;B.slice(3).forEach((c,i)=>vira(c,t+i*480));
}

/* resumo em texto pro WhatsApp */
function resumoTexto(s){
  const R=v=>"R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}),sg=v=>sinal(v)+R(Math.abs(v)),RISCO="━━━━━━━━━━━━━━";
  const J=semanais(),gi=J.indexOf(s),es=placar(s),d=s.date?data(s.date).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"}):"Sem data",nb=es.reduce((t,e)=>t+buyins(e,s),0);
  const L=["♠️♥️ *POKER SEMANAL* ♦️♣️","📅 "+d[0].toUpperCase()+d.slice(1),`👥 ${es.length} jogadores · 🪙 ${nb} buy-ins de ${R(vale(s))} · 💰 ${R(nb*vale(s))} na mesa`];
  const P=pagamentos(s);
  if(P.length){L.push(RISCO,"💸 *ACERTO*");const por={};P.forEach(x=>(por[x.from]=por[x.from]||[]).push(x));
    Object.entries(por).forEach(([de,l])=>{const q=l.every(x=>x.pago)?"✅":"⬜";
      if(l.length===1)L.push(`${q} *${nome(de)}* → ${nome(l[0].to)}: *${R(l[0].v)}*`);
      else{L.push(`${q} *${nome(de)}* paga ${R(l.reduce((t,x)=>t+x.v,0))}:`);l.forEach(x=>L.push(`      ↳ ${R(x.v)} pro ${nome(x.to)}${x.pago?" ✅":""}`))}})}
  if(gi>0&&gi===J.length-1){
    const tot=a=>{const m={},c={};a.forEach(x=>fixos(x).forEach(e=>{m[e.playerId]=(m[e.playerId]||0)+res(e);c[e.playerId]=(c[e.playerId]||0)+1}));return Object.entries(m).filter(([id])=>c[id]>=MIN).sort((x,y)=>y[1]-x[1])};
    const agora=tot(J),antes=tot(J.slice(0,-1)).map(([id])=>id);
    if(agora.length){L.push(RISCO,"📊 *RANKING GERAL*");agora.slice(0,5).forEach(([id,v],i)=>{const j=antes.indexOf(id),m=j<0?0:j-i;L.push(`${i?`${i+1}º`:"👑"} ${nome(id)} · ${sg(v)}${m>0?` ⬆️${m}`:m<0?` ⬇️${-m}`:""}`)})}}
  if((s.hands||[]).length)L.push("","🎴 *MÃOS DA NOITE*",...s.hands.map(h=>"• "+h.text));
  L.push(RISCO,"🔗 "+SITE);return L.join("\n");
}
/* o mesmo resumo em imagem, 1080 x 1350, no royal escuro */
async function desenhaResumo(s){
  try{await Promise.all([document.fonts.load("800 60px Cinzel"),document.fonts.load("800 30px Inter"),document.fonts.load("800 30px Indice","A")])}catch{}
  const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d"),Z="Cinzel,Georgia,serif",I="Inter,sans-serif",es=placar(s),im={};
  const abre=src=>new Promise(ok=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
  const defs=$("svg defs").outerHTML,solto=(x,w,h)=>abre("data:image/svg+xml,"+encodeURIComponent(x.replace("<svg ",`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `).replace(">",">"+defs)));
  const[cr]=await Promise.all([solto(COROA,216,162),...es.map(async e=>im[e.playerId]=FOTOS[e.playerId]&&await abre(`fotos/${FOTOS[e.playerId]}.jpg`))]);
  const deg=(x0,y0,x1,y1,...p)=>{const g=c.createLinearGradient(x0,y0,x1,y1);p.forEach(([k,v])=>g.addColorStop(k,v));return g};
  const ouro=(y0,y1)=>deg(0,y0,0,y1,[0,"#fff6d0"],[.4,"#f1cd72"],[.56,"#b17d22"],[.75,"#e8c068"],[1,"#fff0b8"]),METAL_=[[["#b98425",0],["#eec865",.16],["#fff3c4",.29],["#dcae4a",.44],["#c08c2c",.58],["#f4d681",.76],["#fff0ba",.84],["#c2902f",1]],[["#939ba5",0],["#fff",.3],["#9ea6b0",.6],["#fff",.84],["#a4abb4",1]],[["#8d4f20",0],["#ffd9b3",.3],["#98591f",.6],["#fbd2a8",.84],["#9c5c28",1]]];
  const metal=(i,x,y,w)=>deg(x,y,x+w,y+w*.25,...METAL_[i].map(([k,p])=>[p,k]));
  const caixa=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const txt=(t,x,y,f,k,al="left",max)=>{c.font=f;c.fillStyle=k;c.textAlign=al;c.fillText(t,x,y,max)};
  const cara=(id,x,y,r,anel)=>{c.beginPath();c.arc(x,y,r+anel,0,7);c.fillStyle=tom(id);c.fill();c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();if(im[id])c.drawImage(im[id],x-r,y-r,2*r,2*r);else txt(nome(id)[0],x,y+r*.36,`800 ${r}px ${I}`,"#fff","center");c.restore()};
  c.fillStyle=deg(0,0,0,H,[0,"#64192e"],[.42,"#360d19"],[1,"#150509"]);c.fillRect(0,0,W,H);
  let g=c.createRadialGradient(W/2,300,30,W/2,300,720);g.addColorStop(0,"rgba(233,197,108,.24)");g.addColorStop(1,"rgba(233,197,108,0)");c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle="rgba(226,185,95,.1)";c.lineWidth=1.5;for(let k=-H;k<W+H;k+=90){c.beginPath();c.moveTo(k,0);c.lineTo(k+H,H);c.moveTo(k,0);c.lineTo(k-H,H);c.stroke()}
  c.lineWidth=4;c.strokeStyle=metal(0,24,24,W-48);caixa(24,24,W-48,H-48,40);c.stroke();c.lineWidth=1.5;c.strokeStyle="rgba(233,197,108,.4)";caixa(38,38,W-76,H-76,30);c.stroke();
  c.font=`800 68px ${Z}`;const a="POKER ",b="SEMANAL",wa=c.measureText(a).width,x0=(W-wa-c.measureText(b).width)/2;txt(a,x0,130,c.font,deg(0,78,0,132,[0,"#fff"],[.45,"#e6dcc8"],[.6,"#a3977f"],[1,"#fff"]));txt(b,x0+wa,130,c.font,ouro(78,132));
  txt(porExtenso(s.date),W/2,186,`700 34px ${I}`,"#fff6e2","center");const nb=es.reduce((t,e)=>t+buyins(e,s),0);
  txt(`${es.length} jogadores, ${nb} buy-ins de R$ ${vale(s)}, R$ ${inteiro(nb*vale(s))} na mesa`,W/2,232,`500 27px ${I}`,"#e3c9cf","center");
  /* a carta dourada do vencedor */
  const w=es[0],n=naipeDe(w.playerId),su="co".includes(n)?"#a4121f":"#1b1214";c.save();c.translate(236,452);c.rotate(-.07);c.shadowColor="rgba(10,0,4,.6)";c.shadowBlur=34;c.shadowOffsetY=16;caixa(-122,-170,244,340,24);c.fillStyle=metal(0,-122,-170,244);c.fill();c.shadowColor="transparent";
  c.fillStyle="rgba(255,255,255,.07)";for(let k=-120;k<122;k+=4)c.fillRect(k,-168,1,336);c.lineWidth=2;c.strokeStyle="rgba(70,38,0,.5)";caixa(-110,-158,220,316,16);c.stroke();
  cara(w.playerId,0,16,88,6);if(cr)c.drawImage(cr,-66,-146,132,99);
  const canto=()=>{txt("A",-86,-112,"800 54px Indice,serif",su,"center");c.save();c.translate(-99,-102);c.scale(1.080,1.080);c.fillStyle=su;c.fill(new Path2D(NAIPE[n]));c.restore()};canto();c.save();c.rotate(Math.PI);canto();c.restore();
  c.restore();
  txt("Vencedor da noite",412,386,`700 29px ${I}`,"#f1cd72");txt(nome(w.playerId),410,466,`800 84px ${Z}`,"#fff6e2","left",590);txt(din(res(w)),411,542,`800 60px ${I}`,"#66da93","left",590);
  /* resultado da mesa */
  const mao_=(s.hands||[])[0],y0=664,fim=mao_?1188:1262,h=Math.min(74,(fim-y0)/es.length),r=Math.min(27,h/2-7);
  es.forEach((e,i)=>{const y=y0+i*h,m=y+h/2,v=res(e),bi=buyins(e,s);caixa(74,y+3,W-148,h-6,Math.min(18,h/3));c.fillStyle=i%2?"rgba(0,0,0,.16)":"rgba(255,214,190,.07)";c.fill();
    if(i<3&&v>0){c.beginPath();c.arc(120,m,21,0,7);c.fillStyle=metal(i,99,m-21,42);c.fill();txt(i+1,120,m+10,"800 28px Indice,serif","#2b1706","center")}else txt(i+1,120,m+10,"800 28px Indice,serif","#bda1a8","center");
    cara(e.playerId,186,m,r,4);txt(nome(e.playerId),232,m+12,`700 34px ${I}`,"#fff6e2");const l=c.measureText(nome(e.playerId)).width;if(bi>1)txt(`${bi} buy-ins`,248+l,m+11,`500 25px ${I}`,"#bda1a8");
    txt(din(v),W-104,m+13,`800 36px ${I}`,v>0?"#66da93":v<0?"#ff9285":"#bda1a8","right")});
  if(mao_){let t="“"+mao_.text+"”";c.font=`600 28px ${I}`;while(c.measureText(t).width>W-200&&t.length>10)t=t.slice(0,-2)+"…”";txt(t,W/2,1240,c.font,"#f1cd72","center")}
  txt("poker-semanal.netlify.app",W/2,1296,`600 25px ${I}`,"#d9b25a","center");
  return new Promise((ok,nao)=>cv.toBlob(b=>b?ok(b):nao(),"image/png"));
}

/* fotos do jogo */
const GAL={};
async function fotos(sid){
  const el=$("#fotos");if(!el||!S.db)return;
  try{if(!GAL[sid])GAL[sid]=(await(typeof sb!=="undefined"
      ?sb.from("docs").select("path,data").like("path","gal-"+sid+"/%").then(({data:d,error:e})=>{if(e)throw e;return(d||[]).map(r=>({id:r.path.split("/")[1],...r.data}))})
      :S.db.collection("gal-"+sid).get().then(q=>q.docs.map(d=>({id:d.id,...d.data()}))))).sort((a,b)=>(a.at||0)-(b.at||0))}catch{return}
  if(rota().id!==sid||!el.isConnected)return;$$("button",el).forEach(b=>b.remove());
  GAL[sid].forEach((p,i)=>{const b=document.createElement("button");b.style.backgroundImage=`url("${p.img}")`;b.setAttribute("aria-label",`Abrir foto ${i+1}`);b.onclick=()=>abreFoto(sid,i);el.append(b)});
  if(!GAL[sid].length&&!S.edita)el.outerHTML=`<p class="nota">Nenhuma foto dessa noite.</p>`;
}
function abreFoto(sid,i){
  const L=GAL[sid]||[],p=L[i],d=$("#luz");if(!p)return d.close();
  d.innerHTML=`<img alt="Foto ${i+1} de ${L.length}"><div>${L.length>1?`<button class="bt pq" id="fa" ${i?"":"disabled"} aria-label="Foto anterior">${ico("volta")}</button><button class="bt pq" id="fp" ${i<L.length-1?"":"disabled"} aria-label="Próxima foto">${ico("vai")}</button>`:""}${S.edita?`<button class="bt pq" id="fx">Apagar</button>`:""}<button class="bt pq" id="ff">Fechar</button></div>`;
  $("img",d).src=p.img;$("#ff").onclick=()=>d.close();if(!d.open)d.showModal();
  if($("#fa")){$("#fa").onclick=()=>abreFoto(sid,i-1);$("#fp").onclick=()=>abreFoto(sid,i+1)}
  if($("#fx"))$("#fx").onclick=e=>certeza(e.currentTarget,"Apagar mesmo?",async()=>{try{await S.db.collection("gal-"+sid).doc(p.id).delete();L.splice(i,1);d.close();fotos(sid)}catch(er){d.close();aviso(erro(er))}});
}
const encolhe=f=>new Promise((ok,nao)=>{const u=URL.createObjectURL(f),im=new Image;im.onerror=nao;im.onload=()=>{const k=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);
  let q=.72,o=c.toDataURL("image/jpeg",q);while(o.length>230000&&q>.35)o=c.toDataURL("image/jpeg",q-=.1);URL.revokeObjectURL(u);ok(o)};im.src=u});
async function mandaFotos(sid,arqs){
  const l=[...arqs];
  for(const[k,f]of l.entries()){aviso(`Enviando foto ${k+1} de ${l.length}…`);
    try{await S.db.collection("gal-"+sid).doc(Date.now().toString(36)+Math.random().toString(36).slice(2,6)).set({img:await encolhe(f),at:Date.now(),sid})}catch(e){aviso(e&&e.code?erro(e):"Não consegui abrir essa foto.");break}}
  delete GAL[sid];await fotos(sid);if(l.length)aviso("Fotos salvas");
}

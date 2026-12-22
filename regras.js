/* Poker Semanal, parte 4 de 4: regras, guia de mãos, registro de jogo, jogadores, avisos, navegação e banco. */

/* ===== regras ===== */
const FICHAS=[[5,"#c8312b","#7f1512",10],[10,"#2455bf","#12327c",10],[25,"#1f8f50","#0e5229",6],[50,"#4fb2e3","#1f77a5",4],[100,"#3a3236","#0f0b0d",0]];
const ficha=(v,c,e)=>`<svg viewBox="0 0 80 82" aria-hidden="true"><circle cx="40" cy="42" r="38" fill="${e}"/><circle cx="40" cy="39.5" r="38" fill="${c}"/><circle cx="40" cy="39.5" r="33" fill="none" stroke="#fff6dc" stroke-width="10" stroke-dasharray="13 21.560" transform="rotate(-11 40 39.5)"/><circle cx="40" cy="39.5" r="26.5" fill="#fffdf6"/><circle cx="40" cy="39.5" r="23.5" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/><text x="40" y="${v>99?47:48.5}" text-anchor="middle" font-family="Indice,serif" font-weight="800" font-size="${v>99?21:26}" fill="${e}">${v}</text><path d="M9 30C14 13 31 4 49 8" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"/></svg>`;
V.regras=()=>tela(`<div class="placa" style="margin-top:16px"><h1 class="fita" tabindex="-1">Regras da mesa</h1><p class="nota" style="margin:14px 0 16px">Um buy-in são 500 fichas. Separe assim:</p>
    <div class="fichas">${FICHAS.map(([v,c,e,q])=>`<div>${ficha(v,c,e)}<b>${q||"troca"}</b><small>${q?`de ${v}`:"depois"}</small></div>`).join("")}</div></div>
  <section class="painel"><h2>Regulamento da mesa</h2><p class="nota" style="margin-bottom:8px">32 artigos em 7 capítulos, versão de 15/12/2026.</p><div id="reg"></div></section>`,"estreita");
DEPOIS.regras=(novo,id)=>{
  $("#reg").append($("#regulamento").content.cloneNode(true));
  const a=id&&document.getElementById(id);if(a&&$("#reg").contains(a)){a.closest("details").open=true;a.classList.add("aqui");if(novo)a.scrollIntoView({block:"center"})}
};

/* ===== guia de mãos ===== */
const FAIXA={
  "UTG":"77+,A9s+,A5s-A4s,KTs+,QTs+,JTs,T9s,AJo+,KQo","UTG+1":"66+,A8s+,A5s-A3s,KTs+,QTs+,JTs,T9s,98s,AJo+,KQo","UTG+2":"66+,A7s+,A5s-A2s,K9s+,QTs+,J9s+,T9s,98s,87s,ATo+,KJo+",
  "MP":"55+,A2s+,K9s+,Q9s+,J9s+,T8s+,98s,87s,76s,ATo+,KJo+,QJo","HJ":"33+,A2s+,K8s+,Q9s+,J8s+,T8s+,97s+,87s,76s,65s,A9o+,KTo+,QTo+,JTo",
  "CO":"22+,A2s+,K5s+,Q7s+,J7s+,T7s+,96s+,86s+,75s+,65s,54s,A7o+,A5o,K9o+,Q9o+,J9o+,T9o","BTN":"22+,A2s+,K2s+,Q3s+,J5s+,T6s+,95s+,85s+,74s+,64s+,53s+,43s,A2o+,K7o+,Q8o+,J8o+,T8o+,97o+,87o",
  "SB":"22+,A2s+,K3s+,Q5s+,J6s+,T6s+,96s+,85s+,75s+,64s+,54s,A2o+,K8o+,Q9o+,J9o+,T9o"};
const ONDE={"UTG":"primeiro a falar, o mais fechado","UTG+1":"segundo a falar","UTG+2":"terceiro a falar","MP":"meio da mesa","HJ":"duas antes do botão","CO":"uma antes do botão","BTN":"botão, fala por último depois do flop","SB":"small blind, só o big blind depois de você"};
const lugares=n=>{const k=n-2,L=["UTG","UTG+1","UTG+2","MP","HJ","CO","BTN"];return[...(k>7?[...Array(k-7).fill("UTG"),...L]:L.slice(-k)),"SB","BB"]};
const RK="AKQJT98765432";
function abreFaixa(t){                          // "A9s+", "A5s-A2s", "77+" viram a lista de mãos
  const o=new Set(),r=c=>RK.indexOf(c);
  t.split(",").forEach(x=>{const m=x.match(/^(.)(.)([so]?)(\+?)(?:-(.)(.)[so]?)?$/);if(!m)return;const[,a,b,s,mais,,fim]=m;
    if(a===b)for(let i=mais?0:r(a);i<=r(a);i++)o.add(RK[i]+RK[i]);
    else if(fim)for(let j=r(b);j<=r(fim);j++)o.add(a+RK[j]+s);
    else for(let j=mais?r(a)+1:r(b);j<=r(b);j++)o.add(a+RK[j]+s)});
  return o;
}
S.guia={n:6,q:"BTN",up:false};
V.maos=()=>{
  const g=S.guia,L=lugares(g.n);let at=L.indexOf(g.q);if(at<0)at=0;g.q=L[at];if(g.i==null||L[g.i]!==g.q)g.i=at;const q=g.q;
  const pega=t=>FAIXA[q].split(",").filter(x=>t==="p"?x[0]===x[1]:x[0]!==x[1]&&x[2]===t).map(x=>x.replace(/[so]/g,"").replace("-"," a ")).join(", ");
  const bl=(t,s,l)=>`<div class="faz"><div><b>${t}</b>${s?`<small>${s}</small>`:""}</div>${l.map(([a,b])=>`<p>${a?`<small>${a}</small>`:""}${b}</p>`).join("")}</div>`;
  const r=g.up?bl("Reaumente","umas 3 vezes o aumento dele",[["","JJ ou melhor e AK"]])+(q==="BB"?bl("Pague","se o aumento for pequeno",[["Pares","22 a TT"],["Mesmo naipe","A2 a AQ, KT+, QT+, JT, T9, 98, 87"],["Naipes diferentes","AT a AQ, KJ+"]]):bl("Pague","",[["Pares","77 a TT"],["Mesmo naipe","AJ, AQ e KQ"]]))+bl("Largue","",[["","O resto"]])
    :q==="BB"?bl("Aumente","3 a 4 big blinds, mais 1 pra cada um que pagou",[["","99+, AJ+ e KQ"]])+bl("Passe","",[["","O resto. Você vê o flop de graça"]])
    :bl("Aumente","3 a 4 big blinds, mais 1 pra cada um que pagou",[["Pares",pega("p")],["Mesmo naipe",pega("s")],["Naipes diferentes",pega("o")]])+bl("Largue","",[["","O resto"]]);
  const N={SB:"Small blind (SB)",BB:"Big blind (BB)",BTN:"Botão (BTN)"},p=S.faixa||(FAIXA[q]?q:"BTN"),F=abreFaixa(FAIXA[p]);let c=0,cel="";
  for(let i=0;i<13;i++)for(let j=0;j<13;j++){const m=i===j?RK[i]+RK[i]:i<j?RK[i]+RK[j]+"s":RK[j]+RK[i]+"o",t=i===j?"p":i<j?"s":"o",on=F.has(m);if(on)c+={p:6,s:4,o:12}[t];cel+=`<i class="${on?t:""}">${m.slice(0,2)}</i>`}
  return tela(`<h1 class="titulao" tabindex="-1">Com que mão entrar?</h1><p class="nota">Pra estudar antes do jogo. Durante a mão, consultar o celular é proibido (art. 18).</p>
  <div class="duo"><section class="painel"><h2>O que eu faço?</h2><div class="lado-c">
    <label class="l" for="gn">Jogadores na mesa</label><select id="gn">${[3,4,5,6,7,8,9,10].map(n=>`<option ${n===g.n?"selected":""}>${n}</option>`).join("")}</select>
    <label class="l" for="gp">Onde você está</label><select id="gp">${L.map((x,i)=>`<option value="${i}" ${i===g.i?"selected":""}>${N[x]||`${i+1}º a falar (${x})`}</option>`).join("")}</select>
    <span class="l" id="gl">Já aumentaram?</span><div class="alterna" role="radiogroup" aria-labelledby="gl"><label><input type="radio" name="up" value="" ${g.up?"":"checked"}>Não</label><label><input type="radio" name="up" value="1" ${g.up?"checked":""}>Sim</label></div></div>
    <div style="margin-top:14px" aria-live="polite">${r}</div><p class="nota">T é o 10. O + quer dizer daí pra cima: AT+ é AT, AJ, AQ e AK.</p></section>
  <section class="painel"><h2>Mãos por posição</h2><p class="nota">Pra abrir aumentando, quando ninguém entrou antes de você.</p><div class="pils dentro" role="group" aria-label="Posição">${Object.keys(FAIXA).map(k=>`<button class="pil" data-f="faixa" data-k="${k}" aria-pressed="${k===p}">${k}</button>`).join("")}</div>
    <div class="pct"><b>${(c/1326*100).toFixed(1).replace(".",",")}% das mãos</b><span>${ONDE[p]}</span></div><div class="grade13" role="img" aria-label="Tabela das mãos que entram na posição ${p}">${cel}</div>
    <div class="leg"><span><i style="background:#cf4438"></i>par</span><span><i style="background:#d9ab46"></i>mesmo naipe</span><span><i style="background:#8a2341"></i>naipes diferentes</span></div></section></div>
  <section class="painel"><h2>Ajustes pra nossa mesa</h2><p>Se a mesa paga muito, aposte mais grande (3 a 4 big blinds) e diminua os blefes. Se todo mundo só completa o blind, aumente com a tabela da sua posição e um pouco mais forte.</p></section>`);
};
A.faixa=b=>{S.faixa=b.dataset.k;const x=$(".pils").scrollLeft;desenha();$(".pils").scrollLeft=x};
DEPOIS.maos=novo=>{const g=S.guia;$("#gn").onchange=e=>{g.n=+e.target.value;g.i=null;S.faixa=null;desenha();centraliza($(".pils"))};$("#gp").onchange=e=>{g.i=+e.target.value;g.q=lugares(g.n)[g.i];S.faixa=null;desenha();centraliza($(".pils"))};$$("[name=up]").forEach(r=>r.onchange=()=>{g.up=!!r.value;desenha()});if(novo)centraliza($(".pils"))};

/* ===== registrar ou editar jogo ===== */
const RASC="poker_rascunho";
const formNovo=()=>({id:null,date:hoje(),value:S.cfg.value===50?50:25,cpb:S.cfg.chips,rank:true,notes:"",g:[]});
function formDe(s){return{id:s.id,date:s.date||"",value:vale(s),cpb:cpb(s),rank:!fora(s),notes:s.notes||"",g:(s.entries||[]).map(e=>({id:e.playerId,b:buyins(e,s),f:String(noFim(e,s))}))}}
function lembra(){const e=$("#erro");if(e)e.textContent="";if(S.form&&!S.form.id)try{S.form.g.length?localStorage.setItem(RASC,JSON.stringify(S.form)):localStorage.removeItem(RASC)}catch{}}
function rascunho(){try{const f=JSON.parse(localStorage.getItem(RASC)||"null");return f&&Array.isArray(f.g)&&f.g.length?f:null}catch{return null}}
const quantas=()=>{const c={};semanais().forEach(s=>(s.entries||[]).forEach(e=>c[e.playerId]=(c[e.playerId]||0)+1));return c};
V.novo=id=>{
  if(!S.pronto)return ESPERA();
  if(!S.edita)return recado("Só leitura","Só quem edita o site registra jogos.");
  const s=id&&jogo(id);if(id&&!s)return NAO_ACHEI();
  if(!S.form||(S.form.id||"")!==(id||""))S.form=s?formDe(s):rascunho()||formNovo();
  const F=S.form,vz=quantas(),todos=[...S.gente.values()].sort((a,b)=>(vz[b.id]||0)-(vz[a.id]||0)),raro=p=>!p.doc&&!vz[p.id]&&!F.g.some(g=>g.id===p.id),conv=todos.filter(p=>p.convidado),cara=p=>`<button data-f="senta" data-id="${esc(p.id)}" aria-pressed="${F.g.some(g=>g.id===p.id)}">${rosto(p.id,54)}${esc(p.nome)}</button>`;
  const ult=semanais().at(-1);
  return tela(`<h1 class="titulao" tabindex="-1">${s?"Editar jogo":"Registrar jogo"}</h1>
    <div class="duo"><div><section class="painel"><h2>A noite</h2><div class="campos">
      <div><label class="l" for="fd">Data</label><input type="date" id="fd" value="${esc(F.date)}" max="${hoje()}"></div>
      <div><span class="l" id="lb">Buy-in</span><div class="alterna cheia" role="radiogroup" aria-labelledby="lb">${[25,50].map(v=>`<label><input type="radio" name="bv" value="${v}" ${F.value===v?"checked":""}>R$ ${v}</label>`).join("")}</div></div>
      <label class="chave"><span>Conta no ranking<small>Desligue se o jogo foi fora da mesa semanal.</small></span><input type="checkbox" role="switch" id="fr" ${F.rank?"checked":""}></label></div></section>
    <section class="painel"><h2>Quem jogou?</h2><div id="mesa-viva"></div>${!s&&ult?`<button class="bt todo pq" data-f="mesmos" style="margin-bottom:12px">Colocar os mesmos do último jogo</button>`:""}
      <div class="escolha">${todos.filter(p=>!p.convidado).map(cara).join("")}</div>
      <h3>Convidados, que não entram no ranking</h3><div class="escolha">${conv.filter(p=>!raro(p)).map(cara).join("")}</div>
      ${conv.some(raro)?`<details class="outros"><summary class="elo">Outros convidados</summary><div class="escolha">${conv.filter(raro).map(cara).join("")}</div></details>`:""}
      <div class="anotar"><input id="gente-nova" maxlength="40" placeholder="Nome da pessoa" aria-label="Nome de alguém novo"><button class="bt" data-f="novaPessoa">Adicionar</button></div></section></div>
    <div><section class="painel"><h2>Fichas no final</h2><p class="nota" style="margin-bottom:6px">Conte as fichas de cada um. Zero pra quem quebrou.</p><div id="contagem"></div><div id="total" aria-live="polite"></div><div id="resto"></div></section>
    <section class="painel"><h2>Observações</h2><textarea id="fo" rows="2" maxlength="500" placeholder="Ex.: Bentes fez quadra" aria-label="Observações">${esc(F.notes)}</textarea></section>
    <p class="erro" id="erro" role="alert"></p><button class="bt ouro todo salvar" data-f="salvar">Salvar jogo</button></div></div>`);
};
DEPOIS.novo=()=>{
  if(!S.form||!$("#fd"))return;const F=S.form;
  $("#fd").onchange=e=>{F.date=e.target.value;lembra()};$$("[name=bv]").forEach(r=>r.onchange=()=>{F.value=+r.value;lembra();F.g.forEach(linhaConta);soma()});
  $("#fr").onchange=e=>{F.rank=e.target.checked;lembra()};$("#fo").oninput=e=>{F.notes=e.target.value;lembra()};$("#gente-nova").onkeydown=e=>{if(e.key==="Enter")A.novaPessoa()};contagem();
};
/* a mesa do registro: senta quem foi escolhido e mostra o saldo de cada um enquanto as fichas são contadas */
function mesaViva(){
  const el=$("#mesa-viva"),F=S.form;if(!el||!F)return;const n=F.g.length,N=Math.max(8,n),falta=F.g.filter(g=>g.f==="").length,som=cent(F.g.reduce((t,g)=>t+(ganho(g)||0),0));
  el.innerHTML=`<div class="mesa viva"><div class="madeira"></div>${COPOS}<div class="pano"></div><div class="meio"><div class="bordo" aria-hidden="true">${"<span class=\"fe\"><em></em></span>".repeat(5)}</div><b>${n?pl(n,"jogador","jogadores"):"Quem jogou?"}</b><small>${!n?"toque nos rostos aí embaixo":falta===n?"agora conte as fichas":falta?`${falta===1?"falta":"faltam"} ${falta}`:som?`a soma dá ${din(som)}`:"a soma bate"}</small></div>
    ${Array.from({length:N},(_,i)=>{const g=F.g[i],p=volta360(i,N,43.6);if(!g)return `<span class="senta vaga" style="${p}"><i></i></span>`;const v=ganho(g);return `<button class="senta${naDireita(i,N)}" data-f="contar" data-id="${esc(g.id)}" style="${p}" aria-label="Contar as fichas de ${esc(nome(g.id))}">${rosto(g.id,N>9?38:44)}${g.b>1?`<span class="vezes">×${g.b}</span>`:""}<span class="tag"><b>${esc(nome(g.id))}</b><span class="num ${v===null?"":cor(v)}">${v===null?"fichas?":curto(v)}</span></span></button>`}).join("")}</div>`;
}
A.contar=b=>{const i=$(`.conta[data-id="${CSS.escape(b.dataset.id)}"] input`);if(i){i.scrollIntoView({block:"center",behavior:calmo()?"auto":"smooth"});i.focus({preventScroll:true})}};
const ganho=(g,F=S.form)=>g.f===""?null:cent((Number(g.f)-g.b*F.cpb)*F.value/F.cpb);
function contagem(){
  const F=S.form,el=$("#contagem");if(!el)return;
  el.innerHTML=F.g.length?F.g.map(g=>`<div class="conta" data-id="${g.id}">${rosto(g.id,42)}<span class="nm">${esc(nome(g.id))}</span><span class="passo"><button data-f="passo" data-n="-1" aria-label="Menos um buy-in de ${esc(nome(g.id))}"><i>${ico("menos")}</i></button><span></span><button data-f="passo" data-n="1" aria-label="Mais um buy-in de ${esc(nome(g.id))}"><i>${ico("mais")}</i></button></span><input inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" enterkeyhint="next" placeholder="fichas" value="${esc(g.f)}" aria-label="Fichas de ${esc(nome(g.id))} no final"><span class="res num"></span></div>`).join(""):`<div class="caixa"><p class="nota">Escolha quem jogou e a contagem aparece aqui.</p></div>`;
  $$("input",el).forEach((i,k,todos)=>{const g=F.g[k];i.oninput=()=>{g.f=i.value.replace(/\D/g,"").replace(/^0+(?=\d)/,"");if(g.f!==i.value)i.value=g.f;linhaConta(g);soma();lembra()};i.onfocus=()=>i.select();
    i.onkeydown=e=>{if(e.key!=="Enter")return;e.preventDefault();const p=todos.slice(k+1).find(x=>x.value==="");p?p.focus():i.blur()}});
  F.g.forEach(linhaConta);soma();
}
function linhaConta(g){const l=$(`.conta[data-id="${CSS.escape(g.id)}"]`);if(!l)return;const v=ganho(g);$(".passo span",l).textContent=pl(g.b,"buy-in","buy-ins");$("[data-n='-1']",l).disabled=g.b<=1;const r=$(".res",l);r.className="res num "+(v===null?"":cor(v));r.textContent=v===null?"":din(v)}
function soma(){
  const F=S.form,nb=F.g.reduce((t,g)=>t+g.b,0),tot=nb*F.cpb,vz=F.g.filter(g=>g.f===""),cont=F.g.reduce((t,g)=>t+(Number(g.f)||0),0),dif=tot-cont,f=v=>inteiro(Math.abs(v)),el=$("#total");
  const ok=F.g.length&&!vz.length&&!dif,ruim=F.g.length&&(dif<0||(!vz.length&&dif));
  if(el){el.className="fecha"+(ok?" ok":ruim?" ruim":"");el.innerHTML=!F.g.length?"":`<b>${ok?"As fichas batem":dif<0?`Sobram ${f(dif)} fichas`:`Faltam ${f(dif)} fichas`}</b><small>${f(cont)} de ${f(tot)}</small><span class="quanto"><i style="width:${tot?Math.min(100,cont/tot*100):0}%"></i></span><small>${pl(nb,"buy-in","buy-ins")}, ${reais(nb*F.value)} na mesa${ruim?". Confira as contagens":""}</small>`}
  mesaViva();
  const r=$("#resto");if(r)r.innerHTML=vz.length===1&&dif>=0&&F.g.length>1?`<button class="elo" data-f="resto">${esc(nome(vz[0].id))} ficou com o resto: ${f(dif)}</button>`:"";
  return{ok,ruim,vz,dif};
}
A.senta=b=>{const F=S.form,id=b.dataset.id,i=F.g.findIndex(g=>g.id===id);i<0?F.g.push({id,b:1,f:""}):F.g.splice(i,1);b.setAttribute("aria-pressed",i<0);lembra();contagem()};
A.mesmos=()=>{const F=S.form;semanais().at(-1).entries.forEach(e=>{if(!F.g.some(g=>g.id===e.playerId)&&S.gente.has(e.playerId))F.g.push({id:e.playerId,b:1,f:""})});$$(".escolha button").forEach(b=>b.setAttribute("aria-pressed",F.g.some(g=>g.id===b.dataset.id)));lembra();contagem()};
A.passo=b=>{const g=S.form.g.find(x=>x.id===b.closest(".conta").dataset.id);g.b=Math.max(1,g.b+ +b.dataset.n);linhaConta(g);soma();lembra()};
A.resto=()=>{const F=S.form,{vz,dif}=soma();if(vz.length!==1)return;vz[0].f=String(dif);lembra();contagem()};
A.novaPessoa=async()=>{const i=$("#gente-nova"),n=i.value.trim().slice(0,40);if(!n)return i.focus();
  let p=[...S.gente.values()].find(x=>semAcento(x.nome)===semAcento(n)||semAcento(x.inteiro)===semAcento(n));
  try{if(!p){const r=S.db.collection("players").doc(),ordem_=Date.now();await r.set({name:n,order:ordem_});p={id:r.id,nome:n,inteiro:n,orig:n,ordem:ordem_,convidado:false,doc:true};S.gente.set(p.id,p)}
    if(S.form&&rota().v==="novo"&&!S.form.g.some(g=>g.id===p.id))S.form.g.push({id:p.id,b:1,f:""});i.value="";lembra();desenha();aviso(`${p.nome} entrou na lista`)}catch(e){aviso(erro(e))}};
A.salvar=async b=>{
  const F=S.form,E=$("#erro"),diz=(t,foco)=>{E.textContent=t;(foco||E).scrollIntoView({block:"center",behavior:calmo()?"auto":"smooth"});if(foco)foco.focus({preventScroll:true})},{vz,dif}=soma();E.textContent="";
  if(F.g.length<4)return diz("A partida precisa de pelo menos 4 jogadores (art. 3º).");
  if(!F.date)return diz("Falta a data do jogo.",$("#fd"));
  if(vz.length)return diz(`Falta contar as fichas de ${vz.map(g=>nome(g.id)).join(", ")}. Zero se quebrou.`,$(`.conta[data-id="${CSS.escape(vz[0].id)}"] input`));
  if(dif&&!b.dataset.assim){b.dataset.assim=1;setTimeout(()=>delete b.dataset.assim,6000);return diz(`${dif<0?"Sobram":"Faltam"} ${inteiro(Math.abs(dif))} fichas na contagem. Confira, ou toque em Salvar de novo pra guardar assim mesmo.`)}
  const s=F.id&&jogo(F.id),agora=Date.now(),entries=F.g.map(g=>({playerId:g.id,chips:Number(g.f)-g.b*F.cpb,money:ganho(g),buyins:g.b,final:Number(g.f)}));
  const doc={date:F.date,tipo:F.rank?"semanal":"fora",label:s?s.label||"":"",buyinValue:F.value,chipsPerBuyin:F.cpb,notes:F.notes.trim().slice(0,500),entries,created:s&&s.created||agora,registeredAt:s&&s.registeredAt||agora,updated:agora};
  if(s){if(s.hands)doc.hands=s.hands;                                   // editar não pode apagar anotações nem pagamentos
    if(s.paid){const velho=new Map(acerto(s.entries||[]).map(x=>[x.from+">"+x.to,x.v]));doc.paid={};acerto(entries).forEach(x=>{const k=x.from+">"+x.to;if(s.paid[k]&&velho.get(k)===x.v)doc.paid[k]=s.paid[k]})}}
  b.disabled=true;b.textContent="Salvando…";
  try{const r=F.id?S.db.collection("sessions").doc(F.id):S.db.collection("sessions").doc();await r.set(doc);
    const novo={id:r.id,...doc},i=S.jogos.findIndex(x=>x.id===r.id);i<0?S.jogos.push(novo):S.jogos[i]=novo;S.form=null;S.temporada=undefined;try{localStorage.removeItem(RASC)}catch{}
    aviso(F.id?"Jogo atualizado":"Jogo salvo");S.abriu=false;if(F.id)volta("#jogo-"+r.id);else{S.troca=true;vai("#jogo-"+r.id,true)}}
  catch(e){diz(erro(e));b.disabled=false;b.textContent="Salvar jogo"}
};

/* ===== jogadores e ajustes ===== */
V.ajustes=()=>{
  if(!S.pronto)return ESPERA();
  if(!S.edita)return NAO_ACHEI();
  const usado=id=>S.jogos.some(s=>deles(s,id)),vz=quantas(),G=[...S.gente.values()].sort((a,b)=>(vz[b.id]||0)-(vz[a.id]||0));
  const um=p=>`<details class="pessoa" data-id="${esc(p.id)}" ${S.abre["g"+p.id]?"open":""}><summary>${rosto(p.id,44)}<span class="txt"><b>${esc(p.inteiro)}</b><small>${S.pix[p.id]?"Com chave Pix":"Sem chave Pix"}</small></span></summary>
    <label class="l" for="px-${esc(p.id)}">Chave Pix</label><input id="px-${esc(p.id)}" value="${esc(S.pix[p.id]||"")}" maxlength="80" autocomplete="off">
    ${p.doc?`<label class="chave"><span>Entra no ranking<small>Desligado, joga como convidado.</small></span><input type="checkbox" role="switch" data-r ${p.convidado?"":"checked"}></label>`:""}${p.doc&&!usado(p.id)?`<button class="elo" data-f="tiraPessoa" style="color:var(--perde)">Remover ${esc(p.nome)}</button>`:""}</details>`;
  return tela(`<h1 class="titulao" tabindex="-1">Jogadores</h1><p class="nota">Quem entra no ranking, quem é convidado e a chave Pix de cada um.</p>
    <div class="duo"><section class="painel"><h2>Entram no ranking</h2>${G.filter(p=>!p.convidado).map(um).join("")}
      <div class="anotar"><input id="gente-nova" maxlength="40" placeholder="Nome da pessoa" aria-label="Nome de alguém novo"><button class="bt" data-f="novaPessoa">Adicionar</button></div></section>
    <div><section class="painel"><h2>Convidados</h2>${G.filter(p=>p.convidado).map(um).join("")}</section>
    <section class="painel"><h2>Chaves Pix</h2><p class="nota">Quem tem o link do site vê as chaves. Prefira chave aleatória, e-mail ou celular, não o CPF.</p></section>
    <section class="painel"><h2>Buy-in padrão</h2><div class="lado-c"><span class="l" id="lv">Valor</span><div class="alterna" role="radiogroup" aria-labelledby="lv">${[25,50].map(v=>`<label><input type="radio" name="pv" value="${v}" ${S.cfg.value===v?"checked":""}>R$ ${v}</label>`).join("")}</div><label class="l" for="pc">Fichas por buy-in</label><input id="pc" inputmode="numeric" maxlength="6" value="${S.cfg.chips}"></div><p class="nota">Vale pros próximos registros. O valor também muda em cada jogo.</p></section>
    <section class="painel"><h2>Backup</h2><p class="nota">Um arquivo com todos os jogos, jogadores, anotações e fotos.</p><div class="fim"><button class="bt" data-f="baixar">Baixar</button><label class="bt" style="cursor:pointer">Restaurar<input type="file" accept=".json,application/json" id="volta-bk" class="so-arq"></label></div></section></div></div>`);
};
DEPOIS.ajustes=()=>{
  $$(".pessoa").forEach(d=>d.ontoggle=()=>S.abre["g"+d.dataset.id]=d.open);
  $$(".pessoa [data-r]").forEach(i=>i.onchange=()=>convida(pessoa(i.closest(".pessoa").dataset.id),i));
  $$(".pessoa [id^=px-]").forEach(i=>i.onchange=async()=>{const id=i.closest(".pessoa").dataset.id,m={...S.pix},t=i.value.trim();t?m[id]=t.slice(0,80):delete m[id];try{await S.db.doc("config/pix").set(m);S.pix=m;aviso(t?`Pix de ${nome(id)} salvo`:`Pix de ${nome(id)} apagado`)}catch(e){aviso(erro(e))}});
  const n=$("#gente-nova");if(n)n.onkeydown=e=>{if(e.key==="Enter")A.novaPessoa()};
  const cfg=async x=>{const c={...S.cfg,...x};try{await S.db.doc("config/settings").set({chipsPerBuyin:c.chips,valuePerBuyin:c.value});S.cfg=c;aviso("Padrão salvo")}catch(e){aviso(erro(e));desenha()}};
  $$("[name=pv]").forEach(i=>i.onchange=()=>cfg({value:+i.value}));const pc=$("#pc");if(pc)pc.onchange=()=>{const v=Math.round(Number(pc.value));if(v>0)cfg({chips:v});else pc.value=S.cfg.chips};
  const r=$("#volta-bk");if(r)r.onchange=()=>r.files[0]&&restaurar(r.files[0]);
};
async function convida(p,i){try{await S.db.collection("players").doc(p.id).set({name:p.orig,order:p.ordem||Date.now(),guest:!i.checked});aviso(i.checked?`${p.nome} entra no ranking`:`${p.nome} joga como convidado`)}catch(e){i.checked=!i.checked;aviso(erro(e))}}
A.tiraPessoa=b=>certeza(b,"Remover mesmo?",async()=>{try{await S.db.collection("players").doc(b.closest(".pessoa").dataset.id).delete()}catch(e){aviso(erro(e))}});
A.baixar=async()=>{
  aviso("Montando o backup…");const docs=[];
  for(const p of S.pessoa.values())if(p.doc)docs.push({path:"players/"+p.id,data:{name:p.orig,order:p.ordem||0,guest:p.convidado}});
  S.jogos.forEach(({id,legacy,...d})=>docs.push({path:"sessions/"+id,data:d}));docs.push({path:"config/settings",data:{chipsPerBuyin:S.cfg.chips,valuePerBuyin:S.cfg.value}});if(Object.keys(S.pix).length)docs.push({path:"config/pix",data:S.pix});
  for(const s of S.jogos)try{(await S.db.collection("gal-"+s.id).get()).docs.forEach(d=>docs.push({path:`gal-${s.id}/${d.id}`,data:d.data()}))}catch{}
  const arq=`poker-semanal-backup-${hoje()}.json`,txt=JSON.stringify({app:"poker-semanal",version:1,exportedAt:new Date().toISOString(),docs});
  let dl=null;try{dl=await window.claude.use("downloads")}catch{}
  try{if(dl)await dl.save({filename:arq,data:txt});else{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"application/json"}));a.download=arq;a.click()}aviso("Backup pronto")}catch{aviso("O backup não foi salvo.")}
};
async function restaurar(f){
  let b;try{b=JSON.parse(await f.text());if(b.app!=="poker-semanal"||!Array.isArray(b.docs))throw 0}catch{return aviso("Esse arquivo não é um backup do Poker Semanal.")}
  aviso(`Trazer ${b.docs.length} itens de volta? O que tiver o mesmo nome é trocado.`,"Restaurar",async()=>{let n=0;try{for(const d of b.docs){const[c,...r]=d.path.split("/");await S.db.collection(c).doc(r.join("/")).set(d.data);if(++n%5===0)aviso(`Restaurando ${n} de ${b.docs.length}…`)}Object.keys(GAL).forEach(k=>delete GAL[k]);aviso("Backup restaurado")}catch(e){aviso(erro(e))}},20000);
}

/* ===== avisos, confirmação, cópia ===== */
let tAviso;function aviso(t,bt,fn,ms){const a=$("#aviso");clearTimeout(tAviso);a.textContent="";const s=document.createElement("span");s.textContent=t;a.append(s);if(bt){const b=document.createElement("button");b.textContent=bt;b.onclick=()=>{a.classList.remove("vis");fn()};a.append(b)}a.classList.add("vis");tAviso=setTimeout(()=>a.classList.remove("vis"),ms||(bt?6000:3200))}
function certeza(b,t,fn){if(b.dataset.certo){delete b.dataset.certo;return fn()}const h=b.innerHTML;b.dataset.certo=1;b.textContent=t;b.classList.add("certeza");setTimeout(()=>{if(b.isConnected&&b.dataset.certo){delete b.dataset.certo;b.innerHTML=h;b.classList.remove("certeza")}},4000)}
async function copiar(t,ok){try{await navigator.clipboard.writeText(t);aviso(ok)}catch{aviso("Seu navegador não deixou copiar.")}}
function erro(e){const c=e&&e.code;
  if(c==="pin_cancel")return"Sem o código da mesa não dá pra gravar.";
  if(c==="pin")return"Código da mesa errado.";
  if(c==="invalid_argument"||c==="permission_denied")return"Sua conta só pode ver o site, não mudar.";
  if(c==="quota_exceeded")return"O espaço do site acabou. Apague fotos antigas pra liberar.";
  if(c==="resource_exhausted")return"Muita coisa de uma vez. Espere uns segundos e tente de novo.";
  return"Não deu pra salvar. Confira a internet e tente de novo."}

/* ===== navegação ===== */
const ABA={ranking:"ranking",campeoes:"campeoes",perfil:"ranking",ajustes:"ajustes",jogos:"jogos",jogo:"jogos",contas:"jogos",novo:"jogos",estatisticas:"estatisticas",regras:"regras",maos:"maos"};
const rota=()=>{const[v,...r]=decodeURIComponent(location.hash.slice(1)).split("-");return Object.hasOwn(V,v)?{v,id:r.join("-")}:{v:"ranking",id:""}};
function vai(h,no_lugar){                       // no_lugar: troca a página atual em vez de empilhar outra no "voltar"
  if(location.hash===h){desenha(true);scrollTo(0,0);return}
  S.clique=true;if(no_lugar)try{S.passos=(S.passos||0)-1;history.replaceState(null,"",location.href.split("#")[0]+h);return mudou()}catch{S.passos++}
  location.hash=h;
}
const volta=h=>{if(S.passos>0){S.passos--;history.back()}else vai(h,true)};
function desenha(novo){
  const{v,id}=rota(),app=$("#app"),y=scrollY,a=$("#anota"),guarda=!novo&&a?{t:a.value,foco:document.activeElement===a}:null,ps=!novo&&$(".pils")?$(".pils").scrollLeft:0;
  fixos_();app.innerHTML=V[v](id);
  if(guarda&&$("#anota")){$("#anota").value=guarda.t;if(guarda.foco)$("#anota").focus({preventScroll:true})}
  if(ps)$(".pils").scrollLeft=ps;
  if(!novo)scrollTo(0,y);
  if(S.pronto&&DEPOIS[v])DEPOIS[v](novo,id);
}
let aqui=location.hash;menu(false);
function mudou(){
  if(aqui===location.hash)return;if($("#folha").open)$("#folha").close();menu(false);S.rolagem[aqui]=scrollY;aqui=location.hash;const clique=S.clique,troca=S.troca;S.clique=S.troca=false;if(clique)S.passos=(S.passos||0)+1;S.abre={};
  desenha(true);if(!(rota().v==="regras"&&rota().id))scrollTo(0,clique?0:S.rolagem[aqui]||0);
  const h=$("#app h1");if(h&&clique&&!troca)h.focus({preventScroll:true});
}
addEventListener("hashchange",mudou);
A.voltar=(b,e)=>{e.preventDefault();volta(b.getAttribute("href"))};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-f]");if(b&&A[b.dataset.f]&&!b.disabled)return A[b.dataset.f](b,e);
  const a=e.target.closest("a[href^='#']");if(a){e.preventDefault();if($("#folha").open)$("#folha").close();menu(false);vai(a.getAttribute("href"))}
});
["luz","folha"].forEach(i=>$("#"+i).addEventListener("click",e=>{if(e.target===e.currentTarget)e.currentTarget.close()}));   // tocar fora fecha
try{history.scrollRestoration="manual"}catch{}

/* ===== banco ===== */
function chegou(q){
  S.veio[q]=true;S.pronto=S.veio.players&&S.veio.sessions;if(S.pronto)clearTimeout(S.tDemora);
  const{v}=rota(),f=document.activeElement;
  if(v==="novo"&&$("#fd"))return;                                       // não mexe num registro pela metade
  if(v==="ajustes"&&f&&f.matches(".pessoa [id^=px-],#gente-nova,#pc"))return;
  if(!S.pronto)return;                                                  // espera as cartas terminarem de virar antes de redesenhar
  clearTimeout(S.tDes);S.tDes=setTimeout(()=>{const p=!S.viu;S.viu=true;desenha(p)},Math.max(20,(S.abrindo||0)-Date.now()));
}
async function comeca(guardado){
  if(guardado&&guardado.form)S.form=guardado.form;
  desenha(true);S.tDemora=setTimeout(()=>{if(!S.pronto){S.demora=true;desenha()}},10000);
  let db=null;try{db=window.claude&&await window.claude.use("db")}catch{}
  if(!db){clearTimeout(S.tDemora);S.semBanco=true;return desenha(true)}
  S.db=db;S.edita=true;
  try{const u=await window.claude.use("user");if(u&&u.can&&await u.can("data.write")===false){S.edita=false;desenha()}}catch{}
  const falha=e=>{if(!(e&&e.code==="revoked")&&!S.pronto){S.demora=true;desenha()}};
  db.collection("players").onSnapshot(q=>{
    const tem=new Set(q.docs.map(d=>d.id)),L=[...q.docs.map(d=>({id:d.id,...d.data()})),...OLD.players.filter(p=>!tem.has(p.id))].filter(p=>p.name&&!OLD.merge[p.id]).sort((a,b)=>(a.order||0)-(b.order||0));
    const curta=n=>n.replace(/ \(.+\)$/,"");S.gente=new Map(L.map(p=>{const f=OLD.full[p.id]||p.name;return[p.id,{id:p.id,orig:p.name,inteiro:f,nome:curta(f),ordem:p.order,convidado:p.guest!==undefined?!!p.guest:OLD.guestIds.includes(p.id),doc:true}]}));
    Object.entries(OLD.guests).forEach(([id,n])=>{if(!S.gente.has(id))S.gente.set(id,{id,inteiro:n,nome:curta(n),convidado:true})});S.fila=L.filter(p=>!convidado(p.id)).map(p=>p.id);chegou("players")},falha);
  db.collection("sessions").onSnapshot(q=>{
    const L=q.docs.map(d=>{const s={id:d.id,...d.data()};delete s.fixed;s.entries=(s.entries||[]).map(e=>OLD.merge[e.playerId]?{...e,playerId:OLD.merge[e.playerId]}:e);if(!s.date&&OLD.dates[s.id]){s.date=OLD.dates[s.id];s.label="";s.legacy=true}return s}),tem=new Set(L.map(s=>s.id));
    S.jogos=[...L,...OLD.sessions.filter(s=>!tem.has(s.id)).map(s=>({...s}))].filter(s=>!s.deleted);chegou("sessions")},falha);
  db.doc("config/pix").onSnapshot(d=>{S.pix=d.exists?{...d.data()}:{};chegou("pix")},()=>{});
  db.doc("config/settings").onSnapshot(d=>{if(d.exists){const x=d.data();S.cfg={chips:Number(x.chipsPerBuyin)||500,value:Number(x.valuePerBuyin)||25}}chegou("settings")},()=>{});
}
/* fichas e naipes que caem quando o site abre e ficam parados no fundo */
function chuva(){
  const el=$("#chuva"),n=innerWidth<560?5:8,U=(a,b)=>a+Math.random()*(b-a),F=["#7a1c36","#1e4fb8","#1f8a4c","#26262c"];
  el.innerHTML=Array.from({length:n},(_,i)=>{const[x,y]=i<2?[i?U(85,93):U(-2,9),U(-3,4)]:[i%2?U(-9,0):U(91,98),U(16,92)];   // só nas beiradas, pra não atrapalhar a leitura
    const s=`left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--r:${U(-38,38).toFixed(0)}deg;--x:${U(-120,120).toFixed(0)}px;--t:${U(1.7,2.7).toFixed(2)}s;--a:${U(0,.4).toFixed(2)}s;--op:${(i<2?U(.14,.2):U(.2,.32)).toFixed(2)};--f:${F[(i>>1)%4]}`;
    return i%2?naipe("ecop"[Math.floor(U(0,4))]).replace("<svg ",`<svg style="${s}" `):`<span class="f" style="${s}"></span>`}).join("");
}
chuva();
{const H=window.claude&&window.claude.hot;if(H&&H.snapshot)H.snapshot(()=>({form:S.form}));H&&H.ready?H.ready(comeca):comeca(H&&H.data||{})}

/* Noite a noite, Quem ganha de quem e Retrospectiva da temporada.
   Usa as contas do index.html (computeStats, reg, resultOf, seasonResult...) e só desenha. */
(function(){
const FOCO={deco:[.17,.32,2.5],ariel:[.6,.37,1.9],baby:[.43,.36,1.7],bentes:[.62,.33,1.75],bernardo:[.5,.42,1.7],brian:[.52,.5,1.25],cebola:[.54,.42,1.7],celani:[.53,.4,1.75],daniel:[.5,.42,1.25],miguel:[.42,.38,1.35],pepe:[.5,.27,2.5],plinio:[.5,.35,1.2],rodrigo:[.47,.42,1.35],salazar:[.47,.6,1.05]};
const foto=(id,z=1,min=1.001)=>{const src=PHOTOS[id];if(!src)return"";const [x,y,f]=FOCO[(src.match(/([a-z]+)\.\w+$/)||[])[1]]||[.5,.5,1],k=Math.max(min,f*z),p=a=>Math.max(0,Math.min(100,(a*k-.5)/(k-1)*100)).toFixed(1);
  return `background-image:url(${src});background-size:${(k*100).toFixed(0)}% auto;background-position:${p(x)}% ${p(y)}%`};
const rosto=(id,t)=>PHOTOS[id]?`<span class="rt" style="--t:${t}px;${foto(id)}"></span>`:`<span class="rt" style="--t:${t}px;background:${pcolor(id)}">${esc(initials(pname(id)))}</span>`;
/* naipes desenhados: o iPhone troca o caractere por emoji */
const NQ={"♠":"M12 1.5C9 6 3 9 3 14.2a4.6 4.6 0 0 0 7.9 3.2c-.2 2-1 3.700-2.600 5.100h7.400c-1.600-1.400-2.400-3.100-2.600-5.100A4.600 4.600 0 0 0 21 14.200C21 9 15 6 12 1.500z","♥":"M12 21.500C5 15.800 2 12.300 2 8.300A5.300 5.300 0 0 1 12 5.900a5.300 5.300 0 0 1 10 2.400c0 4-3 7.500-10 13.200z","♦":"M12 1.500 20 12l-8 10.500L4 12z","♣":"M12 1.500a4.700 4.700 0 0 0-3.900 7.300A4.800 4.800 0 1 0 10.900 16.300c-.2 2.300-1 4.500-2.600 6.200h7.400c-1.600-1.700-2.400-3.900-2.600-6.200a4.800 4.800 0 1 0 2.800-7.500A4.700 4.700 0 0 0 12 1.500z"};
const nq=n=>`<svg class="nq" viewBox="0 0 24 24" aria-hidden="true"><path d="${NQ[n]}"/></svg>`;
const N=id=>esc(sname(id)),int=v=>Math.round(v).toLocaleString("pt-BR"),din=v=>(v>0?"+":v<0?"−":"")+"R$\u00a0"+Math.abs(v).toLocaleString("pt-BR",{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}),dinC=v=>(v>0?"+":v<0?"−":"")+"R$\u00a0"+int(Math.abs(v)),cheio=v=>"R$\u00a0"+int(v),r2=v=>Math.round(v*100)/100;
const dm=d=>fmtDate(d).slice(0,5),pl=(n,a,b)=>`${n} ${n===1?a:b}`,noites=n=>pl(n,"noite","noites"),maiusc=t=>t?t[0].toUpperCase()+t.slice(1):t,dec=v=>v.toLocaleString("pt-BR",{maximumFractionDigits:1});
const DS=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"],MS=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const extenso=d=>{const x=new Date(d+"T12:00:00");return `${DS[x.getDay()]}, ${x.getDate()} de ${MS[x.getMonth()]}`};
const ORD=["","primeira","segunda","terceira","quarta","quinta","sexta","sétima","oitava","nona","décima","11ª","12ª","13ª","14ª","15ª","16ª","17ª","18ª","19ª","20ª"],ordinal=n=>ORD[n]||n+"ª";
const indice=i=>["A","2","3","4","5","6","7","8","9","10","J","Q","K"][i]||String(i+1);
const lista=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" e "+l[l.length-1];

/* ---------- dados ---------- */
function noitesDa(k){return seasonResult(k).sub.map(s=>{const m=e=>({id:e.playerId,v:resultOf(e),b:buyinsOf(e,s)}),ord=(a,b)=>b.v-a.v;
  return {s,d:s.date,val:sessVal(s),e:reg(s).map(m).sort(ord),todos:(s.entries||[]).map(m).sort(ord),notas:[...String(s.notes||"").split(/[;\n,]+/),...(s.hands||[]).map(h=>h.text||"")].map(t=>t.trim()).filter(Boolean)}}).filter(n=>n.e.length)}
const dele=(n,id)=>n.e.find(e=>e.id===id);
function tabela(L){const P={};L.forEach(n=>n.e.forEach(e=>{const p=P[e.id]||(P[e.id]={id:e.id,n:0,t:0,a:0,b:0,inv:0,best:-1e9,pior:1e9});p.n++;p.t=r2(p.t+e.v);if(e.v>0)p.a++;p.b+=e.b;p.inv+=e.b*n.val;p.best=Math.max(p.best,e.v);p.pior=Math.min(p.pior,e.v)}));return Object.values(P).sort((a,b)=>b.t-a.t||b.a-a.a||b.best-a.best)}
function duelo(a,b,L){let va=0,vb=0,n=0;L.forEach(x=>{const p=dele(x,a),q=dele(x,b);if(!p||!q)return;n++;if(p.v>q.v)va++;else if(q.v>p.v)vb++});return {a,b,n,va,vb}}
function ultimaTemporada(min){const ks=[...new Set(computeStats().ses.filter(s=>s.date).map(s=>qOf(s.date)))].filter(k=>k>=FIRST_SEASON).sort().reverse();return ks.find(k=>seasonResult(k).sub.length>=min)||null}
/* freguês e carrasco pedem 2 vitórias de diferença; o maior rival é o placar mais apertado */
function trio(id,L,ids){const T=ids.filter(b=>b!==id).map(b=>duelo(id,b,L)).filter(d=>d.n>=3),s=d=>d.va-d.vb,ja=new Set,pega=(ok,f)=>{const d=T.filter(d=>!ja.has(d.b)&&ok(d)).sort(f)[0];if(d)ja.add(d.b);return d};
  const fr=pega(d=>s(d)>1,(x,y)=>s(y)-s(x)||x.vb-y.vb),ca=pega(d=>s(d)<-1,(x,y)=>s(x)-s(y)||x.va-y.va),ri=pega(d=>Math.abs(s(d))<=d.n/3,(x,y)=>(y.n-2*Math.abs(s(y)))-(x.n-2*Math.abs(s(x)))||y.n-x.n);
  return [["Maior rival",ri],["Freguês",fr],["Carrasco",ca]].filter(x=>x[1])}
const VAL={as:"A",ases:"A",rei:"K",reis:"K",dama:"Q",damas:"Q",valete:"J",valetes:"J",dez:"10",nove:"9",noves:"9",oito:"8",oitos:"8",sete:"7",setes:"7",seis:"6",cinco:"5",cincos:"5",quatro:"4",quatros:"4",tres:"3",dois:"2"};
const MAO={quadra:"quadra",sf:"straight flush",royal:"royal flush"};
/* mãos raras das anotações; "banheiro" fica guardado pra contar a história */
/* sem o valor anotado, cada mão ganha um valor de enfeite, sempre o mesmo e sem repetir em seguida */
const QUADRAS=["8","K","5","J","10","3","Q","7","4","9","6","2"],SEQ=[["5","6","7","8","9"],["7","8","9","10","J"],["4","5","6","7","8"],["8","9","10","J","Q"]];
function maosDa(k){let iq=0,is=0;return handEvents(seasonResult(k).sub).map(h=>{const txt=normTxt([h.s.notes||"",...(h.s.hands||[]).map(x=>x.text||"")].join(";")).split(/[;,\n]+/).find(t=>/banheiro/.test(t)&&t.includes(normTxt(sname(h.id))));const cl=normTxt([h.s.notes||"",...(h.s.hands||[]).map(x=>x.text||"")].join(";")).split(/[;,.\n]+/).find(t=>/quadra/.test(t)&&[normTxt(sname(h.id)),...(ALIAS[h.id]||[])].some(x=>t.includes(x))),q=h.t==="quadra"&&cl&&(cl.match(/quadra de (\w+)/)||[])[1];
  return {...h,d:h.s.date,banheiro:!!txt&&h.fold,x:q?VAL[q]||(/^([2-9]|10|[ajqk])$/.test(q)?q.toUpperCase():""):""}}).map(h=>h.t==="quadra"?{...h,x:h.x||QUADRAS[iq++%QUADRAS.length]}:h.t==="sf"?{...h,x:SEQ[is++%SEQ.length]}:h)}
/* um título por pessoa, tirado dos números e das anotações */
function titulos(k){
  const L=noitesDa(k),R=seasonResult(k).rows,T=tabela(L),o={},da=(id,t,d)=>{if(id&&!o[id]&&T.some(p=>p.id===id))o[id]={t,d}},acha=(f,min=-1e9)=>{let m=null,v=min;T.forEach(p=>{if(o[p.id])return;const x=f(p);if(x!=null&&x>v){v=x;m=p}});return m};
  const H=maosDa(k),todas=L.flatMap(n=>n.e.map(e=>({...e,n}))),mel=todas.reduce((m,e)=>e.v>m.v?e:m),c=R[0]&&T.find(p=>p.id===R[0].id);
  if(c&&c.t>0&&seasonOver(k))da(c.id,"Campeão",`${din(c.t)} em ${noites(c.n)}`);
  L.forEach(n=>n.notas.forEach(t=>{const m=normTxt(t).match(/quebrou (?:a|o|um|uma) (\w+)/);if(!m)return;const q=T.find(p=>[normTxt(sname(p.id)),...(ALIAS[p.id]||[])].some(x=>normTxt(t).includes(x)));if(q)da(q.id,"Quebra-"+m[1],`quebrou a ${m[1]} em ${dm(n.d)}`)}));
  const bh=H.find(h=>h.banheiro);if(bh)da(bh.id,"Fold remoto",`foldou ${MAO[bh.t]} do banheiro em ${dm(bh.d)}`);
  da(mel.id,"Recordista",`${din(mel.v)} em ${dm(mel.n.d)}, a maior noite da temporada`);
  let p=acha(p=>p.b);if(p)da(p.id,"Banco da mesa",`${p.b} buy-ins, ${cheio(p.inv)} em fichas`);
  p=acha(p=>p.n>=MIN_RANK&&p.best>0&&p.pior<0?p.best-p.pior:null,150);if(p)da(p.id,"Montanha-russa",`foi de ${din(p.pior)} a ${din(p.best)}`);
  H.filter(h=>!h.fold).forEach(h=>da(h.id,"Mão de ouro",`ganhou com ${MAO[h.t]} em ${dm(h.d)}`));
  p=acha(p=>p.t<0&&p.a/p.n>=.6?-Math.abs(p.t):null);if(p)da(p.id,"Quase",`no lucro em ${p.a} de ${p.n} noites, mas terminou em ${din(p.t)}`);
  const ult={};L.forEach(n=>{const m=n.e[n.e.length-1].v;if(m<0)n.e.filter(e=>e.v===m).forEach(e=>ult[e.id]=(ult[e.id]||0)+1)});p=acha(p=>ult[p.id]||0,1);if(p)da(p.id,"Lanterna",`fechou ${ult[p.id]} de ${p.n} noites em último`);
  const frio=id=>{let c=0;L.forEach(n=>{const e=dele(n,id);if(e)c=e.v<0?c+1:0});return c};p=acha(p=>frio(p.id),2);if(p)da(p.id,"Pé-frio",`${frio(p.id)} noites seguidas perdendo`);
  p=acha(p=>-p.n,-MIN_RANK);if(p)da(p.id,"Turista",`foi em ${p.n} de ${L.length} noites`);
  T.forEach(p=>da(p.id,p.n<MIN_RANK?"Só de passagem":"Na moita",`${din(p.t)} em ${noites(p.n)}`));return o}

/* ---------- noite a noite: quem mais ganhou em cima, quem mais perdeu embaixo ---------- */
function renderNoites(){
  const el=$("noitesCard");if(!el)return;const k=S.season&&seasonResult(S.season).sub.length?S.season:ultimaTemporada(1);
  if(!k){el.classList.add("hidden");return}el.classList.remove("hidden");
  const L=noitesDa(k),h=11,W=n=>n.e.filter(e=>e.v===n.e[0].v&&e.v>0),B=n=>{const m=n.e[n.e.length-1].v;return m<0?n.e.filter(e=>e.v===m):[]};
  const mx=Math.max(1,...L.map(n=>Math.max(0,n.e[0].v))),mn=Math.max(1,...L.map(n=>Math.max(0,-n.e[n.e.length-1].v))),alt=v=>Math.max(3,Math.abs(v)/25*h).toFixed(1);
  const sel=S.noiteSel&&L.some(n=>n.s.id===S.noiteSel)?S.noiteSel:null;
  const tag=(l,cl)=>l.length>1?`<em class="${cl}">+${l.length-1}</em>`:"";
  const col=(n,i)=>{const w=W(n),b=B(n);return `<button type="button" class="nn-c${sel===n.s.id?" on":""}" data-nn="${esc(n.s.id)}" aria-label="${esc(`${dm(n.d)}: ${w.length?sname(w[0].id)+" "+din(w[0].v):"ninguém no lucro"}, ${b.length?sname(b[0].id)+" "+din(b[0].v):""}`)}"><span class="nn-u">${w.length?`<span class="nn-r">${rosto(w[0].id,28)}${tag(w,"")}</span><i class="fx o" style="height:${alt(w[0].v)}px"></i>`:""}</span><b>${indice(i)}</b><span class="nn-d">${b.length?`<i class="fx v" style="height:${alt(b[0].v)}px"></i><span class="nn-r">${rosto(b[0].id,28)}${tag(b,"")}</span>`:""}</span></button>`};
  const x=sel&&L.find(n=>n.s.id===sel),leit=!x?"Toque numa noite pra ver quem foi.":`<b>${dm(x.d)}</b> ${W(x).length?`${lista(W(x).map(e=>N(e.id)))} levou <b class="pos">${brl(x.e[0].v)}</b>`:"Ninguém saiu no lucro"}${B(x).length?`, ${lista(B(x).map(e=>N(e.id)))} ${B(x).length>1?"perderam":"perdeu"} <b class="neg">${brlPlain(Math.abs(B(x)[0].v))}</b>${B(x).length>1?" cada":""}`:""}. <button type="button" class="nn-ver" id="nnVer">Ver o jogo ›</button>`;
  const ant=el.querySelector(".nn"),rol=ant?ant.scrollLeft:null;
  el.innerHTML=`<h2>Noite a noite</h2><p class="muted" style="margin:0 0 12px">Em cima, quem mais ganhou. Embaixo, quem mais perdeu. Cada ficha vale R$ 25.</p>
    <div class="nn" style="--n:${L.length};--u:${(mx/25*h+44).toFixed(0)}px;--d:${(mn/25*h+44).toFixed(0)}px"><div class="nn-g">${L.map(col).join("")}</div></div><p class="nn-l" aria-live="polite">${leit}</p>`;
  const nn=el.querySelector(".nn");nn.scrollLeft=rol==null?nn.scrollWidth:rol;
  el.querySelectorAll("[data-nn]").forEach(b=>b.onclick=()=>{S.noiteSel=S.noiteSel===b.dataset.nn?null:b.dataset.nn;renderNoites()});
  if($("nnVer"))$("nnVer").onclick=()=>openGame(sel);
}

/* ---------- quem ganha de quem ---------- */
function renderContra(){
  const el=$("contraCard");if(!el)return;const ses=computeStats().ses,L=ses.map(s=>({e:reg(s).map(e=>({id:e.playerId,v:resultOf(e)}))}));
  const {list}=computeStats(),T=rankSort(list.filter(p=>p.n>=MIN_RANK),ses).map(p=>p.id);
  if(T.length<3){el.classList.add("hidden");return}el.classList.remove("hidden");
  const tom=s=>{const p=Math.round(38+Math.min(1,Math.abs(s)/6)*62);return `--p:${p}%`},[sa,sb]=(S.contra||"|").split("|"),d=sa&&duelo(sa,sb,L);
  el.innerHTML=`<h2>Quem ganha de quem</h2><p class="muted" style="margin:0 0 10px">Leia pela linha: dourado é quem leva a melhor, vinho é quem apanha.</p>
   <p class="ct-l" aria-live="polite">${d&&d.n?`<b>${N(sa)} ${d.va} × ${d.vb} ${N(sb)}</b> em ${noites(d.n)} <button type="button" class="nn-ver" id="ctVer">Ver noite a noite ›</button>`:"Toque num quadrado pra ver o placar."}</p>
   <div class="ct" style="--n:${T.length}"><span></span>${T.map(b=>`<span class="ct-h">${rosto(b,22)}</span>`).join("")}${T.map(a=>`<span class="ct-n" data-prof="${esc(a)}">${rosto(a,24)}<b>${N(a)}</b></span>${T.map(b=>{if(a===b)return `<span class="ct-x"></span>`;const q=duelo(a,b,L),s=q.va-q.vb;return q.n?`<button type="button" data-ct="${esc(a)}|${esc(b)}" class="${s>0?"g":s<0?"p":"e"}${S.contra===a+"|"+b?" on":""}" style="${tom(s)}" aria-label="${N(a)} ${q.va} a ${q.vb} contra ${N(b)}"></button>`:`<span class="ct-0" title="nunca jogaram juntos"></span>`}).join("")}`).join("")}</div>
   <p class="muted" style="margin:10px 0 0;font-size:12px">Quanto mais forte a cor, maior a diferença. Claro é empate, ponto é quem nunca se enfrentou. Entram os que têm ${MIN_RANK} jogos ou mais.</p>`;
  el.querySelectorAll("[data-ct]").forEach(b=>b.onclick=()=>{S.contra=b.dataset.ct;renderContra()});
  if($("ctVer"))$("ctVer").onclick=()=>openRival(sa,sb);
  el.querySelectorAll("[data-prof]").forEach(b=>b.onclick=()=>openProfile(b.dataset.prof));
}
function renderConvidados(){
  const el=$("convCard");if(!el)return;const c={};S.sessions.forEach(s=>(s.entries||[]).forEach(e=>{if(isGuest(e.playerId))c[e.playerId]=(c[e.playerId]||0)+1}));
  const l=Object.entries(c).sort((a,b)=>b[1]-a[1]);el.classList.toggle("hidden",!l.length);
  el.innerHTML=`<h2>Convidados</h2><p class="muted" style="margin:0 0 12px">Jogam, mas não entram no ranking.</p><div class="cv">${l.map(([id,n])=>`<button type="button" data-prof="${esc(id)}">${rosto(id,44)}<span><b>${N(id)}</b><small>${noites(n)}</small></span></button>`).join("")}</div>`;
  el.querySelectorAll("[data-prof]").forEach(b=>b.onclick=()=>openProfile(b.dataset.prof));
}

/* ---------- a fileira de rostos ---------- */
let visto=new Set;try{visto=new Set(JSON.parse(localStorage.getItem("retro_visto")||"[]"))}catch(e){}
function renderFila(){
  const el=$("retroCard");if(!el)return;const k=ultimaTemporada(3);if(!k){el.classList.add("hidden");return}el.classList.remove("hidden");
  const T=tabela(noitesDa(k)),um=(id,cl,n,img)=>`<button type="button" data-rt="${esc(id)}" class="${cl}${visto.has(k+"|"+id)?" ja":""}">${img}<span>${n}</span></button>`,ant=el.querySelector(".rf"),rol=ant?ant.scrollLeft:0;
  el.innerHTML=`<h2>${seasonOver(k)?"Retrospectiva":"A temporada até aqui"}</h2><p class="muted" style="margin:0 0 4px">Toque em alguém pra ver a temporada ${esc(seasonName(k,true))} contada em cartas.</p><div class="rf">${um("","m","A mesa",'<span class="rt" style="--t:62px"><i>'+nq("♠")+'</i></span>')}${T.map(p=>um(p.id,p.t<0?"n":"",N(p.id),rosto(p.id,62))).join("")}</div>`;
  el.querySelector(".rf").scrollLeft=rol;el.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>abre(k,b.dataset.rt));
}

/* ---------- telas da retrospectiva ---------- */
const carta=(ix,id,cl="",st="",np=/ouro|prata|bronze/.test(cl))=>`<span class="rcarta ${cl}" style="${st}"><span class="ix${np?" r":""}">${ix}<u>${nq(np?"♥":"♠")}</u></span>${id?`<span class="fig">${PHOTOS[id]?`<i style="${foto(id,1.1,1.6)}"></i><i style="${foto(id,1.1,1.6)}"></i>`:`<i><b>${esc(initials(pname(id)))}</b></i><i><b>${esc(initials(pname(id)))}</b></i>`}</span>`:""}<span class="ix b${np?" r":""}">${ix}<u>${nq(np?"♥":"♠")}</u></span></span>`;
const verso=(st="")=>`<span class="rcarta vs" style="${st}"><b>${nq("♠")}</b></span>`;
const A={
  leque:cs=>`<div class="a-lq" style="--t:${cs.length-1};--g:${Math.min(9,62/Math.max(1,cs.length-1)).toFixed(2)}deg">${cs.map((c,i)=>c.replace('style="',`style="--k:${i};`)).join("")}</div>`,
  grade:cs=>`<div class="a-gr" style="--c:${cs.length>12?5:4}">${cs.join("")}</div>`,
  torre:(id,v)=>{const q=Math.abs(v)/25;return `<div class="a-to${v<0?" cai":""}"><strong>${dinC(v)}</strong>${rosto(id,108)}<i class="fx ${v<0?"v":"o"}" style="--h:${Math.min(26,200/q).toFixed(1)}px;height:${(q*Math.min(26,200/q)).toFixed(0)}px"></i></div>`},
  pilhas:q=>{const c=Math.min(4,Math.ceil(q/10)),por=q>40?Math.ceil(q/4):10,l=[];for(let r=q;r>0;r-=por)l.push(Math.min(r,por));const h=Math.min(22,230/por).toFixed(1);return `<div class="a-pi" style="--w:${[0,124,108,88,70][c]}px">${l.map((x,i)=>`<i class="fx o" style="--h:${h}px;height:${(x*h).toFixed(0)}px;animation-delay:${i*150}ms"></i>`).join("")}</div>`},
  mao:(t,x="")=>`<div class="a-mao">${(t==="royal"?["10","J","Q","K","A"]:t==="sf"?x||SEQ[0]:[x,x,x,x]).map((v,i,l)=>{const n=t==="quadra"?["♠","♥","♦","♣"][i]:"♥";return `<span class="rcarta mini" style="--k:${i-(l.length-1)/2}"><span class="ix ${"♥♦".includes(n)?"r":""} ${v?"":"sv"}">${v}<u>${nq(n)}</u></span></span>`}).join("")}</div>`,
  cadeira:'<svg class="a-cad" viewBox="0 0 240 230" aria-hidden="true"><ellipse cx="120" cy="212" rx="96" ry="9" fill="#000" fill-opacity=".35"/><g transform="rotate(-13 120 120)"><path d="M70 20h13v100H70zM150 20h13v100h-13z" fill="#d9ab4c"/><path d="M83 30h67v17H83zM83 60h67v17H83z" fill="#f3dc9c"/><path d="M58 112h118l12 20H46z" fill="#a62742"/><path d="M46 132h142v9H46z" fill="#7a1e34"/><path d="M52 141h13l-5 66H48zM169 141h13l6 40-12 3z" fill="#d9ab4c"/><path d="M92 141h11v44H92z" fill="#a8761e"/></g><path d="m176 176 46 22-5 11-46-22z" fill="#d9ab4c"/><path d="m171 187 9-13 5 7 6-5" fill="none" stroke="#1c070d" stroke-width="2.5"/></svg>'};
function telas(k,id){
  const L=noitesDa(k),R=seasonResult(k),T=tabela(L),fim=seasonOver(k),nm=esc(seasonName(k,true)).replace("–","\u2060–\u2060").replace(" ","\u00a0"),s=[],poe=(c,a,h,p="",x={})=>s.push({c,a,h,p,...x}),H=maosDa(k),todas=L.flatMap(n=>n.e.map(e=>({...e,n}))),ganhou=n=>n.e[0].id;
  if(!id){
    const mel=todas.reduce((m,e)=>e.v>m.v?e:m),pi=todas.reduce((m,e)=>e.v<m.v?e:m),cp=[...T].sort((a,b)=>b.b-a.b)[0],inv=T.reduce((t,p)=>t+p.inv,0);
    const li=[];L.forEach((_,i)=>{const q=tabela(L.slice(0,i+1))[0].id,u=li[li.length-1];if(u&&u.id===q)u.n++;else li.push({id:q,de:i,n:1})});const lid=[];li.forEach(x=>{for(let j=0;j<x.n;j++)lid.push(x.id)});const u=li[li.length-1],a=li[li.length-2];
    poe("o",A.leque(L.slice(-12).map((n,i,z)=>carta(indice(L.length-z.length+i),ganhou(n)))),`A temporada ${nm}`,`${noites(L.length)}, ${T.length} pessoas e ${cheio(inv)} na mesa.`);
    poe("n",A.grade(lid.map((x,i)=>carta(indice(i),x))),!a?`${N(u.id)} liderou do começo ao fim`:li.length===2?`${N(a.id)} mandou no começo`:`A ponta trocou ${li.length-1} vezes`,a?`${li.length===2?`Ficou ${noites(a.n)} na frente. `:""}${u.n===1?`Na última noite, ${N(u.id)} passou e terminou na frente.`:`Na ${ordinal(u.de+1)} noite, ${N(u.id)} passou e não largou mais.`}`:"Cada carta mostra quem estava na ponta.");
    poe("o",A.torre(mel.id,mel.v),`${N(mel.id)} fez a maior noite`,`Foi em ${dm(mel.n.d)}, com ${pl(mel.b,"buy-in","buy-ins")} e ${mel.n.todos.length} na mesa.`);
    poe("v",A.torre(pi.id,pi.v),`${N(pi.id)} levou o maior tombo`,`Foi ${pi.n===mel.n?"na mesma noite":"em "+dm(pi.n.d)}, depois de ${pl(pi.b,"buy-in","buy-ins")}.`);
    poe("n",A.pilhas(cp.b),`${N(cp.id)} comprou ${cp.b} buy-ins`,`Ninguém bancou a mesa como ${N(cp.id)}: ${cheio(cp.inv)} em fichas, ${dec(cp.b/cp.n)} por noite.`);
    const lx=H.filter(h=>h.fold&&h.t==="quadra"),bh=lx.find(h=>h.banheiro);if(lx.length)poe("v",`<div class="a-lx">${lx.slice(0,6).map(h=>`<div>${A.mao(h.t,h.x)}${rosto(h.id,54)}<b>${N(h.id)}</b><small>${dm(h.d)}</small></div>`).join("")}</div>`,lx.length>1?`${lx.length} quadras foram pro lixo`:"Uma quadra foi pro lixo",bh?`A de ${N(bh.id)} foi foldada do banheiro.`:"Ninguém pagou pra ver.");
    const ls=H.filter(h=>h.fold&&h.t!=="quadra");ls.slice(0,2).forEach(h=>poe("v",`<div class="a-sf">${A.mao(h.t,h.x)}${rosto(h.id,96)}</div>`,`${N(h.id)} foldou ${MAO[h.t]}`,`Foi em ${dm(h.d)}, com ${h.s.entries.length} na mesa.`));
    const ou=L.flatMap(n=>n.notas.filter(t=>!/quadra|flush|royal|in[íi]cio/i.test(t)).map(t=>({n,t}))).pop();if(ou)poe("o",/cadeira/i.test(ou.t)?A.cadeira:'<span class="a-as">“</span>',esc(maiusc(ou.t)),`Em ${dm(ou.n.d)}, com ${ou.n.todos.length} na mesa.`);
    const c=R.rows[0];if(fim&&c)poe("o",`<div class="a-vi"><div>${carta("A",c.id,"ouro")}${verso()}</div></div>`,`${N(c.id)} é o campeão`,`${din(c.total)}, no lucro em ${c.wins} de ${noites(c.n)}.`);
    if(fim){const [y,t]=k.split("-T"),px=t==="4"?(+y+1)+"-T1":y+"-T"+(+t+1);poe("n",verso("--w:180px;rotate:-6deg"),"E começa tudo de novo",`Na temporada ${esc(seasonName(px,true))}, todo mundo sai do zero.`)}
    return s}
  const p=T.find(q=>q.id===id);if(!p)return s;
  const M=L.map(n=>({n,e:dele(n,id)})).filter(x=>x.e),ord=[...M].sort((x,y)=>y.e.v-x.e.v),me=ord[0],pi=ord[ord.length-1],pos=R.rows.findIndex(q=>q.id===id)+1,bom=p.t>=0?"o":"v",tt=titulos(k)[id],lug=x=>`${x.n.todos.findIndex(e=>e.id===id)+1}º de ${x.n.todos.length} na mesa`;
  poe(bom,`<div class="a-mo">${rosto(id,210)}</div>`,N(id),`Na temporada ${nm}.`);
  poe("n",A.grade(L.map((n,i)=>`<span class="rcarta so ${dele(n,id)?"":"oca"}"><b>${indice(i)}</b>${dele(n,id)?`<u>${nq("♠")}</u>`:""}</span>`)),p.n===L.length?"Foi em todas as noites":`Foi em ${p.n} de ${L.length} noites`,p.n===L.length?(T.filter(q=>q.n===L.length).length===1?`Ninguém mais jogou as ${L.length} da temporada.`:"Presença de 100%."):`Presença de ${Math.round(p.n/L.length*100)}%.`);
  const hh=Math.min(16,150/(Math.max(...M.map(x=>Math.abs(x.e.v)),25)/25));
  poe("n",`<div class="a-nn" style="--n:${Math.max(12,L.length)}">${L.map((n,i)=>{const e=dele(n,id),al=e?(Math.max(2,Math.abs(e.v)/25*hh)).toFixed(1):0;return `<span class="${e?"":"nada"}"><em>${e&&e.v>=0?`<small>${e.v>0?"+":""}${int(e.v)}</small><i class="fx o" style="--h:${hh}px;height:${al}px"></i>`:""}</em><b>${indice(i)}</b><em class="d">${e&&e.v<0?`<i class="fx v" style="--h:${hh}px;height:${al}px"></i><small>−${int(-e.v)}</small>`:""}</em></span>`}).join("")}</div>`,p.a?`No lucro em ${p.a} de ${p.n}`:"Nenhuma noite no lucro",`Saldo de ${brl(p.t)}.`);
  if(me.e.v>0)poe("o",A.torre(id,me.e.v),"A melhor noite",`${extenso(me.n.d)}. ${lug(me)}${me.e.b>1?`, com ${me.e.b} buy-ins`:""}.`);
  if(pi.e.v<0)poe("v",A.torre(id,pi.e.v),"A pior noite",`${extenso(pi.n.d)}. ${lug(pi)}${pi.e.b>1?`, com ${pi.e.b} buy-ins`:""}.`);
  const pc=Math.round(p.t/p.inv*100);poe("n",A.pilhas(p.b),pl(p.b,"buy-in","buy-ins"),`${cheio(p.inv)} em fichas, ${dec(p.b/p.n)} por noite.${pc?` De cada R$\u00a0100 que pôs na mesa, voltaram R$\u00a0${100+pc}.`:""}`);
  const tr=trio(id,L,T.map(q=>q.id));if(tr.length)poe("n",`<div class="a-rv">${tr.map(([t,d])=>`<div>${rosto(d.b,72)}<span><small>${t}</small><b>${N(d.b)}</b></span><strong>${d.va}×${d.vb}</strong></div>`).join("")}</div>`,"Cara a cara","Em cada noite, leva quem termina melhor.");
  const mm=H.filter(h=>h.id===id),g=mm.find(h=>!h.fold)||mm[0];if(g){const ig=(a,b)=>a.t===b.t&&a.fold===b.fold,dias=h=>lista(mm.filter(x=>ig(x,h)).map(x=>dm(x.d))),out=mm.filter((h,i)=>!ig(h,g)&&mm.findIndex(x=>ig(x,h))===i).map(h=>`Em ${dias(h)}, ${h.fold?"foldou":"ganhou com"} ${h.t===g.t?(h.t==="quadra"?"outra":"outro"):MAO[h.t]}.`);
    poe(g.fold?"v":"o",A.mao(g.t,g.x),`${g.fold?"Foldou":"Ganhou com"} ${MAO[g.t]}`,`Em ${dias(g)}${g.banheiro?", enquanto estava no banheiro":""}. ${out.join(" ")}`)}
  const Q=seasonAch(id,k),q=[...Q.list,...Q.fim].filter(c=>c[3]==="on");if(q.length)poe("n",`<div class="a-cq">${q.map(c=>`<div><i>${c[0]}</i><b>${c[1]}</b><small>${c[2]}</small></div>`).join("")}</div>`,pl(q.length,"conquista","conquistas"),`De 8 da temporada. ${fim?"Na próxima, a coleção começa de novo.":"Ainda dá tempo de buscar mais."}`);
  if(tt)poe(bom,`<div class="a-pk"><b class="${Math.max(...tt.t.split(/[ -]/).map(x=>x.length))>8?"p":""}">${esc(tt.t)}</b></div>`,"O título da temporada",`${esc(maiusc(tt.d))}.`);
  poe(bom,`<div class="a-po">${carta(pos?pcRank(pos):"★",id,["","ouro","prata","bronze"][pos]||"","rotate:-3deg")}<div><span><b>${dinC(p.t)}</b>saldo</span><span><b>${p.a}/${p.n}</b>no lucro</span><span><b>${p.b}</b>buy-ins</span></div></div>`,`${N(id)}, ${pos?pos+"º lugar":"fora do ranking"}`,`${tt?esc(tt.t)+". ":""}Poker Semanal, ${nm}.`);
  return s}

/* ---------- a tela cheia: toque passa, segurar pausa, arrastar pra baixo fecha ---------- */
const box=document.createElement("div");box.id="retro";box.className="hidden";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Retrospectiva");document.body.appendChild(box);
if(/netlify\.app$/.test(location.hostname))document.documentElement.classList.add("netlify");
let at=null;const calmo=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function abre(k,id){const s=telas(k,id);if(!s.length)return;visto.add(k+"|"+id);try{localStorage.setItem("retro_visto",JSON.stringify([...visto]))}catch(e){}at={k,id,s,i:0};box.classList.remove("hidden");document.body.style.overflow="hidden";passa(0)}
function fecha(){if(!at)return;at=null;box.classList.add("hidden");box.innerHTML="";document.body.style.overflow="";renderFila()}
function passa(i){
  if(!at)return;at.i=Math.max(0,Math.min(at.s.length-1,i));const x=at.s[at.i],ult=at.i===at.s.length-1;
  box.innerHTML=`<div class="rq ${x.c}"><div class="rb">${at.s.map((_,j)=>`<i class="${j<at.i||j===at.i&&(ult||calmo())?"ja":j===at.i?"vai":""}"></i>`).join("")}</div>
    <div class="rh">${at.id?rosto(at.id,34):'<span class="rt" style="--t:34px"><i>'+nq("♠")+'</i></span>'}<span>${at.id?N(at.id):"A mesa toda"}</span></div><div class="ra">${x.a}</div><h2 tabindex="-1">${x.h}</h2><p>${x.p}</p>${ult?'<div class="rz"><button type="button" class="btn gold" data-r="de">Ver de novo</button><button type="button" class="btn ghost" data-r="fe">Fechar</button></div>':""}
    <div class="rt-z"></div><button type="button" class="rx" data-r="fe" aria-label="Fechar">✕</button></div>`;
  box.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>b.dataset.r==="fe"?fecha():passa(0));
  if(!ult){const pre=at.s[at.i+1].a.match(/fotos\/[a-z]+\.jpg/g)||[];pre.forEach(u=>{new Image().src=u})}
  box.querySelector("h2").focus({preventScroll:true});
}
let t0=0,x0=0,y0=0;const solta=()=>{const q=box.querySelector(".rq");if(q)q.classList.remove("pausa")};
box.addEventListener("animationend",e=>{if(e.animationName==="rtenche"&&at)passa(at.i+1)});
box.addEventListener("pointerdown",e=>{if(e.target.closest(".rt-z")){t0=performance.now();x0=e.clientX;y0=e.clientY;box.querySelector(".rq").classList.add("pausa")}});
box.addEventListener("pointerup",e=>{solta();if(!t0||!at)return;const dt=performance.now()-t0,dx=e.clientX-x0,dy=e.clientY-y0;t0=0;if(dy>80&&dy>Math.abs(dx))return fecha();if(Math.abs(dx)>50)return passa(at.i+(dx<0?1:-1));if(dt<320&&Math.abs(dy)<30){const r=box.querySelector(".rq").getBoundingClientRect();passa(at.i+((e.clientX-r.left)/r.width<.34?-1:1))}});
box.addEventListener("pointercancel",()=>{t0=0;solta()});
document.addEventListener("keydown",e=>{if(!at)return;if(e.key==="Escape")return fecha();if(e.key==="ArrowRight")passa(at.i+1);if(e.key==="ArrowLeft")passa(at.i-1)});
let saiu=0;document.addEventListener("visibilitychange",()=>{const q=box.querySelector(".rq");if(document.hidden){saiu=Date.now();if(q)q.classList.add("pausa")}else{if(Date.now()-saiu>60000)fecha();else solta()}});

window.renderRetro=()=>{renderFila();renderNoites();renderContra();renderConvidados()};
window.abreRetro=abre;window.passaRetro=passa;window.telasRetro=telas;
renderRetro();
})();

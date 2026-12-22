"use strict";
/* Poker Semanal, parte 1 de 3: dados e contas. Os dados moram no banco: players, sessions, config/pix, config/settings e gal-<jogo> (fotos). */

/* coisas antigas que ainda não estão no banco */
const OLD={
  merge:{diddy:"rodrigo",luis:"z8mrv52b6af93amzha19"},
  full:{rodrigo:"Rodrigo (Diddy)"},
  alias:{andre:["deco"],rodrigo:["diddy"]},
  guests:{guga:"Guga",snel:"Snel",vinaldo:"Vinaldo",tiago:"Tiago (TG)",vp:"VP"},
  guestIds:["d5qiiu1k3rydybx9xk4h","5o71t91k542a23tg3u3s","z8mrv52b6af93amzha19","nu2vhtltrl9ic7sjbveq"],
  away:["x20260821","x20260823","pnync2vewkawzo8u7rfc","2c71jixojd3k5t5m4r3n"],
  dates:{dia1:"2026-10-08",dia2:"2026-10-29",dia3:"2026-11-01"},
  closed:["2026-T4"],            // temporadas encerradas antes do fim do trimestre
  players:[{id:"4ct62sgogymw8i5sbl",name:"Fran",order:1794182877345},{id:"tmgpdjv4zxmx03qefk",name:"William",order:1795851697808}],
  sessions:[
    {id:"x20260821",date:"2026-08-21",buyinValue:50,chipsPerBuyin:500,created:-2,registeredAt:1793720160000,e:[["rodrigo",-1000],["snel",-500],["z8mrv52b6af93amzha19",-500],["andre",1630],["vinaldo",260],["ariel",570],["tiago",-35],["vp",-500],["celani",575],["plinio",-500]]},
    {id:"x20260823",date:"2026-08-23",buyinValue:50,chipsPerBuyin:500,created:-1,registeredAt:1793720160000,e:[["salazar",-500],["guga",-500],["tiago",-500],["plinio",715],["celani",830],["andre",-45]]},
    {id:"c4l6vol38imxlop4ib",date:"2026-12-13",tipo:"semanal",buyinValue:25,chipsPerBuyin:500,created:1797156699923,registeredAt:1797156699923,updated:1797156699923,e:[["andre",10,3,1510],["celani",-200,4,1800],["pepe",420,1,920],["4ct62sgogymw8i5sbl",-230,4,1770]]},
  ].map(({e,...s})=>({label:"",notes:"",...s,entries:e.map(([playerId,chips,buyins,final])=>({playerId,chips,money:Math.round(chips*s.buyinValue/s.chipsPerBuyin*100)/100,...(buyins!=null?{buyins,final}:{})}))})),
};
const FOTOS={andre:"deco",f02jx76hmfxjyhw8d20k:"brian",rodrigo:"rodrigo",d5qiiu1k3rydybx9xk4h:"miguel",celani:"celani",plinio:"plinio",salazar:"salazar",bentes:"bentes",ariel:"ariel",daniel:"daniel",pepe:"pepe",nu2vhtltrl9ic7sjbveq:"baby","5o71t91k542a23tg3u3s":"bernardo",z8mrv52b6af93amzha19:"cebola"};
const SITE="https://poker-semanal.netlify.app/";
const MIN=3;                     // jogos semanais pra entrar no ranking (art. 26)
const S={gente:new Map(),jogos:[],cfg:{chips:500,value:25},pix:{},db:null,edita:false,veio:{},temporada:undefined,form:null,foco:null,escopo:"temp",modo:"linhas",abre:{},rolagem:{}};

/* ===== miudezas ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sinal=v=>v>0?"+":v<0?"−":"";
const cor=v=>v>0?"mais":v<0?"menos":"";
const reais=v=>"R$\u00a0"+Math.abs(v).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const din=v=>sinal(v)+reais(v);
const curto=v=>sinal(v)+Math.abs(v).toLocaleString("pt-BR",{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2});
const inteiro=v=>v.toLocaleString("pt-BR",{maximumFractionDigits:1});
const centavos=v=>sinal(v)+Math.abs(v).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const valor=(v,c="")=>`<span class="num ${c} ${cor(v)}">${din(v)}</span>`;
const pl=(n,um,varios)=>`${inteiro(n)} ${n===1?um:varios}`;
const cent=v=>Math.round(v*100)/100;
const NB=t=>`<span class="nb">${t}</span>`;            // não quebra no meio
const SEM=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"],MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const hoje=()=>{const d=new Date(),z=n=>String(n).padStart(2,"0");return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`};
const data=d=>new Date(d+"T12:00:00");
const dm=d=>d?d.slice(8,10)+"/"+d.slice(5,7):"sem data";
const porExtenso=d=>{if(!d)return"Sem data";const x=data(d);return `${SEM[x.getDay()]}, ${x.getDate()} de ${MES[x.getMonth()]}${d.slice(0,4)===hoje().slice(0,4)?"":" de "+d.slice(0,4)}`};
const ICO={vai:"M9 5l7 7-7 7",volta:"M15 5l-7 7 7 7",mais:"M12 5v14M5 12h14",menos:"M5 12h14",ok:"M5 12.5l4.5 4.5L19 7.5",x:"M6 6l12 12M18 6L6 18",
  ajustes:"M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM8 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
  trofeu:"M7 21h10M12 17v4M6 4h12v4a6 6 0 0 1-12 0V4ZM6 6H3v1a4 4 0 0 0 4 4M18 6h3v1a4 4 0 0 1-4 4",
  copia:"M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1ZM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
  foto:"M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM12 10.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"};
Object.assign(ICO,{
  lua:"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z",
  sol:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  gente:"M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.3a6.5 6.5 0 0 1 3.5 5.7",
  resumo:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  linha:"M3 20h18M4 15l5-5 4 3 7-8",
  agenda:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4",
  medalha:"M12 21.5a6.3 6.3 0 1 0 0-12.6 6.3 6.3 0 0 0 0 12.6ZM8.6 9.5 5 2.5M15.4 9.5 19 2.5M10 15.3l1.5 1.5 2.7-3",
  versus:"M3 8h12M11 4l4 4-4 4M21 16H9M13 12l-4 4 4 4",
  noites:"M5 20v-8M12 20V4M19 20v-5M2 20h20"});
const ico=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[n]}"/></svg>`;
const NAIPE={
  e:"M12 1.5C7 7 2.5 10.2 2.5 14.6c0 2.7 2 4.7 4.5 4.7 1.7 0 3.1-.8 4-2.1-.2 2.2-1 4-2.6 5.3h7.2c-1.6-1.3-2.4-3.1-2.6-5.3.9 1.3 2.3 2.1 4 2.1 2.5 0 4.5-2 4.5-4.7C21.5 10.2 17 7 12 1.5z",
  c:"M12 21.5C5 15.7 2 12.2 2 8.3 2 5.3 4.2 3 7.1 3 9.1 3 10.9 4.1 12 6c1.1-1.9 2.9-3 4.9-3C19.8 3 22 5.3 22 8.3c0 3.9-3 7.4-10 13.2z",
  o:"M12 1.5c2 4 4.7 7.3 8.2 10.5-3.5 3.2-6.2 6.5-8.2 10.5-2-4-4.7-7.3-8.2-10.5C7.3 8.8 10 5.5 12 1.5z",
  p:"M12 1.8a4.7 4.7 0 0 0-3.9 7.3A4.7 4.7 0 1 0 11 16.4c-.3 2.5-1.1 4.5-2.6 6.1h7.2c-1.5-1.6-2.3-3.6-2.6-6.1a4.7 4.7 0 1 0 2.9-7.3A4.7 4.7 0 0 0 12 1.8z"};
NAIPE.s="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9 5.7 21.4 7 14.3 1.8 9.3l7.1-.9z";   // estrela dos convidados
const naipe=n=>`<svg class="n" viewBox="0 0 24 24" aria-hidden="true"><path d="${NAIPE[n]}"/></svg>`;
const naipeDe=id=>{let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;return "ecop"[h%4]};   // cada jogador tem sempre o mesmo naipe
const sorteio=txt=>{let h=2166136261;for(const c of String(txt))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967296}};
const calmo=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ===== pessoas ===== */
const pessoa=id=>S.gente.get(id)||{id,nome:"(removido)",inteiro:"(removido)"};
const nome=id=>pessoa(id).nome;
const convidado=id=>pessoa(id).convidado===true;
/* cada jogador tem a sua cor, pela ordem de cadastro */
const CORES=["#c9a24a","#2e7d5b","#c0392b","#2f5fa7","#8e44ad","#d35400","#16a085","#7f8c8d","#e84393","#34495e","#6ab04c","#00a8cc","#b33771","#8d6e63","#f0932b","#5f27cd"];
const tom=id=>{if(convidado(id))return"#9b968a";const i=(S.fila||[]).indexOf(id);return CORES[(i<0?9:i)%CORES.length]};
const rosto=(id,t=44)=>FOTOS[id]?`<img class="rosto" src="fotos/${FOTOS[id]}.jpg" alt="" width="${t}" height="${t}" style="--s:${t}px;--anel:${tom(id)}">`
  :`<span class="rosto ini" style="--s:${t}px;--anel:${tom(id)}" aria-hidden="true">${esc(nome(id).replace("(","")[0]||"?")}</span>`;

/* ===== jogos e contas ===== */
const res=e=>Number(e.money)||0;
const vale=s=>Number(s.buyinValue)||S.cfg.value,cpb=s=>Number(s.chipsPerBuyin)||S.cfg.chips;
const fichas=(e,s)=>e.chips!=null?Number(e.chips):Math.round(res(e)/vale(s)*cpb(s));
const buyins=(e,s)=>e.buyins!=null?Number(e.buyins):Math.max(1,Math.ceil(-fichas(e,s)/cpb(s)-1e-9));
const noFim=(e,s)=>e.final!=null?Number(e.final):fichas(e,s)+buyins(e,s)*cpb(s);
const fora=s=>s.tipo?s.tipo==="fora":OLD.away.includes(s.id);
const jogo=id=>S.jogos.find(s=>s.id===id);
const ordem=()=>[...S.jogos].sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.created||0)-(b.created||0));
const semanais=()=>ordem().filter(s=>!fora(s));
const placar=s=>[...(s.entries||[])].sort((a,b)=>res(b)-res(a));
const fixos=s=>(s.entries||[]).filter(e=>!convidado(e.playerId));
const deles=(s,id)=>(s.entries||[]).find(e=>e.playerId===id);
const naMesa=s=>(s.entries||[]).reduce((t,e)=>t+buyins(e,s),0)*vale(s);

function numeros(filtro){
  const st={};for(const p of S.gente.values())if(!p.convidado)st[p.id]={id:p.id,n:0,total:0,v:0,d:0,melhor:null,seq:0};
  const jogos=semanais().filter(filtro||(()=>true));
  for(const s of jogos)for(const e of s.entries||[]){const p=st[e.playerId];if(!p)continue;const r=res(e);
    p.n++;p.total+=r;if(r>0)p.v++;if(r<0)p.d++;if(p.melhor===null||r>p.melhor)p.melhor=r;
    p.seq=r>0?(p.seq>0?p.seq+1:1):r<0?(p.seq<0?p.seq-1:-1):0}
  return{lista:Object.values(st),jogos};
}
/* desempate (art. 28): saldo, confronto direto, vitórias, melhor noite */
function classifica(linhas,jogos){
  const frente=(a,b)=>jogos.reduce((w,s)=>{const x=deles(s,a),y=deles(s,b);return x&&y?w+Math.sign(res(x)-res(y)):w},0);
  return linhas.sort((a,b)=>Math.round((b.total-a.total)*100)||-frente(a.id,b.id)||b.v-a.v||(b.melhor||0)-(a.melhor||0));
}
function ranking(k){
  const{lista,jogos}=numeros(k?s=>s.date&&tri(s.date)===k:null);
  return{jogos,linhas:classifica(lista.filter(p=>p.n>=MIN),jogos),espera:lista.filter(p=>p.n&&p.n<MIN).sort((a,b)=>b.n-a.n||b.total-a.total)};
}
/* temporadas: um trimestre cada */
const tri=d=>d.slice(0,4)+"-T"+Math.ceil(+d.slice(5,7)/3);
const nomeTri=k=>["jan–mar","abr–jun","jul–set","out–dez"][k.slice(-1)-1]+" "+k.slice(2,4);
const fimTri=k=>k.slice(0,4)+"-"+["03-31","06-30","09-30","12-31"][k.slice(-1)-1];
const encerrada=k=>hoje()>fimTri(k)||OLD.closed.includes(k);
const temporadas=()=>[...new Set(semanais().filter(s=>s.date).map(s=>tri(s.date)))].sort().reverse();
const temporadaDoDia=()=>{const k=tri(hoje());return ranking(k).linhas.length?k:null};

/* quem paga quem: o maior devedor paga o maior credor, até zerar */
function acerto(entries){
  const cr=[],db=[],out=[];
  entries.forEach(e=>{const r=Math.round(res(e)*100);if(r>0)cr.push({id:e.playerId,v:r});else if(r<0)db.push({id:e.playerId,v:-r})});
  cr.sort((a,b)=>b.v-a.v);db.sort((a,b)=>b.v-a.v);
  for(let i=0,j=0;i<db.length&&j<cr.length;){const m=Math.min(db[i].v,cr[j].v);if(m>0)out.push({from:db[i].id,to:cr[j].id,v:m/100});db[i].v-=m;cr[j].v-=m;if(!db[i].v)i++;if(!cr[j].v)j++}
  return out;
}
const pagamentos=s=>acerto(s.entries||[]).map(x=>({...x,s,k:x.from+">"+x.to,pago:!!(s.paid||{})[x.from+">"+x.to]}));
const emAberto=()=>{const h=hoje();return ordem().filter(s=>!s.date||s.date<=h).flatMap(pagamentos).filter(x=>!x.pago)};

/* corridas de cada um: noites seguidas no lucro (1) ou no prejuízo (-1). Faltar não quebra, empatar quebra */
function corridas(jogos){
  const P={};jogos.forEach(s=>fixos(s).forEach(e=>(P[e.playerId]||(P[e.playerId]={L:[],C:[]})).L.push({s,r:res(e)})));
  Object.values(P).forEach(p=>{let c=null;p.L.forEach((g,i)=>{const t=Math.sign(g.r);if(t&&c&&c.t===t)c.fim=i;else{c=t?{t,ini:i,fim:i}:null;if(c)p.C.push(c)}});const u=p.C.at(-1);p.agora=u&&u.fim===p.L.length-1?u:null});
  return P;
}
const tam=c=>c.fim-c.ini+1;
function maiorCorrida(P,t,agora){let n=0,l=[];Object.entries(P).forEach(([id,p])=>(agora?(p.agora&&p.agora.t===t?[p.agora]:[]):p.C.filter(c=>c.t===t)).forEach(c=>{if(tam(c)>n){n=tam(c);l=[]}if(tam(c)===n&&!l.some(x=>x.id===id))l.push({id,c})}));return{n,l}}
function marcos(jogos){                         // recordes que podem cair numa noite
  const r={vit:null,der:null,seq:0};
  jogos.forEach(s=>fixos(s).forEach(e=>{const v=res(e);if(!r.vit||v>r.vit.v)r.vit={v,id:e.playerId,s};if(!r.der||v<r.der.v)r.der={v,id:e.playerId,s}}));
  const c=maiorCorrida(corridas(jogos),1);r.seq=c.n;r.quem=c.l.map(x=>x.id);
  return r;
}
function recordesDaNoite(s){                     // só os que valem até hoje
  const J=semanais(),i=J.indexOf(s);if(i<1)return[];
  const r=marcos(J),o=[];
  if(r.vit.s===s&&r.vit.v>0)o.push(`Maior vitória da história da mesa: ${nome(r.vit.id)}, ${din(r.vit.v)}`);
  if(r.der.s===s&&r.der.v<0)o.push(`Maior derrota da história da mesa: ${nome(r.der.id)}, ${din(r.der.v)}`);
  if(r.seq>=3&&marcos(J.slice(0,i+1)).seq===r.seq&&marcos(J.slice(0,i)).seq<r.seq)o.push(`${nome(marcos(J.slice(0,i+1)).quem[0])} chegou a ${r.seq} noites seguidas no lucro, recorde da mesa`);
  return o;
}

/* mãos raras: lidas das observações e das mãos anotadas em cada jogo. Prêmio do art. 21, a partir de 02/12/2026 */
const PREMIO={quadra:50,sf:100,royal:150},PREMIO_DESDE="2026-12-02",SEM_PREMIO=["b6bt9z3wbtmxcxe9g3|plinio","2w2lx0ykq1mx5o9k4a|bentes"];
const MAO={quadra:"quadra",sf:"straight flush",royal:"royal flush"};
const semAcento=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function maosRaras(jogos){
  const quem=[...S.gente.values()].map(p=>{const n=semAcento(p.inteiro),par=(n.match(/[(]([^)]+)[)]/)||[0,""])[1];
    return{id:p.id,ks:[...new Set([n.replace(/ *[(].*?[)] */g," ").trim(),par.trim(),...(OLD.alias[p.id]||[]),...(/^[a-z]+$/.test(p.id)?[p.id]:[])])].filter(k=>k.length>1)}});
  const tem=(w,t)=>new RegExp("(^|[^a-z0-9])"+w.replace(/[^a-z0-9 ]/g,"")+"($|[^a-z0-9])").test(t),out=[];
  jogos.forEach(s=>semAcento([s.notes||"",...(s.hands||[]).map(h=>h.text||"")].join(";").replace(/\n/g,";")).split(/[,;.]+/).forEach(t=>{
    const tipo=/royal/.test(t)?"royal":/straight *flush/.test(t)?"sf":/quadra/.test(t)?"quadra":null;if(!tipo||/fold|desist|largou|esquec|nao mostr|sem premio/.test(t))return;
    quem.forEach(q=>{if(q.ks.some(w=>tem(w,t))&&!SEM_PREMIO.includes(s.id+"|"+q.id)&&!out.some(o=>o.s===s&&o.id===q.id&&o.tipo===tipo)){
      const vale_=(s.date||"")>=PREMIO_DESDE&&!fora(s)?PREMIO[tipo]*Math.max(0,s.entries.length-1):0;
      out.push({s,id:q.id,tipo,premio:cent(vale_*vale(s)/cpb(s))})}})}));
  return out;
}


/* uma temporada (ou o geral) em números */
function balanco(k){
  const R=ranking(k),J=R.jogos,o={...R,k,nb:0,grana:0,lugares:0,melhor:null,pior:null,noite:null,rec:null},bi={},pres={},inv={},ult={};
  J.forEach(s=>{fixos(s).forEach(e=>{const b=buyins(e,s),r=res(e),id=e.playerId;o.nb+=b;o.grana+=b*vale(s);o.lugares++;bi[id]=(bi[id]||0)+b;inv[id]=(inv[id]||0)+b*vale(s);pres[id]=(pres[id]||0)+1;
      if(!o.melhor||r>o.melhor.v)o.melhor={id,v:r,s};if(!o.pior||r<o.pior.v)o.pior={id,v:r,s};if(!o.rec||b>o.rec.b)o.rec={id,b,s}});
    const n=s.entries.reduce((t,e)=>t+buyins(e,s),0);if(!o.noite||n>o.noite.b)o.noite={s,b:n,n:s.entries.length}});
  const topo_=x=>Object.entries(x).sort((a,b)=>b[1]-a[1])[0];
  o.presente=topo_(pres);o.compra=topo_(bi);o.inv=inv;J.slice(-3).forEach(s=>fixos(s).forEach(e=>ult[e.playerId]=cent((ult[e.playerId]||0)+res(e))));o.alta=topo_(ult);o.ultimos=Math.min(3,J.length);
  o.regular=[...R.linhas].sort((a,b)=>b.v/b.n-a.v/a.n||b.n-a.n||b.total-a.total)[0];return o;
}
/* quem foi o maior ganhador (1) ou perdedor (-1) de cada noite */
function daNoite(s,t){const l=s.entries||[],m=(t>0?Math.max:Math.min)(...l.map(res));return m*t>0?l.filter(e=>res(e)===m&&!convidado(e.playerId)).map(e=>e.playerId):[]}

/* confronto entre dois jogadores, só nas noites em que os dois jogaram */
function duelo(a,b){
  const L=[];semanais().forEach(s=>{const x=deles(s,a),y=deles(s,b);if(x&&y)L.push({s,a:res(x),b:res(y)})});
  const va=L.filter(x=>x.a>x.b).length,vb=L.filter(x=>x.b>x.a).length;
  return{a,b,L,n:L.length,va,vb,e:L.length-va-vb,ta:cent(L.reduce((t,x)=>t+x.a,0)),tb:cent(L.reduce((t,x)=>t+x.b,0))};
}
function rivais(id){
  const ids=new Set();semanais().forEach(s=>{if(deles(s,id))fixos(s).forEach(e=>{if(e.playerId!==id&&S.gente.has(e.playerId))ids.add(e.playerId)})});
  return[...ids].map(b=>duelo(id,b)).sort((x,y)=>y.n-x.n||(y.va-y.vb)-(x.va-x.vb)||y.va-x.va);
}
function duplas(){                              // as que mais jogaram juntas
  const P=[...S.gente.values()].filter(p=>!p.convidado).map(p=>p.id),o=[];
  P.forEach((a,i)=>P.slice(i+1).forEach(b=>{const d=duelo(a,b);if(d.n>=3)o.push(d.va>=d.vb?d:duelo(b,a))}));
  return o.sort((x,y)=>y.n-x.n||Math.abs(x.va-x.vb)-Math.abs(y.va-y.vb));
}

/* conquistas: 14 fichas de coleção */
function conquistas(id){
  const J=semanais(),M=J.map(s=>({s,e:deles(s,id)})).filter(x=>x.e).map(({s,e})=>({r:res(e),b:buyins(e,s)})),n=M.length;
  let c=0,seq=0;M.forEach(x=>{c=x.r>0?c+1:0;seq=Math.max(seq,c)});
  const maos=maosRaras(ordem()).filter(o=>o.id===id),tem=t=>maos.filter(o=>o.tipo===t).length,vir=M.filter(x=>x.r>0&&x.b>=3).length,maior=n?Math.max(...M.map(x=>x.r)):0;
  const maiorDe=l=>Math.max(...l.map(res)),reis=J.filter(s=>{const l=fixos(s),m=maiorDe(l);return m>0&&l.some(e=>e.playerId===id&&res(e)===m)}).length;
  let estrela=0,taca=0,todas=0,ate=null;
  temporadas().forEach(k=>{const l=J.filter(s=>s.date&&tri(s.date)===k);if(l.length<3)return;const m=maiorDe(l.flatMap(fixos));if(m>0&&l.some(s=>fixos(s).some(e=>e.playerId===id&&res(e)===m)))estrela++;
    if(encerrada(k)){const f=ranking(k).linhas[0];if(f&&f.id===id&&f.total>0)taca++}
    if(l.every(s=>deles(s,id)))hoje()>fimTri(k)?todas++:ate=l.length});
  const q=(k,t,d,ok,x,p,pt)=>({k,t,d,ok:!!ok,x:x>1?x:0,p:ok?1:p||0,pt});
  return[
    q("alvo","Primeira vitória","sair no lucro numa noite",M.some(x=>x.r>0)),
    q("fogo3","3 seguidas","3 noites seguidas no lucro",seq>=3,0,seq/3,`${seq} de 3`),
    q("fogo5","5 seguidas","5 noites seguidas no lucro",seq>=5,0,seq/5,`${seq} de 5`),
    q("coroa","Rei da noite","ser o maior ganhador de uma noite",reis,reis),
    q("volta","Virada","sair no lucro com 3 ou mais buy-ins",vir,vir),
    q("cem","Noite de R$ 100","ganhar R$ 100 ou mais numa noite",maior>=100,0,Math.max(0,maior)/100,maior>0?`melhor: R$ ${inteiro(Math.floor(maior))}`:""),
    q("quadra","Quadra","vencer uma mão com quadra",tem("quadra"),tem("quadra")),
    q("sf","Straight flush","vencer uma mão com straight flush",tem("sf"),tem("sf")),
    q("royal","Royal flush","vencer uma mão com royal flush",tem("royal"),tem("royal")),
    q("estrela","Noite da temporada","ter a maior noite de uma temporada",estrela,estrela),
    q("taca","Campeão","vencer uma temporada",taca,taca),
    q("agenda","Nunca faltou","jogar todas as noites de uma temporada",todas,todas,ate?.95:0,ate?`${ate} de ${ate} até aqui`:""),
    q("dez","10 noites","jogar 10 noites",n>=10,0,n/10,`${n} de 10`),
    q("vinte5","25 noites","jogar 25 noites",n>=25,0,n/25,`${n} de 25`)];
}

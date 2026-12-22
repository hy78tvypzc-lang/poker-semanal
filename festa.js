/* Cerimônia do campeão, em tela cheia: a luz apaga, uma ficha gigante roda com o rosto de cada um, para no campeão e explode.
   Um relógio só (t, em segundos) manda em tudo: a ficha, os eventos da lista e as partículas das duas telas de desenho. */
const festa=(()=>{
  const CORES_F=[["#7a1c36","#fff1d8","#b23a5c"],["#d9a83f","#7a1c36","#f3d27a"],["#23232a","#f0e6d0","#5b5b66"],["#d5d9e2","#2b3a5e","#fff"]];   // corpo, gomo, luz
  const OURO_F=["#fff3c4","#f3d27a","#e0b550","#c4923a","#fffaf0"],VOLTAS=16,GIRO=3.7,IMPACTO=GIRO+.5,FIM=IMPACTO+4.6;
  const U=(a,b)=>a+Math.random()*(b-a),pinta=(c,p)=>{c.beginPath();p();c.fill()};
  let F=null;                                      // a cerimônia aberta agora

  /* uma ficha vista de lado: k é o quanto a face está aberta (0 a 1) */
  function ficha2d(c,x,y,r,k,gira,tomba,cor){
    const [a,g,luz]=CORES_F[cor],ry=r*k,e=r*.42*Math.sqrt(1-k*k),P=(t,m,dy)=>[r*m*Math.cos(t),ry*m*Math.sin(t)+dy];
    c.save();c.translate(x,y);c.rotate(tomba);
    c.fillStyle=a;pinta(c,()=>{c.ellipse(0,e,r,ry,0,0,Math.PI);c.ellipse(0,0,r,ry,0,Math.PI,0,true)});
    for(let i=-1;i<4;i++){const s=gira%1.0472+i*1.0472,u=Math.max(0,s),v=Math.min(Math.PI,s+.44);if(v<=u)continue;c.fillStyle=g;pinta(c,()=>{c.ellipse(0,0,r,ry,0,u,v);c.ellipse(0,e,r,ry,0,v,u,true)})}
    const som=c.createLinearGradient(-r,0,r,0);som.addColorStop(0,"rgba(20,4,8,.62)");som.addColorStop(.35,"rgba(255,255,255,.2)");som.addColorStop(.6,"rgba(20,4,8,0)");som.addColorStop(1,"rgba(20,4,8,.66)");
    c.fillStyle=som;pinta(c,()=>{c.ellipse(0,e,r,ry,0,0,Math.PI);c.ellipse(0,0,r,ry,0,Math.PI,0,true)});
    c.fillStyle=a;pinta(c,()=>c.ellipse(0,0,r,ry,0,0,7));c.fillStyle=g;
    for(let i=0;i<6;i++){const s=gira+i*1.0472;pinta(c,()=>{c.ellipse(0,0,r,ry,0,s,s+.44);c.ellipse(0,0,r*.76,ry*.76,0,s+.44,s,true)})}
    c.strokeStyle=luz;c.lineWidth=Math.max(.7,r*.035);c.beginPath();c.ellipse(0,0,r,ry,0,0,7);c.stroke();c.beginPath();c.ellipse(0,0,r*.68,ry*.68,0,0,7);c.stroke();c.restore();
  }

  function mede(){                                 // tamanho das telas e um monte vazio
    const d=F.d,W=d.clientWidth,H=d.clientHeight,z=Math.min(2,devicePixelRatio||1);Object.assign(F,{W,H,z});
    [F.tras,F.frente,F.monte].forEach(c=>{c.width=W*z;c.height=H*z;c.getContext("2d").setTransform(z,0,0,z,0,0)});
    F.maior=Math.min(1.45,W*.72/F.ficha.offsetWidth);F.r=Math.max(20,Math.min(34,W*.058));F.alt=new Float32Array(Math.ceil(W/6)+1);F.caindo=[];
    F.faltam=400;F.porSeg=Math.min(70,W*H*.085/(2*F.r*F.r*.4)/3.4);
  }
  const teto=x=>F.H*(.035+.105*((x/F.W-.5)*2)**2);   // altura do monte: baixo no meio, pra não encostar no texto, e alto nas pontas
  const colunas=(x,m,f)=>{for(let i=Math.max(0,Math.floor((x-F.r*m)/6)),n=Math.min(F.alt.length-1,Math.ceil((x+F.r*m)/6));i<=n;i++)f(i)};
  function novaFicha(){                            // o lugar e a altura já saem reservados aqui, assim duas fichas nunca disputam o mesmo ponto
    let m=1e9,x=0,h=0;for(let i=0;i<30;i++){const a=U(0,F.W);let b=0;colunas(a,.7,i=>b=Math.max(b,F.alt[i]));if(b-teto(a)<m){m=b-teto(a);x=a;h=b}}
    if(m>0){F.faltam=0;return null}
    F.faltam--;colunas(x,.9,i=>F.alt[i]=h+F.r*.4);return{x,h,y:-F.r*2,vy:260,f:U(0,6),vf:U(7,13),g:U(0,6),vg:U(-3,3),t:U(-.5,.5),cor:[0,1,0,1,2,3][Math.floor(U(0,6))]};
  }
  const enche=()=>{for(let i=0;i<400&&F.faltam>0;i++){const p=novaFicha();if(p)assenta(p)}};
  const assenta=p=>ficha2d(F.monte.getContext("2d"),p.x,F.H-p.h-F.r*.54,F.r,.33,p.g,U(-.08,.08),p.cor);
  function explode(n,forca,cy){                    // lascas de ouro e faíscas saindo da ficha
    if(F.pulando)return;const x=F.W/2,y=cy,q=Math.min(1.7,Math.max(F.W,F.H*.6)/480);
    for(let i=0;i<n;i++){const a=U(0,6.283),v=U(.25,1)*forca*q;F.P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-forca*.25,g:620,ar:1.5,w:U(4,9),h:U(7,15),a:U(0,6),va:U(-9,9),f:U(0,6),vf:U(5,14),c:i%7?OURO_F[i%5]:"#c02a50",naipe:i%9===0?"ecop"[i%4]:"",v:U(1.8,3.4)})}
    for(let i=0;i<n*.5;i++){const a=U(0,6.283),v=U(.6,1.5)*forca*q;F.P.push({faisca:1,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:120,ar:3,v:U(.35,.9),v0:.9})}
  }
  const PATHS={};
  function particulas(c,dt){
    c.clearRect(0,0,F.W,F.H);F.P=F.P.filter(p=>(p.v-=dt)>0&&p.y<F.H+40);
    for(const p of F.P){
      const k=Math.exp(-p.ar*dt);p.vx*=k;p.vy=p.vy*k+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.faisca){c.globalAlpha=Math.min(1,p.v*2.5);c.globalCompositeOperation="lighter";c.strokeStyle="#ffdf8a";c.lineWidth=2.2;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);c.stroke();c.globalCompositeOperation="source-over";continue}
      p.a+=p.va*dt;p.f+=p.vf*dt;c.globalAlpha=Math.min(1,p.v*1.6);c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,Math.cos(p.f)||.01);c.fillStyle=p.c;
      if(p.naipe){c.scale(.8,.8);c.translate(-12,-12);c.fill(PATHS[p.naipe]=PATHS[p.naipe]||new Path2D(NAIPE[p.naipe]))}else c.fillRect(-p.w/2,-p.h/2,p.w,p.h);c.restore();
    }c.globalAlpha=1;
  }
  function fundo(c,dt){                            // brasas subindo, fichas caindo e o monte
    c.clearRect(0,0,F.W,F.H);
    if(F.t>.3&&F.brasas.length<34&&Math.random()<dt*16)F.brasas.push({x:U(0,F.W),y:F.H+5,v:U(26,75),s:U(0,6),r:U(.8,2.3),l:U(.35,.9)});
    F.brasas=F.brasas.filter(b=>b.y>-10);c.fillStyle="#ffc85a";
    for(const b of F.brasas){b.y-=b.v*dt;b.s+=dt;c.globalAlpha=b.l*(.6+.4*Math.sin(b.s*5));pinta(c,()=>c.arc(b.x+Math.sin(b.s)*14,b.y,b.r,0,7))}c.globalAlpha=1;
    if(F.chove){F.conta+=dt*F.porSeg;while(F.conta>1&&F.faltam>0){F.conta--;const p=novaFicha();if(p)F.caindo.push(p)}
      if(!F.pulando&&Math.random()<dt*7)F.P.push({x:U(0,F.W),y:-12,vx:U(-20,20),vy:U(60,120),g:60,ar:.7,w:U(4,8),h:U(7,13),a:U(0,6),va:U(-3,3),f:U(0,6),vf:U(3,8),c:OURO_F[Math.floor(U(0,5))],v:9})}
    c.drawImage(F.monte,0,0,F.W,F.H);
    F.caindo=F.caindo.filter(p=>{p.vy+=1500*dt;p.y+=p.vy*dt;p.f+=p.vf*dt;p.g+=p.vg*dt;if(p.y>F.H-p.h-F.r*.6){assenta(p);return false}ficha2d(c,p.x,p.y,F.r,Math.max(.12,Math.abs(Math.cos(p.f))),p.g,p.t,p.cor);return true});
  }

  /* a ficha gigante: 16 meias-voltas freando. Cada rosto entra com a ficha de perfil, quando não dá pra ver a troca */
  function gira(t){
    const x=Math.min(1,t/GIRO),teta=180*VOLTAS*(1-(1-x)**2.3),k=Math.floor(teta/180+.5),s=Math.min(1,t/1),sobe=1-(1-s)**3;
    if(k!==F.k){F.k=k;const id=F.fila[k];F.lados.forEach((l,i)=>{l.style.visibility=i===k%2?"visible":"hidden";[...l.children].forEach(r=>r.style.visibility=i===k%2&&r.dataset.id===id?"visible":"hidden")})}
    const g=F.maior;let e=g*(.3+.7*sobe),y=(1-sobe)*F.H*.62+F.H*.1;
    if(t>GIRO){const u=t-GIRO;y=F.H*.1*(1-Math.min(1,u/.5)**2);e=u<.34?g-(g-.72)*Math.sin(u/.34*Math.PI/2):u<.5?.72+.54*((u-.34)/.16)**2:1+.26*Math.exp(-(u-.5)*6)*Math.cos((u-.5)*17)}
    F.ficha.style.transform=`translate3d(0,${y.toFixed(1)}px,0) scale(${e.toFixed(3)}) rotateX(${(10*(1-x)).toFixed(1)}deg) rotateY(${teta.toFixed(1)}deg)`;
  }
  const liga=c=>()=>F.d.classList.add(c);
  function treme(f){if(F.pulando)return;F.palco.animate(Array.from({length:9},(_,i)=>({transform:i===8?"none":`translate(${U(-f,f)*(1-i/8)}px,${U(-f,f)*(1-i/8)}px) rotate(${U(-f,f)*.05*(1-i/8)}deg)`})),{duration:430})}
  const meio=()=>{const a=$(".f-medalha",F.d).getBoundingClientRect(),b=F.d.getBoundingClientRect();return a.top-b.top+a.height/2};

  function quadro(agora){
    if(!F)return;const dt=Math.min(.045,(agora-(F.antes||agora))/1000);F.antes=agora;F.t+=dt;
    while(F.ev.length&&F.ev[0][0]<=F.t)F.ev.shift()[1]();
    gira(F.t);fundo(F.tras.getContext("2d"),dt);particulas(F.frente.getContext("2d"),dt);F.raf=requestAnimationFrame(quadro);
  }
  function proFim(){                               // pular: tudo no lugar final de uma vez
    if(!F||F.t>=FIM)return;F.pulando=true;F.t=FIM;F.ev.splice(0).forEach(e=>e[1]());gira(FIM+9);
    F.caindo.splice(0).forEach(assenta);enche();
    F.d.getAnimations({subtree:true}).forEach(a=>{try{if(a.effect.getComputedTiming().iterations!==Infinity)a.finish()}catch{}});F.pulando=false;
  }
  function fecha(){if(!F)return;cancelAnimationFrame(F.raf);const d=F.d;F=null;d.className="";d.innerHTML="";if(d.open)d.close()}

  function abre(q){
    const L=ranking(q).linhas,c=L[0];if(!c)return;if(F)fecha();const d=$("#festa"),n=nome(c.id),parado=calmo(),outros=L.slice(3).map(p=>p.id).sort(()=>Math.random()-.5);
    const fila=Array.from({length:VOLTAS+1},(_,i)=>(outros.length?outros:L.map(p=>p.id))[i%(outros.length||L.length)]);fila[VOLTAS]=c.id;if(L[1])fila[VOLTAS-1]=L[1].id;if(L[2])fila[VOLTAS-2]=L[2].id;
    d.setAttribute("aria-label",`Campeão ${nomeTri(q)}: ${n}`);
    d.innerHTML=`<div class="f-raios"></div><canvas></canvas>
      <div class="f-palco"><p class="f-intro">${nomeTri(q)}<b>E o campeão é</b></p><p class="fita f-fita">Campeão ${nomeTri(q)}</p>
        <div class="f-medalha"><span class="f-onda"></span><span class="f-onda"></span>${LOURO}<div class="f-ficha">${Array.from({length:9},(_,i)=>`<i style="transform:translateZ(${(i-4)*1.9}px)"></i>`).join("")}<span class="f-lado"></span><span class="f-lado v"></span></div>${COROA}</div>
        <div class="f-nome" style="--l:${Math.max(5,n.length)}" aria-hidden="true">${[...n].map((x,i)=>`<span style="--i:${i}">${esc(x)}</span>`).join("")}</div>
        <div class="f-valor num">${din(cent(c.total))}</div><p class="f-dados">${pl(c.n,"jogo","jogos")}, ${c.v} no lucro${L[1]?`, ${reais(c.total-L[1].total)} à frente de ${esc(nome(L[1].id))}`:""}</p>
        <button class="bt f-bis" data-f="cerimonia" data-k="${q}">Ver de novo</button></div>
      <canvas></canvas><div class="f-flash"></div><p class="f-pula">Toque pra pular</p><button class="f-x" aria-label="Fechar">${ico("x")}</button>`;
    const [tras,frente]=$$("canvas",d);F={d,t:0,k:-1,P:[],brasas:[],caindo:[],conta:0,tras,frente,monte:document.createElement("canvas"),palco:$(".f-palco",d),ficha:$(".f-ficha",d),lados:$$(".f-lado",d),fila};
    F.lados.forEach(l=>{l.innerHTML=[...new Set(fila)].map(id=>rosto(id,200)).join("");[...new Set(fila)].forEach((id,i)=>l.children[i].dataset.id=id)});   // todos já carregados: na virada só troca quem aparece
    LOUROS(d);if(!d.open)d.showModal();d.focus({preventScroll:true});mede();
    F.ev=[[IMPACTO,()=>{liga("bum")();explode(150,900,meio());treme(16)}],[IMPACTO+.7,()=>{F.chove=true}],[IMPACTO+1.18,()=>{treme(6);explode(36,420,meio()-F.ficha.offsetHeight*.55)}],
      [IMPACTO+1.75,()=>{const el=$(".f-valor",d);if(!F.pulando&&!parado)conta(el,cent(c.total),250)}],[FIM,liga("acabou")]];
    if(parado){d.classList.add("parado");proFim();fundo(tras.getContext("2d"),0);return}
    gira(0);F.raf=requestAnimationFrame(quadro);
  }
  const LOUROS=d=>$$(".f-medalha .l g g>path,.f-medalha .l g>path",d).forEach((p,i)=>p.style.setProperty("--i",i%19));
  const D=$("#festa");D.addEventListener("close",()=>{if(!D.open)fecha()});   // o aviso de fechar chega atrasado: no "ver de novo" ela já reabriu
  D.addEventListener("click",e=>{if(e.target.closest(".f-x"))fecha();else if(!e.target.closest("button")&&F&&F.t<FIM)proFim()});
  addEventListener("hashchange",fecha);addEventListener("resize",()=>{if(!F||F.d.clientWidth===F.W&&Math.abs(F.d.clientHeight-F.H)<90)return;const c=F.chove;mede();if(c){enche();if(F.d.classList.contains("parado"))fundo(F.tras.getContext("2d"),0)}});
  return abre;
})();
A.cerimonia=b=>festa(b.dataset.k);

/* Só no site do Netlify: links do tipo ?pix=<jogador>&de=<quem paga>&v=<valor>, que já foram mandados no grupo, abrem a chave pronta pra copiar */
{
  const q=new URLSearchParams(location.search),pra=q.get("pix");let feito=!pra;
  const olha=()=>{if(feito||!S.pronto||!S.veio.pix)return;feito=true;
    const chave=S.pix[pra],de=q.get("de"),v=Number(q.get("v"));try{history.replaceState(null,"",location.pathname+location.hash)}catch{}if(!chave||!S.gente.has(pra))return;
    abreFolha(`Pix pra ${esc(nome(pra))}`,`<div style="text-align:center;display:grid;justify-items:center">${rosto(pra,96)}${de&&S.gente.has(de)&&v?`<p style="margin-top:14px">${esc(nome(de))} paga <b>${reais(v)}</b></p>`:""}<p class="chave-g">${esc(chave)}</p></div>
      <button class="bt ouro todo" data-f="copia" data-t="${esc(chave)}" data-m="Chave copiada. É só colar no banco.">Copiar chave Pix</button>${v?`<button class="bt todo" data-f="copia" data-t="${v.toFixed(2).replace(".",",")}" data-m="Valor copiado" style="margin-top:9px">Copiar valor</button>`:""}`)};
  if(!feito){const t=setInterval(()=>{olha();if(feito)clearInterval(t)},200);setTimeout(()=>clearInterval(t),30000)}
}

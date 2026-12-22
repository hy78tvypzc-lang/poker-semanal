/* Só no site do Netlify: liga a página ao banco do Supabase com a mesma interface que o Claude oferece (window.claude.use).
   Ler é livre. Gravar pede o código da mesa, que fica guardado no aparelho em "mesa_pin". */
document.documentElement.classList.add("netlify");
{
  const sb=window.supabase&&window.supabase.createClient("https://rufvvoqlmonsrqioakeq.supabase.co","sb_publishable_A46vdBeJySYQvARZXaIZkA_WrIoHNNc",{auth:{persistSession:false}});
  const le=()=>{try{return localStorage.getItem("mesa_pin")||""}catch{return""}},guarda=p=>{try{p?localStorage.setItem("mesa_pin",p):localStorage.removeItem("mesa_pin")}catch{}};
  let pin=le();

  /* pede o código numa janela */
  const pergunta=msg=>new Promise(ok=>{
    const d=document.getElementById("codigo");let r=null;
    d.innerHTML=`<form class="painel" method="dialog"><h2>Código da mesa</h2><p class="nota" style="margin:0 0 12px">${msg||"Pra gravar no site, digite o código. Ele fica guardado nesse aparelho."}</p><input id="codigo-in" type="password" autocomplete="off" aria-label="Código da mesa"><div class="copiar"><button class="bt" type="button" id="codigo-nao">Cancelar</button><button class="bt ouro">Entrar</button></div></form>`;
    const i=d.querySelector("input");d.querySelector("form").onsubmit=()=>{r=i.value.trim()};d.querySelector("#codigo-nao").onclick=()=>d.close();
    d.addEventListener("close",()=>ok(r),{once:true});d.showModal();i.focus();
  });
  let pedindo=null;
  const codigo=()=>pin?Promise.resolve(pin):pedindo=pedindo||(async()=>{
    let msg;for(let n=0;n<3;n++){
      const p=await pergunta(msg);if(!p)throw{code:"pin_cancel"};
      const{data,error}=await sb.rpc("check_pin",{p_pin:p});if(error)throw{code:"unavailable"};
      if(data){pin=p;guarda(p);return p}msg="Código errado. Tente de novo.";
    }throw{code:"pin"};
  })().finally(()=>{pedindo=null});

  const docs=new Map(),ouvintes=new Set();let lido=false,versao="";
  const caixa=p=>{const v=docs.get(p);return{id:p.split("/").pop(),exists:v!==undefined,data:()=>v===undefined?undefined:structuredClone(v),metadata:{fromCache:false}}};
  const lista=c=>{const d=[...docs.keys()].filter(p=>p.startsWith(c+"/")&&p.split("/").length===2).map(caixa);return{docs:d,empty:!d.length,size:d.length,metadata:{fromCache:false}}};
  async function atualiza(){                       // só avisa a página quando alguma coisa mudou de verdade
    const{data,error}=await sb.from("docs").select("path,data").not("path","like","gal-%").order("path");if(error)throw{code:"unavailable"};
    const v=JSON.stringify(data);if(lido&&v===versao)return;versao=v;lido=true;docs.clear();data.forEach(r=>docs.set(r.path,r.data));ouvintes.forEach(f=>f());
  }
  async function chama(fn,args){
    const{error}=await sb.rpc(fn,{p_pin:await codigo(),...args});
    if(error){if(String(error.message).includes("codigo_errado")){pin="";guarda("");throw{code:"pin"}}throw{code:"unavailable"}}
    if(!args.p_path.startsWith("gal-"))await atualiza().catch(()=>{});
  }
  let ligado=false;
  const liga=falha=>{if(ligado)return;ligado=true;
    const tenta=()=>atualiza().catch(e=>{if(!lido&&falha)falha(e)});tenta();setInterval(()=>{if(!document.hidden)tenta()},20000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)tenta()})};
  const ouve=(tira,ok,falha)=>{const f=()=>ok(tira());ouvintes.add(f);liga(falha);if(lido)setTimeout(f);return()=>ouvintes.delete(f)};
  const doc=p=>({id:p.split("/").pop(),path:p,set:d=>chama("save_doc",{p_path:p,p_data:JSON.parse(JSON.stringify(d))}),delete:()=>chama("delete_doc",{p_path:p}),onSnapshot:(ok,falha)=>ouve(()=>caixa(p),ok,falha)});
  const colecao=c=>({path:c,doc:id=>doc(c+"/"+(id||Math.random().toString(36).slice(2,12)+Date.now().toString(36))),onSnapshot:(ok,falha)=>ouve(()=>lista(c),ok,falha),
    async get(){                                   // fotos ficam fora da leitura geral, porque pesam
      const{data,error}=await sb.from("docs").select("path,data").like("path",c+"/%");if(error)throw{code:"unavailable"};
      const d=data.map(r=>({id:r.path.split("/").slice(1).join("/"),exists:true,data:()=>r.data}));return{docs:d,empty:!d.length,size:d.length}}});
  window.claude={use:async n=>n==="db"&&sb?{doc,collection:colecao}:null};
}

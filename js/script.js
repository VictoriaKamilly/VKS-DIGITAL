// Menu do celular e formulario que abre o WhatsApp
const $=s=>document.querySelector(s),abre=$('.topo .abre'),fecha=$('.fecha');
function menu(on){document.body.classList.toggle('menu',on);abre.setAttribute('aria-expanded',on);(on?fecha:abre).focus()}
abre.onclick=()=>menu(true);fecha.onclick=()=>menu(false);
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('menu');abre.setAttribute('aria-expanded',false)}));
matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches&&document.body.classList.contains('menu'))menu(false)});
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('menu'))return;if(e.key==='Escape')menu(false);
 if(e.key==='Tab'){const f=[...document.querySelectorAll('#menu a,#menu button')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
const p=$('#pedido');
function vale(c){const ruim=!c.value.trim();c.closest('.cp').classList.toggle('ruim',ruim);c.setAttribute('aria-invalid',ruim);return !ruim}
[p.nome,p.tipo].forEach(c=>c.addEventListener('input',()=>{if(c.closest('.ruim'))vale(c)}));
p.addEventListener('submit',e=>{e.preventDefault();const r=[p.nome,p.tipo].filter(c=>!vale(c));if(r.length){r[0].focus();return}
 let m=`Oi, Victoria! Sou ${p.nome.value.trim()} e vi o site da VKS Digital. Preciso de: ${p.tipo.value}.`;if(p.msg.value.trim())m+=` ${p.msg.value.trim()}`;
 const u='https://wa.me/5583987617062?text='+encodeURIComponent(m);window.open(u,'_blank','noopener');const o=$('#ok');o.querySelector('a').href=u;p.hidden=true;o.hidden=false;o.focus()});

// ---------------------------------------------------------------
// Movimento. Sem este script a pagina aparece inteira, so que parada.
// Duracoes, curvas e distancias ficam em :root, no css/estilo.css.
// ---------------------------------------------------------------
const raiz=document.documentElement,topo=$('.topo'),nav=$('.topo nav');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,rede=navigator.connection;
const leve=!!rede?.saveData||navigator.deviceMemory<4||navigator.hardwareConcurrency<4;
raiz.classList.toggle('leve',leve);

// Menu fixo ganha fundo depois dos primeiros pixels de rolagem
const marca=document.createElement('i');marca.style.cssText='position:absolute;top:0;left:0;width:1px;height:24px';topo.append(marca);
new IntersectionObserver(([e])=>nav.classList.toggle('fixo',!e.isIntersecting)).observe(marca);
// O movimento continuo do topo para quando ele sai da tela
new IntersectionObserver(([e])=>topo.classList.toggle('fora',!e.isIntersecting)).observe(topo);

// Menu: um traco so, que segue o mouse (ou o teclado) e volta para a secao do meio da tela
const lista=$('.topo nav div'),links=[...lista.querySelectorAll('a[href^="#"]')],traco=document.createElement('i');
traco.className='traco';traco.setAttribute('aria-hidden','true');lista.append(traco);lista.classList.add('guia');
let atual=null,apontado=null,indo=null,prazo=0;
function guia(){const a=apontado||indo||atual;links.forEach(l=>l.classList.toggle('ativo',l===a));
 if(!a||!a.offsetWidth){traco.classList.remove('on');return}
 // Se estava escondido, aparece ja no lugar em vez de atravessar o menu
 const surge=!traco.classList.contains('on')&&getComputedStyle(traco).opacity<.05;
 if(surge)traco.classList.remove('desliza');
 traco.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop+a.offsetHeight-lista.offsetHeight-2}px) scaleX(${a.offsetWidth/100})`;
 if(surge)traco.offsetWidth;
 traco.classList.add('desliza','on')}
const aponta=e=>{const a=links.find(l=>l.contains(e.target))||(e.target.closest('.bt')?null:apontado);if(a!==apontado){apontado=a;guia()}};
const larga=()=>{apontado=null;guia()};
lista.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')aponta(e)});lista.addEventListener('pointerleave',larga);
lista.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))aponta(e)});lista.addEventListener('focusout',larga);
// Ao clicar, o traco espera no destino enquanto a pagina rola ate la
const chegou=()=>{clearTimeout(prazo);if(indo){indo=null;guia()}};
links.forEach(l=>l.addEventListener('click',()=>{indo=l;clearTimeout(prazo);prazo=setTimeout(chegou,1600);guia()}));
addEventListener('scrollend',chegou);addEventListener('resize',guia);document.fonts?.ready.then(guia);
const secao=new IntersectionObserver(es=>{es.forEach(e=>{const a=links.find(l=>l.hash==='#'+e.target.id);if(!a)return;
 if(e.isIntersecting){atual?.removeAttribute('aria-current');atual=a;a.setAttribute('aria-current','true')}
 else{a.removeAttribute('aria-current');if(atual===a)atual=null}});guia()},{rootMargin:'-45% 0px -54% 0px'});
document.querySelectorAll('section[id]').forEach(s=>secao.observe(s));

// ---- Entrada durante a rolagem ----
const entradas={
 titulo:'section h2',
 frase:'#sobre p',
 placa:'.dest,.dest .jan,.dois>div,#pedido',
 degrau:'.fases li',
 direita:'.dest>div:last-child>*,details',
 desce:'#pedido .cp',
 surge:'#pedido .bt',
 sobe:'.tres>div,#contato .w>div:first-child>:not(h2)'
};
// Separa o texto em palavras so durante a animacao; depois volta ao original
function separa(el){const texto=el.textContent;el.textContent='';
 texto.split(' ').forEach((p,i)=>{const fora=document.createElement('span'),dentro=document.createElement('span');
  fora.className='pl';dentro.textContent=p;dentro.style.setProperty('--i',i);fora.append(dentro);el.append(i?' ':'',fora)});
 return ()=>{el.textContent=texto}}
function revela(el,ordem){
 const volta=!calmo&&el.matches('.titulo,.frase')?separa(el):null;
 el.style.setProperty('--d',`calc(var(--passo)*${Math.min(ordem,6)})`);el.classList.add('on');
 const limpa=()=>{el.classList.remove('rv','on',...Object.keys(entradas));el.style.removeProperty('--d');volta?.()};
 Promise.all(el.getAnimations({subtree:true}).filter(a=>a.timeline===document.timeline&&a.effect.getComputedTiming().iterations!==Infinity).map(a=>a.finished)).then(limpa,limpa)}
const mostra=new IntersectionObserver(es=>{
 es.filter(e=>!e.isIntersecting&&e.boundingClientRect.bottom<0).forEach(e=>{mostra.unobserve(e.target);e.target.classList.remove('rv')});
 es.filter(e=>e.isIntersecting).sort((a,b)=>a.target.compareDocumentPosition(b.target)&4?-1:1)
  .forEach((e,i)=>{mostra.unobserve(e.target);revela(e.target,i)})
},{threshold:.1,rootMargin:'0px 0px -6% 0px'});
for(const tipo in entradas)document.querySelectorAll(entradas[tipo]).forEach(el=>{
 if(el.getBoundingClientRect().top<innerHeight*.9)return;el.classList.add('rv',tipo);mostra.observe(el)});
// Quem navega pelo teclado nunca chega a um item ainda escondido
document.addEventListener('focusin',e=>{for(let el=e.target.closest('.rv:not(.on)');el;el=el.parentElement.closest('.rv:not(.on)')){mostra.unobserve(el);el.classList.remove('rv')}});

// ---- Resposta ao mouse: um unico ouvinte e um unico quadro para tudo ----
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!calmo){
 const molas=[];let quadro=0,antes=0;
 // Mola: leva x e y ate o alvo com aceleracao e parada naturais
 const mola=(forca,atrito,aplica)=>{const m={x:0,y:0,tx:0,ty:0,vx:0,vy:0,forca,atrito,aplica,parada:true};molas.push(m);return m};
 const leva=(m,x,y)=>{if(m.tx===x&&m.ty===y)return;m.tx=x;m.ty=y;m.parada=false;if(!quadro){antes=performance.now();quadro=requestAnimationFrame(anda)}};
 function anda(agora){let dt=Math.min(Math.max((agora-antes)/1000,.001),.05),viva=false;antes=agora;
  const partes=Math.ceil(dt/.008);dt/=partes;
  for(const m of molas){if(m.parada)continue;
   for(let i=0;i<partes;i++){m.vx+=((m.tx-m.x)*m.forca-m.vx*m.atrito)*dt;m.vy+=((m.ty-m.y)*m.forca-m.vy*m.atrito)*dt;m.x+=m.vx*dt;m.y+=m.vy*dt}
   if(Math.abs(m.tx-m.x)+Math.abs(m.ty-m.y)<.05&&Math.abs(m.vx)+Math.abs(m.vy)<.5){m.x=m.tx;m.y=m.ty;m.vx=m.vy=0;m.parada=true}else viva=true;
   m.aplica(m)}
  quadro=viva?requestAnimationFrame(anda):0}
 const prende=(v,max)=>Math.max(-max,Math.min(max,v));

 // Anel do cursor
 const anel=document.createElement('div');anel.className='anel';anel.setAttribute('aria-hidden','true');
 anel.innerHTML='<i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M6 18L18 6M8 6H18V16"/></svg></i>';
 document.body.append(anel);
 const mAnel=mola(900,56,m=>{anel.style.transform=`translate3d(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px,0)`});

 // Botoes magneticos: so os que tem data-ima no HTML
 const imas=[...document.querySelectorAll('[data-ima]')].map(el=>({el,m:mola(210,17,m=>{el.style.transform=m.parada&&!m.x&&!m.y?'':`translate3d(${m.x.toFixed(2)}px,${m.y.toFixed(2)}px,0)`})}));

 // Janelas do topo em camadas e cards de projeto inclinados
 const camadas=[['.j1',.12,.05],['.j2',.3,.07]].map(([s,anda,gira])=>[$(s),anda,gira]);
 const mTopo=mola(60,15,m=>camadas.forEach(([el,anda,gira])=>{el.style.transform=`perspective(1100px) translate3d(${(-m.x*anda).toFixed(2)}px,${(-m.y*anda*.7).toFixed(2)}px,0) rotateX(${(-m.y*gira).toFixed(2)}deg) rotateY(${(m.x*gira).toFixed(2)}deg)`}));
 const cards=leve?[]:[...document.querySelectorAll('.dest,.dois>div')].map(el=>{const jan=el.querySelector('.jan');
  return {el,jan,m:mola(130,18,m=>{jan.style.transform=m.parada&&!m.x&&!m.y?'':`perspective(1000px) rotateX(${(-m.y/10).toFixed(2)}deg) rotateY(${(m.x/10).toFixed(2)}deg)`})}});

 const solta=()=>{anel.classList.remove('on');imas.forEach(i=>leva(i.m,0,0));cards.forEach(c=>leva(c.m,0,0));leva(mTopo,0,0)};
 addEventListener('pointermove',e=>{if(e.pointerType==='touch'||(!e.clientX&&!e.clientY))return;
  const x=e.clientX,y=e.clientY,em=e.target instanceof Element?e.target:document.body,uso=em.closest('a,button,summary,select,label'),card=em.closest('.dest,.dois>div');
  if(!leve){
   if(!anel.classList.contains('on')){mAnel.x=mAnel.tx=x;mAnel.y=mAnel.ty=y;mAnel.aplica(mAnel);anel.classList.add('on')}
   leva(mAnel,x,y);
   anel.dataset.tipo=em.closest('input,textarea,.guia a:not(.bt)')?'campo':uso?.matches('.lk')?'abre':uso?'clica':'';
   anel.dataset.fundo=em.closest('#sobre')?'claro':'';
   leva(mTopo,...(em.closest('.topo')?[(x/innerWidth*2-1)*100,(y/innerHeight*2-1)*100]:[0,0]))}
  imas.forEach(({el,m})=>{const r=el.getBoundingClientRect(),dx=x-(r.left+r.width/2-m.x),dy=y-(r.top+r.height/2-m.y);
   const perto=r.width&&(!uso||uso===el)&&Math.abs(dx)<r.width/2+36&&Math.abs(dy)<r.height/2+36;
   leva(m,perto?prende(dx*.09,7):0,perto?prende(dy*.3,10):0)});
  cards.forEach(c=>{if(c.el!==card){leva(c.m,0,0);return}
   const r=c.el.getBoundingClientRect(),px=(x-r.left)/r.width,py=(y-r.top)/r.height;leva(c.m,(px*2-1)*60,(py*2-1)*50);
   c.jan.style.setProperty('--jx',px*100+'%');c.jan.style.setProperty('--jy',py*100+'%')});
  const luz=em.closest('.bt,.fases li,.dest');
  if(luz){const r=luz.getBoundingClientRect();luz.style.setProperty('--x',x-r.left+'px');luz.style.setProperty('--y',y-r.top+'px')}
 },{passive:true});
 addEventListener('pointerdown',()=>anel.classList.add('aperta'));addEventListener('pointerup',()=>anel.classList.remove('aperta'));
 raiz.addEventListener('mouseleave',solta);addEventListener('blur',solta);
}

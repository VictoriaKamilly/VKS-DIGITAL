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
// Cada tipo e uma animacao de transform e opacity, que roda na placa de video.
// Terminada, some sem deixar rastro: nada e redesenhado e nada salta.
const css=getComputedStyle(raiz),valor=n=>css.getPropertyValue(n).trim(),segundos=n=>parseFloat(valor(n))*1000;
const curva=valor('--curva'),longo=segundos('--t-longo'),intervalo=segundos('--passo'),dist=parseFloat(valor('--dist'));
const de={
 sobe:()=>`translateY(${dist}px)`,
 direita:()=>`translateX(${dist}px)`,
 placa:()=>`perspective(1200px) translateY(${dist*1.6}px) rotateX(10deg) scale(.95)`,
 janela:()=>`perspective(1000px) translateY(${dist}px) rotateY(-14deg) scale(.92)`,
 degrau:el=>`translateY(${dist*(1+[...el.parentNode.children].indexOf(el)*.8)}px)`
};
const entradas={
 titulo:'section h2',
 placa:'.dest,.dois>div,#pedido',
 janela:'.dest .jan',
 degrau:'.fases li',
 direita:'.dest>div:last-child>*,details',
 sobe:'.tres>div,#sobre p,#contato .w>div:first-child>:not(h2)'
};
const move=(el,quadros,delay,duration=longo)=>el.animate(quadros,{duration,delay,easing:curva,fill:'backwards'});
function revela(el,ordem){
 const espera=Math.min(ordem,6)*intervalo,tipo=el.dataset.entra;el.classList.remove('rv');
 if(calmo){move(el,{opacity:[0,1]},0,300);return}
 if(tipo==='titulo'){[...el.children].forEach((p,i)=>move(p.firstChild,{transform:['translateY(125%)','none']},espera+i*45));return}
 move(el,{opacity:[0,1],transform:[de[tipo](el),'none']},espera,tipo==='placa'||tipo==='janela'?longo*1.2:longo);
 if(tipo==='placa'||tipo==='janela'){const i=el.querySelector('.tela img');if(i&&!i.dataset.ok){i.dataset.ok=1;move(i,{transform:['scale(1.14)','none']},espera,longo*1.6)}}
 const ic=el.querySelector('.ic');if(ic)move(ic,{transform:['rotate(-20deg) scale(.4)','none']},espera+120)}
const mostra=new IntersectionObserver(es=>{
 es.filter(e=>!e.isIntersecting&&e.boundingClientRect.bottom<0).forEach(e=>{mostra.unobserve(e.target);e.target.classList.remove('rv')});
 es.filter(e=>e.isIntersecting).sort((a,b)=>a.target.compareDocumentPosition(b.target)&4?-1:1)
  .forEach((e,i)=>{mostra.unobserve(e.target);revela(e.target,i)})
},{rootMargin:'0px 0px -5% 0px'});
// Primeiro mede tudo, depois marca tudo: o navegador calcula a pagina uma vez so
const fila=Object.entries(entradas).flatMap(([tipo,s])=>[...document.querySelectorAll(s)].map(el=>({el,tipo,topo:el.getBoundingClientRect().top}))).filter(i=>i.topo>innerHeight*.9);
fila.forEach(({el,tipo})=>{el.dataset.entra=tipo;el.classList.add('rv');
 if(tipo==='titulo'&&!calmo){const palavras=el.textContent.split(' ');el.textContent='';
  palavras.forEach((p,i)=>{const fora=document.createElement('span'),dentro=document.createElement('span');fora.className='pl';dentro.textContent=p;fora.append(dentro);el.append(i?' ':'',fora)})}
 mostra.observe(el)});
// Quem navega pelo teclado nunca chega a um item ainda escondido
document.addEventListener('focusin',e=>{for(let el=e.target.closest('.rv');el;el=el.parentElement.closest('.rv')){mostra.unobserve(el);el.classList.remove('rv')}});

// Ao chegar com Tab, o campo aparece inteiro (o navegador so garante a primeira linha do texto)
document.addEventListener('keyup',e=>{if(e.key==='Tab'&&e.target.matches('textarea'))e.target.scrollIntoView({block:'nearest'})});

// Botao que pausa o movimento continuo do topo. Aparece depois da entrada das janelas
const pausar=$('.pausar');
pausar.addEventListener('click',()=>{const on=raiz.classList.toggle('pausa');pausar.setAttribute('aria-pressed',on)});
if(!calmo&&!leve)setTimeout(()=>{pausar.hidden=false},1700);

// Se o aparelho nao segura o movimento do topo, os efeitos continuos sao desligados
if(!calmo&&!leve)setTimeout(()=>{let n=0,antes=0,lentos=0;const mede=t=>{if(document.hidden)return;if(n++&&t-antes>26)lentos++;antes=t;
 if(n<45)requestAnimationFrame(mede);else if(lentos>18)raiz.classList.add('leve')};requestAnimationFrame(mede)},1500);

// ---- Resposta ao mouse: cada elemento cuida de si, e a posicao dele e medida so na entrada ----
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!calmo){
 const vivas=new Set();let quadro=0,antes=0;
 // Mola: leva x e y ate o alvo com aceleracao e parada naturais
 const mola=(forca,atrito,aplica)=>({x:0,y:0,tx:0,ty:0,vx:0,vy:0,forca,atrito,aplica});
 const leva=(m,x,y)=>{m.tx=x;m.ty=y;vivas.add(m);if(!quadro){antes=performance.now();quadro=requestAnimationFrame(anda)}};
 function anda(agora){const total=Math.min(Math.max((agora-antes)/1000,.001),.05),partes=Math.ceil(total/.008),dt=total/partes;antes=agora;
  for(const m of vivas){for(let i=0;i<partes;i++){m.vx+=((m.tx-m.x)*m.forca-m.vx*m.atrito)*dt;m.vy+=((m.ty-m.y)*m.forca-m.vy*m.atrito)*dt;m.x+=m.vx*dt;m.y+=m.vy*dt}
   if(Math.abs(m.tx-m.x)+Math.abs(m.ty-m.y)<.05&&Math.abs(m.vx)+Math.abs(m.vy)<.5){m.x=m.tx;m.y=m.ty;m.vx=m.vy=0;vivas.delete(m)}
   m.aplica(m)}
  quadro=vivas.size?requestAnimationFrame(anda):0}
 // Mede na entrada e de novo se a pagina rolar; devolve a posicao do mouse de -1 a 1
 let rolou=0;addEventListener('scroll',()=>rolou++,{passive:true});
 function segue(el,anda,sai){let r,v=-1,cx=0,cy=0,dentro=false;
  const vai=()=>{if(v!==rolou){r=el.getBoundingClientRect();v=rolou}
   const ox=cx-r.left,oy=cy-r.top;anda(ox/r.width*2-1,oy/r.height*2-1,ox,oy)};
  const solta=()=>{v=-1;dentro=false;sai()};
  el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;cx=e.clientX;cy=e.clientY;dentro=true;vai()});
  el.addEventListener('pointerleave',solta);
  // Com o mouse parado e a pagina rolando, o elemento continua acompanhando o cursor
  addEventListener('scroll',()=>{if(!dentro)return;vai();if(cy<r.top||cy>r.bottom)solta()},{passive:true})}
 const px=v=>v.toFixed(2)+'px',gr=v=>v.toFixed(2)+'deg';

 // Botoes magneticos: so os que tem data-ima no HTML
 document.querySelectorAll('[data-ima]').forEach(el=>{const m=mola(320,20,m=>{el.style.transform=m.x||m.y?`translate3d(${px(m.x)},${px(m.y)},0)`:''});
  segue(el,(x,y)=>leva(m,x*7,y*8),()=>leva(m,0,0))});

 // Janelas do topo em camadas
 const j1=$('.j1'),j2=$('.j2'),camada=(el,m,a,g)=>{el.style.transform=`perspective(1100px) translate3d(${px(-m.x*a)},${px(-m.y*a*.7)},0) rotateX(${gr(-m.y*g)}) rotateY(${gr(m.x*g)})`};
 const mTopo=mola(90,17,m=>{camada(j1,m,.12,.05);camada(j2,m,.3,.07)});
 topo.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&!raiz.classList.contains('leve'))leva(mTopo,(e.clientX/innerWidth*2-1)*100,(e.clientY/innerHeight*2-1)*100)});
 topo.addEventListener('pointerleave',()=>leva(mTopo,0,0));

 // Cards de projeto: a janela inclina, e os que tem link mostram o disco com a seta
 document.querySelectorAll('.dest,.dois>div').forEach(el=>{const jan=el.querySelector('.jan');let disco,area;
  const m=mola(220,22,m=>{jan.style.transform=m.x||m.y?`perspective(1000px) rotateX(${gr(-m.y)}) rotateY(${gr(m.x)})`:''});
  if(el.querySelector('.lk')){disco=document.createElement('div');disco.className='disco';disco.setAttribute('aria-hidden','true');
   disco.innerHTML='<i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M6 18L18 6M8 6H18V16"/></svg></i>';el.prepend(disco);
   el.addEventListener('pointerdown',()=>disco.classList.add('aperta'));addEventListener('pointerup',()=>disco.classList.remove('aperta'))}
  segue(el,(x,y,ox,oy)=>{if(!raiz.classList.contains('leve'))leva(m,x*6,y*5);
   if(!disco)return;
   // O disco so aparece sobre a imagem do projeto, para nunca cobrir o texto nem o link
   if(!area){const c=el.getBoundingClientRect(),j=jan.getBoundingClientRect();area=[j.left-c.left+34,j.right-c.left-34,j.top-c.top,j.bottom-c.top-34]}
   disco.style.transform=`translate3d(${px(ox)},${px(oy)},0)`;
   disco.classList.toggle('on',ox>area[0]&&ox<area[1]&&oy>area[2]&&oy<area[3])},
   ()=>{area=null;leva(m,0,0);disco?.classList.remove('on')})});
}

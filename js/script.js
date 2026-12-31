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

// Movimento. Sem este script a pagina aparece inteira, so que parada.
const raiz=document.documentElement,topo=$('.topo'),nav=$('.topo nav'),calmo=matchMedia('(prefers-reduced-motion:reduce)');
const rede=navigator.connection;
if(rede?.saveData||navigator.deviceMemory<4||navigator.hardwareConcurrency<4)raiz.classList.add('leve');

// Menu fixo ganha fundo depois dos primeiros pixels de rolagem
const marca=document.createElement('i');marca.style.cssText='position:absolute;top:0;left:0;width:1px;height:24px';topo.append(marca);
new IntersectionObserver(([e])=>nav.classList.toggle('fixo',!e.isIntersecting)).observe(marca);
// A luz do topo para quando ele sai da tela
new IntersectionObserver(([e])=>topo.classList.toggle('fora',!e.isIntersecting)).observe(topo);

// Marca no menu a secao que esta no meio da tela
const links=[...document.querySelectorAll('.topo nav div a[href^="#"]')];
const secao=new IntersectionObserver(es=>es.forEach(e=>{const a=links.find(l=>l.hash==='#'+e.target.id);
 if(a)e.isIntersecting?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}),{rootMargin:'-45% 0px -54% 0px'});
document.querySelectorAll('section[id]').forEach(s=>secao.observe(s));

// Entrada durante a rolagem: quem aparece junto entra em sequencia
const grupos={titulo:'section h2',placa:'.dest,.dest .jan,.dois>div,#pedido',degrau:'.fases li',sobe:'.tres>div,.dest>div:last-child>*,#sobre p,details,#contato .w>div:first-child>:not(h2)'};
if(!calmo.matches){
 const mostra=new IntersectionObserver(es=>{let i=0;
  es.filter(e=>e.isIntersecting||e.boundingClientRect.bottom<0).forEach(e=>{const el=e.target;mostra.unobserve(el);
   if(!e.isIntersecting){el.classList.remove('rv');return}
   el.style.setProperty('--d',Math.min(i++,6)*.09+'s');el.classList.add('on');
   const limpa=()=>{el.classList.remove('rv','on');el.style.removeProperty('--d')};
   Promise.all(el.getAnimations({subtree:true}).filter(a=>a.effect.getComputedTiming().iterations!==Infinity).map(a=>a.finished)).then(limpa,limpa)})
 },{threshold:.12,rootMargin:'0px 0px -7% 0px'});
 for(const g in grupos)document.querySelectorAll(grupos[g]).forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.9)return;el.classList.add('rv',g);mostra.observe(el)});
 calmo.addEventListener('change',()=>document.querySelectorAll('.rv').forEach(el=>el.classList.remove('rv')));
}

// Mouse: profundidade nas janelas do topo e luz nos blocos
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 if(!calmo.matches&&!raiz.classList.contains('leve')){let x=0,y=0,ax=0,ay=0,q=0;
  const anda=()=>{ax+=(x-ax)*.07;ay+=(y-ay)*.07;topo.style.setProperty('--mx',ax.toFixed(3));topo.style.setProperty('--my',ay.toFixed(3));
   q=Math.abs(x-ax)+Math.abs(y-ay)>.004?requestAnimationFrame(anda):0};
  const alvo=(a,b)=>{x=a;y=b;q||=requestAnimationFrame(anda)};
  topo.addEventListener('pointermove',e=>alvo(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1));
  topo.addEventListener('pointerleave',()=>alvo(0,0))}
 document.querySelectorAll('.dest,.fases li').forEach(b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();
  b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')}));
}

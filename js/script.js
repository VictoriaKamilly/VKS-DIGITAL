// Menu do celular e formulario que abre o WhatsApp
const $=s=>document.querySelector(s),abre=$('.topo .abre'),fecha=$('.fecha');
function menu(on){document.body.classList.toggle('menu',on);abre.setAttribute('aria-expanded',on);(on?fecha:abre).focus()}
abre.onclick=()=>menu(true);fecha.onclick=()=>menu(false);
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('menu');abre.setAttribute('aria-expanded',false)}));
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('menu'))return;if(e.key==='Escape')menu(false);
 if(e.key==='Tab'){const f=[...document.querySelectorAll('#menu a,#menu button')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
const p=$('#pedido');
function vale(c){const ruim=!c.value.trim();c.closest('.cp').classList.toggle('ruim',ruim);c.setAttribute('aria-invalid',ruim);return !ruim}
[p.nome,p.tipo].forEach(c=>c.addEventListener('input',()=>{if(c.closest('.ruim'))vale(c)}));
p.addEventListener('submit',e=>{e.preventDefault();const r=[p.nome,p.tipo].filter(c=>!vale(c));if(r.length){r[0].focus();return}
 let m=`Oi, Victoria! Sou ${p.nome.value.trim()} e vi o site da VKS Digital. Preciso de: ${p.tipo.value}.`;if(p.msg.value.trim())m+=` ${p.msg.value.trim()}`;
 const u='https://wa.me/5583987617062?text='+encodeURIComponent(m);window.open(u,'_blank','noopener');const o=$('#ok');o.querySelector('a').href=u;p.hidden=true;o.hidden=false;o.focus()});

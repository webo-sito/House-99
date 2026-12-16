(()=>{
const C=window.HOUSE99_CONFIG||{},L=C.links||{},$=s=>document.querySelector(s),B=document.body;
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm=(k,v)=>{if(typeof v!=='string'||!v.trim()||/PUT_/.test(v))return'';v=v.trim();
  if(k==='whatsapp'&&/^\+?[\d\s-]{6,}$/.test(v))return'https://wa.me/'+v.replace(/\D/g,'');return/^https?:\/\//i.test(v)?v:''};
const ICON={
 whatsapp:'<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 19z"/><path d="M9.2 8.8c.2 2.6 2.6 5 5.5 5.6l1.1-1.4-1.9-1-.9.7a4.5 4.5 0 0 1-1.8-1.8l.7-.9-1-1.9z"/>',
 instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/>',
 facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
 tiktok:'<path d="M14 3v11.2a4.2 4.2 0 1 1-4.2-4.2"/><path d="M14 3c.5 3.2 2.5 5.2 6 5.5"/>',
 instapay:'<path d="M4 8.5h16M4 15.5h16"/><path d="M7 5l-3 3.5L7 12M17 12l3 3.5-3 3.5"/><circle cx="12" cy="12" r="2.2"/>',
 reviews:'<path d="M12 2.5l3 6.3 6.9.8-5.1 4.7 1.4 6.9-6.2-3.5-6.2 3.5 1.4-6.9L2.1 9.6l6.9-.8z"/>',
 extra:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'};
const defs=[['whatsapp','WHATSAPP','BOOK YOUR APPOINTMENT'],['instagram','INSTAGRAM','FOLLOW OUR WORK'],['facebook','FACEBOOK','VISIT OUR PAGE'],['tiktok','TIKTOK','WATCH OUR WORK'],['instapay','INSTAPAY','PAY WITH INSTAPAY'],['reviews','GOOGLE REVIEWS','RATE YOUR EXPERIENCE']];
const items=defs.map(d=>({k:d[0],tag:d[1],title:d[2],url:norm(d[0],L[d[0]])}));
(C.extra||[]).forEach(e=>items.push({k:'extra',tag:e.tag||'LINK',title:e.title||'OPEN',url:norm('',e.url)}));
const live=items.filter(i=>i.url),demo=!live.length,list=$('#list');let tt;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
(demo?items.filter(i=>i.k!=='extra'):live).forEach((it,n)=>{
  const a=document.createElement('a');a.className='panel panel-'+it.k;a.style.setProperty('--i',n);
  a.innerHTML='<span class="ic">'+(it.k==='instapay'?'<img class="instapay-logo" src="assets/instapay-logo.svg" alt="InstaPay">':'<svg viewBox="0 0 24 24">'+ICON[it.k]+'</svg>')+'</span><span class="tx"><em></em><b></b></span><span class="n9">99</span>';
  a.querySelector('em').textContent=it.tag;a.querySelector('b').textContent=it.title;
  if(demo){a.href='#links';a.addEventListener('click',e=>{e.preventDefault();toast('Preview — add this link in config.js')})}
  else{a.href=it.url;a.target='_blank';a.rel='noopener noreferrer'}
  a.addEventListener('click',()=>{a.classList.remove('cut');void a.offsetWidth;a.classList.add('cut')});
  list.appendChild(a)});
if(demo){const p=document.createElement('p');p.className='demo';p.textContent='Preview mode: add your real links in config.js — links you leave empty are hidden.';list.after(p)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('.panel').forEach(p=>io.observe(p));
$('#yr').textContent=new Date().getFullYear();
/* scroll line */
let tk=0;const sc=()=>{tk=0;const d=document.documentElement;B.style.setProperty('--p',(scrollY/Math.max(1,d.scrollHeight-innerHeight)).toFixed(3))};
addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(sc))},{passive:true});
/* menu */
const mb=$('#mb'),tg=o=>{B.classList.toggle('nav-open',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>tg(!B.classList.contains('nav-open'));
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>tg(false)));
addEventListener('keydown',e=>e.key==='Escape'&&tg(false));
/* cursor */
if(matchMedia('(pointer:fine)').matches&&!red){const c=$('#cur');B.classList.add('fine');
  addEventListener('pointermove',e=>{c.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';c.classList.toggle('on',!!e.target.closest('a,button'))},{passive:true})}
/* intro */
let done=0;const it=$('#intro');
function finish(){if(done)return;done=1;B.classList.remove('intro-on');B.classList.add('ready');it.classList.add('out');setTimeout(()=>it.remove(),450)}
if(red)finish();else{it.addEventListener('click',finish);setTimeout(finish,1700)}
})();

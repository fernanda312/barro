
function enc(){try{return JSON.parse(localStorage.barro_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.barro_enc=JSON.stringify(a);let n=a.reduce((s,i)=>s+i.qty,0);let c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,cor){let a=enc();let k=id+'|'+(cor||'');let f=a.find(i=>i.key===k);if(f)f.qty++;else a.push({key:k,id:id,tam:cor||'',qty:1});guardarEnc(a);let m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
function fmt(v){return Number(v).toLocaleString('pt-PT')+' MT'}
function card(p){return `<a class="card" href="produto.html?id=${p.id}"><div class="ph"><img src="${p.img}" alt="${p.nome}" loading="lazy"></div><h3>${p.nome}</h3><div class="price">${fmt(p.preco)}</div></a>`}
document.addEventListener('DOMContentLoaded',()=>guardarEnc(enc()));

/* Revelação suave ao rolar, sem mexer a tela */
document.addEventListener('DOMContentLoaded',function(){
  var els=document.querySelectorAll('section,.tile,.card,.split,.fullbleed,.vessel,.fbcard,.splittxt,.swatches div,.wrap');
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  els.forEach(function(el,i){el.classList.add('reveal');el.style.transitionDelay=((i%4)*90)+'ms';});
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.08,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){io.observe(el);});
});


function enc(){try{return JSON.parse(localStorage.barro_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.barro_enc=JSON.stringify(a);let n=a.reduce((s,i)=>s+i.qty,0);let c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,cor){let a=enc();let k=id+'|'+(cor||'');let f=a.find(i=>i.key===k);if(f)f.qty++;else a.push({key:k,id:id,tam:cor||'',qty:1});guardarEnc(a);let m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
function fmt(v){return Number(v).toLocaleString('pt-PT')+' MT'}
function card(p){return `<a class="card" href="produto.html?id=${p.id}"><div class="ph"><img src="${p.img}" alt="${p.nome}" loading="lazy"></div><h3>${p.nome}</h3><div class="price">${fmt(p.preco)}</div></a>`}
document.addEventListener('DOMContentLoaded',()=>guardarEnc(enc()));

/* Animação visível ao rolar + faixa em movimento (barro7) */
document.addEventListener('DOMContentLoaded',function(){
  var ann=document.querySelector('.announce');
  if(ann && !ann.querySelector('.track')){
    var txt=ann.textContent.trim();
    ann.innerHTML='<span class="track"><span>'+txt+'</span><span>'+txt+'</span><span>'+txt+'</span><span>'+txt+'</span></span>';
  }
  var els=document.querySelectorAll('section,.tile,.card,.split,.fullbleed,.vessel,.fbcard,.splittxt,.swatches div,.wrap,footer');
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    els.forEach(function(el){el.classList.add('in')}); return;
  }
  els.forEach(function(el){
    el.classList.add('reveal');
    var sibs=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;
    el.style.transitionDelay=((sibs%4)*140)+'ms';
  });
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.05,rootMargin:'0px 0px -4% 0px'});
  els.forEach(function(el){io.observe(el);});
  /* Parallax leve do cartão do hero ao rolar */
  var cap=document.querySelector('.hero .cap'), ticking=false;
  if(cap){window.addEventListener('scroll',function(){
    if(ticking)return; ticking=true;
    requestAnimationFrame(function(){
      var y=window.scrollY||0;
      if(y<700)cap.style.translate='0 '+(y*0.14)+'px';
      ticking=false;
    });
  },{passive:true});}
});

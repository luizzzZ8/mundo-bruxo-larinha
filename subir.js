(function(){
 var velho=document.getElementById('subir');if(velho)velho.remove();
 var css=document.createElement('style');
 css.textContent='#subir{position:fixed;right:14px;bottom:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:46px;height:46px;border-radius:50%;background:rgba(11,16,48,.9);border:1px solid rgba(212,175,55,.6);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transform:translateY(12px);transition:opacity .3s,transform .3s;z-index:8;cursor:pointer;-webkit-tap-highlight-color:transparent}#subir.on{opacity:.85;pointer-events:auto;transform:none}#subir:active{opacity:1}';
 document.head.appendChild(css);
 var b=document.createElement('div');b.id='subir';b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('aria-label','Voltar ao topo');
 b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
 document.body.appendChild(b);
 function y(){return window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0}
 function vai(v){window.scrollTo(0,v);if(y()!==Math.round(v)){document.documentElement.scrollTop=v;document.body.scrollTop=v}}
 function mostra(){if(y()>300)b.classList.add('on');else b.classList.remove('on')}
 window.addEventListener('scroll',mostra,{passive:true});
 document.addEventListener('scroll',mostra,{passive:true,capture:true});
 setInterval(mostra,400);mostra();
 var anim=0;
 function para(){anim++}
 ['wheel','touchstart','mousedown','keydown'].forEach(function(ev){window.addEventListener(ev,para,{passive:true})});
 function sobe(){
  var ini=y();if(ini<=0)return;
  var id=++anim,dur=Math.min(1100,Math.max(450,ini*0.35)),t0=performance.now();
  function passo(agora){
   if(id!==anim)return;
   var t=Math.min(1,(agora-t0)/dur),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
   vai(ini*(1-e));
   if(t<1)requestAnimationFrame(passo);
  }
  requestAnimationFrame(passo);
 }
 b.addEventListener('click',sobe);
 b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sobe()}});
})();

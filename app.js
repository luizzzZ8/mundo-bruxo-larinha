const F=`Animais Fantásticos e Onde Habitam|Animais Fantásticos: Os Crimes de Grindelwald|Animais Fantásticos: Os Segredos de Dumbledore|Harry Potter e a Pedra Filosofal|Harry Potter e a Câmara Secreta|Harry Potter e o Prisioneiro de Azkaban|Harry Potter e o Cálice de Fogo|Harry Potter e a Ordem da Fênix|Harry Potter e o Enigma do Príncipe|Harry Potter e as Relíquias da Morte – Parte 1|Harry Potter e as Relíquias da Morte – Parte 2`.split('|');
const CAPA='🧳 🔥 🕯️ ⚡ 🐍 🌙 🏆 🕊️ 📖 🗡️ ⚔️'.split(' ');
const ANOS='1926|1927|1932|1991–1992|1992–1993|1993–1994|1994–1995|1995–1996|1996–1997|1997|1998'.split('|');
const DATAS='18/11/2016 16/11/2018 15/04/2022 16/11/2001 15/11/2002 04/06/2004 18/11/2005 11/07/2007 15/07/2009 19/11/2010 15/07/2011'.split(' ');
const OP=[['sim','Assisti'],['nao','Não vi'],['duv','Não sei']];
const ler=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert('Não foi possível salvar. A imagem vale só até fechar a página.')}};
const HOJE=new Date().toLocaleDateString('sv-SE');
const st=ler('hp-status'),img=ler('hp-img');
function resumo(){
 const n=F.length,c=OP.map(([k])=>F.filter((_,i)=>st[i]===k).length);
 const p=x=>Math.round(x/n*100)+'%';
 barra.innerHTML=OP.map(([k],j)=>`<div style="width:${c[j]/n*100}%;background:var(--${k})"></div>`).join('');
 placar(c,n);
}
const ORDEM=[...F.keys()];
ORDEM.forEach((i,pos)=>{
 const t=F[i],a=document.createElement('article'),fim=false;
 a.innerHTML=`<label><span class="capa" style="--h:${i*47%360}"><b>${pos+1}</b><i aria-hidden="true">${CAPA[i]}</i>Trocar imagem</span><input type="file" accept="image/*" aria-label="Pôster de ${t}"></label><h2>${t}</h2><p class="data">Lançamento: ${DATAS[i]}<br>A história se passa em: ${ANOS[i]}</p>${fim?'':'<div class="acoes"><span class="onde" role="button" tabindex="0">Onde assistir</span><span class="crit" role="button" tabindex="0">Minha crítica</span></div><div class="ondebox" hidden></div><div class="critbox" hidden></div>'}<a class="busca" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(t.split(' (')[0]+' pôster oficial')}">Buscar pôster</a><div class="op">${fim?'':OP.map(([k,r])=>`<button data-k="${k}" style="--c:var(--${k})">${r}</button>`).join('')}</div>`;
 const poe=src=>{const l=a.querySelector('label');let m=l.querySelector('img');if(!m){m=new Image();m.alt='Pôster de '+t;l.append(m)}m.src=src};
 const pinta=()=>{a.dataset.s=st[i]||'';a.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===st[i]))};
 a.querySelectorAll('button').forEach(b=>b.onclick=()=>{st[i]=st[i]===b.dataset.k?'':b.dataset.k;gravar('hp-status',st);pinta();resumo()});
 a.querySelector('input').onchange=e=>{const f=e.target.files[0];if(!f)return;const o=new Image();o.onload=()=>{const c=document.createElement('canvas');c.width=300;c.height=Math.round(300*o.height/o.width);c.getContext('2d').drawImage(o,0,0,c.width,c.height);img[i]=c.toDataURL('image/jpeg',.75);poe(img[i]);gravar('hp-img',img);URL.revokeObjectURL(o.src)};o.src=URL.createObjectURL(f)};
 if(img[i])poe(img[i]);
 pinta();lista.append(a);
});
resumo();
const EN='Fantastic Beasts and Where to Find Them|Fantastic Beasts: The Crimes of Grindelwald|Fantastic Beasts: The Secrets of Dumbledore|Harry Potter and the Philosopher\'s Stone|Harry Potter and the Chamber of Secrets|Harry Potter and the Prisoner of Azkaban|Harry Potter and the Goblet of Fire|Harry Potter and the Order of the Phoenix|Harry Potter and the Half-Blood Prince|Harry Potter and the Deathly Hallows: Part 1|Harry Potter and the Deathly Hallows: Part 2'.split('|');
const ANO='2016 2018 2022 2001 2002 2004 2005 2007 2009 2010 2011'.split(' ');
const MINHA_CHAVE='07a9e6ea56f2b789d61841ed572ea04f';
const FIXOS={};
const achados={};
function mostrar(pos,i,caminho){
 if(img[i])return;
 const l=lista.children[pos].querySelector('label');let m=l.querySelector('img');
 if(!m){m=new Image();l.append(m)}m.alt='Pôster de '+F[i];m.src='https://image.tmdb.org/t/p/w342'+caminho;
}
ORDEM.forEach((i,pos)=>{if(FIXOS[i])mostrar(pos,i,FIXOS[i])});
copiar.onclick=async()=>{
 const linha='const FIXOS='+JSON.stringify(achados)+';';
 try{await navigator.clipboard.writeText(linha);aviso.textContent='Lista copiada.'}catch(e){prompt('Copie esta linha:',linha)}
};
async function posters(){
 const k=chave.value.trim();
 if(!k){aviso.textContent='Cole sua chave primeiro.';return}
 aviso.textContent='Carregando...';let ok=0;
 for(const [pos,i] of ORDEM.entries()){
  try{
   const r=await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${encodeURIComponent(k)}&language=pt-BR&primary_release_year=${ANO[i]}&query=${encodeURIComponent(EN[i])}`);
   if(r.status===401){aviso.textContent='Chave inválida.';return}
   const f=(await r.json()).results?.[0];
   if(f?.poster_path){
    ok++;achados[i]=f.poster_path;mostrar(pos,i,f.poster_path);
   }
  }catch(e){}
 }
 await posterSeries(k);
 try{localStorage.setItem('tmdb-chave',k)}catch(e){}
 copiar.hidden=!ok;
 aviso.textContent=`${ok} de 40 pôsteres encontrados.`;
}
carregar.onclick=posters;
try{chave.value=localStorage.getItem('tmdb-chave')||''}catch(e){}
if(MINHA_CHAVE){chave.value=MINHA_CHAVE;chave.hidden=carregar.hidden=true}
if(chave.value)posters();
let eu={};try{eu=JSON.parse(localStorage.getItem('hp-perfil'))||{}}catch(e){}
function mostraPerfil(){
 let f;
 if(eu.foto){f=new Image();f.src=eu.foto;f.alt=''}else{f=document.createElement('i');f.textContent=(eu.nome||'?')[0].toUpperCase()}
 perfil.replaceChildren(f,document.createTextNode(eu.nome||'Entrar'));
}
let base=null,orig='';
function desenha(){
 const g=previa.getContext('2d'),l=Math.min(base.width,base.height)/zoom.value;
 g.clearRect(0,0,192,192);
 g.drawImage(base,(base.width-l)*px.value,(base.height-l)*py.value,l,l,0,0,192,192);
}
function abre(src,z=1,x=.5,y=.5){
 base=null;ajuste.hidden=true;orig=src||'';if(!src)return;
 const o=new Image();o.onload=()=>{base=o;zoom.value=z;px.value=x;py.value=y;ajuste.hidden=false;desenha()};o.src=src;
}
zoom.oninput=px.oninput=py.oninput=desenha;
perfil.onclick=()=>{nome.value=eu.nome||'';foto.value='';abre(eu.orig||eu.foto,...(eu.pos||[]));entrada.showModal()};
entrada.oncancel=e=>{if(!eu.nome)e.preventDefault()};
entrar.onclick=()=>{
 if(!nome.value.trim()){nome.focus();return}
 eu.nome=nome.value.trim();
 if(base){eu.orig=orig;eu.pos=[zoom.value,px.value,py.value];eu.foto=previa.toDataURL('image/jpeg',.85)}
 gravar('hp-perfil',eu);mostraPerfil();entrada.close();
};
foto.onchange=()=>{const f=foto.files[0];if(!f)return;const o=new Image();o.onload=()=>{const k=Math.min(1,600/Math.max(o.width,o.height)),c=document.createElement('canvas');c.width=o.width*k;c.height=o.height*k;c.getContext('2d').drawImage(o,0,0,c.width,c.height);URL.revokeObjectURL(o.src);abre(c.toDataURL('image/jpeg',.85))};o.src=URL.createObjectURL(f)};
mostraPerfil();
if(!eu.nome)entrada.showModal();
const SER=[
['Harry Potter (HBO) — Episódio 1','Harry Potter',2026,'25/12/2026','1991–1992','🦉','2026-12-25'],
['Harry Potter (HBO) — Episódio 2','Harry Potter',2026,'25/12/2026','1991–1992','⚡','2026-12-25'],
['Harry Potter (HBO) — Episódio 3','Harry Potter',2026,'03/01/2027 às 22h','1991–1992','🧹','2027-01-03'],
['Harry Potter (HBO) — Episódio 4','Harry Potter',2026,'10/01/2027 às 22h','1991–1992','🏰','2027-01-10'],
['Harry Potter (HBO) — Episódio 5','Harry Potter',2026,'17/01/2027 às 22h','1991–1992','🪄','2027-01-17'],
['Harry Potter (HBO) — Episódio 6','Harry Potter',2026,'24/01/2027 às 22h','1991–1992','🧙','2027-01-24'],
['Harry Potter (HBO) — Episódio 7','Harry Potter',2026,'31/01/2027 às 22h','1991–1992','🐉','2027-01-31'],
['Harry Potter (HBO) — Episódio 8','Harry Potter',2026,'07/02/2027 às 22h','1991–1992','🗝️','2027-02-07']];
const stS=ler('hp-series-status'),imgS=ler('hp-series-img');
const listaS=document.createElement('main');listaS.id='listaS';listaS.hidden=true;lista.after(listaS);
function poeS(i,caminho,src){
 const l=listaS.children[i].querySelector('label');let m=l.querySelector('img');
 if(!m){m=new Image();l.append(m)}m.alt='Pôster de '+SER[i][0];m.src=src||('https://image.tmdb.org/t/p/w342'+caminho);
}
SER.forEach((x,i)=>{
 const a=document.createElement('article'),lanc=x[6]<=HOJE;
 a.innerHTML=`<label><span class="capa" style="--h:${(i*47+120)%360}"><b>${i+1}</b><i aria-hidden="true">${x[5]}</i>Trocar imagem</span><input type="file" accept="image/*" aria-label="Pôster de ${x[0]}"></label><h2>${x[0]}</h2><p class="data">Estreia: ${x[3]}<br>A história se passa em: ${x[4]}</p>${lanc?`<div class="acoes"><span class="onde" role="button" tabindex="0">Onde assistir</span><span class="crit" role="button" tabindex="0">Minha crítica</span></div><div class="ondebox" hidden></div><div class="critbox" hidden></div><div class="op">${OP.map(([k,r])=>`<button data-k="${k}" style="--c:var(--${k})">${r}</button>`).join('')}</div>`:''}`;
 const pinta=()=>{a.dataset.s=stS[i]||'';a.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===stS[i]))};
 a.querySelectorAll('button').forEach(b=>b.onclick=()=>{stS[i]=stS[i]===b.dataset.k?'':b.dataset.k;gravar('hp-series-status',stS);pinta();resumoS()});
 a.querySelector('input').onchange=e=>{const f=e.target.files[0];if(!f)return;const o=new Image();o.onload=()=>{const c=document.createElement('canvas');c.width=300;c.height=Math.round(300*o.height/o.width);c.getContext('2d').drawImage(o,0,0,c.width,c.height);imgS[i]=c.toDataURL('image/jpeg',.75);poeS(i,'',imgS[i]);gravar('hp-series-img',imgS);URL.revokeObjectURL(o.src)};o.src=URL.createObjectURL(f)};
 listaS.append(a);
 if(imgS[i])poeS(i,'',imgS[i]);
 pinta();
});
function resumoS(){
 const ok=SER.map((x,i)=>x[6]<=HOJE?i:-1).filter(i=>i>=0),n=ok.length,c=OP.map(([k])=>ok.filter(i=>stS[i]===k).length);
 barra.innerHTML=n?OP.map(([k],j)=>`<div style="width:${c[j]/n*100}%;background:var(--${k})"></div>`).join(''):'';
 placar(c,n);
}
async function posterSeries(k){
 for(const [i,x] of SER.entries()){
  try{
   const q=encodeURIComponent(x[1]),base='https://api.themoviedb.org/3/search/';
   let f=(await (await fetch(`${base}tv?api_key=${encodeURIComponent(k)}&language=pt-BR&first_air_date_year=${x[2]}&query=${q}`)).json()).results?.[0];
   if(!f)f=(await (await fetch(`${base}movie?api_key=${encodeURIComponent(k)}&language=pt-BR&primary_release_year=${x[2]}&query=${q}`)).json()).results?.[0];
   if(f?.poster_path&&!imgS[i])poeS(i,f.poster_path);
  }catch(e){}
 }
}
function aba(n){
 lista.hidden=n!=='filmes';listaS.hidden=n!=='series';
 menu.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.a===n));
 menu.hidden=true;menuBtn.setAttribute('aria-expanded','false');
 n==='filmes'?resumo():resumoS();textoIntro(n);window.scrollTo(0,0);
}
menuBtn.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden;menuBtn.setAttribute('aria-expanded',String(!menu.hidden))};
menu.onclick=e=>{const b=e.target.closest('button');if(b)aba(b.dataset.a);e.stopPropagation()};
document.addEventListener('click',()=>{menu.hidden=true;menuBtn.setAttribute('aria-expanded','false')});

/* ---- Pesquisa ---- */
const busca=document.getElementById('busca'),semres=document.getElementById('semres');
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filtra(){
 const q=norm(busca.value.trim());let nf=0,ns=0;
 const marca=(art,txt)=>{art.hidden=!!q&&!norm(txt).includes(q);return !art.hidden};
 [...lista.children].forEach((art,pos)=>{const i=ORDEM[pos];if(marca(art,F[i]+' '+EN[i]))nf++});
 [...listaS.children].forEach((art,i)=>{if(marca(art,SER[i][0]+' '+SER[i][1]))ns++});
 if(q){const aqui=lista.hidden?ns:nf,outra=lista.hidden?nf:ns;if(aqui===0&&outra>0)aba(lista.hidden?'filmes':'series')}
 semres.hidden=!q||(nf+ns)>0;
}
busca.addEventListener('input',filtra);
/* ---- Onde assistir ---- */
const SERV=[[/disney/i,'https://www.disneyplus.com'],[/netflix/i,'https://www.netflix.com'],[/prime|amazon/i,'https://www.primevideo.com'],[/apple/i,'https://tv.apple.com'],[/max/i,'https://www.max.com'],[/youtube/i,'https://www.youtube.com/movies'],[/google/i,'https://play.google.com/store/movies'],[/globoplay/i,'https://globoplay.globo.com'],[/paramount/i,'https://www.paramountplus.com'],[/claro/i,'https://www.clarovideo.com'],[/telecine/i,'https://www.telecineplay.com.br'],[/microsoft/i,'https://www.microsoft.com/store/movies-and-tv'],[/vivo/i,'https://vivoplay.com.br']];
const GRUPOS=[['flatrate','Assinatura'],['free','Grátis'],['ads','Grátis com anúncios'],['rent','Alugar'],['buy','Comprar']];
const provCache={};
async function json(u){return (await fetch(u)).json()}
async function descobre(k,nome,ano,tv){
 const b='https://api.themoviedb.org/3/search/',q=encodeURIComponent(nome);
 if(tv){const f=(await json(`${b}tv?api_key=${k}&language=pt-BR&first_air_date_year=${ano}&query=${q}`)).results?.[0];if(f)return['tv',f.id]}
 const f=(await json(`${b}movie?api_key=${k}&language=pt-BR&primary_release_year=${ano}&query=${q}`)).results?.[0];
 return f?['movie',f.id]:null;
}
function pinta_onde(caixa,br){
 caixa.textContent='';
 const grupos=GRUPOS.filter(([g])=>br&&br[g]&&br[g].length);
 if(!grupos.length){caixa.textContent='Nenhuma opção encontrada no Brasil agora.';return}
 grupos.forEach(([g,rot])=>{
  const d=document.createElement('div');d.className='grupo';
  const t=document.createElement('b');t.textContent=rot+': ';d.append(t);
  br[g].forEach((p,n)=>{
   const m=SERV.find(([re])=>re.test(p.provider_name));
   const a=document.createElement('a');a.textContent=p.provider_name;a.target='_blank';a.rel='noopener';a.href=m?m[1]:(br.link||'https://www.justwatch.com/br');
   if(n)d.append(' · ');d.append(a);
  });
  caixa.append(d);
 });
}
async function ondeAssistir(art){
 const caixa=art.querySelector('.ondebox');
 if(!caixa.hidden){caixa.hidden=true;return}
 caixa.hidden=false;caixa.textContent='Buscando...';
 const serie=art.parentElement===listaS,idx=[...art.parentElement.children].indexOf(art);
 const i=serie?idx:ORDEM[idx],k=MINHA_CHAVE||chave.value.trim();
 const nome=serie?SER[i][1]:EN[i],ano=serie?SER[i][2]:ANO[i],chaveC=(serie?'s':'f')+i;
 if(!k){caixa.textContent='Não foi possível buscar agora.';return}
 try{
  if(!provCache[chaveC]){
   const r=await descobre(k,nome,ano,serie);
   if(!r){caixa.textContent='Nenhuma opção encontrada no Brasil agora.';return}
   const d=await json(`https://api.themoviedb.org/3/${r[0]}/${r[1]}/watch/providers?api_key=${k}`);
   provCache[chaveC]=d.results?.BR||{};
  }
  pinta_onde(caixa,provCache[chaveC]);
 }catch(e){caixa.textContent='Não foi possível buscar agora.'}
}
document.addEventListener('click',e=>{const b=e.target.closest('.onde');if(b)ondeAssistir(b.closest('article'))});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('onde')){e.preventDefault();ondeAssistir(e.target.closest('article'))}});

/* ---- Textos por aba e placar ---- */
function textoIntro(n){
 const el=document.getElementById('intro-txt'),serie=n==='series';
 const c=(cls,txt)=>{const s=document.createElement('span');s.className=cls;s.textContent=txt;return s};
 el.textContent='';
 el.append(serie?`Série da HBO, 1ª temporada: ${SER.length} episódios, com novidades aos domingos até 7 de fevereiro. `:`${F.length} filmes do Mundo Bruxo na ordem cronológica da história: Animais Fantásticos e Harry Potter. `,
  serie?'Em cada episódio, marque se você já assistiu (':'Em cada filme, marque se você já assistiu (',c('c-sim','Assisti'),'), se ainda não viu (',c('c-nao','Não vi'),') ou se não sabe (',c('c-duv','Não sei'),'). Toque na capa para trocar a imagem.');
}
textoIntro('filmes');
function placar(c,n){
 const p=n?Math.round(c[0]/n*100):0,falta=n-c[0]-c[1]-c[2];
 document.getElementById('nSim').textContent=c[0];
 document.getElementById('nNao').textContent=c[1];
 document.getElementById('nDuv').textContent=c[2];
 document.getElementById('resumo').textContent=`${c[0]} de ${n} assistidos (${p}%)`+(falta>0?` · faltam marcar ${falta}`:'');
}
/* ---- Minha crítica (nota de 0 a 10 + comentário), salva neste aparelho ---- */
const crit=ler('hp-criticas');
const nomeNota=v=>String(v).replace('.',',');
function chaveCrit(art){const serie=art.parentElement===listaS,idx=[...art.parentElement.children].indexOf(art);return (serie?'s':'f')+(serie?idx:ORDEM[idx])}
function pintaNota(art){
 const c=crit[chaveCrit(art)],ac=art.querySelector('.acoes');if(!ac)return;
 let b=ac.querySelector('.nota');
 if(c&&c.nota!=null){if(!b){b=document.createElement('span');b.className='nota';ac.append(b)}b.textContent='★ '+nomeNota(c.nota)}
 else if(b)b.remove();
}
function abreCrit(art){
 const box=art.querySelector('.critbox');
 if(!box.hidden){box.hidden=true;return}
 const k=chaveCrit(art),c=crit[k]||{};
 box.textContent='';
 const l1=document.createElement('label');l1.className='cl';l1.textContent='Sua nota (0 a 10)';
 const nota=document.createElement('input');nota.type='text';nota.inputMode='decimal';nota.maxLength=4;nota.placeholder='ex.: 8,5';nota.value=c.nota!=null?nomeNota(c.nota):'';nota.setAttribute('aria-label','Sua nota de 0 a 10');
 const l2=document.createElement('label');l2.className='cl';l2.textContent='O que você achou?';
 const txt=document.createElement('textarea');txt.maxLength=500;txt.rows=3;txt.value=c.txt||'';txt.placeholder='Escreva sua crítica...';txt.setAttribute('aria-label','Sua crítica');
 const salva=document.createElement('span');salva.className='cbtn ok';salva.setAttribute('role','button');salva.tabIndex=0;salva.textContent='Salvar';
 const apaga=document.createElement('span');apaga.className='cbtn';apaga.setAttribute('role','button');apaga.tabIndex=0;apaga.textContent='Apagar';
 const msg=document.createElement('span');msg.className='cmsg';
 const lp=document.createElement('label');lp.className='cl pub';
 const cb=document.createElement('input');cb.type='checkbox';cb.checked=(c.nota!=null||c.txt)?!!c.pub:true;cb.setAttribute('aria-label','Compartilhar com os amigos');
 lp.append(cb,document.createTextNode(' Compartilhar com os amigos'));
 const am=document.createElement('div');am.className='amigosbox';
 const faz=()=>{
  const antes=!!(crit[k]&&crit[k].pub);
  let v=parseFloat(String(nota.value).replace(',','.'));
  if(isNaN(v))v=null;else v=Math.min(10,Math.max(0,Math.round(v*2)/2));
  const t=txt.value.trim();
  let apagou=false;
  if(v==null&&!t){delete crit[k];apagou=true}else crit[k]={nota:v,txt:t,pub:cb.checked,ts:Date.now()};
  gravar('hp-criticas',crit);pintaNota(art);
  const fim=m=>{msg.textContent=m;setTimeout(()=>{msg.textContent=''},2500)};
  const hook=apagou?window.onCriticaApagada:window.onCriticaSalva;
  if(!hook){fim('Salvo!');return}
  msg.textContent='Salvando...';
  Promise.resolve(apagou?hook(k,antes):hook(k,crit[k],antes)).then(()=>fim(!apagou&&cb.checked?'Salvo e compartilhado!':'Salvo!')).catch(()=>fim('Salvo no aparelho. Não deu para compartilhar agora.'));
 };
 const limpa=()=>{
  const antes=!!(crit[k]&&crit[k].pub);
  delete crit[k];gravar('hp-criticas',crit);nota.value='';txt.value='';pintaNota(art);
  const fim=m=>{msg.textContent=m;setTimeout(()=>{msg.textContent=''},2500)};
  if(!window.onCriticaApagada){fim('Apagado.');return}
  Promise.resolve(window.onCriticaApagada(k,antes)).then(()=>fim('Apagado.')).catch(()=>fim('Apagado no aparelho. Não deu para apagar online agora.'));
 };
 const tecla=f=>e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}};
 salva.onclick=faz;salva.onkeydown=tecla(faz);apaga.onclick=limpa;apaga.onkeydown=tecla(limpa);
 box.append(l1,nota,l2,txt,lp,salva,apaga,msg,am);box.hidden=false;
 if(window.preencheAmigos)window.preencheAmigos(k,am);
}
document.addEventListener('click',e=>{const b=e.target.closest('.crit');if(b)abreCrit(b.closest('article'))});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('crit')){e.preventDefault();abreCrit(e.target.closest('article'))}});
[...lista.children].forEach(pintaNota);[...listaS.children].forEach(pintaNota);

/* ---- Voltar ao topo (setinha) ---- */
(function(){
 const b=document.createElement('span');b.id='subir';b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('aria-label','Voltar ao topo');
 b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2fd47a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
 document.body.appendChild(b);
 let anim=0;
 const mostra=()=>b.classList.toggle('on',window.scrollY>420);
 window.addEventListener('scroll',mostra,{passive:true});mostra();
 const para=()=>{anim++};
 ['wheel','touchstart','keydown'].forEach(ev=>window.addEventListener(ev,para,{passive:true}));
 function sobe(){
  const ini=window.scrollY;if(ini<=0)return;
  const id=++anim,dur=Math.min(1100,Math.max(450,ini*0.35)),t0=performance.now();
  const passo=agora=>{
   if(id!==anim)return;
   const t=Math.min(1,(agora-t0)/dur),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
   window.scrollTo(0,ini*(1-e));
   if(t<1)requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
 }
 b.addEventListener('click',sobe);
 b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sobe()}});
})();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

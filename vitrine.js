'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const icon=s=>`<svg aria-hidden="true"><use href="#${s}"/></svg>`;
const pieces=[
 ['Enfeite Minha Cozinha','Cozinha','Uma colher e um garfo emolduram a mensagem bordada. O laço xadrez e as flores vermelhas completam o enfeite de parede.',[357,715,352,403]],
 ['Kit de lavabo','Lavabo','O sabonete líquido e o pote com tampa ganham capas de tecido com laços e pequenos corações. A base redonda reúne o conjunto na bancada.',[440,573,235,242]],
 ['Porta-pano de prato','Cozinha','A argola acolchoada mantém o pano de prato à mão. Duas flores vermelhas acompanham o laço de tecido xadrez.',[357,1126,352,408]],
 ['Descanso de panela','Cozinha','Um bule de poá com um coração no centro, entre duas flores vermelhas. As costuras circulares dão relevo à base decorativa.',[0,858,347,620]],
 ['Porta-toalha de lavabo','Lavabo','Flores em tons de café e creme enfeitam a argola. A faixa xadrez com coração na toalha acompanha o acabamento da peça.',[194,573,239,262]],
 ['Porta-papel duplo','Lavabo','Duas argolas de tecido acomodam os rolos na vertical. Pequenos laços e flores acompanham cada uma delas.',[440,822,235,231]],
 ['Capa para tampa do vaso','Lavabo','Costuras em círculos desenham a capa acolchoada. O babado xadrez contorna a peça e combina com o laço e as flores.',[194,842,239,210]],
 ['Ponto a ponto','O ateliê','Antes das flores e dos laços, a costura forma pequenos gomos. No centro, o tecido franzido dá forma à argola que vai receber a toalha.',[194,1062,481,473]],
 ['Porta-filtro Bule','Cozinha','A borda verde-água desenha o bico e a alça do bule. A abertura na parte de cima deixa os filtros de café à mão.'],
 ['Painel Cantinho do Café','Cozinha','Um bule inclinado, xícaras e flores em relevo enfeitam o painel. Na base, dois ganchos ficam ao alcance da mão.'],
 ['Quadro Faca','Cozinha','O cabo trabalhado da faca se destaca no fundo branco. Acima, um arabesco acompanha o recorte de coração. Faz parte do trio de talheres.'],
 ['Banheiro em miniatura','Lavabo','Um lavabo emoldurado, com banheira, espelho e um pequeno lustre. Ao lado do tapete, repare no par de chinelos amarelos.'],
 ['Quadro Garfo','Cozinha','O garfo em silhueta preta e o coração vazado contrastam com o arabesco branco. Faz parte do trio de talheres.'],
 ['Quadro Colher','Cozinha','A colher de cabo torneado aparece sobre uma faixa branca. O fundo escuro traz pequenos desenhos de cozinha. Faz parte do trio de talheres.'],
 ['Porta-chaves Lar Doce Lar','Decoração','Uma porta amarela, uma janela com samambaias e uma plaquinha de boas-vindas formam a fachada em miniatura. A moldura tem dois ganchos para chaves.'],
 ['Quadro Mulher e Vasos','Decoração','Dois vasos em relevo com flores secas acompanham a figura de uma mulher que equilibra um cesto. A moldura reúne estampas em azul, ocre e terracota.'],
 ['Boneca Pausa para o Café','Cozinha','De olhos fechados e com a cabeça apoiada na mão, a boneca segura uma xícara com um coração. O laço dourado se destaca entre os cabelos cinza.'],
 ['Quadro Café com Corações','Cozinha','Um bule rosa com estampa floral derrama grãos de café sobre três xícaras empilhadas. Corações em relevo, uma etiqueta e um bolinho completam a cena.'],
 ['Porta-guardanapo Limão','Mesa posta','Um limão amarelo com uma folha verde de nervuras marcadas enfeita a base redonda. A borda vazada deixa o tecido aparecer entre os arabescos.'],
 ['Porta-guardanapo Pizza','Mesa posta','Uma fatia de pizza em miniatura para a noite de pizza em casa. Rodelas vermelhas, azeitonas verdes e anéis de cebola dão cor à peça.'],
 ['Porta-guardanapo Cachorro-quente','Mesa posta','Um fio de mostarda em zigue-zague atravessa o cachorro-quente em miniatura. A base tem cantos arredondados e recortes em forma de coração.'],
 ['Porta-guardanapo Costela-de-adão','Mesa posta','A folha verde em relevo acompanha o contorno da base. Toques dourados realçam as pontas e os recortes da costela-de-adão.'],
 ['Porta-guardanapo Coelho na Cenoura','Mesa posta','Um coelhinho de orelhas caídas apoia as patas nas folhas da cenoura. De lado, dá para ver a argola verde que prende o guardanapo.'],
 ['Porta-guardanapo Hambúrguer','Mesa posta','O pão dourado tem pequenos grãos de gergelim. Na vista lateral aparecem as camadas do hambúrguer, com alface, tomate e cebola sobre a base vazada.']
].map(([name,room,desc,crop],id)=>({name,room,desc,crop,id}));
const tablePieces=[22,23,18,19,20,21];
const news=[...tablePieces,16,17,9,8,12,13,10,11,14,15];
const wall={src:'img/trio-parede.webp',label:'Trio na parede',alt:'Os quadros de garfo, colher e faca juntos na parede da cozinha'};
const alternate={
  10:wall,12:wall,13:wall,
  16:{src:'img/cafe-detalhe.webp',label:'De perto',alt:'Detalhe do laço dourado da boneca e do coração na xícara'}
};
for(const id of tablePieces){
 alternate[id]={src:`img/peca-${id}-lateral.webp`,label:'Lateral',alt:`${pieces[id].name} de lado, com a argola em volta do tecido`};
}
function anglePicker(i){
 if(!alternate[i])return '';
 return `<div class="angles" role="group" aria-label="Escolher foto">
 <button data-angle="0" data-piece="${i}" aria-pressed="true">${i===23?'De cima':tablePieces.includes(i)?'Frente':i===16?'Bandeja':'Quadro'}</button>
 <button data-angle="1" data-piece="${i}" aria-pressed="false">${alternate[i].label}</button></div>`;
}
function setAngle(i,second){
 const main=$('.detail .pic img');
 main.src=second?alternate[i].src:`img/peca-${i}.webp`;
 main.alt=second?alternate[i].alt:pieces[i].name;
 $('.detail .zoom').href=main.src;
 $$('.angles button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.angle)===Number(second))));
}
const order=[...news,0,1,3,2,4,5,6], key='casa-de-linha-v1';
const modal=$('#modal'), content=$('#content'), statusBox=$('#status'), search=$('.search'), field=$('input');
let filter='Todas',saved=new Set(),timer,view=null,previous=null,original=false;
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(i=>order.includes(i)))}catch{}
function announce(message){
 clearTimeout(timer); (modal.open?modal:document.body).append(statusBox);
 statusBox.textContent=message;timer=setTimeout(()=>statusBox.textContent='',2100);
}
function labels(){
 const count=$('#favoritos b');count.hidden=!saved.size;count.textContent=saved.size;
 $('#favoritos').setAttribute('aria-label','Favoritos ('+saved.size+')');
 for(const b of $$('[data-like]')){
  const i=+b.dataset.like,active=saved.has(i);
  b.setAttribute('aria-pressed',String(active));
  const text=active?'Remover dos favoritos':'Salvar nos favoritos';
  b.setAttribute('aria-label',text+' • '+pieces[i].name);
  if(b.querySelector('span')) b.querySelector('span').textContent=text;
 }
}
function card(i){
 const {name,room}=pieces[i];
 const isNew=news.includes(i);
 return `<article class="card"><button class="open" data-id="${i}" aria-label="Ver ${name}"><span class="pic${isNew?' actual item-'+i:''}" style="--picture:url(img/peca-${i}.webp)"><img width="623" height="623" loading="lazy" src="img/peca-${i}.webp" alt="${name}"></span><span class="room">${room}${isNew?' <small>Nova</small>':''}</span><span class="title">${name}</span></button><button class="like" data-like="${i}">${icon('heart')}</button></article>`;
}
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/-/g,' ');
function render(){
 const ids=order.filter(i=>{
  const {name,room,desc}=pieces[i];
  return (filter==='Todas'||filter===room||(filter==='Novidades'&&news.includes(i)))&&clean(field.value.trim()).split(/\s+/).every(w=>clean(name+' '+room+' '+desc).includes(w));
 });
 $('#grid').innerHTML=ids.map(card).join('')||'<div class="empty"><h3>Nenhuma peça encontrada</h3><p>Tente outro nome ou retire os filtros.</p><button class="btn" data-reset>Ver todas as peças</button></div>';
 $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));labels();
}
function show(html){
 content.innerHTML=html; labels();statusBox.textContent='';
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('.cross').focus({preventScroll:true});
}
function list(ids=null){
 view=ids?'shared':'saved'; previous={ids};
 const current=ids||[...saved];
 show(`<div class="list"><h2 id="name">${ids?'Seleção compartilhada':'Meus favoritos'}</h2>`+
 (current.length?`<p>${ids?'Toque no coração para guardar uma peça.':'As peças ficam salvas neste navegador.'}</p><div class="grid">${current.map(card).join('')}</div><button class="btn" data-share="${current.join(',')}">${icon('share')} Compartilhar seleção</button>`:`<div class="empty">${icon('heart')}<h3>Guarde as peças que você ama</h3><p>Toque no coração de uma peça para encontrá-la aqui.</p><button class="btn" data-reset>Explorar coleção</button></div>`)+'</div>');
}
function photo(i){
 if(news.includes(i))return `<img src="img/peca-${i}.webp" alt="${pieces[i].name}">`;
 if(!original)return `<img src="img/peca-${i}.webp" alt="Imagem ilustrativa de ${pieces[i].name}">`;
 const [x,y,w,h]=pieces[i].crop;
 return `<svg class="ref" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="Referência original de ${pieces[i].name}"><clipPath id="crop"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><image clip-path="url(#crop)" width="709" height="1536" href="img/${pieces[i].room==='Cozinha'?'cozinha':'lavabo'}.webp"/></svg>`;
}
function detail(i){
 if(!modal.open)previous=null;
 view='piece';original=i===7;
 const p=pieces[i];
 show(`<div class="detail${news.includes(i)?' real':''}"><div class="pic">${photo(i)}</div><div class="text">
 ${previous?'<button class="link" data-back>← Voltar à seleção</button>':''}
 <span class="room">${p.room}</span><h2 id="name">${p.name}</h2><p>${p.desc}</p>
 ${news.includes(i)?`${anglePicker(i)}<a class="link zoom" href="img/peca-${i}.webp" target="_blank" rel="noopener">Ampliar foto ↗</a>`:`<button class="link" data-switch="${i}">${original?'Ver imagem ilustrativa':'Ver referência original'}</button>`}
 ${i===7?'<button class="btn" data-reset>Ver coleção</button>':`<div class="tools"><button class="btn" data-like="${i}">${icon('heart')}<span></span></button><button class="icon" aria-label="Compartilhar peça" data-share="${i}">${icon('share')}</button></div>`}
 </div></div>`);
}
async function share(ids){
 const url=new URL('https://braudock.github.io/casa-de-linha/');
 url.searchParams.set('pecas',ids);
 const title='Casa de Linha',text=ids.split(',').map(i=>pieces[+i].name).join(' • ');
 if(navigator.share){
  try{await navigator.share({title,text,url:url.href});return}catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(url.href);announce('Link copiado!')}catch{
  const input=document.createElement('input');input.value=url.href;input.readOnly=true;input.setAttribute('aria-label','Link para copiar');input.style.cssText='display:block;width:90%;margin:16px auto;padding:12px;border:1px solid #b96358';
  content.append(input);input.select();announce('Selecione e copie o link');
 }
}
function openFilm(){
 if(location.hash!=='#video'||modal.open)return;
 view='film';
 show(`<section class="film"><h2 id="name">Novidades do ateliê</h2>
 <video playsinline controls autoplay muted preload="metadata" aria-label="Vídeo sem som com as dez novidades" aria-describedby="summary" src="colecao.mp4?v=3">Seu navegador não reproduz este vídeo.</video>
 <div class="foot"><a class="link" href="colecao.mp4?v=3" download="Casa-de-Linha.mp4">Baixar vídeo</a>
 <button class="btn" data-news>Ver todas as novidades</button></div>
 <p id="summary">Em 36 segundos, veja a boneca com laço dourado, os dois painéis de café, o porta-filtro, o trio de talheres, o banheiro em miniatura, o quadro com vasos e o porta-chaves.</p></section>`);
}
window.addEventListener('hashchange',()=>{
 if(location.hash==='#video')openFilm();
 else if(view==='film'&&modal.open)modal.close();
});
function menu(on){$('#nav').classList.toggle('visible',on);$('#menu').setAttribute('aria-expanded',String(on))}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b!==$('#menu'))menu(false);
 if(e.target===modal){modal.close();return}
 if(!b)return;
 const d=b.dataset;
 if(b.id==='menu')menu(!$('#nav').classList.contains('visible'));
 if(b.id==='favoritos')list();
 if('news'in d){modal.close();filter='Novidades';field.value='';search.hidden=true;render();$('#colecao').scrollIntoView()}
 if(b.id==='bastidores')detail(7);
 if(b.matches('.cross'))modal.close();
 if(b.id==='buscar'){search.hidden=false;filter='Todas';render();$('#colecao').scrollIntoView();field.focus({preventScroll:true})}
 if(b.closest('.search')){field.value='';search.hidden=true;render();$('#buscar').focus({preventScroll:true})}
 if(d.filter){filter=d.filter;render()}
 if('reset'in d){modal.close();filter='Todas';field.value='';search.hidden=true;render();$('#colecao').scrollIntoView()}
 if('id'in d)detail(+d.id);
 if('angle'in d)setAngle(+d.piece,d.angle==='1');
 if('back'in d)list(previous.ids);
 if('switch'in d){original=!original;$('.detail .pic').innerHTML=photo(+d.switch);b.textContent=original?'Ver imagem ilustrativa':'Ver referência original'}
 if('like'in d){
  const i=+d.like;if(saved.has(i))saved.delete(i);else saved.add(i);
  try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{announce('A seleção ficará disponível nesta aba.')}
  if(view==='saved'&&modal.open)list();else labels();
 }
 if('share'in d)share(d.share);
});
modal.addEventListener('close',()=>{
 if(view==='film'){
  const film=$('video');if(film)film.pause();
  if(location.hash==='#video')history.replaceState(null,'',location.pathname);
 }
 view=previous=null;content.innerHTML='';statusBox.textContent='';document.body.append(statusBox);
 if(location.search.includes('pecas='))history.replaceState(null,'',location.pathname+location.hash)
});
field.addEventListener('input',render);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open){menu(false);if(!search.hidden)$('.search button').click()}});
function current(){
 const id=window.scrollY<60?'inicio':($('#atelie').getBoundingClientRect().top<innerHeight*.47||scrollY+innerHeight>=document.body.scrollHeight-2)?'atelie':$('#colecao').getBoundingClientRect().top<innerHeight*.45?'colecao':'inicio';
 for(const a of $$('nav a'))if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
}
window.addEventListener('scroll',current,{passive:true});
render();current();
const selection=[...new Set((new URLSearchParams(location.search).get('pecas')||'').split(',').filter(n=>/^(0|[1-9]\d?)$/.test(n)).map(Number).filter(i=>order.includes(i)))];
function openCategory(){
 if(!['#novidades','#mesa-posta'].includes(location.hash))return;
 if(modal.open)modal.close();
 filter=location.hash==='#mesa-posta'?'Mesa posta':'Novidades';
 field.value='';search.hidden=true;render();$('#colecao').scrollIntoView({behavior:'instant'});
}
window.addEventListener('hashchange',openCategory);
if(location.hash==='#video')openFilm();else if(selection.length===1)detail(selection[0]);else if(selection.length)list(selection);else openCategory();

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const assetBase=new URL('.',document.currentScript.src);
const arrow='<svg class="up"><use href="#arrow"/></svg>';
function pic(x,i,c){
 const bg=x.image?'background:url("'+x.image+'") center / contain no-repeat':'background-position:'+(i%2*100)+'% '+(Math.floor(i/2)*100)+'%';
 return '<div class="'+c+' n'+i+'" style=\''+bg+'\' role="img" aria-label="'+x.name+'"></div>'
}
if($('#home')){
$('#objects').innerHTML=exhibits.map((x,i)=>pic(x,i,'object')).join('');
const bases=all('.scene .base');
const home=$('#home'),objs=all('.object'),count=objs.length;
let current=-1;
function show(i){
 if(current===i)return;
 current=i;
 const baseIndex=i % bases.length;
 bases.forEach((img,k)=>{img.classList.toggle('activeBase',k===baseIndex);img.setAttribute('aria-hidden',k!==baseIndex)});
 $('.scene').classList.toggle('lit',baseIndex===1);
 objs.forEach((el,k)=>{el.classList.toggle('on',k===i);el.classList.toggle('past',k<i);el.setAttribute('aria-hidden',k!==i)});
 $('#caption').innerHTML='<span>0'+(i+1)+' / 0'+count+'</span>'+exhibits[i].name;
}
const span=()=>home.offsetHeight-$('.hero').offsetHeight;
function sync(){
 if(span()>1)show(Math.max(0,Math.min(count-1,Math.round(scrollY/span()*(count-1)))));
 else if(current<0)show(0);

}
function step(n){
 const i=(current+n+count)%count;
 if(span()>1)scrollTo(0,span()*i/(count-1));
 show(i)
}
$('.next').onclick=()=>step(1);$('.prev').onclick=()=>step(-1);
$('#scroll').onclick=()=>current===count-1||span()<=1?$('#products').scrollIntoView():step(1);
window.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);sync();
}
const menu=$('#menu'),nav=$('nav');
function collapse(except){
 all('.group.open').forEach(g=>{if(g!==except){g.classList.remove('open');g.querySelector('.expand').setAttribute('aria-expanded','false')}})
}
function closeNav(){
 collapse();nav.classList.remove('open');menu.setAttribute('aria-expanded','false')
}
menu.onclick=()=>{collapse();menu.setAttribute('aria-expanded',nav.classList.toggle('open'))};
all('.expand').forEach(b=>{
 const g=b.parentElement;
 const change=open=>{collapse(g);g.classList.toggle('open',open);b.setAttribute('aria-expanded',open)};
 b.onclick=()=>change(!g.classList.contains('open'));
 g.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>1120)change(true)};
 g.onpointerleave=e=>{if(e.pointerType==='mouse'&&innerWidth>1120)change(false)};
});
document.addEventListener('click',e=>{if(!e.target.closest('nav,#menu')||e.target.closest('nav a'))closeNav()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
document.addEventListener('focusin',e=>collapse(e.target.closest('.group')));
const modal=$('#modal'),form=$('#quote'),summary=$('#summary'),detail=$('#detail');
function openPanel(panel){
 [form,detail,summary].forEach(el=>el.hidden=el!==panel);
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
const choices=[...products,...exhibits];
$('select').add(new Option(projectLabel,projectLabel));
choices.forEach(x=>$('select').add(new Option(x.name,x.name)));
function quote(name=projectLabel){$('select').value=name;openPanel(form)}
all('[data-quote]').forEach(b=>b.onclick=()=>{const name=b.dataset.quote;if(name&&![...$('select').options].some(o=>o.value===name))$('select').add(new Option(name,name));quote(name||undefined)});
function cards(target,list,c){
 if(!$(target))return;
 list.forEach((x,i)=>{
 const b=document.createElement('a');b.className='card';
 b.innerHTML=(x.use?'<div class="sceneCard n'+i+'"></div>':'<div class="productPhoto"><img loading="lazy" alt="" src="'+new URL(x.photos[0],assetBase).href+'"></div>')+arrow+(x.type?x.name:x.use)+(x.type?'<small>'+x.type+'</small>':'');
 b.href=(x.type?'product-':'application-')+i+'.html';
 $(target).append(b)
 })
}
cards('#catalog',products,'photo');cards('#uses',exhibits,'item');
for(const [id,data] of [['#steps',steps],['#faq',faq]])if($(id))$(id).innerHTML=data.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
$('.close').onclick=()=>modal.close();modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()};
form.onsubmit=e=>{
 e.preventDefault();
 const text=[...new FormData(form)].filter(pair=>pair[1]).map(([key,val])=>form.elements.namedItem(key).parentElement.firstChild.textContent.trim()+': '+val).join('\n');
 $('pre').textContent=text;$('#summary a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(text);openPanel(summary)
};
$('#summary button').onclick=()=>openPanel(form);


const langs=$('.languages');document.addEventListener('click',e=>{if(!langs.contains(e.target))langs.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape')langs.open=false});langs.ontoggle=()=>{if(langs.open)closeNav()};all('.languages a').forEach(a=>{a.onclick=()=>{a.hash=location.hash}});

for(const button of all('.gallery button'))button.onclick=()=>{
 const gallery=button.closest('.gallery')
 gallery.querySelector('.primary').src=button.querySelector('img').src
 gallery.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button))
}

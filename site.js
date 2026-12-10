{
const nav=document.querySelector('nav'),mb=document.querySelector('.menu');
mb&&mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
const here=(location.pathname.split('/').pop()||'index.html');
document.querySelectorAll('.links a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});
const cp=document.getElementById('copy'),msg=document.getElementById('copied');
cp&&cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('1229387431');msg.textContent='Copied. Thank you for giving!'}catch(e){msg.textContent='Account number: 1229387431'}});
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
const g=document.getElementById('ggrid'),lb=document.getElementById('lb');
if(g&&lb){
 const items=[...g.querySelectorAll('figure')];let i=0;
 const li=lb.querySelector('img'),lc=lb.querySelector('figcaption');
 const show=k=>{i=(k+items.length)%items.length;const im=items[i].querySelector('img');li.src=im.src;li.alt=im.alt;lc.textContent=items[i].querySelector('figcaption').textContent;lb.classList.add('on');lb.querySelector('.x').focus()};
 items.forEach((f,k)=>f.querySelector('button').addEventListener('click',()=>show(k)));
 lb.querySelector('.x').addEventListener('click',()=>lb.classList.remove('on'));
 lb.querySelector('.p').addEventListener('click',()=>show(i-1));
 lb.querySelector('.n').addEventListener('click',()=>show(i+1));
 lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('on')});
 document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
}
}

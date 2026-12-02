const slides=[...document.querySelectorAll('.slide')];
const stage=document.getElementById('stage');
let cur=0;
function fit(){const vp=document.getElementById('viewport');const s=Math.min((vp.clientWidth||innerWidth)/1280,(vp.clientHeight||innerHeight)/720);stage.style.transform=`scale(${s})`;}
addEventListener('resize',fit);fit();
slides.forEach((s,i)=>{const f=document.createElement('div');f.className='foot';f.innerHTML=`<span>${document.body.dataset.deck||'Sciences et technologie C2-C3'}</span><span>${i+1} / ${slides.length}</span>`;if(!s.classList.contains('title')&&!s.classList.contains('section'))s.appendChild(f);});
function loadVideos(s,on){s.querySelectorAll('.video').forEach(v=>{
  if(on&&!v.querySelector('iframe')){const id=v.dataset.yt;const f=document.createElement('iframe');
    f.src=`https://www.youtube-nocookie.com/embed/${id}?rel=0`;f.title='Vidéo';f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.allowFullscreen=true;f.loading='lazy';v.innerHTML='';v.appendChild(f);
    const a=document.createElement('a');a.href=`https://www.youtube.com/watch?v=${id}`;a.target='_blank';a.rel='noopener';a.textContent='Ouvrir sur YouTube ↗';a.style.cssText='position:absolute;right:10px;bottom:10px;background:rgba(0,0,0,.6);color:#fff;font-size:14px;padding:4px 8px;border-radius:6px;text-decoration:none;z-index:2';v.appendChild(a);}
  if(!on&&v.querySelector('iframe')){v.innerHTML='<div class="ph">Vidéo</div>';}
});}
function go(n){n=Math.max(0,Math.min(slides.length-1,n));if(slides[cur]){slides[cur].classList.remove('active');loadVideos(slides[cur],false);}
  cur=n;slides[cur].classList.add('active');loadVideos(slides[cur],true);
  document.querySelector('#bar i').style.width=((cur+1)/slides.length*100)+'%';
  const t=slides[cur].querySelector('h1,h2');document.getElementById('notes').innerHTML=`<b>Diapositive ${cur+1} · ${t?t.textContent:''}</b><br>`+(slides[cur].dataset.notes||'');
  history.replaceState(null,'','#'+(cur+1));buildOverview();}
function buildOverview(){const o=document.getElementById('overview');o.innerHTML='';slides.forEach((s,i)=>{const b=document.createElement('button');const k=s.querySelector('.kicker');const t=s.querySelector('h1,h2');b.innerHTML=`<small>${i+1}${k?' · '+k.textContent:''}</small>${t?t.textContent:''}`;if(i===cur)b.className='cur';b.onclick=()=>{go(i);o.classList.remove('on');};o.appendChild(b);});}
function toggle(id){document.getElementById(id).classList.toggle('on');}
function full(){if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();else document.exitFullscreen();}
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('iframe'))return;
  const k=e.key;if(['ArrowRight','PageDown',' '].includes(k)){e.preventDefault();go(cur+1);}else if(['ArrowLeft','PageUp'].includes(k)){e.preventDefault();go(cur-1);}
  else if(k==='Home')go(0);else if(k==='End')go(slides.length-1);else if(k==='n'||k==='N')toggle('notes');else if(k==='o'||k==='O')toggle('overview');else if(k==='f'||k==='F')full();else if(k==='?')toggle('help');else if(k==='Escape'){document.getElementById('overview').classList.remove('on');document.getElementById('help').classList.remove('on');}});
document.getElementById('viewport').addEventListener('click',e=>{if(e.target.closest('a,button,iframe,.video'))return;{const r=e.currentTarget.getBoundingClientRect();go(cur+(e.clientX-r.left<r.width*0.3?-1:1));}});
let tx=null;addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(cur+(d<0?1:-1));tx=null;});
document.getElementById('b-prev').onclick=()=>go(cur-1);document.getElementById('b-next').onclick=()=>go(cur+1);
document.getElementById('b-notes').onclick=()=>toggle('notes');document.getElementById('b-over').onclick=()=>toggle('overview');
document.getElementById('b-full').onclick=full;document.getElementById('b-help').onclick=()=>toggle('help');document.getElementById('help').onclick=()=>toggle('help');
slides.forEach(s=>loadVideos(s,false));
go((parseInt(location.hash.slice(1))||1)-1);

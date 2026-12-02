const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const app=$('#app');
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;$('#pb').style.transform='scaleX('+(m>0?scrollY/m:0)+')';$('#hd').classList.toggle('sc',scrollY>10)},{passive:true});
if(!reduce&&matchMedia('(hover:hover)').matches){
app.addEventListener('pointermove',e=>{const c=e.target.closest('a.pc');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*6+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*6+'deg')});
app.addEventListener('pointerout',e=>{const c=e.target.closest('a.pc');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}})}

const tg=$('.tg');
if(tg)tg.addEventListener('click',()=>{const r=document.documentElement,cur=r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),n=cur==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}});
if(!reduce)document.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now(),tick=t=>{const p=Math.min((t-t0)/900,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)},{threshold:.6});el.textContent='0';o.observe(el)});
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);const t=b.textContent;b.textContent='Copied';setTimeout(()=>b.textContent=t,1800)}catch(e){location.href='mailto:'+b.dataset.copy}}));

/* ---- live link panels ---- */
document.querySelectorAll('.live').forEach(box=>{
  const url=(box.dataset.url||'').trim(), name=box.dataset.name, label=(box.dataset.label||'Live site').toLowerCase();
  const $$=s=>box.querySelector(s);
  const hit=$$('.lv-hit'), go=$$('.lv-go'), screen=$$('.lv-screen'), stage=$$('.lv-stage'), fr=$$('.lv-fr'),
        open=$$('.lv-open'), load=$$('.lv-load'), note=$$('.lv-note'), urlEl=$$('.lv-url'), ms=$$('.lv-ms');
  const say=t=>{note.textContent=t};

  /* no link yet: show a calm "coming soon" state */
  if(!url){
    box.classList.add('off');
    hit.setAttribute('aria-disabled','true');hit.removeAttribute('href');hit.tabIndex=-1;
    go.firstElementChild.textContent='Soon';go.lastElementChild.textContent='';
    open.setAttribute('aria-disabled','true');open.removeAttribute('href');
    if(load)load.disabled=true;
    say('The '+label+' link will be added here.');
    const nope=()=>{box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake')};
    hit.addEventListener('click',nope);open.addEventListener('click',e=>{e.preventDefault();nope()});
  }else{
    let host=url;try{host=new URL(url).host+(new URL(url).pathname.replace(/\/$/,''))}catch(e){}
    urlEl.textContent=host;
    [hit,open].forEach(a=>{a.href=url;a.target='_blank';a.rel='noopener'});
    hit.setAttribute('aria-label','Open '+name+' ('+label+') in a new tab');
    /* is it up? measure how fast it answers from this visitor's browser */
    const ping=()=>{const t0=performance.now();
      fetch(url,{mode:'no-cors',cache:'no-store'}).then(()=>{box.classList.add('up');ms.textContent=Math.round(performance.now()-t0)+' ms'}).catch(()=>{box.classList.add('down');ms.textContent='unreachable'})};
    new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();ping()}},{threshold:.3}).observe(box);
  }

  /* cursor-chasing "Open" button + parallax on the illustration */
  const fine=matchMedia('(hover:hover)').matches&&!reduce;
  if(fine){
    let tx=0,ty=0,x=0,y=0,s=0,ts=0,raf=0;
    const step=()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;s+=(ts-s)*.16;
      go.style.setProperty('--cx',x+'px');go.style.setProperty('--cy',y+'px');go.style.setProperty('--cs',s.toFixed(3));
      raf=(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(ts-s)>.05)?requestAnimationFrame(step):0};
    const kick=()=>{if(!raf)raf=requestAnimationFrame(step)};
    hit.addEventListener('pointermove',e=>{const r=hit.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;
      box.style.setProperty('--px',((tx/r.width)-.5).toFixed(3));box.style.setProperty('--py',((ty/r.height)-.5).toFixed(3));kick()});
    hit.addEventListener('pointerenter',e=>{const r=hit.getBoundingClientRect();tx=x=e.clientX-r.left;ty=y=e.clientY-r.top;ts=1;kick()});
    hit.addEventListener('pointerleave',()=>{ts=0;box.style.setProperty('--px',0);box.style.setProperty('--py',0);kick()});
  }

  /* desktop / phone toggle */
  const devs=box.querySelectorAll('[data-dev]');
  const fit=()=>{ if(fr.hidden)return;
    const phone=box.classList.contains('ph'), w=screen.clientWidth, h=screen.clientHeight;
    if(phone){fr.style.width='100%';fr.style.height='100%';fr.style.transform='none'}
    else{const k=w/1280;fr.style.width='1280px';fr.style.height=(h/k)+'px';fr.style.transform='scale('+k+')'}};
  devs.forEach(b=>b.addEventListener('click',()=>{
    devs.forEach(x=>x.setAttribute('aria-pressed',x===b));
    box.classList.toggle('ph',b.dataset.dev==='m');
    setTimeout(fit,720);fit()}));
  addEventListener('resize',fit,{passive:true});

  /* load the real site inside the frame */
  if(load&&url){
    let timer;
    const close=()=>{clearTimeout(timer);fr.hidden=true;fr.removeAttribute('src');box.classList.remove('on','ld');load.textContent='Preview it here';say('')};
    load.addEventListener('click',()=>{
      if(box.classList.contains('on')||box.classList.contains('ld'))return close();
      fr.hidden=false;box.classList.add('ld');load.textContent='Close preview';fit();
      fr.onload=()=>{clearTimeout(timer);box.classList.remove('ld');box.classList.add('on');fit();say('Live and clickable. If it stays blank, the site doesn’t allow embedding, so open it in a new tab.')};
      timer=setTimeout(()=>say('Taking a while. Some sites don’t allow embedding, so try opening it in a new tab.'),7000);
      fr.src=url});
  }
});

/* real screenshots replace the illustrations when the file exists */
document.querySelectorAll('[data-img]').forEach(el=>{const svg=el.querySelector('svg.art');if(!svg)return;
  const im=new Image();im.className='art shotimg';im.alt=el.dataset.alt||'';im.decoding='async';im.onload=()=>svg.replaceWith(im);im.src=el.dataset.img});

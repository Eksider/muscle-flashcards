/* Shared pronunciation audio: speaker buttons, speed, auto-play. Files: audio/la/<slug>.mp3 and audio/ru/<slug>.mp3, slug = Latin name. */
const Snd=(()=>{
  const KEY='cards-audio-v1',a=new Audio(),pre=new Audio();
  let rate=1,auto=true,cur=null;
  try{const d=JSON.parse(localStorage.getItem(KEY))||{};if(d.rate>=.5&&d.rate<=1.5)rate=d.rate;if(d.auto===false)auto=false}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({rate,auto}))}catch(e){}};
  const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const url=(la,lang)=>'audio/'+lang+'/'+slug(la)+'.mp3';
  const icon='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const mark=()=>{for(const b of document.querySelectorAll('[data-say]'))b.classList.toggle('on',b.dataset.say===cur)};
  const stop=()=>{a.pause();cur=null;mark()};
  function play(u){
    cur=u;a.src=u;a.defaultPlaybackRate=a.playbackRate=rate;a.preservesPitch=true;mark();
    const p=a.play();if(p)p.catch(()=>{if(cur===u){cur=null;mark()}});
  }
  a.addEventListener('ended',()=>{cur=null;mark()});
  /* Capture phase: a speaker button inside a card must not flip the card. */
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-say]');if(!b)return;
    e.stopPropagation();cur===b.dataset.say?stop():play(b.dataset.say);
  },true);
  const fmt=v=>v.toFixed(2).replace('.',',')+'×';
  function bar(el){
    el.innerHTML='<label for="sndr">Швидкість</label><input id="sndr" type="range" min="0.5" max="1.5" step="0.05" value="'+rate+'"><output id="sndo" for="sndr">'+fmt(rate)+'</output>'+
      '<button class="btn" id="snda" aria-pressed="'+auto+'">Автозвук: '+(auto?'увімкнено':'вимкнено')+'</button>';
    const r=el.querySelector('#sndr'),o=el.querySelector('#sndo'),b=el.querySelector('#snda');
    r.addEventListener('input',()=>{rate=+r.value;o.textContent=fmt(rate);a.defaultPlaybackRate=a.playbackRate=rate;save()});
    b.addEventListener('click',()=>{auto=!auto;b.setAttribute('aria-pressed',auto);b.textContent='Автозвук: '+(auto?'увімкнено':'вимкнено');if(!auto)stop();save()});
  }
  return {
    bar,stop,
    say:la=>play(url(la,'la')),
    auto:la=>{if(auto)play(url(la,'la'))},
    preload:la=>{pre.preload='auto';pre.src=url(la,'la')},
    btn:(la,lang)=>'<button type="button" class="say" data-say="'+url(la,lang)+'" aria-label="'+(lang==='la'?'Прослухати латиною':'Прослухати російською')+'">'+icon+'</button>',
    ear:la=>'<div class="ear"><button type="button" class="btn pri" data-say="'+url(la,'la')+'">'+icon+'Прослухати латиною</button><button type="button" class="btn" data-say="'+url(la,'ru')+'">'+icon+'Російською</button></div>'
  };
})();

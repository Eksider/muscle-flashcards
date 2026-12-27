/* 3D on the pages: loads 3d/viewer.js on demand, shows it inline or in a dialog. */
const M3=(()=>{
  /* Attachment areas present in the model: o = origin, i = insertion */
  const MARKS={"4":"oi","5":"oi","6":"oi","7":"o","9":"oi","10":"oi","11":"oi","12":"i","13":"i","14":"oi","16":"o","17":"oi","18":"oi","19":"oi","20":"oi","21":"oi","22":"o","23":"o","24":"oi","26":"oi","27":"oi","29":"oi","30":"oi","31":"oi","32":"oi","33":"oi","34":"oi","37":"o","38":"oi","39":"o","40":"oi","41":"i","42":"oi","43":"o","44":"oi","45":"o","46":"oi","47":"oi","53":"oi","54":"oi","55":"oi","56":"o","58":"o","59":"oi","60":"","61":"","65":"oi","66":"i","67":"oi","68":"oi","69":"o","71":"oi","72":"o","73":"o","74":"o","75":"o","76":"oi","77":"oi","78":"","79":"oi","80":"oi","82":"oi","84":"oi","85":"oi","86":"oi","87":"oi","88":"oi","89":"oi","90":"oi","91":"oi","92":"o","94":"oi","95":"oi","97":"oi","98":"o","99":"o","100":"oi","101":"oi","102":"oi","103":"o","104":"oi","105":"oi"};
  const VER=new URL(document.currentScript.src).search; /* same version for the viewer and the models */
  let mod=null,dlg=null,last=null,cur=null;
  const lib=()=>mod||(mod=import('./3d/viewer.js'+VER).catch(e=>{mod=null;throw e}));
  async function mount(el,o){
    if(!el.querySelector('canvas'))el.innerHTML='<p class="v3msg">Завантажую 3D-модель…</p>';
    try{const v=await lib();await v.show(el,o);return v}
    catch(e){console.error(e);if(el.isConnected)el.innerHTML='<p class="v3msg">Не вдалося показати 3D. Перевір інтернет або онови браузер.</p>';return null}
  }
  /* Options that show one muscle on the skeleton */
  const muscle=(m,alpha=.62,marks=true)=>({files:['m'+m.g],muscles:{[m.id]:'#b8473d'},alpha,marks:marks?m.id:null,single:marks?m.id:null,view:'muscle',hide:m.id===21?/rib/:null,label:'3D-модель м’яза на скелеті'});
  /* The same muscle in three versions: body = on the skeleton, bones = with the bones it attaches to, only = alone */
  function version(m,k,alpha){
    const o=muscle(m,alpha);if(k==='body')return o;
    o.oneSide=true;o.hide=null;
    if(k==='only')return {...o,bones:[],marks:null,single:null,alpha:1,label:'3D-модель м’яза'};
    const b=ATT.of(m.id).all;return {...o,bones:b,view:{names:['m'+m.id,...b],main:'m'+m.id,pad:1.1},label:'3D-модель м’яза і кісток, до яких він кріпиться'};
  }
  function legend(m){
    const k=MARKS[m.id]||'',no=[k.includes('o')?'':'початок',k.includes('i')?'':'прикріплення'].filter(Boolean);
    return (k.includes('o')?'<span><i style="background:#ffb000"></i>Початок (O)</span>':'')+(k.includes('i')?'<span><i style="background:#2f7bff"></i>Прикріплення (I)</span>':'')+
      (no.length?'<span class="mut">'+(no.length>1?'Початок і прикріплення':no[0][0].toUpperCase()+no[0].slice(1))+' у моделі не позначено</span>':'');
  }
  function build(){
    dlg=document.createElement('div');dlg.className='lb m3';dlg.hidden=true;dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.setAttribute('aria-label','3D-модель');
    dlg.innerHTML='<div class="m3box"><div class="m3head"><div class="m3t"></div><button type="button" class="btn" data-m3="close">Закрити</button></div><div class="v3"></div><div class="seg m3ver" role="group" aria-label="Що показувати"><button type="button" data-m3="ver" data-v="body">На скелеті</button><button type="button" data-m3="ver" data-v="bones">З кістками</button><button type="button" data-m3="ver" data-v="only">Лише м’яз</button></div><div class="m3foot"><div class="m3leg"></div><div class="m3btns"><button type="button" class="btn" data-m3="alpha" aria-pressed="true">Прозорий м’яз</button><button type="button" class="btn" data-m3="reset">Початковий вигляд</button></div></div></div>';
    document.body.append(dlg);dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
  }
  function open(o){
    if(!dlg)build();last=document.activeElement;cur=o;dlg.querySelector('.m3ver').hidden=!o.muscle;if(o.muscle)ver('body',false);
    dlg.querySelector('.m3t').innerHTML=o.title;dlg.querySelector('.m3leg').innerHTML=o.legend||'';
    const a=dlg.querySelector('[data-m3=alpha]');a.hidden=!o.show.muscles;
    dlg.hidden=false;mount(dlg.querySelector('.v3'),o.show);dlg.querySelector('[data-m3=close]').focus();
  }
  function ver(k,go=true){
    const a=dlg.querySelector('[data-m3=alpha]');cur.ver=k;cur.show=version(cur.muscle,k,.62);
    a.setAttribute('aria-pressed','true');a.disabled=k==='only';dlg.querySelector('.m3leg').hidden=k==='only';
    for(const b of dlg.querySelectorAll('[data-m3=ver]'))b.setAttribute('aria-pressed',b.dataset.v===k);
    if(go)mount(dlg.querySelector('.v3'),cur.show);
  }
  function close(){if(!dlg||dlg.hidden)return;dlg.hidden=true;cur=null;if(window.Snd)Snd.stop();if(last&&last.isConnected)last.focus()}
  const acts={};
  /* Capture phase: buttons inside a card must not flip it. */
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-m3]');if(!b)return;e.stopPropagation();const k=b.dataset.m3;
    if(k==='close')close();
    else if(k==='reset'&&cur)mount(dlg.querySelector('.v3'),cur.show);
    else if(k==='alpha'&&cur){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);cur.show.alpha=on?.62:1;lib().then(v=>v.update(cur.show))}
    else if(k==='ver'&&cur&&cur.muscle)ver(b.dataset.v);
    else if(acts[k])acts[k](b);
  },true);
  /* While the dialog is open the page shortcuts are off and Tab stays inside. */
  window.addEventListener('keydown',e=>{
    if(!dlg||dlg.hidden)return;
    if(e.key==='Escape'){e.preventDefault();close()}
    else if(e.key==='Tab'){const f=[...dlg.querySelectorAll('button')].filter(b=>!b.disabled&&b.offsetParent),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
    e.stopPropagation();
  },true);
  return {
    mount,open,close,legend,muscle,lib,
    on:(k,f)=>{acts[k]=f},
    btn:(k,v)=>'<button type="button" class="btn b3d" data-m3="'+k+'" data-v="'+v+'"><b>3D</b> Покрутити модель</button>'
  };
})();

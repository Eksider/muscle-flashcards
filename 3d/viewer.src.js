/* 3D viewer shared by the cards, the quizzes and the atlas page.
   One WebGL canvas per page: mount() moves it into the element that needs it.
   Body axes: +Y up, +Z front, the stored half is the right side (-X); the left side is its mirror image.
   Build: esbuild 3d/viewer.src.js --bundle --minify --format=esm --outfile=3d/viewer.js */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,HemisphereLight,DirectionalLight,MeshStandardMaterial,MeshBasicMaterial,Box3,Sphere,Vector3,Vector2,Raycaster,WebGLRenderTarget,Color,DoubleSide} from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';

export const COLORS={bone:'#e4d9bf',muscle:'#b8473d',o:'#ffb000',i:'#2f7bff',pick:'#ff6a3d',quiz:['#2f7bff','#ff9f0a','#2fb45a','#b05cff']};
const base=new URL('.',import.meta.url),ver=new URL(import.meta.url).search;
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const files=new Map(),nodes=new Map();   // file -> promise, node name -> {main, mir}
const mats=new Map(),azCache=new Map();
let ren,scene,cam,ctl,main,mir,host=null,ro,queued=false,onPick=null;

function init(){
  if(ren)return;
  ren=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  ren.setPixelRatio(Math.min(devicePixelRatio||1,2));
  const c=ren.domElement;c.style.cssText='display:block;width:100%;height:100%;touch-action:none;cursor:grab';
  c.setAttribute('role','img');
  scene=new Scene();cam=new PerspectiveCamera(32,1,.01,20);scene.add(cam);
  scene.add(new HemisphereLight('#ffffff','#8d8078',1.7));
  const key=new DirectionalLight('#ffffff',2.1);key.position.set(-.6,.8,1);cam.add(key,key.target);key.target.position.set(0,0,-1);
  main=new Group();mir=new Group();mir.scale.x=-1;scene.add(main,mir);
  ctl=new OrbitControls(cam,c);ctl.rotateSpeed=.9;ctl.minDistance=.008;ctl.maxDistance=7;ctl.addEventListener('change',draw);
  let dx=0,dy=0,n=0;
  c.addEventListener('pointerdown',e=>{n++;dx=e.clientX;dy=e.clientY});
  c.addEventListener('pointerup',e=>{const one=n===1;n=Math.max(0,n-1);if(one&&onPick&&Math.hypot(e.clientX-dx,e.clientY-dy)<7)hit(e)});
  c.addEventListener('pointercancel',()=>n=0);
  ro=new ResizeObserver(size);
}
function size(){
  if(!host)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();draw();
}
function draw(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;if(host){near();ren.render(scene,cam)}})}
/* The near plane follows the zoom: tiny ear bones stay visible and the whole body keeps its depth precision. */
function near(){const n=Math.min(.05,Math.max(.001,cam.position.distanceTo(ctl.target)*.04));if(Math.abs(n-cam.near)>n*.05){cam.near=n;cam.updateProjectionMatrix()}}
function hit(e){
  const r=ren.domElement.getBoundingClientRect(),ray=new Raycaster();
  ray.setFromCamera(new Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
  const h=ray.intersectObjects([main,mir],true).find(x=>shown(x.object)&&!/^[oit]\d/.test(x.object.userData.node));
  onPick(h?h.object.userData.node:null);
}
const shown=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true};

function load(file){
  if(!files.has(file)){
    const p=loader.loadAsync(new URL(file+'.glb'+ver,base).href).then(g=>{
      for(const o of [...g.scene.children]){
        const c=o.clone();o.visible=c.visible=false;
        o.traverse(x=>x.userData.node=o.name);c.traverse(x=>x.userData.node=o.name);
        main.add(o);mir.add(c);nodes.set(o.name,{main:o,mir:c,mid:o.name.startsWith('c_')});
      }
    });
    p.catch(()=>files.delete(file));files.set(file,p);
  }
  return files.get(file);
}
function mat(color,opacity=1,mark=false){
  const k=color+opacity+mark;
  if(!mats.has(k))mats.set(k,new MeshStandardMaterial({color,roughness:.72,metalness:0,side:DoubleSide,transparent:opacity<1,opacity,depthWrite:opacity>=1,
    polygonOffset:mark,polygonOffsetFactor:mark?-6:0,polygonOffsetUnits:mark?-6:0,emissive:mark?new Color(color).multiplyScalar(.35):'#000000'}));
  return mats.get(k);
}
const paint=(o,m)=>o.traverse(x=>{if(x.isMesh)x.material=m});
function box(names,both){const b=new Box3();scene.updateMatrixWorld(true);for(const n of names){const q=nodes.get(n);if(!q)continue;b.expandByObject(q.main);if(both&&!q.mid)b.expandByObject(q.mir)}return b}

/* Side from which a muscle or a bone is hidden least by the visible bones: small off-screen renders around the body. */
export function bestAz(name){
  let shownBones=0;for(const[n,x]of nodes)if(!/^[moit]\d/.test(n))shownBones+=x.main.visible+1000*x.mir.visible;
  const key=name+'|'+shownBones;if(azCache.has(key))return azCache.get(key);
  const q=nodes.get(name),S=72,rt=new WebGLRenderTarget(S,S),px=new Uint8Array(S*S*4),white=new MeshBasicMaterial({color:'#fff',side:DoubleSide}),black=new MeshBasicMaterial({color:'#000',side:DoubleSide});
  const keep=[];scene.traverse(o=>{if(o.isMesh)keep.push([o,o.material]),o.material=black});
  const vis=[];for(const[n,x]of nodes){vis.push([x,x.main.visible,x.mir.visible]);const b=!/^[moit]\d/.test(n)&&x.main.visible;const mv=x.mir.visible;x.main.visible=b||n===name;x.mir.visible=b&&mv&&!x.mid}
  paint(q.main,white);const sp=box([name]).getBoundingSphere(new Sphere()),c=new PerspectiveCamera(32,1,.01,20);let best=0,top=-1;
  for(let k=0;k<16;k++){const a=k*Math.PI/8;c.position.copy(sp.center).add(new Vector3(Math.sin(a),.12,Math.cos(a)).multiplyScalar(sp.radius*4));c.lookAt(sp.center);
    ren.setRenderTarget(rt);ren.setClearColor('#000',1);ren.clear();ren.render(scene,c);ren.readRenderTargetPixels(rt,0,0,S,S,px);
    let s=0;for(let i=0;i<px.length;i+=4)if(px[i]>127)s++;s*=1+.06*Math.abs(Math.cos(a));if(s>top){top=s;best=a}}
  ren.setRenderTarget(null);ren.setClearColor('#000',0);rt.dispose();white.dispose();black.dispose();
  for(const[o,m]of keep)o.material=m;for(const[x,a,b]of vis){x.main.visible=a;x.mir.visible=b}
  azCache.set(key,best);return best;
}

/* Fit the box of the named parts into the canvas, seen from the azimuth az and elevation el. */
export function look({names,az=0,el=.12,both=false,pad=1.12}){
  const b=box(names,both);if(b.isEmpty())return;
  const z=b.getSize(new Vector3()),c=b.getCenter(new Vector3()),C=Math.abs(Math.cos(az)),N=Math.abs(Math.sin(az)),E=Math.abs(Math.cos(el)),L=Math.abs(Math.sin(el));
  const w=C*z.x+N*z.z,deep=N*z.x+C*z.z,h=E*z.y+L*deep,t=Math.tan(cam.fov*Math.PI/360),d=Math.max(h/2/t,w/2/(t*cam.aspect),.004)*pad+(E*deep+L*z.y)/2;
  ctl.target.copy(c);cam.position.copy(c).add(new Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(d));ctl.update();draw();
}
export const preload=()=>{init();return load('bones')};
export const boneNames=()=>[...nodes.keys()].filter(n=>!/^[moit]\d/.test(n));

/* o: {files:[...], bones:true|false|[names], hide:RegExp of bones, hi:[bone names], muscles:{id:color}, alpha:0..1, marks:id, single:id (also show its long tendon), both:bool, oneSide:bool (bones of the right side only), view:{names,az,el,pad}|'muscle', pick:fn} */
export async function show(el,o){
  init();host=el;el.replaceChildren(ren.domElement);ren.domElement.setAttribute('aria-label',o.label||'3D-модель');
  ro.disconnect();ro.observe(el);
  await Promise.all([load('bones'),...(o.files||[]).map(load)]);
  if(host!==el)return false;
  update(o);size();
  if(o.view==='muscle'){const id=Object.keys(o.muscles)[0];look({names:['m'+id],az:bestAz('m'+id),pad:1.35})}
  else if(o.view)look(o.view.main?{...o.view,az:bestAz(o.view.main)}:o.view);
  draw();return true;
}
export function update(o){
  onPick=o.pick||null;const hi=new Set(o.hi||[]),list=Array.isArray(o.bones)?new Set(o.bones):null;
  for(const[n,q]of nodes){
    let v=false,m=null,two=!!o.both;
    if(/^m\d/.test(n)){const c=(o.muscles||{})[n.slice(1)];if(c){v=true;m=mat(c,(o.alphas||{})[n.slice(1)]??o.alpha??1)}}
    else if(/^t\d/.test(n)){if(o.single!=null&&n.slice(1)===String(o.single)){v=true;m=mat('#d9cdb8',.8)}}
    else if(/^[oi]\d/.test(n)){if(o.marks!=null&&n.slice(1)===String(o.marks)){v=true;m=mat(COLORS[n[0]],1,true)}}
    else{v=(list?list.has(n):o.bones!==false)&&!(o.hide&&o.hide.test(n));m=mat(hi.has(n)?COLORS.pick:COLORS.bone,hi.size&&!hi.has(n)?(o.dim??1):1);two=o.oneSide?false:true}
    q.main.visible=v;q.mir.visible=v&&two&&!q.mid;if(v){paint(q.main,m);paint(q.mir,m)}
  }
  draw();
}
export const has=n=>nodes.has(n);
export function snapshot(){near();ren.render(scene,cam);return ren.domElement.toDataURL('image/png')}

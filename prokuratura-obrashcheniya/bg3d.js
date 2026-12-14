/* 3D-сцена фона: объёмные фигуры-ответы и конверты-обращения. three.js r128. */
(function(){
if(!window.THREE)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let R;
try{R=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})}catch(e){return}
R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
const cv=R.domElement;cv.id='bg3d';cv.setAttribute('aria-hidden','true');
document.body.prepend(cv);document.documentElement.classList.add('has3d');

const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0x2B1055,14,34);
const cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.set(0,0,16);
scene.add(new THREE.AmbientLight(0xffffff,.5));
const key=new THREE.DirectionalLight(0xffffff,.95);key.position.set(6,9,12);scene.add(key);
const warm=new THREE.PointLight(0xFFB81C,1.1,40);warm.position.set(-9,-5,7);scene.add(warm);
const cool=new THREE.PointLight(0x1368CE,1,40);cool.position.set(10,6,4);scene.add(cool);

const mat=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r==null?.32:r,metalness:.12});
const COLS=[0xE21B3C,0x1368CE,0xFFB81C,0x26890C];
const GEO=[new THREE.TetrahedronGeometry(1.15),new THREE.OctahedronGeometry(1.05),new THREE.SphereGeometry(.9,32,24),new THREE.BoxGeometry(1.45,1.45,1.45)];

function envelope(){
 const g=new THREE.Group();
 g.add(new THREE.Mesh(new THREE.BoxGeometry(2.6,1.7,.14),mat(0xF6F3FB,.5)));
 const s=new THREE.Shape();s.moveTo(-1.3,0);s.lineTo(1.3,0);s.lineTo(0,-1.02);s.lineTo(-1.3,0);
 const flap=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshStandardMaterial({color:0xD9CFF0,roughness:.55,side:THREE.DoubleSide}));
 flap.position.set(0,.85,.075);g.add(flap);
 const seal=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.07,28),mat(0xE21B3C,.3));
 seal.rotation.x=Math.PI/2;seal.position.set(0,-.12,.11);g.add(seal);
 return g;
}
function doc(){
 const g=new THREE.Group();
 g.add(new THREE.Mesh(new THREE.BoxGeometry(1.7,2.3,.05),mat(0xFBFAFD,.6)));
 for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(i===0?.9:1.25-(i%2)*.3,.09,.02),mat(i===0?0x1368CE:0xB9A9DC,.6));l.position.set(i===0?-.25:-.05,.75-i*.34,.04);g.add(l)}
 return g;
}

const items=[];
const rnd=(a,b)=>a+Math.random()*(b-a);
function place(o,i,n){
 const ang=i/n*Math.PI*2+rnd(-.3,.3);
 o.position.set(Math.cos(ang)*rnd(7,12),Math.sin(ang)*rnd(4,7),rnd(-12,1));
 o.rotation.set(rnd(0,6),rnd(0,6),rnd(0,6));
 items.push({o,base:o.position.clone(),sp:new THREE.Vector3(rnd(-.4,.4),rnd(-.5,.5),rnd(-.3,.3)),ph:rnd(0,6),amp:rnd(.25,.7)});
 scene.add(o);
}
const N=16;let k=0;
for(let i=0;i<10;i++){const t=i%4;place(new THREE.Mesh(GEO[t],mat(COLS[t])),k++,N)}
for(let i=0;i<4;i++)place(envelope(),k++,N);
for(let i=0;i<2;i++)place(doc(),k++,N);

/* центральный «щит» прокуратуры: кольцо + звезда-октаэдр, медленно вращается в глубине */
const hub=new THREE.Group();
const ring=new THREE.Mesh(new THREE.TorusGeometry(3.2,.12,16,120),mat(0xFFB81C,.25));hub.add(ring);
const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.5,.05,12,100),mat(0xD9CFF0,.4));ring2.rotation.x=Math.PI/2.4;hub.add(ring2);
hub.position.set(0,0,-14);scene.add(hub);

let W=0,H=0;
function size(){W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
 cam.position.z=W<760?20:16}
size();addEventListener('resize',size);

const ptr={x:0,y:0,tx:0,ty:0};
addEventListener('pointermove',e=>{ptr.tx=(e.clientX/W-.5)*2;ptr.ty=(e.clientY/H-.5)*2},{passive:true});
let scrollY0=0;addEventListener('scroll',()=>{scrollY0=window.scrollY},{passive:true});

let raf=0,t0=performance.now();
function frame(now){
 const t=(now-t0)/1000;
 ptr.x+=(ptr.tx-ptr.x)*.05;ptr.y+=(ptr.ty-ptr.y)*.05;
 cam.position.x=ptr.x*1.6;cam.position.y=-ptr.y*1.1-scrollY0*.0015;cam.lookAt(0,-scrollY0*.0015,-4);
 for(const it of items){
  it.o.rotation.x+=it.sp.x*.01;it.o.rotation.y+=it.sp.y*.01;it.o.rotation.z+=it.sp.z*.01;
  it.o.position.y=it.base.y+Math.sin(t*.6+it.ph)*it.amp;
  it.o.position.x=it.base.x+Math.cos(t*.4+it.ph)*it.amp*.6;
 }
 hub.rotation.z=t*.15;hub.rotation.y=Math.sin(t*.3)*.4;ring2.rotation.z=-t*.4;
 R.render(scene,cam);
 if(!reduce)raf=requestAnimationFrame(frame);
}
if(reduce){frame(performance.now())}else{raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(reduce)return;if(document.hidden)cancelAnimationFrame(raf);else{cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}});
})();

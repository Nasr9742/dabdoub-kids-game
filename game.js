const $=id=>document.getElementById(id);
const ar=n=>n.toLocaleString('ar-EG');
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
document.body.prepend(renderer.domElement);
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9fdcff);
scene.fog=new THREE.Fog(0x9fdcff,25,75);
const cam=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,200);
scene.add(new THREE.HemisphereLight(0xffffff,0x88cc77,.9));
const sun=new THREE.DirectionalLight(0xfff2cc,.8);sun.position.set(10,20,8);scene.add(sun);
addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});

const M=(c,e)=>new THREE.MeshLambertMaterial({color:c,emissive:e||0});
function sph(r,c,x,y,z,sx=1,sy=1,sz=1,p){const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),M(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);(p||scene).add(m);return m}
const R=60,obstacles=[];
const ground=new THREE.Mesh(new THREE.CircleGeometry(R+10,48),M(0x7ed957));ground.rotation.x=-Math.PI/2;scene.add(ground);
const path=new THREE.Mesh(new THREE.CircleGeometry(5,32),M(0xf3d9a4));path.rotation.x=-Math.PI/2;path.position.y=.02;scene.add(path);

function rnd(a,b){return a+Math.random()*(b-a)}
function freeSpot(minR){let x,z;do{x=rnd(-R+4,R-4);z=rnd(-R+4,R-4)}while(Math.hypot(x,z)<minR||Math.hypot(x-(-12),z-(-14))<7);return[x,z]}
// أشجار
for(let i=0;i<28;i++){const[x,z]=freeSpot(8);const g=new THREE.Group();
 const t=new THREE.Mesh(new THREE.CylinderGeometry(.3,.4,2,8),M(0x8b5a2b));t.position.y=1;g.add(t);
 const col=[0x2e9e4f,0x3cb371,0x5cc46a][i%3];
 sph(1.5,col,0,3,0,1,1,1,g);sph(1.1,col,0,4.2,0,1,1,1,g);
 g.position.set(x,0,z);scene.add(g);obstacles.push([x,z,.9])}
// زهور
for(let i=0;i<90;i++){const[x,z]=freeSpot(3);const g=new THREE.Group();
 const s=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.5,5),M(0x2e9e4f));s.position.y=.25;g.add(s);
 sph(.17,[0xff5d8f,0xffd23f,0xffffff,0xc77dff][i%4],0,.55,0,1,1,1,g);sph(.07,0xffa000,0,.55,.12,1,1,1,g);
 g.position.set(x,0,z);scene.add(g)}
// البيت
{const g=new THREE.Group();
 const b=new THREE.Mesh(new THREE.BoxGeometry(6,3.6,5),M(0xffe0a3));b.position.y=1.8;g.add(b);
 const r=new THREE.Mesh(new THREE.ConeGeometry(4.8,2.6,4),M(0xe0524d));r.position.y=4.9;r.rotation.y=Math.PI/4;g.add(r);
 const d=new THREE.Mesh(new THREE.BoxGeometry(1.2,2,.2),M(0x8b5a2b));d.position.set(0,1,2.55);g.add(d);
 const w=new THREE.Mesh(new THREE.BoxGeometry(1,1,.2),M(0x8fd3ff));w.position.set(-2,2.2,2.55);g.add(w);
 const w2=w.clone();w2.position.x=2;g.add(w2);
 g.position.set(-12,0,-14);scene.add(g);obstacles.push([-12,-14,3.8])}
// سحب
for(let i=0;i<8;i++){const c=new THREE.Group();for(let k=0;k<3;k++)sph(2+k%2,0xffffff,k*2.2,0,0,1,.6,.8,c);c.position.set(rnd(-50,50),rnd(14,22),rnd(-50,20));scene.add(c)}

// دبدوب
const bear=new THREE.Group();scene.add(bear);
const BR=0xb5722f,LT=0xf2d3a5;
const body=sph(.5,BR,0,.75,0,1,1.1,.9,bear);
sph(.33,LT,0,.7,.32,1,1.1,.5,bear);
const head=new THREE.Group();head.position.y=1.5;bear.add(head);
sph(.46,BR,0,0,0,1,.95,1,head);
for(const s of[-1,1]){
 sph(.16,BR,s*.34,.38,0,1,1,.7,head);sph(.09,0xff9fb5,s*.34,.38,.08,1,1,.5,head);
 sph(.12,0xffffff,s*.17,.08,.38,1,1.1,.6,head);sph(.075,0x222222,s*.17,.08,.43,1,1.1,.6,head);sph(.025,0xffffff,s*.15,.12,.48,1,1,1,head);
 sph(.08,0xff9fb5,s*.3,-.1,.36,1,.7,.5,head)}
sph(.2,LT,0,-.1,.36,1,.8,.7,head);sph(.06,0x222222,0,-.03,.52,1.2,.8,.8,head);
const smile=new THREE.Mesh(new THREE.TorusGeometry(.09,.014,8,16,Math.PI),M(0x222222));smile.rotation.z=Math.PI;smile.position.set(0,-.12,.51);head.add(smile);
function limb(x,y,yy,sx,sy,sz,col){const g=new THREE.Group();g.position.set(x,y,0);bear.add(g);sph(.16,col,0,yy,0,sx,sy,sz,g);return g}
const armL=limb(-.55,1.05,-.22,1,1.8,1,BR),armR=limb(.55,1.05,-.22,1,1.8,1,BR);
const legL=limb(-.24,.38,-.12,1.1,1.5,1.3,BR),legR=limb(.24,.38,-.12,1.1,1.5,1.3,BR);
const tail=sph(.12,LT,0,.55,-.45,1,1,1,bear);

// نجوم
const sh=new THREE.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.22:.5;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
const starGeo=new THREE.ExtrudeGeometry(sh,{depth:.15,bevelEnabled:false});
const GX=220,GZ=0;
const stars=[];const TOTAL=20;
function spawnStars(){for(const s of stars)scene.remove(s.m);stars.length=0;
 const clear=(x,z)=>obstacles.every(o=>Math.hypot(x-o[0],z-o[1])>o[2]+2.2);
 const add=(x,z)=>{const m=new THREE.Mesh(starGeo,M(0xffd23f,0x553300));m.position.set(x,1.4,z);scene.add(m);stars.push({m,on:true})};
 for(let i=0;i<12;i++){let x,z,k=0;do{const a=i/12*Math.PI*2+rnd(-.3,.3),d=rnd(8,45);x=Math.cos(a)*d;z=Math.sin(a)*d;k++}while(k<30&&!clear(x,z));add(x,z)}
 for(let i=0;i<8;i++){let x,z,k=0;do{const a=i/8*Math.PI*2+rnd(-.3,.3),d=rnd(8,32);x=GX+Math.cos(a)*d;z=GZ+Math.sin(a)*d;k++}while(k<30&&(!clear(x,z)||Math.abs(z-GZ)<5));add(x,z)}}
spawnStars();let score=0;

// صوت
let ac;function beep(f,d,t='sine',v=.15,f2){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;if(f2)o.frequency.linearRampToValueAtTime(f2,ac.currentTime+d);g.gain.value=v;g.gain.linearRampToValueAtTime(0,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
function msg(t){const e=$('msg');e.textContent=t;e.style.opacity=1;setTimeout(()=>e.style.opacity=0,2200)}
$('go').onclick=()=>{try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}$('start').style.display='none';beep(520,.15);setTimeout(()=>beep(780,.2),150);msg('اجمع النجوم ⭐')};

// التحكم
const inp={x:0,y:0};const base=$('base'),knob=$('knob'),zone=$('zone');let jid=null;
function jmove(e){const r=base.getBoundingClientRect(),cx=r.left+65,cy=r.top+65;let dx=e.clientX-cx,dy=e.clientY-cy;const l=Math.hypot(dx,dy),m=55;if(l>m){dx=dx/l*m;dy=dy/l*m}
 knob.style.left=(40+dx)+'px';knob.style.top=(40+dy)+'px';inp.x=dx/m;inp.y=dy/m}
function jend(){jid=null;knob.style.left='40px';knob.style.top='40px';inp.x=inp.y=0}
for(const el of[zone,base]){el.addEventListener('pointerdown',e=>{if(jid!==null)return;jid=e.pointerId;el.setPointerCapture(e.pointerId);jmove(e)});
 el.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
 el.addEventListener('pointerup',e=>{if(e.pointerId===jid)jend()});el.addEventListener('pointercancel',e=>{if(e.pointerId===jid)jend()})}
let vy=0,onG=true,dance=0;
function jump(){if(onG){vy=7.5;onG=false;dance=0;beep(300,.25,'square',.08,700)}}
function doDance(){dance=3;beep(660,.12,'triangle');setTimeout(()=>beep(880,.12,'triangle'),130);setTimeout(()=>beep(990,.2,'triangle'),260)}
$('jump').addEventListener('pointerdown',e=>{e.preventDefault();jump()});
$('dance').addEventListener('pointerdown',e=>{e.preventDefault();doDance()});

// ---------- الموسيقى ----------
let musicOn=true,mstep=0;
const NF={C:523,D:587,E:659,G:784,A:880,H:1046};
const MEL="EGAGEDC-ACEAGEC-GAHAGEG-DEGEDC--",BAS=[131,110,87,98];
setInterval(()=>{if(!musicOn||!ac)return;const s=mstep%32,c=MEL[s];
 if(c!=='-')beep(NF[c],.28,'triangle',.05);
 if(s%4===0)beep(BAS[Math.floor(s/8)],.45,'sine',.09);
 if(s%2===1)beep(1568,.04,'square',.012);
 mstep++},230);
$('mus').addEventListener('pointerdown',e=>{e.preventDefault();musicOn=!musicOn;$('mus').textContent=musicOn?'🎵':'🔇'});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
$('go').onclick=()=>{try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}$('start').style.display='none';beep(520,.15);setTimeout(()=>beep(780,.2),150);msg('اجمع النجوم ⭐ وادخل بوابة قوس القزح 🌈')};
const upd=()=>$('score').textContent='⭐ '+ar(score)+' / '+ar(TOTAL);

// ---------- الرقصات ----------
let dType=0,cur=0,dT=0;const DN=['رقصة الدوّامة 🌀','رقصة التمايل 🎶','رقصة التصفيق 👏'];
function doDance(q){cur=dType;dance=4;if(!q)msg(DN[cur]);
 [[523,659,784,1046],[392,523,392,523],[784,988,784,1175]][cur].forEach((f,i)=>setTimeout(()=>beep(f,.15,'triangle',.12),i*120));
 dType=(dType+1)%3;$('dance').innerHTML='رقص '+ar(dType+1)+'<br>💃'}
$('dance').innerHTML='رقص '+ar(1)+'<br>💃';

// ---------- الحديقة ----------
const PX=5,PZ=-5;let area=0;
const gm=new THREE.Mesh(new THREE.CircleGeometry(42,48),M(0x8fe36a));gm.rotation.x=-Math.PI/2;gm.position.set(GX,0,GZ);scene.add(gm);
const stream=new THREE.Mesh(new THREE.BoxGeometry(84,.1,4.4),M(0x4fc3f7));stream.position.set(GX,.05,GZ);scene.add(stream);
const BX=[-12,12];const onBr=x=>BX.some(b=>Math.abs(x-GX-b)<1.2);
for(const b of BX){const g=new THREE.Group();const pl=new THREE.Mesh(new THREE.BoxGeometry(2.8,.3,6.4),M(0xa0662b));pl.position.y=.15;g.add(pl);
 for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.BoxGeometry(.15,.7,6.4),M(0xd9a05b));r.position.set(s*1.3,.65,0);g.add(r)}
 g.position.set(GX+b,0,GZ);scene.add(g)}
const GH=[[-20,-14,0xffc2d4,0x7e57c2],[-6,-22,0xc5e8ff,0xe0524d],[10,-16,0xfff1a8,0x2e9e4f],[22,-24,0xd4f5c4,0xff9a3c],[-24,12,0xffd9a8,0x3f7fd8]];
for(const[x,z,wc,rc]of GH){const g=new THREE.Group();
 const bd=new THREE.Mesh(new THREE.BoxGeometry(3.2,2.2,3.2),M(wc));bd.position.y=1.1;g.add(bd);
 const rf=new THREE.Mesh(new THREE.ConeGeometry(2.8,1.7,4),M(rc));rf.position.y=3.05;rf.rotation.y=Math.PI/4;g.add(rf);
 const dr=new THREE.Mesh(new THREE.BoxGeometry(.8,1.3,.15),M(0x8b5a2b));dr.position.set(0,.65,1.62);g.add(dr);
 g.position.set(GX+x,0,GZ+z);scene.add(g);obstacles.push([GX+x,GZ+z,2.3])}
function gspot(){let x,z,k=0;do{x=rnd(-36,36);z=rnd(-36,36);k++}while(k<80&&(Math.hypot(x,z)>36||Math.abs(z)<6||Math.abs(Math.abs(x)-12)<3.5&&Math.abs(z)<9||Math.hypot(x,z-24)<6||Math.hypot(x,z-31)<4||GH.some(h=>Math.hypot(x-h[0],z-h[1])<5)));return[GX+x,GZ+z]}
for(let i=0;i<24;i++){const[x,z]=gspot();const g=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.3,.4,2,8),M(0x8b5a2b));tr.position.y=1;g.add(tr);
 const col=[0x2e9e4f,0xff8fab,0x3cb371,0xffb84d][i%4];sph(1.5,col,0,3,0,1,1,1,g);sph(1.1,col,0,4.2,0,1,1,1,g);g.position.set(x,0,z);scene.add(g);obstacles.push([x,z,.9])}
for(let i=0;i<120;i++){const x=GX+rnd(-37,37),z=GZ+rnd(-37,37);if(Math.hypot(x-GX,z-GZ)>38||Math.abs(z-GZ)<2.8)continue;
 const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.5,5),M(0x2e9e4f));s.position.y=.25;g.add(s);
 sph(.17,[0xff5d8f,0xffd23f,0xffffff,0xc77dff][i%4],0,.55,0,1,1,1,g);sph(.07,0xffa000,0,.55,.12,1,1,1,g);g.position.set(x,0,z);scene.add(g)}
for(let i=0;i<5;i++){const c=new THREE.Group();for(let k=0;k<3;k++)sph(2+k%2,0xffffff,k*2.2,0,0,1,.6,.8,c);c.position.set(GX+rnd(-35,35),rnd(14,20),GZ+rnd(-40,10));scene.add(c)}
function portal(x,z){const g=new THREE.Group();
 [0xff4d4d,0xff9a3c,0xffd23f,0x4cd964,0x4fa8ff,0xa066ff].forEach((c,i)=>g.add(new THREE.Mesh(new THREE.TorusGeometry(2.4-i*.22,.13,8,28,Math.PI),M(c))));
 g.add(new THREE.Mesh(new THREE.CircleGeometry(1.2,24,0,Math.PI),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,side:THREE.DoubleSide})));
 g.position.set(x,0,z);scene.add(g)}
portal(PX,PZ);portal(GX,GZ+31);
let tcd=0;
function tp(a){area=a;tcd=2.5;const x=a?GX:PX,z=a?GZ+24:PZ+4;bear.position.set(x,0,z);bear.rotation.y=a?Math.PI:0;vy=0;onG=true;cam.position.set(x,6.5,z+9.5);beep(500,.5,'sine',.12,1200);msg(a?'حديقة دبدوب 🌳🌷':'العودة إلى الغابة 🌲')}
spawnStars();

// ---------- الحيوانات ----------
const AN=[['bunny','أنا أرنوب! 🐰',880],['chick','بيب بيب! 🐥',1200],['duck','كواك كواك! 🦆',500],['lamb','ماااا! 🐑',420]];
const animals=[];
function animal(k,x,z){const[kind,txt,f]=AN[k];const g=new THREE.Group();
 const w=kind==='lamb'?0xf5f0e6:kind==='bunny'?0xffffff:0xffe45c,nose=kind==='duck'||kind==='chick'?0xff8c1a:0xff9fb5,hd=kind==='lamb'?0x4a3a30:w;
 sph(.42,w,0,.45,0,1,.9,1,g);sph(.3,hd,0,.98,.2,1,1,1,g);
 for(const s of[-1,1]){sph(.05,0x222222,s*.12,1.03,.46,1,1,1,g);if(kind==='bunny')sph(.09,w,s*.12,1.5,.15,.7,2.8,.7,g);if(kind==='lamb')sph(.1,hd,s*.3,1.0,.2,1.5,.7,.7,g)}
 sph(.08,nose,0,.92,.5,1,.6,kind==='duck'?2:1.3,g);if(kind==='chick')g.scale.setScalar(.7);
 g.position.set(x,0,z);scene.add(g);animals.push({g,hx:x,hz:z,tx:x,tz:z,cd:0,ph:rnd(0,6),txt,f})}
animal(0,6,3);animal(1,-6,6);animal(2,10,-8);animal(3,-9,-3);
animal(0,GX-6,GZ+18);animal(3,GX+8,GZ+14);animal(2,GX-10,GZ-8);animal(1,GX+14,GZ-10);

// ---------- الاحتفال ----------
const conf=[];const CC=[0xff4d4d,0xffd23f,0x4cd964,0x4fa8ff,0xe9529b,0xa066ff].map(c=>M(c));
const cg=new THREE.BoxGeometry(.22,.22,.04),bg=new THREE.SphereGeometry(.45,12,10);
function celebrate(txt){msg(txt);doDance(1);
 [523,659,784,1046,784,1046,1318].forEach((f,i)=>setTimeout(()=>beep(f,.22,'triangle',.14),i*150));
 for(let i=0;i<90;i++){const m=new THREE.Mesh(cg,CC[i%6]);m.position.set(bear.position.x+rnd(-3,3),bear.position.y+rnd(4,7),bear.position.z+rnd(-3,3));scene.add(m);conf.push({m,v:new THREE.Vector3(rnd(-2,2),rnd(0,3),rnd(-2,2)),l:4.5,r:rnd(-6,6)})}
 for(let i=0;i<8;i++){const m=new THREE.Mesh(bg,CC[i%6]);m.scale.y=1.25;m.position.set(bear.position.x+rnd(-4,4),.5,bear.position.z+rnd(-3,3));scene.add(m);conf.push({m,v:new THREE.Vector3(0,rnd(1.5,2.5),0),l:6,b:1,r:0})}}

// ---------- الحلقة ----------
const clock=new THREE.Clock();let wt=0;const SP=6;
function angDiff(a,b){let d=b-a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d}
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 const mag=Math.min(1,Math.hypot(inp.x,inp.y));const ox=bear.position.x,oz=bear.position.z;
 if(mag>.12){dance=0;const dx=inp.x/mag,dz=inp.y/mag;
  bear.position.x+=dx*mag*SP*dt;bear.position.z+=dz*mag*SP*dt;
  bear.rotation.y+=angDiff(bear.rotation.y,Math.atan2(dx,dz))*Math.min(1,dt*12)}
 for(const[bx,bz,br]of obstacles){const ddx=bear.position.x-bx,ddz=bear.position.z-bz,d=Math.hypot(ddx,ddz),mn=br+.5;if(d<mn&&d>0){bear.position.x=bx+ddx/d*mn;bear.position.z=bz+ddz/d*mn}}
 const cx=area?GX:0,cz=area?GZ:0,lim=area?37:R,pd=Math.hypot(bear.position.x-cx,bear.position.z-cz);
 if(pd>lim){bear.position.x=cx+(bear.position.x-cx)*lim/pd;bear.position.z=cz+(bear.position.z-cz)*lim/pd}
 if(area&&Math.abs(bear.position.z-GZ)<2.4&&!onBr(bear.position.x)){bear.position.x=ox;bear.position.z=oz}
 const gy=area&&Math.abs(bear.position.z-GZ)<3.4&&onBr(bear.position.x)?.3:0;
 if(!onG){vy-=18*dt;bear.position.y+=vy*dt;if(bear.position.y<=gy){bear.position.y=gy;vy=0;onG=true}}
 let sw=0,hop=0;
 if(dance>0){dance-=dt;dT-=dt;if(dT<=0){dT=.4;beep([700,520,900][cur],.07,'square',.04)}
  head.rotation.z=Math.sin(t*9)*.2;
  if(cur===0){bear.rotation.y+=dt*5;hop=Math.abs(Math.sin(t*9))*.3;armL.rotation.set(0,0,-2.4+Math.sin(t*12)*.5);armR.rotation.set(0,0,2.4-Math.sin(t*12)*.5);legL.rotation.x=Math.sin(t*9)*.5;legR.rotation.x=-legL.rotation.x}
  else{bear.rotation.y+=angDiff(bear.rotation.y,0)*Math.min(1,dt*8);
   if(cur===1){bear.rotation.z=Math.sin(t*6)*.2;hop=Math.abs(Math.sin(t*6))*.25;armL.rotation.set(0,0,-1.3+Math.sin(t*6)*.9);armR.rotation.set(0,0,1.3+Math.sin(t*6)*.9);legL.rotation.x=Math.sin(t*6)*.6;legR.rotation.x=-legL.rotation.x}
   else{hop=Math.abs(Math.sin(t*7))*.3;const c=Math.sin(t*14)*.45;armL.rotation.set(-1.5,0,.5+c);armR.rotation.set(-1.5,0,-.5-c);legL.rotation.x=0;legR.rotation.x=0;head.rotation.x=Math.sin(t*7)*.15}}}
 else{bear.rotation.z*=.8;head.rotation.x*=.8;head.rotation.z*=.8;armL.rotation.z=-.15;armR.rotation.z=.15;
  if(mag>.12&&onG){wt+=dt*11*(.6+mag);sw=Math.sin(wt)*.8;hop=Math.abs(Math.sin(wt))*.12}
  else if(onG){hop=Math.sin(t*2.5)*.025+.025}
  armL.rotation.x=sw;armR.rotation.x=-sw;legL.rotation.x=-sw;legR.rotation.x=sw;
  if(!onG){armL.rotation.z=-1.2;armR.rotation.z=1.2}}
 if(onG)bear.position.y=gy+hop;
 tail.position.x=Math.sin(t*6)*.05;
 for(const s of stars){if(!s.on)continue;s.m.rotation.y=t*2;s.m.position.y=1.4+Math.sin(t*3+s.m.position.x)*.2;
  if(Math.hypot(s.m.position.x-bear.position.x,s.m.position.z-bear.position.z)<1.7&&bear.position.y-gy<2.2){
   s.on=false;scene.remove(s.m);score++;upd();
   beep(880,.12,'triangle');setTimeout(()=>beep(1175,.2,'triangle'),110);
   if(score===10)celebrate('🎉 مبروك! جمعت ١٠ نجوم 🎉');
   else if(score===TOTAL){celebrate('🏆 أنت بطل الحديقة! 🏆');setTimeout(()=>{score=0;upd();spawnStars()},6000)}}}
 for(const a of animals){a.ph+=dt;a.cd=Math.max(0,a.cd-dt);const dx=bear.position.x-a.g.position.x,dz=bear.position.z-a.g.position.z,d=Math.hypot(dx,dz);
  if(d<4.5){a.g.rotation.y+=angDiff(a.g.rotation.y,Math.atan2(dx,dz))*Math.min(1,dt*8);
   a.g.position.y=Math.abs(Math.sin(a.ph*(dance>0?12:7)))*(dance>0?.5:.25);
   if(a.cd<=0&&d<3.5){a.cd=7;msg(a.txt);beep(a.f,.15,'square',.06,a.f*1.4);setTimeout(()=>beep(a.f*1.3,.12,'square',.06),170)}}
  else{if(Math.hypot(a.tx-a.g.position.x,a.tz-a.g.position.z)<.3||Math.random()<.003){a.tx=a.hx+rnd(-3,3);a.tz=a.hz+rnd(-3,3)}
   const ex=a.tx-a.g.position.x,ez=a.tz-a.g.position.z,l=Math.hypot(ex,ez);
   if(l>.2){a.g.position.x+=ex/l*dt*.8;a.g.position.z+=ez/l*dt*.8;a.g.rotation.y+=angDiff(a.g.rotation.y,Math.atan2(ex,ez))*Math.min(1,dt*5);a.g.position.y=Math.abs(Math.sin(a.ph*8))*.12}else a.g.position.y=0}}
 for(let i=conf.length-1;i>=0;i--){const c=conf[i];c.l-=dt;if(!c.b)c.v.y-=3*dt;c.m.position.addScaledVector(c.v,dt);c.m.rotation.x+=c.r*dt;if(c.l<=0||c.m.position.y<0){scene.remove(c.m);conf.splice(i,1)}}
 tcd-=dt;if(tcd<=0){const P=area?[GX,GZ+31]:[PX,PZ];if(Math.hypot(bear.position.x-P[0],bear.position.z-P[1])<1.4)tp(area?0:1)}
 const tpos=new THREE.Vector3(bear.position.x,bear.position.y*.4+6.5,bear.position.z+9.5);
 cam.position.lerp(tpos,Math.min(1,dt*4));cam.lookAt(bear.position.x,1,bear.position.z);
 renderer.render(scene,cam)}
loop();

// ---------- تحسينات التطبيق ----------
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());
const _go=$('go').onclick;
let wl=null;
async function keepAwake(){try{if(navigator.wakeLock)wl=await navigator.wakeLock.request('screen')}catch(e){}}
$('go').onclick=()=>{_go();try{const d=document.documentElement;if(!navigator.standalone&&d.requestFullscreen&&!matchMedia('(display-mode: fullscreen)').matches)d.requestFullscreen().catch(()=>{})}catch(e){}keepAwake()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('start').style.display==='none')keepAwake()});
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));


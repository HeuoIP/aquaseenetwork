import * as THREE from './vendor/three.module.js';
const stage=document.querySelector('#stage'),canvas=document.querySelector('#scene');
const state={ready:false,pressure:0,pressureGain:2,held:0,active:null,particles:0,spawned:0,splashes:0,time:0,maxApex:0,maxRange:0,frames:0};window.__spray=state;
const nozzles=[{u:.657,v:.181,direction:1},{u:.398,v:.211,direction:-1},{u:.276,v:.409,direction:1}];
const buttons=[...document.querySelectorAll('.nozzle')];
const IW=1445,IH=1088,RATIO=IH/IW,N=24000;
const pos=new Float32Array(N*3),vel=new Float32Array(N*3),age=new Float32Array(N),life=new Float32Array(N),opacity=new Float32Array(N),size=new Float32Array(N);
pos.fill(-20);let cursor=0,emission=0,viewW=1,viewH=1,pointer=null,key=null,last=0,raf=0,uiClock=0,onScreen=true;
const particles=[],ripples=[],cores=[];const kind=new Uint8Array(N);
let renderer,scene,camera,geometry,material,bg;
const world=(u,v)=>new THREE.Vector3(u-.5,(.5-v)*RATIO,0);
const clamp=THREE.MathUtils.clamp;
function layout(){const w=stage.clientWidth,h=stage.clientHeight;let scale=Math.max(w/IW,h/IH);if(w<700)scale=w/(IW*.80);viewW=w/(scale*IW);viewH=h/(scale*IW);
 camera.left=-viewW/2;camera.right=viewW/2;camera.top=viewH/2;camera.bottom=-viewH/2;camera.position.y=w<700?0:.04;camera.updateProjectionMatrix();renderer.setSize(w,h);state.frames=0;material.uniforms.pixelScale.value=h/viewH;
 // Match image rendering and interaction targets to the same camera projection.
 const poster=document.querySelector('#poster');poster.style.width=`${scale*IW}px`;poster.style.height=`${scale*IH}px`;poster.style.left=`${(w-scale*IW)/2}px`;poster.style.top=`${(h-scale*IH)/2+camera.position.y*scale*IW}px`;
 nozzles.forEach((n,i)=>{const p=world(n.u,n.v);buttons[i].style.left=`${w*(.5+p.x/viewW)}px`;buttons[i].style.top=`${h*(.5-(p.y-camera.position.y)/viewH)}px`;});
}
function stop(){if(state.active===null)return;buttons[state.active].classList.remove('active');buttons[state.active].setAttribute('aria-pressed','false');state.active=null;pointer=null;key=null;state.pressure=0;emission=0;}
function start(i){if(state.active!==null&&state.active!==i)stop();if(state.active===i)return;state.active=i;state.held=0;state.pressure=.12;buttons[i].classList.add('active');buttons[i].setAttribute('aria-pressed','true');}
buttons.forEach((b,i)=>{
 b.setAttribute('aria-pressed','false');
 b.addEventListener('pointerdown',e=>{if(e.button!==0||pointer!==null||key!==null)return;e.preventDefault();start(i);pointer=e.pointerId;b.setPointerCapture(e.pointerId);});
 b.addEventListener('pointerup',e=>{if(e.pointerId===pointer)stop();});b.addEventListener('pointercancel',stop);b.addEventListener('lostpointercapture',e=>{if(e.pointerId===pointer)stop();});
 b.addEventListener('keydown',e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat&&pointer===null){key=e.key;start(i);}}});
 b.addEventListener('keyup',e=>{if(e.key===key){e.preventDefault();stop();}});b.addEventListener('blur',()=>{if(key!==null)stop();});b.addEventListener('contextmenu',e=>e.preventDefault());
});
window.addEventListener('pointerup',e=>{if(e.pointerId===pointer)stop();});window.addEventListener('blur',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
function emit(){const p=state.pressure,n=nozzles[state.active],origin=world(n.u,n.v);const i=cursor++%N;const j=i*3;const fan=(Math.random()-.5);const boost=Math.sqrt(state.pressureGain);const speedX=(.03+.11*p)*n.direction*boost;const speedY=(.035+.18*p)*boost;
 kind[i]=0;pos[j]=origin.x+(Math.random()-.5)*.003;pos[j+1]=origin.y;pos[j+2]=.03+Math.random()*.012;
 vel[j]=speedX*(1+fan*(.38+.20*p));vel[j+1]=speedY*(1+(Math.random()-.5)*.10);vel[j+2]=0;
 age[i]=0;life[i]=3.6;size[i]=.0007+Math.random()*.0012+p*.001;opacity[i]=.5+Math.random()*.4;
 state.maxApex=Math.max(state.maxApex,speedY*speedY/(2*.37));state.maxRange=Math.max(state.maxRange,Math.abs(speedX)*(speedY+Math.sqrt(speedY*speedY+2*.37*(origin.y+.30)))/.37);
 state.spawned++;
}
function splash(x,y){
 for(let k=0;k<5;k++){const i=cursor++%N,j=i*3;kind[i]=1;pos[j]=x;pos[j+1]=y+.0015;pos[j+2]=.08;vel[j]=(Math.random()-.5)*.13;vel[j+1]=.025+Math.random()*.07;vel[j+2]=0;age[i]=0;life[i]=.55;size[i]=.0008+Math.random()*.0013;opacity[i]=.45;}
if(ripples.length>110)return;const geo=new THREE.RingGeometry(.94,1,32);const mat=new THREE.MeshBasicMaterial({color:0xd9fff2,transparent:true,opacity:.24,depthWrite:false});const m=new THREE.Mesh(geo,mat);m.position.set(x,y,.08);m.scale.set(.004,.001,1);scene.add(m);ripples.push({mesh:m,age:0});state.splashes++;}
function render(now){raf=requestAnimationFrame(render);const dt=Math.min(.035,(now-last)/1000||0);last=now;if(document.hidden||!onScreen)return;if(state.active===null&&state.particles===0&&ripples.length===0&&state.frames>1)return;state.time+=dt;state.frames++;
 if(state.active!==null){state.held+=dt;state.pressure=clamp(.12+state.held*.27,.12,1);emission+=dt*(1500+4000*state.pressure);while(emission>=1){emit();emission--;}}
 let live=0;
 for(let i=0;i<N;i++){if(life[i]<=0)continue;age[i]+=dt;life[i]-=dt;let j=i*3;vel[j+1]-=.37*dt;pos[j]+=vel[j]*dt;pos[j+1]+=vel[j+1]*dt;
  const floor=-.285-Math.abs(pos[j]-.1)*.018;
  if(pos[j+1]<floor){if(kind[i]===0&&Math.random()<.085)splash(pos[j],floor);life[i]=0;opacity[i]=0;pos[j+1]=-20;continue;}
  if(life[i]<=0){opacity[i]=0;pos[j+1]=-20;continue;}live++;
  // Transparent point sizes widen slightly as the water separates into droplets.
  opacity[i]=kind[i]===1?Math.min(.52,life[i]*1.3):Math.min(.72,Math.max(.1,life[i]*.70));
 }
 state.particles=live;geometry.attributes.position.needsUpdate=true;geometry.attributes.alpha.needsUpdate=true;geometry.attributes.pointSize.needsUpdate=true;
 for(let i=ripples.length-1;i>=0;i--){const r=ripples[i];r.age+=dt;r.mesh.scale.set(.004+r.age*.024,.001+r.age*.005,1);r.mesh.material.opacity=.24*(1-r.age/1.5);if(r.age>1.5){scene.remove(r.mesh);r.mesh.geometry.dispose();r.mesh.material.dispose();ripples.splice(i,1);}}
 updateCores();renderer.render(scene,camera);
 uiClock+=dt;if(uiClock>.07){uiClock=0;const p=state.pressure;document.querySelector('#pressure').textContent=`${Math.round(p*100*state.pressureGain)}%`;document.querySelector('#fill').style.width=`${p*100}%`;document.querySelector('#duration').textContent=(state.active===null?0:state.held).toFixed(1);document.querySelector('#status').textContent=state.active===null?(live?'已松开 · 水滴回落':'等待按下喷口'):'正在喷水 · 按住增压';document.querySelector('#level').textContent=p>.8?'高水压':p>.4?'水柱继续升高':p>0?'低水压':'轻触试试';}
}

// A short translucent ribbon joins the droplet field to the nozzle.
// It covers only the first part of a jet; distal water stays as separated drops.
function buildCores(){
 for(let k=0;k<3;k++){
  const g=new THREE.BufferGeometry(),a=new Float32Array(32*2*3),uv=new Float32Array(32*2*2),idx=[];
  for(let i=0;i<32;i++){uv[i*4]=0;uv[i*4+1]=i/31;uv[i*4+2]=1;uv[i*4+3]=i/31;if(i<31){const q=i*2;idx.push(q,q+1,q+2,q+1,q+3,q+2);}}
  g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(idx);
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{clock:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec2 v;uniform float clock;void main(){float edge=pow(max(0.,1.-abs(v.x*2.-1.)),.8);float tail=1.-smoothstep(.25,1.,v.y);float shimmer=.80+.20*sin(v.y*40.-clock*30.);gl_FragColor=vec4(.78,.95,1.,edge*tail*.30*shimmer);}'});
  const mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;scene.add(mesh);cores.push(mesh);
 }
}
function updateCores(){
 for(let k=0;k<cores.length;k++){
  const mesh=cores[k];mesh.visible=state.active!==null;if(!mesh.visible)continue;
  const p=state.pressure,n=nozzles[state.active],o=world(n.u,n.v),vx=(.03+.11*p)*n.direction*Math.sqrt(state.pressureGain),vy=(.035+.18*p)*Math.sqrt(state.pressureGain);
  const a=mesh.geometry.attributes.position.array;
  for(let i=0;i<32;i++){
   const t=i/31*Math.min(.48,state.held),r=(.0008+.0018*p)*(1+i/45),x=o.x+vx*t+(k-1)*.0018+Math.sin(t*34.+state.time*17.+k)*.00045,y=o.y+vy*t-.5*.37*t*t;
   a.set([x-r,y,.10+k*.001,x+r,y,.10+k*.001],i*6);
  }
  mesh.geometry.attributes.position.needsUpdate=true;mesh.material.uniforms.clock.value=state.time;
 }
}

async function init(){
 try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-.5,.5,.4,-.4,.01,20);camera.position.z=5;
 const texture=await new THREE.TextureLoader().loadAsync('sunny-water-off-v41.webp');texture.colorSpace=THREE.SRGBColorSpace;bg=new THREE.Mesh(new THREE.PlaneGeometry(1,RATIO),new THREE.MeshBasicMaterial({map:texture}));bg.position.z=-.3;scene.add(bg);
 geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));geometry.setAttribute('alpha',new THREE.BufferAttribute(opacity,1));geometry.setAttribute('pointSize',new THREE.BufferAttribute(size,1));
 material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{pixelScale:{value:1200}},vertexShader:`attribute float alpha;attribute float pointSize;uniform float pixelScale;varying float a;varying vec2 uvPhoto;void main(){a=alpha;uvPhoto=vec2(position.x+.5,.5-position.y/${RATIO.toFixed(8)});gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(pointSize*pixelScale,1.2,5.5);}`,fragmentShader:`precision mediump float;varying float a;varying vec2 uvPhoto;float el(vec2 p,vec2 c,vec2 r){return length((p-c)/r);}void main(){vec2 p=gl_PointCoord-.5;float d=length(p*vec2(1.,.65));if(d>.5)discard;float mask=min(el(uvPhoto,vec2(.601,.751),vec2(.055,.125)),min(el(uvPhoto,vec2(.533,.650),vec2(.021,.075)),el(uvPhoto,vec2(.285,.686),vec2(.032,.080))));if(mask<1.)discard;float core=1.-smoothstep(.08,.50,d);gl_FragColor=vec4(mix(vec3(.58,.84,.94),vec3(.97,1.,1.),core),a*core);}`});
 buildCores();const waterPoints=new THREE.Points(geometry,material);waterPoints.frustumCulled=false;scene.add(waterPoints);layout();new ResizeObserver(layout).observe(stage);state.ready=true;parent.postMessage({type:'aquasee-water-ready'},location.origin);requestAnimationFrame(render);
 }catch(e){state.error=String(e);canvas.hidden=true;buttons.forEach(b=>b.disabled=true);parent.postMessage({type:'aquasee-water-fallback'},location.origin);}
}
document.querySelector('#clean').onclick=()=>stage.classList.add('clean');document.querySelector('#restore').onclick=()=>stage.classList.remove('clean');document.addEventListener('keydown',e=>{if(e.key==='Escape'){stop();stage.classList.remove('clean');}});
document.querySelector('#reset').onclick=()=>{stop();life.fill(0);opacity.fill(0);pos.fill(-20);state.maxApex=0;state.maxRange=0;state.particles=0;for(const r of ripples){scene.remove(r.mesh);r.mesh.geometry.dispose();r.mesh.material.dispose();}ripples.length=0;};

window.addEventListener('message',e=>{
 if(e.source!==parent||e.origin!==location.origin)return;
 const m=e.data;if(m?.type==='aquasee-water-ping'&&state.ready)parent.postMessage({type:'aquasee-water-ready'},location.origin);if(m?.type==='aquasee-water-press'&&Number.isInteger(m.nozzle)&&m.nozzle>=0&&m.nozzle<3&&state.ready)start(m.nozzle);
 if(m?.type==='aquasee-water-release')stop();
 if(m?.type==='aquasee-water-visible'){onScreen=!!m.visible;if(!onScreen)stop();}
});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();cancelAnimationFrame(raf);canvas.hidden=true;parent.postMessage({type:'aquasee-water-fallback'},location.origin);});
window.addEventListener('pagehide',()=>{stop();cancelAnimationFrame(raf);renderer?.dispose();});
init();

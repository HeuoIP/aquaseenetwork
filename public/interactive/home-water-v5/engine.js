import * as THREE from '../home-water-v41/vendor/three.module.js';

const stage = document.querySelector('#stage'), canvas = document.querySelector('#scene');
const mobile = matchMedia('(max-width: 699px)').matches;
const IW = 1445, IH = 1088, RATIO = IH / IW, N = mobile ? 20000 : 36000, M = mobile ? 320 : 640;
const outlets = [{ u: .657, v: .181, direction: 1 }, { u: .398, v: .211, direction: -1 }, { u: .276, v: .409, direction: 1 }];
const state = { ready: false, mode: 'continuous', volumeRevision: 'V5.1', paused: matchMedia('(prefers-reduced-motion: reduce)').matches, onScreen: true, running: false, pressureGain: 2, particles: 0, mistParticles: 0, spawned: 0, mistSpawned: 0, emittedByNozzle: [0, 0, 0], time: 0, frames: 0, emitterCount: 0 };
window.__spray = state;
const positions = new Float32Array(N * 3), velocity = new Float32Array(N * 2), ttl = new Float32Array(N), alpha = new Float32Array(N), size = new Float32Array(N), kind = new Uint8Array(N);
const mistPos = new Float32Array(M * 3), mistVel = new Float32Array(M * 2), mistAge = new Float32Array(M), mistLife = new Float32Array(M), mistAlpha = new Float32Array(M), mistSize = new Float32Array(M);
positions.fill(-20); mistPos.fill(-20);
let renderer, scene, camera, waterGeometry, waterMaterial, mistGeometry, mistMaterial;
let cursor = 0, mistCursor = 0, viewW = 1, viewH = 1, raf = 0, last = 0, gone = false;
const ripples = [], cores = [], waterCredit = [0, 0, 0], mistCredit = [0, 0, 0];
const world = n => new THREE.Vector3(n.u - .5, (.5 - n.v) * RATIO, 0);
const mask = `float el(vec2 p,vec2 c,vec2 r){return length((p-c)/r);}float subjectMask(vec2 p){return min(el(p,vec2(.601,.751),vec2(.055,.125)),min(el(p,vec2(.533,.650),vec2(.021,.075)),el(p,vec2(.285,.686),vec2(.032,.080))));}`;
const sources = () => stage.clientWidth < 700 ? 3 : 2;
const pressure = k => .86 + .045 * Math.sin(state.time * .72 + k * 1.7);
function jet(k) {
  const p = pressure(k), n = outlets[k], boost = Math.sqrt(state.pressureGain);
  return { p, origin: world(n), vx: (.025 + .096 * p) * n.direction * boost, vy: (.020 + .095 * p) * boost };
}
function layout() {
  const w = stage.clientWidth, h = stage.clientHeight;
  const scale = w < 700 ? w / (IW * .80) : Math.max(w / IW, h / IH);
  viewW = w / (scale * IW); viewH = h / (scale * IW);
  camera.left = -viewW / 2; camera.right = viewW / 2; camera.top = viewH / 2; camera.bottom = -viewH / 2;
  camera.position.y = w < 700 ? 0 : .04; camera.updateProjectionMatrix(); renderer.setSize(w, h);
  for (const m of [waterMaterial, mistMaterial]) m.uniforms.pixelScale.value = h / viewH;
  const poster = document.querySelector('#poster');
  Object.assign(poster.style, { width: `${scale * IW}px`, height: `${scale * IH}px`, left: `${(w - scale * IW) / 2}px`, top: `${(h - scale * IH) / 2 + camera.position.y * scale * IW}px` });
  state.emitterCount = sources(); renderer.render(scene, camera);
}
function emitWater(k) {
  const j = jet(k), i = cursor++ % N, q = i * 3;
  positions[q] = j.origin.x + (Math.random() - .5) * .0045; positions[q + 1] = j.origin.y; positions[q + 2] = .035;
  velocity[i * 2] = j.vx * (.70 + Math.random() * .60); velocity[i * 2 + 1] = j.vy * (.92 + Math.random() * .16);
  ttl[i] = 3.1; kind[i] = 0; size[i] = .0018 + Math.random() * .0023; alpha[i] = .80;
  state.spawned++; state.emittedByNozzle[k]++;
}
function emitMist(k) {
  const j = jet(k), i = mistCursor++ % M, q = i * 3;
  // Mist separates from the outlet/jet, not from an unrelated screen-wide overlay.
  const t = .10 + Math.random() * .82;
  mistPos[q] = j.origin.x + j.vx * t + (Math.random() - .5) * .015;
  mistPos[q + 1] = j.origin.y + j.vy * t - .5 * .37 * t * t;
  mistPos[q + 2] = .07; mistVel[i * 2] = j.vx * .16 + .004; mistVel[i * 2 + 1] = -.012 - Math.random() * .018;
  mistAge[i] = 0; mistLife[i] = 1.9 + Math.random() * 1.3; mistAlpha[i] = 0; mistSize[i] = .014 + Math.random() * .019;
  state.mistSpawned++;
}
function impact(x, y) {
  for (let k = 0; k < 3; k++) {
    const i = cursor++ % N, q = i * 3; positions[q] = x; positions[q + 1] = y + .001; positions[q + 2] = .08;
    velocity[i * 2] = (Math.random() - .5) * .10; velocity[i * 2 + 1] = .025 + Math.random() * .05;
    kind[i] = 1; ttl[i] = .42; size[i] = .0012; alpha[i] = .4;
  }
  if (ripples.length >= 36) return;
  const mesh = new THREE.Mesh(new THREE.RingGeometry(.93, 1, 24), new THREE.MeshBasicMaterial({ color: 0xd1f9f4, transparent: true, opacity: .15, depthWrite: false }));
  mesh.position.set(x, y, .08); mesh.scale.set(.003, .0007, 1); scene.add(mesh); ripples.push({ mesh, age: 0 });
}
function buildCores() {
  for (let k = 0; k < 3; k++) {
    const g = new THREE.BufferGeometry(), a = new Float32Array(32 * 6), uv = new Float32Array(32 * 4), idx = [];
    for (let i = 0; i < 32; i++) { uv.set([0, i / 31, 1, i / 31], i * 4); if (i < 31) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
    g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { clock: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'precision mediump float;varying vec2 v;uniform float clock;void main(){float edge=pow(max(0.,1.-abs(v.x*2.-1.)),.8);float tail=1.-smoothstep(.25,1.,v.y);float shimmer=.78+.22*sin(v.y*47.-clock*29.);gl_FragColor=vec4(.8,.96,1.,edge*tail*.34*shimmer);}' });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; scene.add(mesh); cores.push(mesh);
  }
}
function updateCores() {
  for (let k = 0; k < cores.length; k++) {
    const mesh = cores[k]; mesh.visible = k < sources(); if (!mesh.visible) continue;
    const j = jet(k), a = mesh.geometry.attributes.position.array;
    for (let i = 0; i < 32; i++) {
      const t = i / 31 * .52, width = (.0023 + .0022 * j.p) * (1 + i / 35);
      const x = j.origin.x + j.vx * t + Math.sin(t * 34 + state.time * 15 + k) * .0005, y = j.origin.y + j.vy * t - .5 * .37 * t * t;
      a.set([x - width, y, .10, x + width, y, .10], i * 6);
    }
    mesh.geometry.attributes.position.needsUpdate = true; mesh.material.uniforms.clock.value = state.time;
  }
}
function isRunning() { return state.ready && !state.paused && state.onScreen && !document.hidden && !gone; }
function schedule() {
  state.running = isRunning();
  if (!state.running) { cancelAnimationFrame(raf); raf = 0; return; }
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(render); }
}
function render(now) {
  raf = 0; if (!isRunning()) { state.running = false; return; }
  const dt = Math.min(.035, (now - last) / 1000); last = now; state.time += dt; state.frames++;
  const count = sources(); state.emitterCount = count;
  for (let k = 0; k < count; k++) {
    waterCredit[k] += dt * (mobile ? 2600 : 4800);
    while (waterCredit[k] >= 1) { emitWater(k); waterCredit[k]--; }
    mistCredit[k] += dt * (mobile ? 25 : 40);
    while (mistCredit[k] >= 1) { emitMist(k); mistCredit[k]--; }
  }
  let live = 0;
  for (let i = 0; i < N; i++) {
    if (ttl[i] <= 0) continue;
    ttl[i] -= dt; const q = i * 3;
    velocity[i * 2 + 1] -= .37 * dt; positions[q] += velocity[i * 2] * dt; positions[q + 1] += velocity[i * 2 + 1] * dt;
    const floor = -.285 - Math.abs(positions[q] - .1) * .018;
    if (ttl[i] <= 0 || positions[q + 1] < floor) {
      if (kind[i] === 0 && positions[q + 1] < floor && Math.random() < .025) impact(positions[q], floor);
      ttl[i] = 0; alpha[i] = 0; positions[q + 1] = -20; continue;
    }
    alpha[i] = kind[i] === 1 ? Math.min(.50, ttl[i] * 1.2) : Math.min(.82, ttl[i] * .9); live++;
  }
  let mistLive = 0;
  for (let i = 0; i < M; i++) {
    if (mistLife[i] <= 0) continue;
    mistAge[i] += dt; const q = i * 3, a = mistAge[i], life = mistLife[i];
    if (a >= life) { mistLife[i] = 0; mistAlpha[i] = 0; mistPos[q + 1] = -20; continue; }
    mistPos[q] += (mistVel[i * 2] + Math.sin(a * 2.3 + i) * .006) * dt;
    mistPos[q + 1] += mistVel[i * 2 + 1] * dt; mistSize[i] += dt * .008;
    mistAlpha[i] = Math.min(1, a * 2.2) * Math.pow(1 - a / life, .8) * .29; mistLive++;
  }
  state.particles = live; state.mistParticles = mistLive;
  for (const g of [waterGeometry, mistGeometry]) for (const attr of ['position', 'alpha', 'pointSize']) g.attributes[attr].needsUpdate = true;
  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i]; r.age += dt; r.mesh.scale.set(.003 + r.age * .020, .0007 + r.age * .004, 1); r.mesh.material.opacity = .15 * (1 - r.age / 1.2);
    if (r.age > 1.2) { scene.remove(r.mesh); r.mesh.geometry.dispose(); r.mesh.material.dispose(); ripples.splice(i, 1); }
  }
  updateCores(); renderer.render(scene, camera); raf = requestAnimationFrame(render);
}
function geometryFor(p, a, s) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('alpha', new THREE.BufferAttribute(a, 1)); g.setAttribute('pointSize', new THREE.BufferAttribute(s, 1)); return g;
}
async function init() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.5)); renderer.outputColorSpace = THREE.SRGBColorSpace;
    scene = new THREE.Scene(); camera = new THREE.OrthographicCamera(-.5, .5, .4, -.4, .01, 20); camera.position.z = 5;
    const texture = await new THREE.TextureLoader().loadAsync('../home-water-v41/sunny-water-off-v41.webp'); texture.colorSpace = THREE.SRGBColorSpace;
    const background = new THREE.Mesh(new THREE.PlaneGeometry(1, RATIO), new THREE.MeshBasicMaterial({ map: texture })); background.position.z = -.3; scene.add(background);
    const vertex = `attribute float alpha;attribute float pointSize;uniform float pixelScale;varying float a;varying vec2 uvPhoto;void main(){a=alpha;uvPhoto=vec2(position.x+.5,.5-position.y/${RATIO.toFixed(8)});gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(pointSize*pixelScale,1.2,MAX_SIZE);}`;
    waterGeometry = geometryFor(positions, alpha, size);
    waterMaterial = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { pixelScale: { value: 1200 } }, vertexShader: vertex.replace('MAX_SIZE', '5.5'), fragmentShader: `precision mediump float;varying float a;varying vec2 uvPhoto;${mask}void main(){vec2 p=gl_PointCoord-.5;float d=length(p*vec2(1.,.65));if(d>.5||subjectMask(uvPhoto)<1.)discard;float core=1.-smoothstep(.08,.50,d);gl_FragColor=vec4(mix(vec3(.58,.84,.94),vec3(.97,1.,1.),core),a*core);}` });
    mistGeometry = geometryFor(mistPos, mistAlpha, mistSize);
    mistMaterial = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { pixelScale: { value: 1200 } }, vertexShader: vertex.replace('MAX_SIZE', mobile ? '70.' : '110.'), fragmentShader: `precision mediump float;varying float a;varying vec2 uvPhoto;${mask}void main(){vec2 p=gl_PointCoord-.5;float d=length(p*vec2(.9,1.));if(d>.5||subjectMask(uvPhoto)<1.05)discard;float soft=pow(1.-smoothstep(.02,.50,d),1.8);float detail=.84+.16*sin(p.x*18.+sin(p.y*23.)*2.);gl_FragColor=vec4(.83,.95,.98,a*soft*detail);}` });
    const water = new THREE.Points(waterGeometry, waterMaterial), mist = new THREE.Points(mistGeometry, mistMaterial); water.frustumCulled = mist.frustumCulled = false;
    scene.add(water, mist); buildCores(); layout(); new ResizeObserver(layout).observe(stage);
    state.ready = true; parent.postMessage({ type: 'aquasee-water-ready' }, location.origin); schedule();
  } catch (error) { state.error = String(error); canvas.hidden = true; parent.postMessage({ type: 'aquasee-water-fallback' }, location.origin); }
}
window.addEventListener('message', e => {
  if (e.source !== parent || e.origin !== location.origin) return;
  const m = e.data;
  if (m?.type === 'aquasee-water-ping' && state.ready) parent.postMessage({ type: 'aquasee-water-ready' }, location.origin);
  if (m?.type === 'aquasee-water-pause' && typeof m.paused === 'boolean') { state.paused = m.paused; schedule(); }
  if (m?.type === 'aquasee-water-visible' && typeof m.visible === 'boolean') { state.onScreen = m.visible; schedule(); }
});
document.addEventListener('visibilitychange', schedule);
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); gone = true; schedule(); canvas.hidden = true; parent.postMessage({ type: 'aquasee-water-fallback' }, location.origin); });
window.addEventListener('pagehide', () => { gone = true; schedule(); renderer?.dispose(); });
init();

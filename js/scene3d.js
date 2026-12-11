// Objets 3D du site (modèles Blender dans img/3d/), animés par le défilement.
// Chaque <figure data-3d="baie|laptop|switch" data-src="…glb"> garde son image .webp : elle reste affichée
// si WebGL manque, si le chargement échoue ou si le visiteur a demandé de réduire les animations.
const figs = [...document.querySelectorAll('[data-3d]')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = '../assets/three/';
const VER = '6';   // à augmenter quand un modèle change : évite qu'un navigateur garde l'ancien en cache
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

let lib;
const three = () => lib ??= Promise.all([
  import(V + 'three.module.min.js'), import(V + 'loaders/GLTFLoader.js'), import(V + 'environments/RoomEnvironment.js'),
]).then(([THREE, { GLTFLoader }, { RoomEnvironment }]) => ({ THREE, GLTFLoader, RoomEnvironment }));

if (!reduced && window.WebGLRenderingContext) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); mount(e.target).catch(err => console.warn('3D non chargée :', e.target.dataset.src, err)); }
  }), { rootMargin: '400px' });
  figs.forEach(f => io.observe(f));
}

// comportement de chaque objet : p = progression de la figure dans l'écran (0 entrée en bas, 1 sortie en haut)
const KINDS = {
  baie: {   // la baie pivote vers le visiteur, la porte perforée s'ouvre sur les serveurs
    fit: 1.2,
    setup(s) { s.door = s.model.getObjectByName('Porte'); s.open = 0; s.rot = -0.75; s.zoom = 1; },
    frame(s, p) {
      s.rot += ((-0.75 + p * 1.15 + s.px * 0.9 * s.hover) - s.rot) * 0.08;
      s.open += (smooth(0.28, 0.62, p) - s.open) * 0.08;
      s.zoom += ((1 - smooth(0.2, 0.7, p) * 0.16) - s.zoom) * 0.08;
      s.holder.rotation.set(s.py * 0.35 * s.hover, s.rot, 0);
      if (s.door) s.door.rotation.y = -s.open * 1.9;
      return { zoom: s.zoom, lift: 0.2 - p * 0.15 };
    },
  },
  laptop: { // l'écran se relève au défilement, le terminal déroule ses commandes
    fit: 0.95,
    setup(s, THREE) {
      s.lid = s.model.getObjectByName('Ecran'); s.open = 0; s.rot = 0.7;
      s.model.traverse(o => {
        const m = o.material;
        if (m?.name === 'ecran-terminal' && m.emissiveMap) {
          s.term = m.emissiveMap; s.term.wrapT = THREE.RepeatWrapping; s.term.repeat.y = 0.5; s.term.needsUpdate = true;
        }
      });
    },
    frame(s, p, t, dt) {
      s.open += (smooth(0.15, 0.5, p) - s.open) * 0.08;
      s.rot += ((0.7 - p * 1.1 + s.px * 1.0 * s.hover) - s.rot) * 0.08;
      if (s.lid) s.lid.rotation.x = lerp(1.52, -0.21, s.open);
      s.holder.rotation.set(0.32 + s.py * 0.4 * s.hover, s.rot, 0);
      if (s.term && s.open > 0.6) s.term.offset.y = (s.term.offset.y + dt * 0.035) % 1;
      return { zoom: 1, lift: 0.04 };
    },
  },
  switch: { // le commutateur se présente de face en flottant, ses voyants clignotent
    fit: 0.78,
    setup(s) { s.rot = -0.6; },
    frame(s, p, t) {
      s.rot += ((-0.6 + p * 0.9 + s.px * 1.0 * s.hover) - s.rot) * 0.08;
      s.holder.rotation.set(0.38 + s.py * 0.5 * s.hover - p * 0.15, s.rot, 0);
      s.holder.position.y = Math.sin(t * 0.9) * 0.008;
      return { zoom: 1, lift: 0.02 };
    },
  },
};

// voyants : « led-link » reste allumé (lien établi) ; chaque autre voyant clignote seul, par rafales
// irrégulières, comme l'activité d'un port réseau ou d'un disque
function blink(leds, t) {
  for (const m of leds) {
    if (m.name === 'led-link') { m.emissiveIntensity = 2; continue; }
    const u = m.userData;
    if (u.next === undefined) { u.next = t + Math.random(); u.on = true; u.busy = Math.random() < 0.5; }
    if (t >= u.next) {
      if (Math.random() < 0.04) u.busy = !u.busy;            // passe d'un trafic calme à une rafale, et inversement
      u.on = !u.on;
      u.next = t + (u.busy ? 0.03 + Math.random() * 0.09 : (u.on ? 0.4 + Math.random() * 1.6 : 0.05 + Math.random() * 0.1));
    }
    m.emissiveIntensity = u.on ? 2.4 : 0.03;
    if (u.glow) u.glow.material.opacity = u.on ? 0.95 : 0;
  }
}

async function mount(fig) {
  const kind = KINDS[fig.dataset['3d']]; if (!kind) return;
  const { THREE, GLTFLoader, RoomEnvironment } = await three();
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight(0xF4EDE0, 2.4); key.position.set(2.5, 3, 3); scene.add(key);
  const rim = new THREE.DirectionalLight(0xFF6B5B, 1.6); rim.position.set(-2.5, 1.5, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(0x9FB7FF, 1.2); fill.position.set(0, 2, -3); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 50);

  const model = (await new GLTFLoader().loadAsync(fig.dataset.src + '?v=' + VER)).scene;
  const leds = [];
  model.traverse(o => {
    const m = o.material; if (!m) return;
    if (m.name === 'porte-perforee') { m.alphaTest = 0.5; m.transparent = false; m.side = THREE.DoubleSide; }
    if (m.name.startsWith('led-') && m.name !== 'led-eteinte' && !leds.includes(m)) leds.push(m);
    if (m.emissiveIntensity > 1) m.emissiveIntensity = 1.2;   // la force exportée de Blender sature en blanc sur le web
  });
  // halo autour de chaque voyant d'activité du switch (un matériau par port, donc un maillage par voyant)
  const dot = document.createElement('canvas'); dot.width = dot.height = 64;
  const g = dot.getContext('2d'), grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.25, 'rgba(255,255,255,.55)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
  const dotTex = new THREE.CanvasTexture(dot);
  model.traverse(o => {
    if (!o.isMesh || !o.material.name.startsWith('led-act-')) return;
    o.geometry.computeBoundingBox();
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: dotTex, color: o.material.emissive, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
    }));
    o.geometry.boundingBox.getCenter(glow.position); glow.position.z += 0.004; glow.scale.setScalar(0.02);
    o.add(glow); o.material.userData.glow = glow;
  });
  const sphere = new THREE.Box3().setFromObject(model).getBoundingSphere(new THREE.Sphere());
  model.position.sub(sphere.center);
  const holder = new THREE.Group(); holder.add(model); scene.add(holder);
  const dist = sphere.radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * kind.fit;

  const s = { model, holder, px: 0, py: 0, hover: 0, over: false };
  kind.setup(s, THREE);

  const canvas = renderer.domElement; canvas.setAttribute('aria-hidden', 'true');
  fig.append(canvas); fig.classList.add('is-3d');
  const size = () => {
    const w = fig.clientWidth, h = fig.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(size).observe(fig); size();

  fig.addEventListener('pointermove', e => {
    const r = fig.getBoundingClientRect();
    s.px = (e.clientX - r.left) / r.width - 0.5; s.py = (e.clientY - r.top) / r.height - 0.5; s.over = true;
  });
  fig.addEventListener('pointerleave', () => { s.px = s.py = 0; s.over = false; });

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(fig);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const dt = clock.getDelta();
    if (!visible || document.hidden) return;
    const t = clock.elapsedTime, r = fig.getBoundingClientRect();
    const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
    s.hover += ((s.over ? 1 : 0) - s.hover) * 0.06;   // le survol s'installe et retombe en douceur
    const { zoom, lift } = kind.frame(s, p, t, dt);
    holder.scale.setScalar(1 + s.hover * 0.04);
    camera.position.set(0, lift * sphere.radius, dist * zoom); camera.lookAt(0, 0, 0);
    blink(leds, t);
    renderer.render(scene, camera);
  });
}

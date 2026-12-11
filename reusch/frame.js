/* Abbund in 3D: Pergola, Carport, Terrasse – Bauteil für Bauteil aufgerichtet */
window.Frame = (() => {
  // Bauteil: [Art, Breite x, Höhe y, Tiefe z, x, y(Unterkante), z, Gruppe, Drehung um z (Kopfband), Material]
  const P = (w, h, d, x, y, z, g, k, m, rz = 0, ry = 0) => ({ w, h, d, x, y, z, g, k, m, rz, ry });
  function pergola() {
    const a = [];
    a.push(P(5.2, 2.9, .2, 0, 0, -1.7, 0, 'wall', 'wall'));
    [-1.7, 1.7].forEach(x => a.push(P(.14, 2.45, .14, x, 0, 1.5, 1, 'post', 'brown')));
    a.push(P(4.4, .2, .14, 0, 2.45, 1.5, 2, 'beamx', 'brown'));
    a.push(P(4.4, .14, .12, 0, 2.62, -1.53, 2, 'beamx', 'brown'));
    for (let i = 0; i < 7; i++) a.push(P(.08, .18, 3.9, -1.95 + i * .65, 2.65, .12, 3, 'beamz', 'brown'));
    [-1.7, 1.7].forEach((x, i) => a.push(P(.09, .62, .09, x + (i ? -.22 : .22), 2.02, 1.5, 4, 'brace', 'brown', i ? -.785 : .785)));
    for (let i = 0; i < 5; i++) a.push(P(4.6, .06, .07, 0, 2.83, -1.2 + i * .62, 5, 'beamx', 'brown'));
    return a;
  }
  function carport() {
    const a = [], X = [-1.55, 1.55], Z = [-2.6, 0, 2.6];
    X.forEach(x => Z.forEach(z => a.push(P(.12, 2.3, .12, x, 0, z, 1, 'post', 'brown'))));
    X.forEach(x => a.push(P(.12, .22, 5.7, x, 2.3, 0, 2, 'beamz', 'brown')));
    for (let i = 0; i < 9; i++) a.push(P(3.7, .16, .07, 0, 2.52, -2.8 + i * .7, 3, 'beamx', 'brown'));
    X.forEach((x, k) => Z.forEach(z => { if (z === 0) return; a.push(P(.08, .55, .08, x, 1.92, z + (z < 0 ? .2 : -.2), 4, 'brace', 'brown', 0, z < 0 ? .785 : -.785)); }));
    for (let i = 0; i < 12; i++) a.push(P(.025, 2.25, .22, -1.62, 0, -2.5 + i * .216, 5, 'board', 'brown'));
    return a;
  }
  function terrasse() {
    const a = [], H = 1.25;
    [-1.6, 0, 1.6].forEach(x => [-1.2, 1.2].forEach(z => a.push(P(.12, H, .12, x, 0, z, 1, 'post', 'light'))));
    [-1.2, 1.2].forEach(z => a.push(P(3.5, .18, .1, 0, H, z, 2, 'beamx', 'light')));
    for (let i = 0; i < 7; i++) a.push(P(.07, .14, 2.6, -1.65 + i * .55, H + .18, 0, 3, 'beamz', 'light'));
    for (let i = 0; i < 18; i++) a.push(P(3.6, .03, .135, 0, H + .32, -1.25 + i * .147, 4, 'deck', 'deck'));
    const top = H + .35;
    [[-1.75, -1.3], [0, -1.3], [1.75, -1.3], [1.75, 0], [-1.75, 0], [-1.75, 1.3], [1.75, 1.3]].forEach(([x, z]) => a.push(P(.09, 1.0, .09, x, top, z, 5, 'post', 'light')));
    for (let i = 0; i < 22; i++) a.push(P(.045, .86, .045, -1.6 + i * .155, top + .05, -1.3, 6, 'post', 'light'));
    for (let i = 0; i < 15; i++) { const z = -1.15 + i * .155; if (z > 1.3) break; a.push(P(.045, .86, .045, -1.75, top + .05, z, 6, 'post', 'light')); }
    a.push(P(3.6, .05, .11, 0, top + 1.0, -1.3, 7, 'beamx', 'light'));
    a.push(P(.11, .05, 2.7, -1.75, top + 1.0, 0, 7, 'beamz', 'light'));
    for (let i = 0; i < 7; i++) a.push(P(.8, .04, .26, 2.25, top - .2 - i * .2, .45 + i * .23 - 1.2 + 1.2, 8, 'deck', 'deck'));
    [1.86, 2.64].forEach(x => a.push(P(.05, .22, 2.18, x, .62, 1.15, 8, 'beamz', 'light', 0, .736)));
    return a;
  }
  const MODELS = { pergola, carport, terrasse };
  const ANGLE = { pergola: -.62, carport: -.7, terrasse: -.55 };

  function woodTex(base, dark, n = 150) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < n; i++) { const y = Math.random() * 512; g.strokeStyle = dark; g.globalAlpha = .04 + Math.random() * .12; g.lineWidth = .6 + Math.random() * 2.2;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 70 + i) * 3 + (Math.random() - .5) * 1.4); g.stroke(); }
    for (let i = 0; i < 6; i++) { const x = Math.random() * 512, y = Math.random() * 512, r = 4 + Math.random() * 7; g.globalAlpha = .35; g.fillStyle = dark; g.beginPath(); g.ellipse(x, y, r * 1.6, r, 0, 0, 7); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  }

  function create(canvas, fx) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.outputEncoding = THREE.sRGBEncoding;
    const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 80);
    scene.add(new THREE.HemisphereLight(0xfff6e6, 0x3a3024, .75));
    const sun = new THREE.DirectionalLight(0xffe7c2, 1.35); sun.position.set(-4, 8, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); sun.shadow.radius = 5; scene.add(sun);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .35 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const rig = new THREE.Group(); scene.add(rig);
    const tBrown = woodTex('#7a4a2a', '#2e1a0e'), tLight = woodTex('#d9b07a', '#8a5f32'), tDeck = woodTex('#c98a55', '#6e3e1c', 90);
    const MAT = {
      brown: new THREE.MeshStandardMaterial({ map: tBrown, roughness: .7 }),
      light: new THREE.MeshStandardMaterial({ map: tLight, roughness: .65 }),
      deck: new THREE.MeshStandardMaterial({ map: tDeck, roughness: .6 }),
      roof: new THREE.MeshStandardMaterial({ color: 0x4b4f52, roughness: .9, transparent: true, opacity: .92 }),
      wall: new THREE.MeshStandardMaterial({ color: 0xb9b0a2, roughness: .95 })
    };
    let parts = [], tl = null, angle = -.6, drag = null, model = 'pergola';
    const tmp = new THREE.Vector3();

    function fit() {
      const r = canvas.getBoundingClientRect(); if (!r.width) return; renderer.setSize(r.width, r.height, false);
      rig.rotation.y = angle; rig.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(rig), c = box.getCenter(new THREE.Vector3());
      cam.position.set(c.x + 7, c.y + 4.6, c.z + 7); cam.lookAt(c); cam.updateMatrixWorld(true);
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      rig.traverse(o => { if (!o.geometry) return; const b = o.geometry.boundingBox || (o.geometry.computeBoundingBox(), o.geometry.boundingBox);
        for (let i = 0; i < 8; i++) { const q = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
          x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); } });
      const asp = r.width / r.height, pad = asp < 1 ? 1.12 : 1.22, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      let hw = (x1 - x0) / 2 * pad, hh = (y1 - y0) / 2 * pad; if (hw / hh > asp) hh = hw / asp; else hw = hh * asp;
      Object.assign(cam, { left: cx - hw, right: cx + hw, top: cy + hh, bottom: cy - hh }); cam.updateProjectionMatrix();
    }
    function build() {
      parts.forEach(o => { rig.remove(o); o.geometry.dispose(); }); parts = [];
      MODELS[model]().forEach(p => {
        const g = new THREE.BoxGeometry(p.w, p.h, p.d); g.translate(0, p.h / 2, 0);
        const m = new THREE.Mesh(g, MAT[p.m]); m.castShadow = p.k !== 'wall'; m.receiveShadow = true;
        m.position.set(p.x, p.y, p.z); m.rotation.set(p.ry || 0, 0, p.rz || 0);
        if (p.k === 'brace') { m.geometry.translate(0, -p.h / 2, 0); m.position.y = p.y + p.h / 2; }
        m.userData = p; rig.add(m); parts.push(m);
      });
      angle = ANGLE[model]; fit();
    }
    function hide(m) {
      const k = m.userData.k;
      if (k === 'post' || k === 'board' || k === 'wall') m.scale.set(1, .001, 1);
      else if (k === 'beamx' || k === 'roof') m.scale.set(.001, 1, 1);
      else if (k === 'beamz') m.scale.set(1, 1, .001);
      else if (k === 'brace') m.scale.set(.001, .001, .001);
      else { m.position.y = m.userData.y + 1.4; m.visible = false; }
    }
    function screen(m) { m.getWorldPosition(tmp); tmp.y += m.userData.h; tmp.project(cam); const r = canvas.getBoundingClientRect(); return { x: (tmp.x + 1) / 2 * r.width, y: (1 - tmp.y) / 2 * r.height }; }
    function play(onCount) {
      tl && tl.kill(); parts.forEach(hide);
      const groups = [...new Set(parts.map(p => p.userData.g))].sort((a, b) => a - b);
      tl = gsap.timeline(); let t = 0, n = 0; const total = parts.filter(p => p.userData.k !== 'wall').length;
      groups.forEach(g => {
        const ps = parts.filter(p => p.userData.g === g), gap = Math.min(.24, 1.5 / ps.length);
        ps.forEach((m, i) => {
          const k = m.userData.k, at = t + i * gap, cb = () => { if (k !== 'wall') { n++; onCount && onCount(n, total); } fx && fx(screen(m), k); };
          if (k === 'deck') tl.set(m, { visible: true }, at).to(m.position, { y: m.userData.y, duration: .5, ease: 'power3.in', onComplete: cb }, at);
          else tl.to(m.scale, { x: 1, y: 1, z: 1, duration: k === 'wall' ? .8 : .7, ease: k === 'brace' ? 'back.out(2)' : 'power3.out', onStart: k === 'wall' ? null : undefined, onComplete: cb }, at);
        });
        t += ps.length * gap + .4;
      });
      return tl;
    }
    function finish() { tl && tl.progress(1); }
    let raf = 0, vis = false;
    const loop = () => { if (!drag) angle += Math.sin(performance.now() / 2600) * .0005; rig.rotation.y = angle; renderer.render(scene, cam); raf = requestAnimationFrame(loop); };
    new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(loop); })).observe(canvas);
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, a: angle }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (drag) angle = drag.a + (e.clientX - drag.x) * .008; });
    const up = () => { drag = null; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    addEventListener('resize', () => fit());
    return { set(m) { model = m; build(); }, play, finish, count: () => parts.filter(p => p.userData.k !== 'wall').length };
  }
  return { create };
})();

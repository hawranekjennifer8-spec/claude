/* 3D-Treppe: 14 Steigungen, gerade / ¼-gewendelt / ½-gewendelt – Stufe für Stufe */
window.Stair = (() => {
  const T = 0.26, W = 1.0, RISE = 0.19, TH = 0.045, N = 14;
  const SEQ = { g: ['S', 14], q: ['S', 8, 'Q', 3, 'S', 3], h: ['S', 4, 'Q', 3, 'Q', 3, 'S', 4] };
  const v = (x, z) => ({ x, z }), add = (a, b) => v(a.x + b.x, a.z + b.z), mul = (a, s) => v(a.x * s, a.z * s);

  function plan(form) {
    const s = SEQ[form]; let p = v(0, 0), d = v(1, 0), n = v(0, 1); const out = [];
    for (let i = 0; i < s.length; i += 2) {
      const k = s[i + 1];
      if (s[i] === 'S') for (let j = 0; j < k; j++) {
        out.push({ poly: [p, add(p, mul(d, T)), add(add(p, mul(d, T)), mul(n, W)), add(p, mul(n, W))], rail: add(add(p, mul(d, T / 2)), mul(n, 0.06)) });
        p = add(p, mul(d, T));
      } else {
        const piv = add(p, mul(n, W)), e1 = d, e2 = mul(n, -1), L = (u, w) => add(piv, add(mul(e1, u), mul(e2, w)));
        const ray = th => { const sx = Math.sin(th), cy = Math.cos(th), t = W / Math.max(sx, cy); return L(sx * t, cy * t); };
        for (let j = 0; j < k; j++) {
          const a0 = j / k * Math.PI / 2, a1 = (j + 1) / k * Math.PI / 2, pts = [piv, ray(a0)];
          if (a0 < Math.PI / 4 - 1e-6 && a1 > Math.PI / 4 + 1e-6) pts.push(L(W, W));
          pts.push(ray(a1));
          const am = (a0 + a1) / 2, r = W * 0.94 / Math.max(Math.sin(am), Math.cos(am));
          out.push({ poly: pts, rail: L(Math.sin(am) * r, Math.cos(am) * r) });
        }
        p = add(add(p, mul(d, W)), mul(n, W)); const nd = n; n = mul(d, -1); d = nd;
      }
    }
    return out;
  }

  function woodTex(base, dark) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 140; i++) { const y = Math.random() * 512; g.strokeStyle = dark; g.globalAlpha = .05 + Math.random() * .12; g.lineWidth = .6 + Math.random() * 2.2;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 60 + i) * 3 + (Math.random() - .5) * 1.5); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  }

  function create(canvas, opts = {}) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 50);
    scene.add(new THREE.HemisphereLight(0xfffdf5, 0xb9ae90, .6));
    const sun = new THREE.DirectionalLight(0xfff1d6, 1.25); sun.position.set(3, 6, 4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); sun.shadow.radius = 4; scene.add(sun);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .2 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const rig = new THREE.Group(); scene.add(rig);
    const MAT = {
      buche: { tread: new THREE.MeshStandardMaterial({ map: woodTex('#dcae76', '#8a5a2b'), roughness: .55 }), post: null, bal: 'wood' },
      eiche: { tread: new THREE.MeshStandardMaterial({ map: woodTex('#b98d5a', '#5a3d1e'), roughness: .62 }), post: null, bal: 'wood' },
      weiss: { tread: new THREE.MeshStandardMaterial({ map: woodTex('#bd925f', '#5a3d1e'), roughness: .62 }), post: new THREE.MeshStandardMaterial({ color: 0xf4f3ee, roughness: .4 }), bal: 'steel' }
    };
    const steel = new THREE.MeshStandardMaterial({ color: 0xc9ccd0, metalness: .85, roughness: .28 });
    let parts = [], tl = null, angle = 0.55, drag = null, wood = 'buche', form = 'g';

    function fit() {
      const r = canvas.getBoundingClientRect(); if (!r.width) return; renderer.setSize(r.width, r.height, false);
      rig.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(rig), c = box.getCenter(new THREE.Vector3());
      cam.position.set(c.x + 6, c.y + 5.2, c.z + 6); cam.lookAt(c); cam.updateMatrixWorld(true);
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      rig.traverse(o => { if (!o.geometry) return; o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox;
        for (let i = 0; i < 8; i++) { const q = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
          x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); } });
      const asp = r.width / r.height, pad = 1.12, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      let hw = (x1 - x0) / 2 * pad, hh = (y1 - y0) / 2 * pad; if (hw / hh > asp) hh = hw / asp; else hw = hh * asp;
      cam.left = cx - hw; cam.right = cx + hw; cam.top = cy + hh; cam.bottom = cy - hh; cam.updateProjectionMatrix();
    }
    function build() {
      parts.forEach(o => { rig.remove(o); o.geometry && o.geometry.dispose(); }); parts = [];
      const steps = plan(form), m = MAT[wood], railPts = [];
      let cx = 0, cz = 0; steps.forEach(s => s.poly.forEach(q => { cx += q.x; cz += q.z; })); const np = steps.reduce((a, s) => a + s.poly.length, 0); cx /= np; cz /= np;
      steps.forEach((s, i) => {
        const sh = new THREE.Shape(s.poly.map(q => new THREE.Vector2(q.x - cx, -(q.z - cz))));
        const g = new THREE.ExtrudeGeometry(sh, { depth: TH, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2 });
        g.rotateX(-Math.PI / 2); const mesh = new THREE.Mesh(g, m.tread); mesh.castShadow = mesh.receiveShadow = true;
        mesh.position.y = (i + 1) * RISE - TH; mesh.userData = { kind: 'tread', i, y: mesh.position.y }; rig.add(mesh); parts.push(mesh);
        const bx = s.rail.x - cx, bz = s.rail.z - cz, top = (i + 1) * RISE + 0.9;
        const bg = m.bal === 'steel' ? new THREE.CylinderGeometry(.008, .008, .9, 12) : new THREE.CylinderGeometry(.0125, .0125, .9, 12);
        const bal = new THREE.Mesh(bg, m.bal === 'steel' ? steel : m.tread); bal.castShadow = true;
        bal.position.set(bx, (i + 1) * RISE + .45, bz); bal.userData = { kind: 'bal', i }; rig.add(bal); parts.push(bal); railPts.push(new THREE.Vector3(bx, top, bz));
      });
      const first = railPts[0], last = railPts[railPts.length - 1];
      [[first, RISE], [last, N * RISE]].forEach(([q, base]) => { const pg = new THREE.BoxGeometry(.08, 1.0, .08), post = new THREE.Mesh(pg, m.post || m.tread);
        post.castShadow = true; post.position.set(q.x, base + .5 - (q === first ? RISE : 0), q.z); post.userData = { kind: 'post' }; rig.add(post); parts.push(post); });
      const curve = new THREE.CatmullRomCurve3(railPts, false, 'chordal', .5);
      const rg = new THREE.TubeGeometry(curve, 240, .03, 14, false), rail = new THREE.Mesh(rg, m.tread); rail.castShadow = true; rail.userData = { kind: 'rail', count: rg.index.count };
      rig.add(rail); parts.push(rail);
      rig.rotation.y = angle; fit();
    }
    function play(onStep) {
      tl && tl.kill(); const tr = parts.filter(p => p.userData.kind === 'tread'), ba = parts.filter(p => p.userData.kind === 'bal'), po = parts.filter(p => p.userData.kind === 'post'), ra = parts.find(p => p.userData.kind === 'rail');
      tr.forEach(p => { p.position.y = p.userData.y + .9; p.scale.set(.001, 1, .001); }); ba.forEach(p => p.scale.set(1, .001, 1)); po.forEach(p => p.scale.set(1, .001, 1)); ra.geometry.setDrawRange(0, 0);
      tl = gsap.timeline();
      tr.forEach((p, k) => tl.to(p.position, { y: p.userData.y, duration: .55, ease: 'power3.out', onStart: () => onStep && onStep(k + 1) }, k * .16).to(p.scale, { x: 1, z: 1, duration: .45, ease: 'back.out(1.6)' }, k * .16));
      tl.to(po.map(p => p.scale), { y: 1, duration: .5, ease: 'power3.out' }, '-=.2')
        .to(ba.map(p => p.scale), { y: 1, duration: .4, ease: 'power3.out', stagger: .04 }, '<')
        .to({ c: 0 }, { c: 1, duration: 1.1, ease: 'power2.inOut', onUpdate() { ra.geometry.setDrawRange(0, Math.floor(ra.userData.count * this.targets()[0].c / 3) * 3); } }, '-=.2');
      return tl;
    }
    function finish() { tl && tl.progress(1); }
    const loop = () => { if (!drag) angle += Math.sin(performance.now() / 2400) * 0.0006; rig.rotation.y = angle; renderer.render(scene, cam); raf = requestAnimationFrame(loop); };
    let raf = 0, vis = false;
    new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(loop); })).observe(canvas);
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, a: angle }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (drag) angle = drag.a + (e.clientX - drag.x) * 0.01; });
    const up = () => { drag = null; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    addEventListener('resize', () => fit());
    return {
      set(f, w) { if (f && f !== form) angle = { g: .55, q: .55, h: 3.0 }[f]; form = f || form; wood = w || wood; build(); },
      play, finish, angle: a => { angle = a; rig.rotation.y = a; fit(); }, render: () => renderer.render(scene, cam)
    };
  }
  return { create, N };
})();

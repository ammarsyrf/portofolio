/**
 * 3D Animated Background (Three.js) — Light Blue, Dark Blue & Black
 * Fixed behind all content, pointer-events: none, respects prefers-reduced-motion.
 */
(function () {
  if (typeof THREE === 'undefined') return;

  try {
    const canvas = document.createElement('canvas');
    canvas.id = 'bg-3d-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 18;

    // 3D Wireframe Icosahedron (Dark Blue & Light Blue)
    const geo = new THREE.IcosahedronGeometry(6.5, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const mesh = new THREE.Mesh(geo, wireMat);
    mesh.position.set(4, 0, -2);
    scene.add(mesh);

    // 3D Floating Particles (Light Blue & Dark Blue)
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 90 : 180;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cLight = new THREE.Color(0x38bdf8); // biru muda
    const cDark = new THREE.Color(0x1d4ed8);  // biru tua

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 42;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const c = Math.random() > 0.45 ? cLight : cDark;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function renderFrame() {
      renderer.render(scene, camera);
    }

    if (reducedMotion) {
      renderFrame();
    } else {
      let animId;
      function animate() {
        animId = requestAnimationFrame(animate);
        mesh.rotation.x += 0.0012;
        mesh.rotation.y += 0.0018;
        particles.rotation.y += 0.0005;
        particles.rotation.x += 0.0002;
        renderFrame();
      }
      animate();
    }

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderFrame();
    });
  } catch (err) {
    console.error('3D Background error:', err);
  }
})();

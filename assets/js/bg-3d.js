/**
 * Restrained 3D Depth Field (Three.js) — Black, Dark Blue & Light Blue
 * No cliché giant spinning wireframe orb; subtle 3D depth particles with gentle mouse/scroll parallax.
 */
(function () {
  if (typeof THREE === 'undefined') return;

  try {
    const canvas = document.createElement('canvas');
    canvas.id = 'bg-3d-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 22;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 70 : 140;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cLightBlue = new THREE.Color(0x38bdf8); // biru muda
    const cDarkBlue = new THREE.Color(0x1e3a8a);  // biru tua

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 48;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24;

      const c = Math.random() > 0.6 ? cLightBlue : cDarkBlue;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
    });
    const field = new THREE.Points(pGeo, pMat);
    scene.add(field);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetX = 0;
    let targetY = 0;

    if (!reducedMotion && !isMobile) {
      window.addEventListener('pointermove', (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.6;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.4;
      }, { passive: true });
    }

    function renderFrame() {
      renderer.render(scene, camera);
    }

    if (reducedMotion) {
      renderFrame();
    } else {
      function animate() {
        requestAnimationFrame(animate);
        field.rotation.y += 0.00035;
        field.rotation.x += 0.00012;
        camera.position.x += (targetX - camera.position.x) * 0.03;
        camera.position.y += (-targetY - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);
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

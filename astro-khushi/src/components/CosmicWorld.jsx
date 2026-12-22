import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Real Three.js scene mounted by a React component.
 * It uses generated textures (no paid image or 3D asset required), responds gently
 * to pointer movement, and stops animating for reduced-motion preferences.
 */
function makePlanetTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const base = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  base.addColorStop(0, '#7d586e');
  base.addColorStop(0.25, '#36243f');
  base.addColorStop(0.53, '#86607c');
  base.addColorStop(0.79, '#2e1e32');
  base.addColorStop(1, '#b57a75');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let seed = 3471;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < 170; i++) {
    const x = rand() * 1200 - 80;
    const y = rand() * 600 - 44;
    const radius = 14 + rand() * 160;
    const colors = [
      [203, 146, 152], [108, 69, 114], [207, 166, 122], [31, 23, 45], [153, 104, 142],
    ];
    const color = colors[Math.floor(rand() * colors.length)];
    const grad = ctx.createRadialGradient(x, y, 3, x, y, radius);
    grad.addColorStop(0, `rgba(${color.join(',')},${0.18 + rand() * 0.22})`);
    grad.addColorStop(1, `rgba(${color.join(',')},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, radius, radius * (0.28 + rand() * 0.4), rand() * .4 - .2, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 65; i++) {
    const x = rand() * 1120 - 50;
    const y = rand() * 530;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 30 + rand() * 100, y - 18, x + 95 + rand() * 120, y + 32, x + 150 + rand() * 100, y - 6);
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(247,194,159,.16)' : 'rgba(19,12,27,.17)';
    ctx.lineWidth = 1 + rand() * 8;
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createStars(count, spread = 13) {
  const points = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    points[i * 3] = (Math.random() - .5) * spread;
    points[i * 3 + 1] = (Math.random() - .5) * spread * .85;
    points[i * 3 + 2] = (Math.random() - .5) * 9 - 1;
    const warm = Math.random() > .62;
    const brightness = .4 + Math.random() * .55;
    colors[i * 3] = warm ? brightness : brightness * .82;
    colors[i * 3 + 1] = warm ? brightness * .76 : brightness * .73;
    colors[i * 3 + 2] = warm ? brightness * .67 : brightness;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(points, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({size: .022, vertexColors: true, transparent: true, opacity: .8, sizeAttenuation: true, depthWrite: false});
  return new THREE.Points(geometry, material);
}

function makeRing(radius, tube, color, opacity, tilt, rotationZ) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius, tube, 4, 160),
    new THREE.MeshBasicMaterial({color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false}),
  );
  ring.rotation.x = tilt;
  ring.rotation.z = rotationZ;
  return ring;
}

export default function CosmicWorld({compact = false}) {
  const ref = useRef(null);

  useEffect(() => {
    const mount = ref.current;
    if (!mount) return undefined;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'low-power'});
    } catch {
      mount.classList.add('no-webgl');
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, .1, 150);
    camera.position.set(0, 0, 10.8);
    const world = new THREE.Group();
    scene.add(world);

    const geometry = new THREE.SphereGeometry(2.07, 80, 64);
    const planetTexture = makePlanetTexture();
    const material = new THREE.MeshStandardMaterial({map: planetTexture || undefined, color: 0xe8b5ba, metalness: .13, roughness: .75});
    const planet = new THREE.Mesh(geometry, material);
    planet.rotation.z = -.19;
    world.add(planet);

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(2.20, 64, 48),
      new THREE.ShaderMaterial({
        uniforms: {glowColor: {value: new THREE.Color('#d69ba6')}},
        vertexShader: `varying vec3 vNormal; varying vec3 vEye; void main() { vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); vNormal = normalize(normalMatrix * normal); vEye = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition; }`,
        fragmentShader: `varying vec3 vNormal; varying vec3 vEye; uniform vec3 glowColor; void main() { float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vEye))), 3.6); gl_FragColor = vec4(glowColor * 1.5, rim * 0.47); }`,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        depthWrite: false,
      }),
    );
    world.add(glow);

    const rings = new THREE.Group();
    rings.add(makeRing(2.79, .013, '#e8a982', .68, 1.07, -.36));
    rings.add(makeRing(2.99, .006, '#d8aecb', .48, 1.07, -.36));
    rings.add(makeRing(3.20, .008, '#ae7595', .28, 1.07, -.36));
    rings.rotation.y = -.22;
    world.add(rings);

    const stars = createStars(compact ? 460 : 1100);
    scene.add(stars);
    scene.add(new THREE.AmbientLight('#9f7c9a', 1.35));
    const key = new THREE.DirectionalLight('#f0ba97', 3.6);
    key.position.set(-3, 2.7, 5);
    scene.add(key);
    const rim = new THREE.PointLight('#9974ef', 90, 16);
    rim.position.set(4, -1.5, 1);
    scene.add(rim);

    let frame;
    let targetX = 0;
    let targetY = 0;
    let actualX = 0;
    let actualY = 0;
    let time = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onPointer = event => {
      const b = mount.getBoundingClientRect();
      targetX = ((event.clientX - b.left) / b.width - .5) * .25;
      targetY = ((event.clientY - b.top) / b.height - .5) * .18;
    };
    const onLeave = () => { targetX = 0; targetY = 0; };
    mount.addEventListener('pointermove', onPointer);
    mount.addEventListener('pointerleave', onLeave);

    function resize() {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      camera.aspect = width / height;
      camera.position.z = width < 420 ? 12.5 : width < 590 ? 11.7 : 10.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.render(scene, camera);
    }
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    observer?.observe(mount);
    window.addEventListener('resize', resize);
    resize();

    function animate() {
      time += .009;
      actualX += (targetX - actualX) * .025;
      actualY += (targetY - actualY) * .025;
      world.rotation.y = time * .16 + actualX;
      world.rotation.x = actualY;
      planet.rotation.y += .0008;
      rings.rotation.z = Math.sin(time * .45) * .025;
      stars.rotation.y = time * .006;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    }
    if (!reduceMotion) animate();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      mount.removeEventListener('pointermove', onPointer);
      mount.removeEventListener('pointerleave', onLeave);
      scene.traverse(object => {
        object.geometry?.dispose?.();
        if (Array.isArray(object.material)) object.material.forEach(m => m.dispose());
        else object.material?.dispose?.();
      });
      planetTexture?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [compact]);

  return (
    <div className={`cosmic-world ${compact ? 'cosmic-world--compact' : ''}`} ref={ref} role="img" aria-label="Animated 3D cosmic world with softly glowing rings and distant stars">
      <div className="cosmic-fallback" aria-hidden="true"><div className="fallback-sphere"/><div className="fallback-ring"/></div>
    </div>
  );
}

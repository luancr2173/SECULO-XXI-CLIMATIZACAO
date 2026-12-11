import * as THREE from '../../vendor/three/three.module.js';
import { RoomEnvironment } from '../../vendor/three/addons/RoomEnvironment.js';
import { RoundedBoxGeometry } from '../../vendor/three/addons/RoundedBoxGeometry.js';

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

function createDisplayTexture(temp = 21, active = true) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Deep glass screen background
  ctx.fillStyle = '#070E18';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle top border glow
  ctx.strokeStyle = active ? 'rgba(56, 189, 248, 0.55)' : 'rgba(155, 170, 192, 0.25)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 240);

  // Temperature readout
  ctx.fillStyle = active ? '#38BDF8' : '#64748B';
  ctx.font = '800 108px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${temp}°C`, 34, 118);

  // Status label
  ctx.fillStyle = active ? '#F4F7FB' : '#94A3B8';
  ctx.font = '700 24px sans-serif';
  ctx.fillText(active ? 'COOL · INVERTER' : 'STANDBY', 36, 196);

  // Snowflake / mode indicator
  ctx.fillStyle = active ? '#0EA5E9' : '#475569';
  ctx.beginPath();
  ctx.arc(430, 88, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(active ? '❄' : '•', 430, 90);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createParticleTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
  g.addColorStop(0.45, 'rgba(56, 189, 248, 0.45)');
  g.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function parsePose(str) {
  if (!str) return null;
  const n = str.split(',').map((v) => parseFloat(v.trim()));
  if (n.length < 7 || n.some(Number.isNaN)) return null;
  return { x: n[0], y: n[1], z: n[2], rx: n[3], ry: n[4], rz: n[5], s: n[6] };
}

export function initScene() {
  const canvas = document.getElementById('gl');
  const stage = document.querySelector('.hero-stage');
  const hitbox = document.querySelector('.gl-hitbox');
  const isMobile = window.innerWidth <= 900;

  if (!canvas || !webglAvailable()) {
    stage?.classList.add('no-webgl');
    stage?.classList.remove('is-loading');
    return null;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: isMobile ? 'low-power' : 'high-performance',
    });
  } catch {
    stage?.classList.add('no-webgl');
    stage?.classList.remove('is-loading');
    return null;
  }

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.15, 7.6);

  if (!isMobile) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
  } else {
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
  }

  // Key, fill, and cool rim lighting
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const cyanRim = new THREE.DirectionalLight(0x38bdf8, 1.85);
  cyanRim.position.set(-5, -1, 3);
  scene.add(cyanRim);

  const warmFill = new THREE.PointLight(0xf59e0b, 0.65, 12);
  warmFill.position.set(3.2, -2.2, 2.5);
  scene.add(warmFill);

  // Root group driven by scroll keyframes & drag inertia
  const rig = new THREE.Group();
  scene.add(rig);

  const unit = new THREE.Group();
  rig.add(unit);

  // Materials
  const shellMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f7fb,
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.28,
    metalness: 0.82,
  });

  const darkRecessMat = new THREE.MeshStandardMaterial({
    color: 0x0b121e,
    roughness: 0.65,
    metalness: 0.2,
  });

  const glowBarMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.35,
    roughness: 0.2,
  });

  // Main AC Chassis
  const chassis = new THREE.Mesh(new RoundedBoxGeometry(3.45, 0.96, 0.78, 6, 0.14), shellMat);
  unit.add(chassis);

  // Front sculpted curved panel
  const frontPanel = new THREE.Mesh(new RoundedBoxGeometry(3.46, 0.68, 0.12, 5, 0.06), shellMat);
  frontPanel.position.set(0, 0.11, 0.37);
  frontPanel.rotation.x = -0.05;
  unit.add(frontPanel);

  // Metallic accent line across front
  const trimStrip = new THREE.Mesh(new RoundedBoxGeometry(3.48, 0.038, 0.06, 3, 0.015), trimMat);
  trimStrip.position.set(0, -0.18, 0.42);
  unit.add(trimStrip);

  // Subtle LED indicator bar
  const ledBar = new THREE.Mesh(new RoundedBoxGeometry(0.65, 0.018, 0.03, 2, 0.008), glowBarMat);
  ledBar.position.set(-1.15, -0.18, 0.44);
  unit.add(ledBar);

  // Digital temperature display screen (front-right)
  let coolingActive = true;
  let dispTex = createDisplayTexture(21, coolingActive);
  const dispMat = new THREE.MeshBasicMaterial({ map: dispTex });
  const dispMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.28), dispMat);
  dispMesh.position.set(1.12, 0.06, 0.436);
  dispMesh.rotation.x = -0.05;
  unit.add(dispMesh);

  // Top intake vents
  for (let i = -7; i <= 7; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 0.36), darkRecessMat);
    slat.position.set(i * 0.2, 0.48, -0.04);
    unit.add(slat);
  }

  // Bottom airflow outlet cavity
  const cavity = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.19, 0.28), darkRecessMat);
  cavity.position.set(0, -0.35, 0.28);
  unit.add(cavity);

  // Internal cross-flow blower cylinder
  const turbineGroup = new THREE.Group();
  turbineGroup.position.set(0, -0.34, 0.25);
  const turbineCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 2.86, 16),
    trimMat
  );
  turbineCore.rotation.z = Math.PI / 2;
  turbineGroup.add(turbineCore);

  for (let b = 0; b < 6; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.015, 0.11), darkRecessMat);
    blade.rotation.x = (b / 6) * Math.PI;
    turbineGroup.add(blade);
  }
  unit.add(turbineGroup);

  // Articulated bottom louver (opens/closes on click)
  const louverPivot = new THREE.Group();
  louverPivot.position.set(0, -0.43, 0.38);
  const louverBlade = new THREE.Mesh(new RoundedBoxGeometry(2.98, 0.045, 0.18, 3, 0.018), shellMat);
  louverBlade.position.set(0, 0.02, -0.07);
  louverPivot.add(louverBlade);
  unit.add(louverPivot);

  // Airflow cool mist particles
  const maxParticles = 96;
  let activeParticleCount = isMobile ? 36 : maxParticles;
  const pPositions = new Float32Array(maxParticles * 3);
  const pVelocities = [];

  function resetParticle(i, burst = false) {
    pPositions[i * 3] = (Math.random() - 0.5) * 2.7;
    pPositions[i * 3 + 1] = -0.42 - Math.random() * 0.12;
    pPositions[i * 3 + 2] = 0.36 + Math.random() * 0.12;
    pVelocities[i] = {
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(0.55 + Math.random() * 0.75) * (burst ? 1.8 : 1),
      vz: (0.45 + Math.random() * 0.55) * (burst ? 1.6 : 1),
      life: Math.random(),
    };
  }

  for (let i = 0; i < maxParticles; i++) {
    resetParticle(i);
    // Spread initial particles along stream
    pPositions[i * 3 + 1] -= pVelocities[i].life * 1.1;
    pPositions[i * 3 + 2] += pVelocities[i].life * 0.85;
  }

  const pGeom = new THREE.BufferGeometry();
  pGeom.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  pGeom.setDrawRange(0, activeParticleCount);
  const pMat = new THREE.PointsMaterial({
    size: 0.14,
    map: createParticleTexture(),
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(pGeom, pMat);
  unit.add(particles);

  // Collect section poses
  const sections = [...document.querySelectorAll('[data-kb]')];
  const defaultPose = { x: 1.9, y: 0.48, z: 0, rx: 0.16, ry: -0.44, rz: -0.04, s: 0.88 };
  const cur = { ...defaultPose };
  let target = { ...defaultPose };

  function updateTargetPose() {
    if (!sections.length) {
      target = { ...defaultPose };
      return;
    }
    const isMobile = window.innerWidth <= 900;
    const midY = window.innerHeight * 0.45;
    let bestSec = sections[0];
    let bestDist = Infinity;

    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= midY && r.bottom >= midY) {
        bestSec = sec;
        bestDist = -1;
        break;
      }
      const center = r.top + r.height * 0.5;
      const dist = Math.abs(center - midY);
      if (dist < bestDist) {
        bestDist = dist;
        bestSec = sec;
      }
    }

    if (isMobile && bestSec.id !== 'inicio') {
      rig.visible = false;
      return;
    }

    const wasHidden = !rig.visible;
    const raw = (isMobile && bestSec.dataset.kbm) ? bestSec.dataset.kbm : bestSec.dataset.kb;
    target = parsePose(raw) || defaultPose;
    if (isMobile && wasHidden) Object.assign(cur, target);
    rig.visible = true;
  }

  // Pointer drag + click interaction
  let dragging = false;
  let touchDragCandidate = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let rotOffsetY = 0;
  let rotOffsetX = 0;
  let velY = 0;
  let velX = 0;

  if (hitbox) {
    hitbox.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' && e.button !== 0) return;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      if (e.pointerType === 'touch') {
        touchDragCandidate = true;
        return;
      }
      dragging = true;
      hitbox.setPointerCapture?.(e.pointerId);
    });

    window.addEventListener('pointermove', (e) => {
      if (touchDragCandidate) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
          touchDragCandidate = false;
          return;
        }
        if (Math.abs(dx) < 8) return;
        dragging = true;
        touchDragCandidate = false;
        hitbox.setPointerCapture?.(e.pointerId);
      }
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.005;
      rotOffsetY += velY;
      rotOffsetX = THREE.MathUtils.clamp(rotOffsetX + velX, -0.5, 0.5);
    });

    const endDrag = () => {
      dragging = false;
      touchDragCandidate = false;
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  }

  // Resize handling
  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    updateTargetPose();
  }
  window.addEventListener('resize', onResize);

  // Animation loop & FPS safeguard
  let animateEnabled = !document.documentElement.classList.contains('motion-off');
  let rafId = 0;
  let lastTime = performance.now();
  let louverAngle = 0.62;
  let frameCount = 0;
  let frameAcc = 0;
  let degraded = false;

  function renderFrame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    // FPS monitor
    if (!degraded && animateEnabled) {
      frameCount++;
      frameAcc += dt;
      if (frameCount >= 120) {
        const avgFps = frameCount / Math.max(frameAcc, 0.001);
        if (avgFps < 35) {
          degraded = true;
          renderer.setPixelRatio(1);
          activeParticleCount = 40;
          pGeom.setDrawRange(0, activeParticleCount);
        }
        frameCount = 0;
        frameAcc = 0;
      }
    }

    updateTargetPose();

    const dampSpeed = animateEnabled ? 4.8 : 100;
    cur.x = THREE.MathUtils.damp(cur.x, target.x, dampSpeed, dt);
    cur.y = THREE.MathUtils.damp(cur.y, target.y, dampSpeed, dt);
    cur.z = THREE.MathUtils.damp(cur.z, target.z, dampSpeed, dt);
    cur.rx = THREE.MathUtils.damp(cur.rx, target.rx, dampSpeed, dt);
    cur.ry = THREE.MathUtils.damp(cur.ry, target.ry, dampSpeed, dt);
    cur.rz = THREE.MathUtils.damp(cur.rz, target.rz, dampSpeed, dt);
    cur.s = THREE.MathUtils.damp(cur.s, target.s, dampSpeed, dt);

    if (!dragging) {
      rotOffsetY = THREE.MathUtils.damp(rotOffsetY + velY, 0, 2.2, dt);
      rotOffsetX = THREE.MathUtils.damp(rotOffsetX + velX, 0, 2.2, dt);
      velY *= 0.9;
      velX *= 0.9;
    }

    const floatY = animateEnabled ? Math.sin(now * 0.0016) * 0.05 : 0;
    rig.position.set(cur.x, cur.y + floatY, cur.z);
    rig.rotation.set(cur.rx + rotOffsetX, cur.ry + rotOffsetY, cur.rz);
    rig.scale.setScalar(cur.s);

    // Louver & turbine
    const targetLouver = coolingActive ? 0.65 : 0.02;
    louverAngle = THREE.MathUtils.damp(louverAngle, targetLouver, 6.5, dt);
    louverPivot.rotation.x = louverAngle;

    if (animateEnabled && coolingActive) {
      turbineGroup.rotation.x += dt * 7.5;
      pMat.opacity = THREE.MathUtils.damp(pMat.opacity, 0.72, 5, dt);
      const pos = pGeom.attributes.position.array;
      for (let i = 0; i < activeParticleCount; i++) {
        const v = pVelocities[i];
        pos[i * 3] += v.vx * dt;
        pos[i * 3 + 1] += v.vy * dt;
        pos[i * 3 + 2] += v.vz * dt;
        if (pos[i * 3 + 1] < -2.1) {
          resetParticle(i, false);
        }
      }
      pGeom.attributes.position.needsUpdate = true;
    } else {
      pMat.opacity = THREE.MathUtils.damp(pMat.opacity, coolingActive ? 0.35 : 0, 6, dt);
    }

    renderer.render(scene, camera);
    stage?.classList.remove('is-loading');

    if (animateEnabled) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function start() {
    cancelAnimationFrame(rafId);
    lastTime = performance.now();
    if (animateEnabled) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      renderFrame(lastTime);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else if (animateEnabled) {
      start();
    }
  });

  updateTargetPose();
  Object.assign(cur, target);
  start();

  return {
    setAnimate(enabled) {
      animateEnabled = enabled;
      start();
    },
  };
}


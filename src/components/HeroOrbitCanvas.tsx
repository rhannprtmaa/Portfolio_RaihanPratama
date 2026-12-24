import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ThemeMode } from '../context/ThemeContext';
import { PROFILE, type ProjectItem } from '../data/portfolioData';

interface HeroOrbitCanvasProps {
  projects: ProjectItem[];
  isPaused: boolean;
  theme: ThemeMode;
  onHoverProject: (project: ProjectItem | null) => void;
  onSelectProject: (project: ProjectItem) => void;
}

// Reusable math helpers allocated once outside render loop (Zero GC per frame)
const _worldCenter = new THREE.Vector3();
const _pointer = new THREE.Vector2();
const _tintColor = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function drawCardCanvasTexture(
  project: ProjectItem,
  loadedImg: HTMLImageElement | null,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const width = 512;
  const height = 340;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const isLightPlate =
    project.index === '03' ||
    project.index === '06' ||
    project.index === '08';

  const topH = Math.round(height * 0.65);

  // Base dark canvas
  ctx.fillStyle = '#0D0F0E';
  ctx.fillRect(0, 0, width, height);

  // Top visual area (photo or monochrome graphic specimen)
  if (loadedImg) {
    const imgRatio = loadedImg.width / loadedImg.height;
    const boxRatio = width / topH;
    let sx = 0;
    let sy = 0;
    let sw = loadedImg.width;
    let sh = loadedImg.height;

    if (imgRatio > boxRatio) {
      sw = loadedImg.height * boxRatio;
      sx = (loadedImg.width - sw) * 0.5;
    } else {
      sh = loadedImg.width / boxRatio;
      sy = (loadedImg.height - sh) * 0.5;
    }

    ctx.save();
    ctx.filter = 'grayscale(100%) contrast(108%)';
    ctx.drawImage(loadedImg, sx, sy, sw, sh, 0, 0, width, topH);
    ctx.restore();
  } else {
    // Crisp architectural Swiss typography plate fallback / graphic projects
    ctx.fillStyle = '#111413';
    ctx.fillRect(0, 0, width, topH);
    ctx.strokeStyle = '#2B322F';
    ctx.lineWidth = 1.5;
    for (let x = 85; x < width; x += 85) {
      ctx.beginPath();
      ctx.moveTo(x, 18);
      ctx.lineTo(x, topH - 18);
      ctx.stroke();
    }
    ctx.fillStyle = '#F4F6F5';
    ctx.font = '700 72px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(project.title.split(' ')[0].toUpperCase(), 28, 128);

    ctx.fillStyle = '#8A928F';
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText(`${project.index} / ${project.category.toUpperCase()}`, 28, 168);
  }

  // Subtle contrast scrim at bottom of artwork
  const scrim = ctx.createLinearGradient(0, topH - 90, 0, topH);
  scrim.addColorStop(0, 'rgba(5,6,6,0)');
  scrim.addColorStop(1, 'rgba(5,6,6,0.82)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, topH - 90, width, 90);

  // Project Title inside artwork bottom-left
  ctx.fillStyle = '#F4F6F5';
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(project.title, 22, topH - 18, width - 44);

  // Bottom 35%: Crisp brushed-silver editorial footer strip matching reference
  ctx.fillStyle = isLightPlate ? '#EFF2F0' : '#E4E8E6';
  ctx.fillRect(0, topH, width, height - topH);

  // Client & Year row
  ctx.fillStyle = '#0D100F';
  ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(project.client.toUpperCase(), 22, topH + 40, width - 120);

  ctx.fillStyle = '#565E5B';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(project.year, width - 22, topH + 40);
  ctx.textAlign = 'left';

  // Miniature Swiss layout lines + index
  ctx.fillStyle = '#1E2321';
  ctx.fillRect(22, topH + 64, 240, 5);
  ctx.fillStyle = '#6A726F';
  ctx.fillRect(22, topH + 78, 168, 4);

  ctx.fillStyle = '#3C4441';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(project.index, width - 22, topH + 84);
  ctx.textAlign = 'left';

  // Outer crisp hairline frame
  ctx.strokeStyle = isLightPlate ? 'rgba(220,226,223,0.9)' : 'rgba(84,94,90,0.85)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, width - 4, height - 4);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

function drawMaskedPortraitTexture(
  img: HTMLImageElement,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const width = 900;
  const height = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Soft-feathered mask canvas matching the exact head/shoulder silhouette
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = width;
  maskCanvas.height = height;
  const mctx = maskCanvas.getContext('2d')!;

  mctx.save();
  mctx.scale(width / 300, height / 400);
  mctx.filter = 'blur(2.6px)';
  mctx.fillStyle = '#ffffff';
  mctx.beginPath();
  mctx.moveTo(150, 32);
  mctx.bezierCurveTo(174, 32, 192, 52, 197, 86);
  mctx.bezierCurveTo(199, 102, 198, 110, 203, 118);
  mctx.bezierCurveTo(206, 126, 204, 142, 198, 148);
  mctx.bezierCurveTo(194, 160, 190, 169, 192, 177);
  mctx.bezierCurveTo(218, 186, 258, 198, 270, 224);
  mctx.bezierCurveTo(279, 252, 282, 315, 280, 412);
  mctx.lineTo(18, 412);
  mctx.bezierCurveTo(17, 315, 22, 252, 33, 222);
  mctx.bezierCurveTo(46, 196, 86, 184, 112, 175);
  mctx.bezierCurveTo(113, 166, 108, 158, 104, 147);
  mctx.bezierCurveTo(98, 141, 97, 125, 100, 117);
  mctx.bezierCurveTo(104, 110, 103, 100, 106, 85);
  mctx.bezierCurveTo(111, 52, 127, 32, 150, 32);
  mctx.closePath();
  mctx.fill();
  mctx.restore();

  // Draw portrait with slight contrast polish
  ctx.save();
  ctx.filter = 'contrast(106%) brightness(98%)';
  ctx.drawImage(img, 0, 0, width, height);
  ctx.restore();

  // Apply soft-feathered alpha mask
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(maskCanvas, 0, 0);
  ctx.globalCompositeOperation = 'source-over';

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

export function HeroOrbitCanvas({
  projects,
  isPaused,
  theme,
  onHoverProject,
  onSelectProject,
}: HeroOrbitCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(isPaused);
  const themeRef = useRef<ThemeMode>(theme);
  const onHoverRef = useRef(onHoverProject);
  const onSelectRef = useRef(onSelectProject);
  const projectsRef = useRef(projects);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    onHoverRef.current = onHoverProject;
  }, [onHoverProject]);

  useEffect(() => {
    onSelectRef.current = onSelectProject;
  }, [onSelectProject]);

  useEffect(() => {
    projectsRef.current = projects;
  }, [projects]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();
    const initW = container.clientWidth || 640;
    const initH = container.clientHeight || 640;

    const camera = new THREE.PerspectiveCamera(34, initW / initH, 0.1, 100);
    camera.position.set(0, 0.08, 8.6);
    camera.lookAt(0, -0.06, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Central Portrait Plane (drawn at renderOrder 20: in front of back-arc, behind front-arc)
    const portraitGeo = new THREE.PlaneGeometry(3.75, 5.0);
    const portraitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthTest: false,
      depthWrite: false,
    });
    const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
    portraitMesh.position.set(0, -0.18, 0);
    portraitMesh.renderOrder = 20;
    scene.add(portraitMesh);

    // Load portrait image and build soft-feathered alpha texture
    const texturesToDispose: THREE.Texture[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [portraitGeo];
    const materialsToDispose: THREE.Material[] = [portraitMat];

    let disposed = false;
    const portraitImg = new Image();
    portraitImg.crossOrigin = 'anonymous';
    portraitImg.onload = () => {
      if (disposed) return;
      const pTex = drawMaskedPortraitTexture(portraitImg, maxAnisotropy);
      texturesToDispose.push(pTex);
      portraitMat.map = pTex;
      portraitMat.opacity = 1;
      portraitMat.needsUpdate = true;
    };
    portraitImg.src = PROFILE.portraitImage;

    // 3D Tilted Cylindrical Orbit Ring Group
    const ringTiltGroup = new THREE.Group();
    ringTiltGroup.position.set(0, -0.58, 0);
    ringTiltGroup.rotation.z = -0.24; // Left side higher, right side sloping downward
    ringTiltGroup.rotation.x = 0.27;  // Back arc lifted higher behind shoulders
    scene.add(ringTiltGroup);

    const spinGroup = new THREE.Group();
    ringTiltGroup.add(spinGroup);

    // 8 genuinely curved cylindrical arc meshes (generous ~16.5 deg spacing gap between cards!)
    const CARD_COUNT = 8;
    const RADIUS = 2.15;
    const CARD_HEIGHT = 0.88;
    const ARC_LEN = 0.50; // ~28.6 deg of 45 deg slot -> luxurious curved breathing gap!

    const sharedArcGeo = new THREE.CylinderGeometry(
      RADIUS,
      RADIUS,
      CARD_HEIGHT,
      24,
      1,
      true,
      -ARC_LEN / 2,
      ARC_LEN
    );
    geometriesToDispose.push(sharedArcGeo);

    interface CardEntry {
      mesh: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshBasicMaterial>;
      project: ProjectItem;
      baseAngle: number;
      currentScale: number;
      isFront: boolean;
    }

    const activeProjects = projectsRef.current;
    const cardEntries: CardEntry[] = [];
    const raycastTargets: THREE.Object3D[] = [];

    for (let i = 0; i < CARD_COUNT; i++) {
      const project = activeProjects[i % activeProjects.length];
      const baseAngle = (i / CARD_COUNT) * Math.PI * 2;

      const initialTex = drawCardCanvasTexture(project, null, maxAnisotropy);
      texturesToDispose.push(initialTex);

      const mat = new THREE.MeshBasicMaterial({
        map: initialTex,
        transparent: true,
        side: THREE.DoubleSide,
        depthTest: false,
        depthWrite: false,
      });
      materialsToDispose.push(mat);

      const mesh = new THREE.Mesh(sharedArcGeo, mat);
      mesh.rotation.y = baseAngle;
      mesh.layers.set(0);
      mesh.layers.enable(1); // Dedicated raycasting layer
      mesh.userData = { cardIndex: i, project };
      spinGroup.add(mesh);

      const entry: CardEntry = {
        mesh,
        project,
        baseAngle,
        currentScale: 1,
        isFront: true,
      };
      cardEntries.push(entry);
      raycastTargets.push(mesh);

      // Async load crisp photographic artwork into the canvas texture
      if (project.image) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (disposed) return;
          const richTex = drawCardCanvasTexture(project, img, maxAnisotropy);
          texturesToDispose.push(richTex);
          const oldMap = mat.map;
          mat.map = richTex;
          mat.needsUpdate = true;
          if (oldMap) {
            oldMap.dispose();
          }
        };
        img.src = project.image;
      }
    }

    // Raycaster strictly scoped to layer 1
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let spinAngle = 0.28;
    let spinVelocity = 0.18;
    let dragImpulse = 0;
    let isPointerDown = false;
    let activePointerId: number | null = null;
    let gestureAxis: 'idle' | 'horizontal' | 'vertical' = 'idle';
    let didDrag = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartAngle = 0;
    let ringBaseY = -0.58;
    let hoveredIndex: number | null = null;
    let lastRaycastTime = 0;

    const updatePointerNdc = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pickFrontCard = (): number | null => {
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(raycastTargets, false);
      for (let h = 0; h < hits.length; h++) {
        const idx = hits[h].object.userData?.cardIndex as number | undefined;
        if (idx !== undefined && cardEntries[idx]?.isFront) {
          return idx;
        }
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      isPointerDown = true;
      activePointerId = e.pointerId;
      gestureAxis = e.pointerType === 'touch' ? 'idle' : 'horizontal';
      didDrag = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartAngle = spinAngle;
      dragImpulse = 0;
      if (e.pointerType === 'mouse') {
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isPointerDown && e.pointerId === activePointerId) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;

        // Axis lock for touch devices: let vertical page scroll win when swiping vertically
        if (gestureAxis === 'idle') {
          if (Math.abs(dx) > 7 || Math.abs(dy) > 7) {
            if (Math.abs(dx) >= Math.abs(dy) * 0.9) {
              gestureAxis = 'horizontal';
              didDrag = true;
              dragStartX = e.clientX;
              dragStartAngle = spinAngle;
            } else {
              gestureAxis = 'vertical';
              didDrag = true;
              return;
            }
          } else {
            return;
          }
        }

        if (gestureAxis === 'vertical') return;

        const moveDx = e.clientX - dragStartX;
        if (Math.abs(moveDx) > 5) didDrag = true;
        // Slightly higher angular responsiveness on narrow touch viewports
        const sensitivity = e.pointerType === 'touch' ? 0.0072 : 0.0052;
        const nextAngle = dragStartAngle + moveDx * sensitivity;
        dragImpulse = THREE.MathUtils.clamp((nextAngle - spinAngle) * 14, -4.5, 4.5);
        spinAngle = nextAngle;
        return;
      }

      if (e.pointerType === 'touch') return;

      const now = performance.now();
      if (now - lastRaycastTime < 28) return;
      lastRaycastTime = now;

      updatePointerNdc(e);
      const hitIdx = pickFrontCard();
      if (hitIdx !== hoveredIndex) {
        hoveredIndex = hitIdx;
        if (hitIdx !== null) {
          renderer.domElement.style.cursor = 'pointer';
          onHoverRef.current(cardEntries[hitIdx].project);
        } else {
          renderer.domElement.style.cursor = 'grab';
          onHoverRef.current(null);
        }
      }
    };

    const finishPointer = (e: PointerEvent, allowTapSelect: boolean) => {
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      const wasDown = isPointerDown;
      isPointerDown = false;
      activePointerId = null;
      gestureAxis = 'idle';

      if (allowTapSelect && !didDrag && wasDown) {
        updatePointerNdc(e);
        const hitIdx = pickFrontCard();
        if (hitIdx !== null) {
          onSelectRef.current(cardEntries[hitIdx].project);
        }
      }
      renderer.domElement.style.cursor = hoveredIndex !== null ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => finishPointer(e, true);
    const onPointerCancel = (e: PointerEvent) => finishPointer(e, false);

    const onPointerLeave = () => {
      if (hoveredIndex !== null) {
        hoveredIndex = null;
        onHoverRef.current(null);
      }
      if (!isPointerDown) {
        renderer.domElement.style.cursor = 'grab';
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    // ResizeObserver for mathematically framed mobile, tablet, and desktop views
    const updateSize = () => {
      const w = Math.max(container.clientWidth || 360, 260);
      const h = Math.max(container.clientHeight || 420, 320);
      const aspect = w / h;
      camera.aspect = aspect;

      // Guarantee full horizontal clearance of the curved cylindrical ring (radius 2.15 + arc flare)
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const halfSpanX = 2.48;
      const minZForWidth = halfSpanX / (Math.tan(vFovRad / 2) * aspect);
      const baseZ = w < 420 ? 9.6 : w < 640 ? 9.0 : 8.55;
      camera.position.z = Math.max(baseZ, minZForWidth);

      // Keep portrait & ring balanced vertically across portrait mobile vs tall desktop containers
      ringBaseY = w < 640 ? -0.46 : -0.58;
      portraitMesh.position.y = w < 640 ? -0.06 : -0.18;
      camera.lookAt(0, w < 640 ? -0.02 : -0.06, 0);

      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);
    updateSize();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Frame pacing with Software-WebGL fence guard per threejs/SKILL.md
    let frameId = 0;
    let lastTime = performance.now();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isActivelySpinningByDrag =
        isPointerDown && gestureAxis === 'horizontal';

      const targetVelocity =
        prefersReducedMotion || pausedRef.current || isActivelySpinningByDrag
          ? 0
          : hoveredIndex !== null
            ? 0.025
            : 0.18;

      if (!isActivelySpinningByDrag) {
        dragImpulse *= Math.pow(0.08, dt);
        spinVelocity = THREE.MathUtils.damp(spinVelocity, targetVelocity, 4.5, dt);
        spinAngle += (spinVelocity + dragImpulse) * dt;
      }

      spinGroup.rotation.y = spinAngle;
      // Subtle organic breathing motion on the tilted orbital plane
      ringTiltGroup.position.y = ringBaseY + Math.sin(now * 0.0009) * 0.04;
      ringTiltGroup.updateMatrixWorld(true);

      // Update per-card renderOrder, atmospheric depth shading, and hover spring scale
      for (let i = 0; i < cardEntries.length; i++) {
        const entry = cardEntries[i];
        const { mesh } = entry;

        // Compute card center in world space along cylinder radius +Z
        _worldCenter.set(0, 0, RADIUS).applyMatrix4(mesh.matrixWorld);
        const zWorld = _worldCenter.z;
        const isFront = zWorld >= 0;
        entry.isFront = isFront;

        // Smooth depth factor [0..1]
        const depthNorm = THREE.MathUtils.clamp((zWorld + RADIUS) / (RADIUS * 2), 0, 1);
        const easedDepth = Math.pow(depthNorm, 1.35);

        // Strictly split renderOrder around portraitMesh (renderOrder = 20)
        mesh.renderOrder = isFront
          ? 26 + Math.round(depthNorm * 20)
          : 2 + Math.round(depthNorm * 14);

        // Smooth hover scale emphasis via exponential damping
        const targetScale = hoveredIndex === i && isFront ? 1.075 : 1.0;
        entry.currentScale = THREE.MathUtils.damp(entry.currentScale, targetScale, 8, dt);
        mesh.scale.setScalar(entry.currentScale);

        // Smooth atmospheric dimming behind the person's shoulders (calibrated for both Dark & Light studio polarity)
        const isLightTheme = themeRef.current === 'light';
        const brightness = isFront
          ? (isLightTheme ? 0.88 : 0.8) + easedDepth * 0.2 + (hoveredIndex === i ? 0.08 : 0)
          : (isLightTheme ? 0.52 : 0.28) + easedDepth * 0.34;
        const opacity = isFront
          ? (isLightTheme ? 0.92 : 0.84) + easedDepth * 0.08
          : (isLightTheme ? 0.22 : 0.14) + easedDepth * 0.42;

        _tintColor.setRGB(
          Math.min(1, brightness),
          Math.min(1, brightness),
          Math.min(1, brightness)
        );
        mesh.material.color.copy(_tintColor);
        mesh.material.opacity = opacity;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);

      texturesToDispose.forEach((t) => t.dispose());
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full touch-pan-y" />;
}

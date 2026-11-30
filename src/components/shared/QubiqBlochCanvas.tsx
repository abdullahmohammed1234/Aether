import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface QubiqBlochCanvasProps {
  thetaDeg: number;
  phiDeg: number;
  reducedMotion?: boolean;
  onWebglError?: () => void;
}

export function QubiqBlochCanvas({
  thetaDeg,
  phiDeg,
  reducedMotion = false,
  onWebglError,
}: QubiqBlochCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetAnglesRef = useRef({
    theta: (thetaDeg * Math.PI) / 180,
    phi: (phiDeg * Math.PI) / 180,
  });
  const triggerReducedRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetAnglesRef.current = {
      theta: (thetaDeg * Math.PI) / 180,
      phi: (phiDeg * Math.PI) / 180,
    };
    if (reducedMotion) {
      triggerReducedRenderRef.current?.();
    }
  }, [thetaDeg, phiDeg, reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let initFrame1 = 0;
    let initFrame2 = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let rafId = 0;
    let isVisible = true;
    let cleanupHandlers: (() => void) | null = null;

    initFrame1 = window.requestAnimationFrame(() => {
      if (disposed) return;

      let localRenderer: THREE.WebGLRenderer;
      try {
        localRenderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'low-power',
        });
      } catch {
        onWebglError?.();
        return;
      }
      renderer = localRenderer;

      const width = container.clientWidth || 460;
      const height = container.clientHeight || 360;
      localRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2));
      localRenderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(localRenderer.domElement);

      const localScene = new THREE.Scene();
      const localCamera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      localCamera.position.set(2.5, 1.85, 3.25);
      localCamera.lookAt(0, 0, 0);
      scene = localScene;
      camera = localCamera;

      initFrame2 = window.requestAnimationFrame(() => {
        if (disposed || !renderer || !scene || !camera) return;

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        const sphereGeo = new THREE.SphereGeometry(1.18, 20, 14);
        const sphereMat = new THREE.MeshBasicMaterial({
          color: 0x162033,
          transparent: true,
          opacity: 0.28,
          depthWrite: false,
        });
        rootGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

        const ringGeo = new THREE.RingGeometry(1.178, 1.192, 48);
        const eqMat = new THREE.MeshBasicMaterial({
          color: 0x648bff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.6,
        });
        const eqRing = new THREE.Mesh(ringGeo, eqMat);
        eqRing.rotation.x = Math.PI / 2;
        rootGroup.add(eqRing);

        const merMat = new THREE.MeshBasicMaterial({
          color: 0xb7c0d0,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.22,
        });
        rootGroup.add(new THREE.Mesh(ringGeo, merMat));

        const mer2 = new THREE.Mesh(ringGeo, merMat);
        mer2.rotation.y = Math.PI / 2;
        rootGroup.add(mer2);

        const latGeo = new THREE.RingGeometry(0.83, 0.84, 40);
        const latMat = new THREE.MeshBasicMaterial({
          color: 0x75d8e9,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.14,
        });
        const latNorth = new THREE.Mesh(latGeo, latMat);
        latNorth.rotation.x = Math.PI / 2;
        latNorth.position.y = 0.84;
        rootGroup.add(latNorth);

        const latSouth = new THREE.Mesh(latGeo, latMat);
        latSouth.rotation.x = Math.PI / 2;
        latSouth.position.y = -0.84;
        rootGroup.add(latSouth);

        const axisGeos: THREE.BufferGeometry[] = [];
        const axisMats: THREE.LineBasicMaterial[] = [];
        const makeAxis = (from: THREE.Vector3, to: THREE.Vector3, hex: number) => {
          const geo = new THREE.BufferGeometry().setFromPoints([from, to]);
          const mat = new THREE.LineBasicMaterial({ color: hex, transparent: true, opacity: 0.55 });
          axisGeos.push(geo);
          axisMats.push(mat);
          return new THREE.Line(geo, mat);
        };
        rootGroup.add(makeAxis(new THREE.Vector3(0, -1.45, 0), new THREE.Vector3(0, 1.45, 0), 0x75d8e9));
        rootGroup.add(makeAxis(new THREE.Vector3(-1.45, 0, 0), new THREE.Vector3(1.45, 0, 0), 0x648bff));
        rootGroup.add(makeAxis(new THREE.Vector3(0, 0, -1.45), new THREE.Vector3(0, 0, 1.45), 0x9575e8));

        const vectorPoints = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1.18, 0)];
        const vectorGeo = new THREE.BufferGeometry().setFromPoints(vectorPoints);
        const vectorMat = new THREE.LineBasicMaterial({ color: 0x75d8e9 });
        rootGroup.add(new THREE.Line(vectorGeo, vectorMat));

        const tipGeo = new THREE.SphereGeometry(0.068, 12, 12);
        const tipMat = new THREE.MeshBasicMaterial({ color: 0xf0f2f5 });
        const tipMesh = new THREE.Mesh(tipGeo, tipMat);
        rootGroup.add(tipMesh);

        const haloGeo = new THREE.SphereGeometry(0.115, 12, 12);
        const haloMat = new THREE.MeshBasicMaterial({
          color: 0x75d8e9,
          transparent: true,
          opacity: 0.35,
        });
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);
        rootGroup.add(haloMesh);

        let currentTheta = targetAnglesRef.current.theta;
        let currentPhi = targetAnglesRef.current.phi;
        let pointerX = 0;
        let pointerY = 0;

        const onPointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
          pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
        };
        container.addEventListener('pointermove', onPointerMove, { passive: true });

        const resizeObserver = new ResizeObserver(() => {
          if (disposed || !container || !renderer || !camera || !scene) return;
          const w = container.clientWidth || 460;
          const h = container.clientHeight || 360;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          if (reducedMotion) {
            renderer.render(scene, camera);
          }
        });
        resizeObserver.observe(container);

        const updateVector = (th: number, ph: number) => {
          const r = 1.18;
          const bx = r * Math.sin(th) * Math.cos(ph);
          const by = r * Math.sin(th) * Math.sin(ph);
          const bz = r * Math.cos(th);
          const tipPos = new THREE.Vector3(by, bz, bx);

          const posAttr = vectorGeo.attributes.position as THREE.BufferAttribute;
          posAttr.setXYZ(1, tipPos.x, tipPos.y, tipPos.z);
          posAttr.needsUpdate = true;
          tipMesh.position.copy(tipPos);
          haloMesh.position.copy(tipPos);
        };

        const clock = new THREE.Clock();

        const startLoop = () => {
          if (disposed || reducedMotion || rafId !== 0) return;
          clock.getDelta();
          rafId = window.requestAnimationFrame(animate);
        };

        const stopLoop = () => {
          if (rafId !== 0) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        };

        const animate = () => {
          rafId = 0;
          if (disposed || !isVisible || document.hidden || !renderer || !scene || !camera) return;
          const dt = Math.min(clock.getDelta(), 0.05);
          currentTheta = THREE.MathUtils.damp(currentTheta, targetAnglesRef.current.theta, 6, dt);
          currentPhi = THREE.MathUtils.damp(currentPhi, targetAnglesRef.current.phi, 6, dt);
          updateVector(currentTheta, currentPhi);

          rootGroup.rotation.y += dt * 0.16;
          rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, pointerY * 0.55, 4, dt);
          rootGroup.rotation.z = THREE.MathUtils.damp(rootGroup.rotation.z, -pointerX * 0.25, 4, dt);

          renderer.render(scene, camera);
          startLoop();
        };

        triggerReducedRenderRef.current = () => {
          if (disposed || !renderer || !scene || !camera) return;
          updateVector(targetAnglesRef.current.theta, targetAnglesRef.current.phi);
          renderer.render(scene, camera);
        };

        const intersectionObserver = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
            if (isVisible && !document.hidden) {
              if (reducedMotion) {
                triggerReducedRenderRef.current?.();
              } else {
                startLoop();
              }
            } else {
              stopLoop();
            }
          },
          { threshold: 0.05 }
        );
        intersectionObserver.observe(container);

        const onVisibilityChange = () => {
          if (document.hidden) {
            stopLoop();
          } else if (isVisible && !reducedMotion) {
            startLoop();
          }
        };
        document.addEventListener('visibilitychange', onVisibilityChange);

        if (reducedMotion) {
          updateVector(targetAnglesRef.current.theta, targetAnglesRef.current.phi);
          renderer.render(scene, camera);
        } else {
          startLoop();
        }

        cleanupHandlers = () => {
          stopLoop();
          intersectionObserver.disconnect();
          resizeObserver.disconnect();
          document.removeEventListener('visibilitychange', onVisibilityChange);
          container.removeEventListener('pointermove', onPointerMove);
          sphereGeo.dispose();
          sphereMat.dispose();
          ringGeo.dispose();
          eqMat.dispose();
          merMat.dispose();
          latGeo.dispose();
          latMat.dispose();
          axisGeos.forEach((g) => g.dispose());
          axisMats.forEach((m) => m.dispose());
          vectorGeo.dispose();
          vectorMat.dispose();
          tipGeo.dispose();
          tipMat.dispose();
          haloGeo.dispose();
          haloMat.dispose();
        };
      });
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(initFrame1);
      window.cancelAnimationFrame(initFrame2);
      triggerReducedRenderRef.current = null;
      cleanupHandlers?.();
      renderer?.dispose();
      container.innerHTML = '';
    };
  }, [reducedMotion, onWebglError]);

  return (
    <div
      ref={containerRef}
      role="img"
      className="h-[340px] w-full sm:h-[400px]"
      aria-label="Interactive Three.js 3D Bloch sphere canvas"
    />
  );
}

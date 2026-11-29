import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D Hero Brand Object & Ambient Particle Field in Three.js.
 * Represents NUBARMIJ's unified system core: precision geometric icosahedron,
 * orbital architecture rings, floating pixel cubes, and subtle Royal Blue light.
 */
interface Hero3DSceneProps {
  isRtl?: boolean;
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({ isRtl = false }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rtlRef = useRef(isRtl);

  useEffect(() => {
    rtlRef.current = isRtl;
  }, [isRtl]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 8.2 : 6.8);

    // Lighting
    scene.add(new THREE.AmbientLight(0xdce3ef, 0.55));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const royalLight = new THREE.PointLight(0x246bce, 9, 18);
    royalLight.position.set(1.8, 0.8, 3.2);
    scene.add(royalLight);

    // Central 3D Architectural Brand Object (positioned opposite text direction on desktop)
    const objectGroup = new THREE.Group();
    objectGroup.position.set(isMobile ? 0 : rtlRef.current ? -2.15 : 2.15, isMobile ? 0.9 : 0.05, 0);
    scene.add(objectGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x101a2d,
      metalness: 0.88,
      roughness: 0.2,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    objectGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.24, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x246bce,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    objectGroup.add(wireMesh);

    // Inner luminous core
    const innerCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshStandardMaterial({
        color: 0x246bce,
        emissive: 0x246bce,
        emissiveIntensity: 1.8,
        roughness: 0.15,
      }),
    );
    objectGroup.add(innerCore);

    // Dual precision orbital rings
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xdce3ef,
      metalness: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0.5,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.014, 12, 72), ringMat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.4;
    objectGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.01, 12, 72),
      new THREE.MeshBasicMaterial({ color: 0x246bce, transparent: true, opacity: 0.45 }),
    );
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -0.35;
    objectGroup.add(ring2);

    // Floating signature square pixels orbiting the object
    const pixelGroup = new THREE.Group();
    const pixelCubes: { mesh: THREE.Mesh; speed: number; radius: number; offset: number; yAmp: number }[] = [];
    const cubeGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    const cubeCount = isMobile ? 10 : 20;

    for (let i = 0; i < cubeCount; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0xdce3ef : 0x246bce,
        emissive: i % 3 === 0 ? 0x101a2d : 0x246bce,
        emissiveIntensity: i % 3 === 0 ? 0.3 : 1.1,
        metalness: 0.6,
        roughness: 0.25,
      });
      const cube = new THREE.Mesh(cubeGeo, mat);
      pixelGroup.add(cube);
      pixelCubes.push({
        mesh: cube,
        speed: 0.28 + Math.random() * 0.38,
        radius: 1.65 + Math.random() * 1.1,
        offset: (i / cubeCount) * Math.PI * 2,
        yAmp: 0.35 + Math.random() * 0.65,
      });
    }
    objectGroup.add(pixelGroup);

    // Subtle atmospheric particle field
    const particleCount = isMobile ? 160 : 420;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xdce3ef,
      size: 0.032,
      transparent: true,
      opacity: 0.42,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        const targetObjX = window.innerWidth < 768 ? 0 : rtlRef.current ? -2.15 : 2.15;
        objectGroup.position.x = THREE.MathUtils.lerp(objectGroup.position.x, targetObjX, 0.08);
        coreMesh.rotation.y = t * 0.22 + pointer.x * 0.35;
        coreMesh.rotation.x = t * 0.12 + pointer.y * 0.22;
        wireMesh.rotation.copy(coreMesh.rotation);
        innerCore.rotation.y = -t * 0.55;
        ring1.rotation.z = t * 0.18;
        ring2.rotation.z = -t * 0.14;
        particles.rotation.y = t * 0.025 + pointer.x * 0.04;

        for (const c of pixelCubes) {
          const angle = t * c.speed + c.offset;
          c.mesh.position.set(
            Math.cos(angle) * c.radius,
            Math.sin(angle * 1.3) * c.yAmp,
            Math.sin(angle) * c.radius,
          );
          c.mesh.rotation.x = t * 0.9;
          c.mesh.rotation.y = t * 0.7;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true" />;
};


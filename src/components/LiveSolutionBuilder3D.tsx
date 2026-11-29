import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SOLUTION_MODULES } from '../data/solutionModules';

interface LiveSolutionBuilder3DProps {
  selectedIds: string[];
}

/**
 * IDEA 02 — LIVE SOLUTION BUILDER (Three.js Real-Time 3D Ecosystem).
 * Each selected service dynamically adds a 3D orbital module connected by energy beams
 * to the central NUBARMIJ core.
 */
export const LiveSolutionBuilder3D: React.FC<LiveSolutionBuilder3DProps> = ({ selectedIds }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef<string[]>(selectedIds);

  useEffect(() => {
    selectedRef.current = selectedIds;
  }, [selectedIds]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 6.2);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xdce3ef, 0.7));
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(3, 5, 4);
    scene.add(key);
    const blueGlow = new THREE.PointLight(0x246bce, 8, 16);
    blueGlow.position.set(0, 0, 2);
    scene.add(blueGlow);

    const ecosystem = new THREE.Group();
    scene.add(ecosystem);

    // Central NUBARMIJ System Core
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.68, 1),
      new THREE.MeshStandardMaterial({
        color: 0x101a2d,
        metalness: 0.85,
        roughness: 0.2,
        emissive: 0x246bce,
        emissiveIntensity: 0.55,
      }),
    );
    ecosystem.add(core);

    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.015, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0x246bce, transparent: true, opacity: 0.45 }),
    );
    coreRing.rotation.x = Math.PI / 2;
    ecosystem.add(coreRing);

    // Pre-create module nodes and connection lines, toggle visibility smoothly
    const nodeMap = new Map<
      string,
      { group: THREE.Group; mesh: THREE.Mesh; line: THREE.Line; index: number }
    >();

    SOLUTION_MODULES.forEach((mod, idx) => {
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.46, 0.46),
        new THREE.MeshStandardMaterial({
          color: mod.colorHex,
          metalness: 0.7,
          roughness: 0.25,
          emissive: 0x246bce,
          emissiveIntensity: 0.45,
        }),
      );
      const wire = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.56, 0.56),
        new THREE.MeshBasicMaterial({ color: 0xdce3ef, wireframe: true, transparent: true, opacity: 0.25 }),
      );
      group.add(mesh, wire);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(1, 0, 0),
      ]);
      const lineMat = new THREE.LineBasicMaterial({ color: 0x246bce, transparent: true, opacity: 0.6 });
      const line = new THREE.Line(lineGeo, lineMat);

      ecosystem.add(group, line);
      nodeMap.set(mod.id, { group, mesh, line, index: idx });
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const activeIds = selectedRef.current;

      core.rotation.y = t * 0.4;
      core.rotation.x = Math.sin(t * 0.5) * 0.15;
      coreRing.rotation.z = t * 0.25;

      const total = SOLUTION_MODULES.length;
      SOLUTION_MODULES.forEach((mod, idx) => {
        const entry = nodeMap.get(mod.id);
        if (!entry) return;
        const isActive = activeIds.includes(mod.id);

        const targetScale = isActive ? 1 : 0.001;
        entry.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        entry.group.visible = entry.group.scale.x > 0.02;
        entry.line.visible = isActive;

        const angle = (idx / total) * Math.PI * 2 + t * 0.28;
        const radius = 2.05;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle * 2 + t) * 0.35;
        const pz = Math.sin(angle) * radius;

        entry.group.position.set(px, py, pz);
        entry.mesh.rotation.y = t * 0.8;
        entry.mesh.rotation.x = t * 0.5;

        const posAttr = entry.line.geometry.getAttribute('position') as THREE.BufferAttribute;
        posAttr.setXYZ(1, px, py, pz);
        posAttr.needsUpdate = true;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-[320px] md:h-[380px] w-full" />;
};

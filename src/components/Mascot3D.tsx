import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { MascotState } from '../types';

interface Mascot3DProps {
  state: MascotState;
  size?: number;
  className?: string;
  interactive?: boolean;
}

/**
 * Original 3D NUBARMIJ AI Robot Mascot built in Three.js.
 * Strict brand palette: Midnight Navy (#080D19), Deep Navy (#101A2D),
 * Electric Royal Blue (#246BCE), Soft Platinum (#DCE3EF), Pure White (#FFFFFF).
 */
export const Mascot3D: React.FC<Mascot3DProps> = ({
  state,
  size = 120,
  className = '',
  interactive = true,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<MascotState>(state);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const c = document.createElement('canvas');
      return !(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch {
      return true;
    }
  });

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    if (webglFailed) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      window.setTimeout(() => setWebglFailed(true), 0);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.25, 4.35);

    // Luxury studio + Electric Royal Blue rim lighting
    const ambientLight = new THREE.AmbientLight(0xdce3ef, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(2.8, 3.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x246bce, 6.5, 12);
    rimLight.position.set(-2.4, 1.4, 2.2);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight(0x246bce, 3.2, 8);
    underGlow.position.set(0, -1.8, 1.5);
    scene.add(underGlow);

    // Materials
    const navyMetal = new THREE.MeshStandardMaterial({
      color: 0x101a2d,
      metalness: 0.72,
      roughness: 0.26,
    });
    const darkVisor = new THREE.MeshStandardMaterial({
      color: 0x080d19,
      metalness: 0.85,
      roughness: 0.14,
    });
    const platinumArmor = new THREE.MeshStandardMaterial({
      color: 0xdce3ef,
      metalness: 0.78,
      roughness: 0.22,
    });
    const royalGlow = new THREE.MeshStandardMaterial({
      color: 0x246bce,
      emissive: 0x246bce,
      emissiveIntensity: 1.55,
      roughness: 0.2,
    });
    const eyeGlow = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x246bce,
      emissiveIntensity: 2.1,
      roughness: 0.1,
    });

    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    // Torso
    const torsoGroup = new THREE.Group();
    robotRoot.add(torsoGroup);

    const chestMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.42, 0.82, 24), navyMetal);
    chestMesh.position.y = -0.58;
    torsoGroup.add(chestMesh);

    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 12, 28), platinumArmor);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.y = -0.18;
    torsoGroup.add(collarRing);

    const chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 1), royalGlow);
    chestCore.position.set(0, -0.52, 0.52);
    torsoGroup.add(chestCore);

    // Hover thruster ring
    const hoverRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.035, 12, 28), royalGlow);
    hoverRing.rotation.x = Math.PI / 2;
    hoverRing.position.y = -1.08;
    torsoGroup.add(hoverRing);

    // Arms
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.74, -0.45, 0);
    const leftShoulder = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), platinumArmor);
    const leftForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.34, 8, 14), navyMetal);
    leftForearm.position.y = -0.24;
    leftArm.add(leftShoulder, leftForearm);
    torsoGroup.add(leftArm);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.74, -0.45, 0);
    const rightShoulder = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), platinumArmor);
    const rightForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.34, 8, 14), navyMetal);
    rightForearm.position.y = -0.24;
    rightArm.add(rightShoulder, rightForearm);
    torsoGroup.add(rightArm);

    // Head Group
    const headGroup = new THREE.Group();
    headGroup.position.y = 0.42;
    robotRoot.add(headGroup);

    const headShell = new THREE.Mesh(new THREE.SphereGeometry(0.64, 28, 24), platinumArmor);
    headShell.scale.set(1.12, 0.94, 0.96);
    headGroup.add(headShell);

    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.56, 28, 20), darkVisor);
    visor.scale.set(1.06, 0.72, 0.75);
    visor.position.set(0, 0.02, 0.24);
    headGroup.add(visor);

    // Ear pods
    const earGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.12, 18);
    const leftEar = new THREE.Mesh(earGeo, navyMetal);
    leftEar.rotation.z = Math.PI / 2;
    leftEar.position.set(-0.72, 0.02, 0);
    const rightEar = new THREE.Mesh(earGeo, navyMetal);
    rightEar.rotation.z = Math.PI / 2;
    rightEar.position.set(0.72, 0.02, 0);
    headGroup.add(leftEar, rightEar);

    // Antenna with signature NUBARMIJ pixel cube tip
    const antennaGroup = new THREE.Group();
    antennaGroup.position.set(0, 0.58, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.26, 10), platinumArmor);
    stem.position.y = 0.12;
    const pixelTip = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.13), royalGlow);
    pixelTip.position.y = 0.28;
    antennaGroup.add(stem, pixelTip);
    headGroup.add(antennaGroup);

    // Expressive digital eyes
    const eyeGeo = new THREE.CapsuleGeometry(0.075, 0.08, 8, 14);
    const leftEye = new THREE.Mesh(eyeGeo, eyeGlow);
    leftEye.position.set(-0.21, 0.04, 0.64);
    const rightEye = new THREE.Mesh(eyeGeo, eyeGlow);
    rightEye.position.set(0.21, 0.04, 0.64);
    headGroup.add(leftEye, rightEye);

    // Subtle speaking equalizer bar on visor
    const voiceBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.03), royalGlow);
    voiceBar.position.set(0, -0.14, 0.64);
    headGroup.add(voiceBar);

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      pointerRef.current.x = THREE.MathUtils.clamp((e.clientX - cx) / 260, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp((e.clientY - cy) / 260, -1, 1);
    };

    if (interactive) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let blinkTimer = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const currentState = stateRef.current;

      if (reducedMotion) {
        renderer.render(scene, camera);
        return;
      }

      // Base levitation
      let targetY = Math.sin(t * 2.1) * 0.07;
      let headRotX = pointerRef.current.y * 0.18;
      let headRotY = pointerRef.current.x * 0.28;
      let headRotZ = 0;
      let leftArmRotZ = 0.14;
      let rightArmRotZ = -0.14;
      let leftArmRotX = 0;
      let rightArmRotX = 0;
      let eyeScaleY = 1;
      let coreIntensity = 1.45;
      let voiceScaleX = 0.35;

      // Natural periodic blink
      blinkTimer += 0.016;
      if (blinkTimer > 3.6) {
        if (blinkTimer < 3.74) {
          eyeScaleY = 0.12;
        } else {
          blinkTimer = 0;
        }
      }

      switch (currentState) {
        case 'GREETING':
          rightArmRotZ = -2.1 + Math.sin(t * 9) * 0.35;
          headRotZ = -0.12;
          headRotY = Math.sin(t * 3) * 0.15;
          coreIntensity = 2.2;
          break;
        case 'TYPING':
          headRotX = 0.2 + Math.sin(t * 8) * 0.04;
          leftArmRotX = -0.7 + Math.sin(t * 14) * 0.2;
          rightArmRotX = -0.7 + Math.cos(t * 14) * 0.2;
          voiceScaleX = 0.5 + Math.abs(Math.sin(t * 10)) * 0.9;
          coreIntensity = 2.0 + Math.sin(t * 10) * 0.5;
          break;
        case 'THINKING':
          headRotX = -0.22;
          headRotY = 0.32 + Math.sin(t * 1.4) * 0.12;
          headRotZ = 0.12;
          rightArmRotX = -0.55;
          rightArmRotZ = -0.45;
          antennaGroup.rotation.y = t * 3.5;
          eyeScaleY = 0.78;
          coreIntensity = 1.8 + Math.sin(t * 4) * 0.4;
          break;
        case 'SPEAKING':
          headRotX = Math.sin(t * 4.5) * 0.08;
          headRotY = Math.sin(t * 2.4) * 0.14;
          leftArmRotZ = 0.25 + Math.sin(t * 5) * 0.12;
          rightArmRotZ = -0.25 - Math.cos(t * 5) * 0.12;
          voiceScaleX = 0.6 + Math.abs(Math.sin(t * 11)) * 1.2;
          coreIntensity = 2.2;
          break;
        case 'LISTENING':
          headRotX = 0.12;
          headRotZ = -0.09;
          eyeScaleY = 1.18;
          coreIntensity = 1.9;
          break;
        case 'HAPPY':
          targetY = Math.abs(Math.sin(t * 5.2)) * 0.18;
          leftArmRotZ = 1.2 + Math.sin(t * 6) * 0.18;
          rightArmRotZ = -1.2 - Math.sin(t * 6) * 0.18;
          eyeScaleY = 0.55;
          coreIntensity = 2.6;
          break;
        case 'GOODBYE':
          headRotX = 0.18;
          rightArmRotZ = -1.8 + Math.sin(t * 5.5) * 0.3;
          coreIntensity = 1.2;
          break;
        case 'ATTENTION':
          targetY = Math.sin(t * 3.8) * 0.11;
          headRotZ = Math.sin(t * 2.5) * 0.14;
          rightArmRotZ = -0.6 + Math.sin(t * 4) * 0.18;
          coreIntensity = 2.35;
          break;
        case 'IDLE':
        default:
          headRotY += Math.sin(t * 0.9) * 0.12;
          antennaGroup.rotation.y = Math.sin(t * 1.2) * 0.3;
          break;
      }

      robotRoot.position.y = THREE.MathUtils.lerp(robotRoot.position.y, targetY, 0.12);
      headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, headRotX, 0.12);
      headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, headRotY, 0.12);
      headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, headRotZ, 0.12);

      leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, leftArmRotZ, 0.15);
      rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, rightArmRotZ, 0.15);
      leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, leftArmRotX, 0.15);
      rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, rightArmRotX, 0.15);

      leftEye.scale.y = THREE.MathUtils.lerp(leftEye.scale.y, eyeScaleY, 0.25);
      rightEye.scale.y = THREE.MathUtils.lerp(rightEye.scale.y, eyeScaleY, 0.25);
      voiceBar.scale.x = THREE.MathUtils.lerp(voiceBar.scale.x, voiceScaleX, 0.25);

      royalGlow.emissiveIntensity = THREE.MathUtils.lerp(royalGlow.emissiveIntensity, coreIntensity, 0.12);
      pixelTip.rotation.y = t * 1.6;
      chestCore.rotation.y = -t * 1.1;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      if (interactive) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [size, interactive, webglFailed]);

  if (webglFailed) {
    // Graceful SVG Robot Fallback matching NUBARMIJ Mascot identity
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center rounded-full bg-[#101A2D] border border-[#246BCE]/50 ${className}`}
      >
        <svg viewBox="0 0 100 100" className="w-4/5 h-4/5">
          <rect x="46" y="8" width="8" height="8" fill="#246BCE" />
          <line x1="50" y1="16" x2="50" y2="24" stroke="#DCE3EF" strokeWidth="2.5" />
          <rect x="24" y="24" width="52" height="36" rx="16" fill="#DCE3EF" />
          <rect x="30" y="31" width="40" height="22" rx="10" fill="#080D19" />
          <circle cx="41" cy="42" r="4" fill="#FFFFFF" />
          <circle cx="59" cy="42" r="4" fill="#FFFFFF" />
          <path d="M32 64 H68 L62 86 H38 Z" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
          <circle cx="50" cy="75" r="4" fill="#246BCE" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{ width: size, height: size }}
      className={`relative select-none ${className}`}
      aria-label={`NUBARMIJ AI Mascot (${state})`}
    />
  );
};

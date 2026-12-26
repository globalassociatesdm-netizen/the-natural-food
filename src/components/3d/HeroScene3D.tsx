"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL support
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0e281b, 0.045);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Natural Lighting
    const ambientLight = new THREE.AmbientLight(0xfff7ea, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffecd1, 2.5);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 2.0); // Warm gold rim
    rimLight.position.set(-6, -4, -4);
    scene.add(rimLight);

    const softFill = new THREE.PointLight(0x52b788, 1.8, 12); // Botanical emerald fill
    softFill.position.set(0, -3, 3);
    scene.add(softFill);

    // Procedural Organic Fruit & Nut Meshes Group
    const itemsGroup = new THREE.Group();
    scene.add(itemsGroup);

    // Helpers to create realistic nut geometries
    // 1. Almond (tapered almond-shaped mesh)
    const createAlmondGeometry = () => {
      const geom = new THREE.SphereGeometry(0.7, 32, 24);
      const pos = geom.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);

        // Flatten sideways and taper towards top
        z *= 0.55;
        if (y > 0) {
          const factor = 1 - (y / 0.7) * 0.45;
          x *= factor;
          z *= factor;
        } else {
          y *= 0.9;
        }
        pos.setXYZ(i, x, y * 1.3, z);
      }
      geom.computeVertexNormals();
      return geom;
    };

    // 2. Cashew (curved crescent geometry)
    const createCashewGeometry = () => {
      const geom = new THREE.TorusGeometry(0.55, 0.28, 20, 40, Math.PI * 1.15);
      geom.scale(1, 1.3, 0.8);
      return geom;
    };

    // 3. Walnut (lobed spherical geometry)
    const createWalnutGeometry = () => {
      const geom = new THREE.SphereGeometry(0.65, 32, 32);
      const pos = geom.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const angle = Math.atan2(z, x);
        const bump = Math.sin(angle * 4) * 0.08 + Math.cos(y * 7) * 0.04;
        pos.setXYZ(i, x * (1 + bump), y * (1 + bump * 0.5), z * (1 + bump));
      }
      geom.computeVertexNormals();
      return geom;
    };

    // 4. Pistachio kernel
    const createPistachioGeometry = () => {
      const geom = new THREE.SphereGeometry(0.5, 24, 20);
      geom.scale(0.85, 1.25, 0.75);
      return geom;
    };

    // 5. Cranberry / Berry
    const createBerryGeometry = () => {
      const geom = new THREE.SphereGeometry(0.42, 24, 24);
      geom.scale(1, 0.92, 0.95);
      return geom;
    };

    // Realistic Materials
    const almondMat = new THREE.MeshStandardMaterial({
      color: 0x9b5a2b,
      roughness: 0.65,
      metalness: 0.05,
    });

    const cashewMat = new THREE.MeshStandardMaterial({
      color: 0xf5ebd3,
      roughness: 0.45,
      metalness: 0.02,
    });

    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x7c4923,
      roughness: 0.78,
      metalness: 0.02,
    });

    const pistachioMat = new THREE.MeshStandardMaterial({
      color: 0x588157, // Pistachio green
      roughness: 0.55,
      metalness: 0.05,
    });

    const berryMat = new THREE.MeshPhysicalMaterial({
      color: 0x8a1c2a, // Deep ruby red
      roughness: 0.25,
      metalness: 0.1,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
    });

    const goldenFigMat = new THREE.MeshStandardMaterial({
      color: 0xb57c32, // Golden fig
      roughness: 0.5,
      metalness: 0.08,
    });

    // Create 3D Fruit Items with position & rotational speeds
    interface FloatingItem {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      rotSpeed: { x: number; y: number; z: number };
      floatSpeed: number;
      floatOffset: number;
    }

    const floatingItems: FloatingItem[] = [];

    const itemsConfig = [
      // Central Hero Cashew (Foreground Right)
      { geom: createCashewGeometry(), mat: cashewMat, pos: [2.2, 0.4, 1.2], scale: 1.35, rotSpeed: [0.005, 0.008, 0.003], floatSpeed: 1.2 },
      // Supreme Almond (Upper Center-Left)
      { geom: createAlmondGeometry(), mat: almondMat, pos: [-2.1, 1.3, 0.8], scale: 1.4, rotSpeed: [0.006, 0.005, 0.004], floatSpeed: 1.0 },
      // Signature Walnut (Lower Center-Right)
      { geom: createWalnutGeometry(), mat: walnutMat, pos: [1.8, -1.8, 0.5], scale: 1.3, rotSpeed: [0.004, 0.007, 0.003], floatSpeed: 0.9 },
      // Royal Fig (Left Mid)
      { geom: createAlmondGeometry(), mat: goldenFigMat, pos: [-3.2, -1.1, -0.4], scale: 1.25, rotSpeed: [0.005, 0.006, 0.002], floatSpeed: 1.1 },
      // Emerald Pistachio (Center Top)
      { geom: createPistachioGeometry(), mat: pistachioMat, pos: [0.4, 2.3, -0.5], scale: 1.2, rotSpeed: [0.008, 0.006, 0.004], floatSpeed: 1.3 },
      // Glistening Wild Cranberry (Foreground Low Center)
      { geom: createBerryGeometry(), mat: berryMat, pos: [-0.9, -2.1, 1.4], scale: 1.15, rotSpeed: [0.009, 0.008, 0.005], floatSpeed: 1.5 },
      // Secondary Wild Cranberry (Right High)
      { geom: createBerryGeometry(), mat: berryMat, pos: [3.4, 1.9, -0.8], scale: 0.95, rotSpeed: [0.007, 0.009, 0.006], floatSpeed: 1.2 },
      // Distant Floating Almond
      { geom: createAlmondGeometry(), mat: almondMat, pos: [-1.2, 2.8, -2.0], scale: 0.85, rotSpeed: [0.004, 0.004, 0.002], floatSpeed: 0.8 },
    ];

    itemsConfig.forEach((cfg, idx) => {
      const mesh = new THREE.Mesh(cfg.geom, cfg.mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      mesh.scale.setScalar(cfg.scale);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      itemsGroup.add(mesh);

      floatingItems.push({
        mesh,
        basePos: new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]),
        rotSpeed: { x: cfg.rotSpeed[0], y: cfg.rotSpeed[1], z: cfg.rotSpeed[2] },
        floatSpeed: cfg.floatSpeed,
        floatOffset: idx * 1.1,
      });
    });

    // Particle field of drifting golden botanical seeds
    const particleCount = 70;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      particleScales[i] = Math.random() * 0.08 + 0.02;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xe6be58,
      size: 0.065,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Mouse Parallax Interaction
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouseX = x * 0.6;
      targetMouseY = y * 0.4;
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse damping
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      // Gentle camera parallax movement
      camera.position.x = currentMouseX * 1.2;
      camera.position.y = currentMouseY * 0.8;
      camera.lookAt(0, 0, 0);

      // Rotate and float individual 3D objects
      floatingItems.forEach((item) => {
        item.mesh.rotation.x += item.rotSpeed.x;
        item.mesh.rotation.y += item.rotSpeed.y;
        item.mesh.rotation.z += item.rotSpeed.z;

        // Sine wave harmonic floating
        const yOffset = Math.sin(elapsedTime * item.floatSpeed + item.floatOffset) * 0.18;
        const xOffset = Math.cos(elapsedTime * 0.7 * item.floatSpeed + item.floatOffset) * 0.08;
        item.mesh.position.y = item.basePos.y + yOffset + currentMouseY * 0.3;
        item.mesh.position.x = item.basePos.x + xOffset + currentMouseX * 0.4;
      });

      // Slowly rotate particle field
      particles.rotation.y = elapsedTime * 0.02;
      particles.rotation.x = Math.sin(elapsedTime * 0.015) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, []);

  if (!hasWebGL) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B2318] via-[#143626] to-[#081C15] flex items-center justify-center opacity-90">
        <div className="w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    />
  );
}

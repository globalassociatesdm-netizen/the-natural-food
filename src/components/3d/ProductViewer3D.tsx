"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Rotate3d, ZoomIn, Sparkles } from "lucide-react";

interface ProductViewer3DProps {
  productName: string;
  category: string;
  colorHex?: number;
}

export default function ProductViewer3D({
  productName,
  category,
  colorHex = 0xc59b27,
}: ProductViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRotating, setIsRotating] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    const container = containerRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Studio Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xfff6e5, 2.2);
    dirLight1.position.set(4, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xd4af37, 1.6);
    dirLight2.position.set(-4, -2, -3);
    scene.add(dirLight2);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Premium Glass / Acrylic Jar Body
    const jarGeometry = new THREE.CylinderGeometry(0.9, 0.82, 1.9, 48);
    const jarMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.88,
      opacity: 1,
      transparent: true,
      roughness: 0.12,
      ior: 1.48,
      thickness: 0.5,
      specularIntensity: 1,
    });
    const jar = new THREE.Mesh(jarGeometry, jarMaterial);
    group.add(jar);

    // 2. Interior Content Core (Rich dry fruits cluster inside)
    const contentGeometry = new THREE.CylinderGeometry(0.82, 0.74, 1.6, 32);
    const contentMaterial = new THREE.MeshStandardMaterial({
      color: category.includes("Berries") ? 0x8a1c2a : category.includes("Nuts") ? 0x9b5a2b : colorHex,
      roughness: 0.75,
      metalness: 0.05,
    });
    const content = new THREE.Mesh(contentGeometry, contentMaterial);
    content.position.y = -0.05;
    group.add(content);

    // 3. Gold Metallic Premium Lid
    const lidGeometry = new THREE.CylinderGeometry(0.94, 0.94, 0.32, 48);
    const lidMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.28,
    });
    const lid = new THREE.Mesh(lidGeometry, lidMaterial);
    lid.position.y = 1.05;
    group.add(lid);

    // 4. Botanical Brand Seal / Label Band
    const labelGeometry = new THREE.CylinderGeometry(0.905, 0.835, 0.9, 48);
    const labelMaterial = new THREE.MeshStandardMaterial({
      color: 0x143626, // Botanical dark green label
      roughness: 0.4,
      metalness: 0.15,
    });
    const label = new THREE.Mesh(labelGeometry, labelMaterial);
    label.position.y = -0.05;
    group.add(label);

    // Mouse Drag Controls
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      group.rotation.y += deltaX * 0.012;
      group.rotation.x += deltaY * 0.008;
      // Clamp x rotation
      group.rotation.x = Math.max(-0.4, Math.min(0.4, group.rotation.x));
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (isRotating && !isDragging) {
        group.rotation.y += 0.008;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      domElement.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      jarGeometry.dispose();
      jarMaterial.dispose();
      contentGeometry.dispose();
      contentMaterial.dispose();
      lidGeometry.dispose();
      lidMaterial.dispose();
      labelGeometry.dispose();
      labelMaterial.dispose();
    };
  }, [isClient, isRotating, category, colorHex]);

  return (
    <div className="relative w-full h-[380px] sm:h-[450px] bg-gradient-to-b from-[#143626]/10 via-[#FAF8F5] to-[#FAF8F5] rounded-3xl border border-[#D4AF37]/20 flex flex-col items-center justify-center overflow-hidden shadow-inner group">
      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center"
      />

      {/* Floating 3D Badge & Instructions */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0B2318]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#D4AF37]/30 text-white text-xs font-medium shadow-md">
        <Sparkles className="w-3.5 h-3.5 text-[#E6BE58]" />
        <span>360° Interactive 3D Pack</span>
      </div>

      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between pointer-events-none">
        <span className="text-[11px] font-medium text-gray-500 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1.5">
          <Rotate3d className="w-3.5 h-3.5 text-[#2D6A4F]" />
          Drag to inspect 360°
        </span>

        <button
          onClick={() => setIsRotating((prev) => !prev)}
          className="pointer-events-auto text-[11px] font-semibold text-[#143626] bg-[#D8F3DC] hover:bg-[#b7e4c7] transition px-3 py-1 rounded-full shadow-xs flex items-center gap-1 cursor-pointer"
        >
          {isRotating ? "Pause Spin" : "Auto Spin"}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { ArtifactMode } from "@/data/profile";
import { isLowPowerDevice } from "@/lib/performance";
import { useAnimationState } from "@/providers/AnimationProvider";

interface PerspectiveArtifactCanvasProps {
  mode: ArtifactMode;
  className?: string;
}

/**
 * Interactive 3D Perspective Stage inspired by sarthak-sharma-portfolio-six.vercel.app:
 * - "structure": Floating modular architectural chrome-edged slabs & wireframe lattice
 * - "logic":     Geometric icosahedral constraint graph with glowing nodal vertices
 * - "ripples":   Concentric 3D harmonic ripple rings expanding cleanly in space
 */
export default function PerspectiveArtifactCanvas({
  mode,
  className,
}: PerspectiveArtifactCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<ArtifactMode>(mode);
  const { motionEnabled } = useAnimationState();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!motionEnabled || isLowPowerDevice()) {
      setFallback(true);
      return;
    }
    setFallback(false);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.35, 5.4);
    camera.lookAt(0, 0, 0);

    // Subtle studio lighting for brushed metallic reflections
    const keyLight = new THREE.DirectionalLight(0xf0f4f7, 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa9c9da, 1.6);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    scene.add(new THREE.AmbientLight(0x4b5563, 0.55));

    const disposables: { dispose: () => void }[] = [];
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // --- ARTIFACT 1: STRUCTURE (Modular floating architectural slabs & wireframe edges) ---
    const structureGroup = new THREE.Group();
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x161b22,
      metalness: 0.78,
      roughness: 0.22,
      transparent: true,
      opacity: 0.88,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xa9c9da,
      transparent: true,
      opacity: 0.62,
    });
    disposables.push(slabMat, edgeMat);

    const slabSpecs: [number, number, number, number, number, number][] = [
      [1.8, 0.16, 1.8, 0, -0.78, 0],
      [1.35, 0.18, 1.35, 0.25, -0.22, -0.18],
      [1.1, 0.2, 1.1, -0.22, 0.34, 0.22],
      [0.72, 0.72, 0.72, 0.08, 0.96, -0.05],
    ];
    const slabs: THREE.Group[] = [];
    slabSpecs.forEach(([w, h, d, x, y, z]) => {
      const g = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(w, h, d);
      const edgesGeo = new THREE.EdgesGeometry(boxGeo);
      disposables.push(boxGeo, edgesGeo);

      g.add(new THREE.Mesh(boxGeo, slabMat));
      g.add(new THREE.LineSegments(edgesGeo, edgeMat));
      g.position.set(x, y, z);
      slabs.push(g);
      structureGroup.add(g);
    });
    rootGroup.add(structureGroup);

    // --- ARTIFACT 2: LOGIC (Polyhedral constraint lattice + nodal vertices) ---
    const logicGroup = new THREE.Group();
    const icoGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const icoWireGeo = new THREE.WireframeGeometry(icoGeo);
    const icoWireMat = new THREE.LineBasicMaterial({
      color: 0xc5ced6,
      transparent: true,
      opacity: 0.32,
    });
    const innerGeo = new THREE.OctahedronGeometry(0.68, 0);
    const innerEdgeGeo = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x10161e,
      metalness: 0.9,
      roughness: 0.18,
    });
    const nodeMat = new THREE.PointsMaterial({
      color: 0xa9c9da,
      size: 0.075,
      transparent: true,
      opacity: 0.92,
    });
    disposables.push(icoGeo, icoWireGeo, icoWireMat, innerGeo, innerEdgeGeo, innerMat, nodeMat);

    logicGroup.add(new THREE.LineSegments(icoWireGeo, icoWireMat));
    logicGroup.add(new THREE.Points(icoGeo, nodeMat));
    logicGroup.add(new THREE.Mesh(innerGeo, innerMat));
    logicGroup.add(new THREE.LineSegments(innerEdgeGeo, edgeMat));
    rootGroup.add(logicGroup);

    // --- ARTIFACT 3: RIPPLES (Concentric 3D harmonic propagation rings) ---
    const ripplesGroup = new THREE.Group();
    const rings: { mesh: THREE.Mesh; phase: number; baseMat: THREE.MeshBasicMaterial }[] = [];
    const ringCount = 7;
    for (let i = 0; i < ringCount; i += 1) {
      const geo = new THREE.RingGeometry(0.96, 1.0, 96);
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xa9c9da : 0xf0f4f7,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
      });
      disposables.push(geo, mat);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = Math.PI * 0.42;
      ripplesGroup.add(mesh);
      rings.push({ mesh, phase: i / ringCount, baseMat: mat });
    }
    const coreGeo = new THREE.SphereGeometry(0.14, 24, 24);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xe8edf0,
      metalness: 0.95,
      roughness: 0.12,
    });
    disposables.push(coreGeo, coreMat);
    ripplesGroup.add(new THREE.Mesh(coreGeo, coreMat));
    rootGroup.add(ripplesGroup);

    const groups: Record<ArtifactMode, THREE.Group> = {
      structure: structureGroup,
      logic: logicGroup,
      ripples: ripplesGroup,
    };

    const scales: Record<ArtifactMode, number> = {
      structure: modeRef.current === "structure" ? 1 : 0.001,
      logic: modeRef.current === "logic" ? 1 : 0.001,
      ripples: modeRef.current === "ripples" ? 1 : 0.001,
    };

    let rafId = 0;
    let isVisible = true;
    const pointer = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();
    let elapsed = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      setFallback(true);
    };

    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          clock.getDelta();
          rafId = requestAnimationFrame(loop);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const loop = () => {
      if (!isVisible || !renderer) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      // Smoothly transition active 3D sculpture
      (["structure", "logic", "ripples"] as ArtifactMode[]).forEach((key) => {
        const target = modeRef.current === key ? 1 : 0.001;
        scales[key] = THREE.MathUtils.lerp(scales[key], target, 0.09);
        const grp = groups[key];
        grp.visible = scales[key] > 0.015;
        grp.scale.setScalar(scales[key]);
      });

      // Gentle pointer parallax on the active stage
      rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, pointer.x * 0.42, 0.05);
      rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, -pointer.y * 0.25, 0.05);

      // Animate Structure floating elevation
      if (structureGroup.visible) {
        structureGroup.rotation.y = elapsed * 0.18;
        slabs.forEach((slab, idx) => {
          slab.position.y = slabSpecs[idx][4] + Math.sin(elapsed * 1.15 + idx * 0.9) * 0.07;
        });
      }

      // Animate Logic graph rotation
      if (logicGroup.visible) {
        logicGroup.rotation.y = elapsed * 0.22;
        logicGroup.rotation.z = Math.sin(elapsed * 0.4) * 0.14;
      }

      // Animate Ripples expanding concentric rings
      if (ripplesGroup.visible) {
        rings.forEach((item) => {
          const t = (elapsed * 0.26 + item.phase) % 1;
          const s = 0.24 + t * 2.15;
          item.mesh.scale.setScalar(s);
          item.mesh.position.y = Math.sin(t * Math.PI) * 0.24 - 0.1;
          item.baseMat.opacity = Math.sin(t * Math.PI) * 0.62;
        });
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
      disposables.forEach((d) => d.dispose());
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [motionEnabled]);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      data-webgl-fallback={fallback ? "true" : "false"}
    >
      {fallback ? (
        <svg viewBox="0 0 240 240" width="100%" height="100%" style={{ opacity: 0.55 }}>
          {mode === "structure" ? (
            <g fill="none" stroke="#a9c9da" strokeWidth="1.2">
              <polygon points="120,42 188,80 120,118 52,80" />
              <polygon points="120,82 188,120 120,158 52,120" opacity="0.65" />
              <polygon points="120,122 188,160 120,198 52,160" opacity="0.35" />
            </g>
          ) : mode === "logic" ? (
            <g fill="none" stroke="#a9c9da" strokeWidth="1.1">
              <polygon points="120,36 192,78 192,162 120,204 48,162 48,78" />
              <line x1="120" y1="36" x2="120" y2="204" opacity="0.45" />
              <line x1="48" y1="78" x2="192" y2="162" opacity="0.45" />
              <line x1="192" y1="78" x2="48" y2="162" opacity="0.45" />
            </g>
          ) : (
            <g fill="none" stroke="#a9c9da" strokeWidth="1.1">
              <ellipse cx="120" cy="120" rx="28" ry="12" />
              <ellipse cx="120" cy="120" rx="56" ry="24" opacity="0.7" />
              <ellipse cx="120" cy="120" rx="86" ry="38" opacity="0.4" />
            </g>
          )}
        </svg>
      ) : null}
    </div>
  );
}

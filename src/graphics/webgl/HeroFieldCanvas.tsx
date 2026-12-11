"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  RIPPLE_HORIZON_FRAGMENT,
  RIPPLE_HORIZON_VERTEX,
} from "../shaders/rippleHorizon";
import { isLowPowerDevice } from "@/lib/performance";
import { useAnimationState } from "@/providers/AnimationProvider";

interface HeroFieldCanvasProps {
  className?: string;
}

/**
 * Minimal architectural 3D ripple-grid horizon for the Hero backdrop.
 * Replaces the bulky torus-knot loop with a calm, spacious, pointer-responsive wave field.
 */
export default function HeroFieldCanvas({ className }: HeroFieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useAnimationState();
  const [fallback, setFallback] = useState(false);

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
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, -3.2, 5.1);
    camera.lookAt(0, 0.3, 0);

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const planeGeo = new THREE.PlaneGeometry(11.5, 8.5, 64, 48);
    const pointsMat = new THREE.ShaderMaterial({
      vertexShader: RIPPLE_HORIZON_VERTEX,
      fragmentShader: RIPPLE_HORIZON_FRAGMENT,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const field = new THREE.Points(planeGeo, pointsMat);
    field.rotation.x = -0.35;
    scene.add(field);

    let rafId = 0;
    let isVisible = true;
    const pointerTarget = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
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
    window.addEventListener("pointermove", onPointerMove, { passive: true });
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
      { threshold: 0.04 }
    );
    observer.observe(container);

    const loop = () => {
      if (!isVisible || !renderer) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      uniforms.uTime.value += dt;
      uniforms.uPointer.value.lerp(pointerTarget, 0.04);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
      planeGeo.dispose();
      pointsMat.dispose();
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
    />
  );
}

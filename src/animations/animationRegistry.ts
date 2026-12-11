"use client";

import type gsap from "gsap";

class AnimationRegistry {
  private map = new Map<string, gsap.core.Animation>();

  register(id: string, anim: gsap.core.Animation): gsap.core.Animation {
    this.unregister(id);
    this.map.set(id, anim);
    return anim;
  }

  unregister(id: string): void {
    const existing = this.map.get(id);
    if (existing) {
      existing.kill();
      this.map.delete(id);
    }
  }

  clearAll(): void {
    this.map.forEach((a) => a.kill());
    this.map.clear();
  }
}

export const animationRegistry = new AnimationRegistry();

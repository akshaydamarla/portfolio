export const RIPPLE_HORIZON_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;

  varying float vElevation;
  varying float vRadial;

  void main() {
    vec3 pos = position;

    // Gentle concentric harmonic ripples radiating from pointer & center
    float distCenter = length(pos.xy);
    float distPointer = length(pos.xy - uPointer * 3.0);

    float waveA = sin(distCenter * 2.1 - uTime * 1.15) * exp(-distCenter * 0.16) * 0.28;
    float waveB = sin(distPointer * 2.8 - uTime * 1.65) * exp(-distPointer * 0.35) * 0.18;

    pos.z += waveA + waveB;
    vElevation = waveA + waveB;
    vRadial = distCenter;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(2.1 + (vElevation + 0.3) * 2.6, 1.4, 3.8);
  }
`;

export const RIPPLE_HORIZON_FRAGMENT = /* glsl */ `
  varying float vElevation;
  varying float vRadial;

  void main() {
    // Crisp circular point sprite
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float fadeEdge = 1.0 - smoothstep(2.2, 6.2, vRadial);
    float highlight = smoothstep(-0.15, 0.32, vElevation);

    vec3 silver = vec3(0.58, 0.63, 0.68);
    vec3 iceBlue = vec3(0.663, 0.788, 0.855);
    vec3 chrome = vec3(0.94, 0.96, 0.98);

    vec3 color = mix(silver, mix(iceBlue, chrome, 0.45), highlight);
    float alpha = (0.18 + highlight * 0.55) * fadeEdge * (1.0 - smoothstep(0.32, 0.5, d));

    gl_FragColor = vec4(color, alpha);
  }
`;

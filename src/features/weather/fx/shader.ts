export const VERTEX_SHADER = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

/**
 * One full-card fragment shader: stars, sun/moon glow with rays, volumetric clouds, fog and
 * lightning illumination. Output is premultiplied alpha so it composites over the card.
 */
export const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uAnchor;   // sun/moon position, 0..1, y up
uniform float uCloud;   // coverage 0..1
uniform float uDark;    // storm darkness 0..1
uniform float uFog;
uniform float uSun;
uniform float uMoon;
uniform float uStars;
uniform float uFlash;   // lightning flash 0..1
uniform float uNight;   // 1 at night
uniform float uUI;      // 1 when the dark UI theme is active
uniform float uWind;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.02 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return v;
}

// Premultiplied "over".
vec4 over(vec4 top, vec4 bottom) { return top + bottom * (1.0 - top.a); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 sp = vec2(uAnchor.x * aspect, uAnchor.y);
  vec2 v = p - sp;
  float d = length(v);
  vec4 col = vec4(0.0);

  // ---- stars (behind everything) ----
  if (uStars > 0.0) {
    vec2 g = p * 30.0;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float h = hash(id);
    vec2 pos = vec2(hash(id + 3.1), hash(id + 7.7)) * 0.6 + 0.2;
    float tw = 0.55 + 0.45 * sin(uTime * (1.2 + h * 2.5) + h * 40.0);
    float s = step(0.88, h) * smoothstep(0.10, 0.0, length(f - pos)) * tw;
    s *= smoothstep(0.1, 0.65, uv.y) * uStars;
    vec3 sc = mix(vec3(0.30, 0.34, 0.85), vec3(1.0), uUI);
    float a = s * 0.9;
    col = over(vec4(sc * a, a), col);
  }

  // ---- sun: glow + slowly moving rays ----
  if (uSun > 0.0) {
    float ang = atan(v.y, v.x);
    float ray = pow(noise(vec2(ang * 9.0 + uTime * 0.05, uTime * 0.25)), 2.5);
    float rays = ray * exp(-d * 1.25) * smoothstep(0.10, 0.28, d);
    float glow = exp(-d * 4.5) * 0.55 + exp(-d * 14.0) * 0.5;
    float pulse = 0.9 + 0.1 * sin(uTime * 0.9);
    float a = clamp((glow + rays * 0.8) * uSun * pulse * mix(0.6, 0.75, uUI), 0.0, 0.95);
    col = over(vec4(vec3(1.0, 0.78, 0.30) * a, a), col);
  }

  // ---- moon: cool halo ----
  if (uMoon > 0.0) {
    float halo = exp(-d * 2.8) * 0.5 + exp(-d * 9.0) * 0.35;
    float a = clamp(halo * uMoon * mix(0.5, 0.65, uUI), 0.0, 0.9);
    col = over(vec4(vec3(0.62, 0.76, 1.0) * a, a), col);
  }

  // ---- volumetric clouds ----
  if (uCloud > 0.0) {
    float t = uTime * (0.012 + 0.025 * uWind);
    vec2 q = vec2(p.x * 1.5 - t, p.y * 2.1);
    float w = fbm(q * 0.7 + vec2(0.0, uTime * 0.012));
    vec2 qq = q + w * 0.8;
    float n = fbm(qq);
    float th = mix(0.80, 0.30, uCloud);
    float dens = smoothstep(th, th + 0.28, n);

    // Light from the upper left: brighter where density grows toward the light.
    float nl = fbm(qq + vec2(-0.07, 0.09));
    float lit = clamp(0.5 + (n - nl) * 5.0, 0.0, 1.0);

    vec3 litC = mix(vec3(0.97, 0.98, 1.0), vec3(0.80, 0.84, 0.93), uDark);
    vec3 shC = mix(vec3(0.58, 0.65, 0.80), vec3(0.26, 0.30, 0.42), uDark);
    litC = mix(litC, litC * vec3(0.50, 0.55, 0.80), uNight);
    shC = mix(shC, shC * vec3(0.55, 0.60, 0.85), uNight);

    litC *= mix(1.0, 0.78, uUI); // keep text readable over bright clouds in the dark theme
    float a = dens * mix(0.66, 0.42, uUI) * (0.35 + 0.65 * smoothstep(0.0, 0.65, uv.y + 0.1));
    vec3 cc = mix(shC, litC, lit);
    col = over(vec4(cc * a, a), col);

    // Lightning lights the clouds from within.
    float fl = uFlash * dens;
    col = over(vec4(vec3(0.72, 0.80, 1.0) * fl * 0.8, fl * 0.8), col);
  }

  // ---- fog banks ----
  if (uFog > 0.0) {
    vec2 fq = vec2(p.x * 1.1 - uTime * 0.02, p.y * 4.5);
    float f = fbm(fq + fbm(fq * 0.7 + uTime * 0.01));
    float a = smoothstep(0.30, 0.75, f) * uFog * 0.55;
    vec3 fc = mix(vec3(0.70, 0.74, 0.80), vec3(0.58, 0.64, 0.75), uUI);
    col = over(vec4(fc * a, a), col);
  }

  // Faint global flash.
  float g = uFlash * 0.10;
  col = over(vec4(vec3(0.6, 0.7, 1.0) * g, g), col);

  col.rgb = min(col.rgb, vec3(col.a)); // keep premultiplied output valid
  gl_FragColor = col;
}
`;

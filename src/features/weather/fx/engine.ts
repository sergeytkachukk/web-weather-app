import { createGlLayer } from "./glLayer";
import { Lightning, Rain, ShootingStars, Snow } from "./particles";

export type Effect =
  "sun" | "stars" | "clouds" | "rain" | "drizzle" | "storm" | "snow" | "fog";

interface Preset {
  cloud: number;
  dark?: number;
  fog?: number;
  sun?: number;
  moon?: number;
  stars?: number;
  rain?: number;
  fineRain?: boolean;
  snow?: number;
  lightning?: boolean;
  wind?: number;
}

const PRESETS: Record<Effect, Preset> = {
  sun: { cloud: 0.16, sun: 1 },
  stars: { cloud: 0.12, stars: 1, moon: 1 },
  clouds: { cloud: 0.82 },
  rain: { cloud: 0.92, dark: 0.45, rain: 1 },
  drizzle: { cloud: 0.78, dark: 0.25, rain: 0.45, fineRain: true },
  storm: { cloud: 1, dark: 0.8, rain: 1.5, lightning: true, wind: 1 },
  snow: { cloud: 0.7, dark: 0.1, snow: 1 },
  fog: { cloud: 0.25, fog: 1 },
};

export interface EngineOptions {
  host: HTMLElement;
  effect: Effect;
  isNight: boolean;
  /** Returns the sun/moon position in host-relative pixels, or null to use a default. */
  getAnchor: () => { x: number; y: number } | null;
}

const GL_SCALE = 0.5; // clouds are soft: render at half resolution and let the browser upscale
const isDark = () => document.documentElement.classList.contains("dark");

/** Throws when WebGL is unavailable; the caller falls back to the CSS effects. */
export const createEngine = ({
  host,
  effect,
  isNight,
  getAnchor,
}: EngineOptions) => {
  // Canvases are created per engine: a WebGL canvas whose context was lost cannot be reused,
  // which would break React StrictMode's mount/unmount/mount cycle.
  const makeCanvas = () => {
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 h-full w-full";
    host.appendChild(canvas);
    return canvas;
  };
  const glCanvas = makeCanvas();
  const fxCanvas = makeCanvas();
  const removeCanvases = () => {
    glCanvas.remove();
    fxCanvas.remove();
  };

  let gl: ReturnType<typeof createGlLayer>;
  let draw2d: CanvasRenderingContext2D;
  try {
    gl = createGlLayer(glCanvas);
    const ctx = fxCanvas.getContext("2d");
    if (!ctx) throw new Error("2D canvas is not available");
    draw2d = ctx;
  } catch (error) {
    removeCanvases();
    throw error;
  }

  const preset = PRESETS[effect];
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const rain = preset.rain ? new Rain(preset.rain, preset.fineRain) : null;
  const snow = preset.snow ? new Snow(preset.snow) : null;
  const lightning = preset.lightning ? new Lightning() : null;
  const shooting = preset.stars ? new ShootingStars() : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let running = false;
  let visible = true;
  let raf = 0;
  let last = 0;
  let frame = 0;
  const t0 = 20 + Math.random() * 100; // vary the cloud pattern between visits

  const resize = () => {
    const rect = host.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    gl.resize(width * GL_SCALE, height * GL_SCALE);
    fxCanvas.width = Math.floor(width * dpr);
    fxCanvas.height = Math.floor(height * dpr);
    rain?.resize(width, height);
    snow?.resize(width, height);
    renderGl(0);
  };

  const renderGl = (time: number) => {
    if (!width) return;
    const a = getAnchor();
    // Fallback anchor: upper right, where the icon sits on wide layouts.
    const ax = a ? a.x / width : 0.78;
    const ay = a ? 1 - a.y / height : 0.62;
    gl.render({
      time: t0 + time,
      anchor: [ax, ay],
      cloud: preset.cloud,
      dark: preset.dark ?? 0,
      fog: preset.fog ?? 0,
      sun: preset.sun ?? 0,
      moon: preset.moon ?? 0,
      stars: preset.stars ?? 0,
      flash: lightning?.flash(time) ?? 0,
      night: isNight ? 1 : 0,
      ui: isDark() ? 1 : 0,
      wind: preset.wind ?? 0,
    });
  };

  const tick = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    const time = now / 1000;
    const dt = Math.min(time - last, 0.05);
    last = time;
    frame++;

    const dark = isDark();
    const wind = preset.wind ?? 0;

    rain?.update(dt, wind);
    snow?.update(dt, time, wind);
    lightning?.update(time, width, height);
    shooting?.update(time, width, height);

    draw2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw2d.clearRect(0, 0, width, height);
    rain?.draw(draw2d, dark);
    snow?.draw(draw2d, dark);
    shooting?.draw(draw2d, time, dark);
    lightning?.draw(draw2d, time);

    if (frame % 2 === 0) renderGl(time); // clouds move slowly: 30 fps is plenty
  };

  const start = () => {
    if (running || reduceMotion || !visible || document.hidden) return;
    running = true;
    last = performance.now() / 1000;
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  observer.observe(host);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVisibility);

  resize();
  // With reduced motion we draw one static frame (no particles) and never start the loop.
  start();

  return {
    destroy() {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      gl.destroy();
      removeCanvases();
    },
  };
};

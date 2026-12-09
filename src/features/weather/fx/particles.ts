const rnd = (min: number, max: number) => min + Math.random() * (max - min);

type Range = readonly [number, number];

/* ------------------------------- rain -------------------------------- */

interface Drop {
  x: number;
  y: number;
  speed: number;
  len: number;
  layer: number;
}

// Far drops are short, slow and faint; near drops are long, fast and bright (depth).
const RAIN_LAYERS: readonly {
  speed: Range;
  len: Range;
  width: number;
  alpha: number;
}[] = [
  { speed: [480, 560], len: [9, 14], width: 0.8, alpha: 0.28 },
  { speed: [700, 820], len: [14, 22], width: 1.1, alpha: 0.42 },
  { speed: [980, 1120], len: [22, 34], width: 1.5, alpha: 0.6 },
];

export class Rain {
  private drops: Drop[] = [];
  private splashes: { x: number; age: number; size: number }[] = [];
  private w = 0;
  private h = 0;
  private slant = 0.16;

  constructor(
    private readonly density: number,
    private readonly fine = false
  ) {}

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    const count = Math.round(((w * h) / 2800) * this.density);
    this.drops = Array.from({ length: count }, (_, i) =>
      this.spawn(i % RAIN_LAYERS.length, true)
    );
  }

  private spawn(layer: number, anywhere: boolean): Drop {
    const l = RAIN_LAYERS[layer];
    const scale = this.fine ? 0.65 : 1;
    return {
      layer,
      speed: rnd(...l.speed),
      len: rnd(...l.len) * scale,
      // Drops drift left, so spawn over a wider range to cover the whole card.
      x: rnd(0, this.w + this.h * this.slant),
      y: anywhere ? rnd(-20, this.h) : rnd(-60, -10),
    };
  }

  update(dt: number, wind: number) {
    this.slant = 0.16 + wind * 0.1;
    for (const d of this.drops) {
      d.y += d.speed * dt;
      d.x -= d.speed * this.slant * dt;
      if (d.y - d.len > this.h) {
        if (
          d.layer === 2 &&
          this.splashes.length < 36 &&
          Math.random() < 0.5 &&
          d.x > 0 &&
          d.x < this.w
        ) {
          this.splashes.push({ x: d.x, age: 0, size: rnd(5, 10) });
        }
        Object.assign(d, this.spawn(d.layer, false));
      }
    }
    for (const s of this.splashes) s.age += dt * 3.2;
    this.splashes = this.splashes.filter((s) => s.age < 1);
  }

  draw(ctx: CanvasRenderingContext2D, dark: boolean) {
    const rgb = dark ? "176, 212, 255" : "55, 105, 165";
    ctx.lineCap = "round";
    RAIN_LAYERS.forEach((l, layer) => {
      ctx.strokeStyle = `rgba(${rgb}, ${l.alpha * (this.fine ? 0.85 : 1)})`;
      ctx.lineWidth = l.width;
      ctx.beginPath();
      for (const d of this.drops) {
        if (d.layer !== layer) continue;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.len * this.slant, d.y - d.len);
      }
      ctx.stroke();
    });

    // Small ripples where drops hit the bottom edge.
    ctx.lineWidth = 1;
    for (const s of this.splashes) {
      ctx.strokeStyle = `rgba(${rgb}, ${0.5 * (1 - s.age)})`;
      ctx.beginPath();
      ctx.ellipse(
        s.x,
        this.h - 1,
        s.size * s.age,
        s.size * s.age * 0.3,
        0,
        Math.PI,
        Math.PI * 2
      );
      ctx.stroke();
    }
  }
}

/* ------------------------------- snow -------------------------------- */

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  phase: number;
  freq: number;
  amp: number;
  alpha: number;
}

const SNOW_LAYERS: readonly { r: Range; speed: Range; alpha: Range }[] = [
  { r: [1.5, 2.6], speed: [22, 34], alpha: [0.45, 0.6] },
  { r: [2.6, 4.2], speed: [38, 56], alpha: [0.6, 0.8] },
  { r: [5, 9], speed: [70, 100], alpha: [0.55, 0.85] }, // near, large and soft (bokeh)
];

export class Snow {
  private flakes: Flake[] = [];
  private sprite: HTMLCanvasElement | null = null;
  private spriteDark: boolean | null = null;
  private w = 0;
  private h = 0;

  constructor(private readonly density: number) {}

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    const count = Math.round(((w * h) / 4200) * this.density);
    this.flakes = Array.from({ length: count }, (_, i) =>
      this.spawn(i % SNOW_LAYERS.length, true)
    );
  }

  private spawn(layer: number, anywhere: boolean): Flake {
    const l = SNOW_LAYERS[layer];
    return {
      x: rnd(0, this.w),
      y: anywhere ? rnd(0, this.h) : rnd(-20, -4),
      r: rnd(...l.r),
      speed: rnd(...l.speed),
      alpha: rnd(...l.alpha),
      phase: rnd(0, Math.PI * 2),
      freq: rnd(0.4, 1.1),
      amp: rnd(8, 26),
    };
  }

  update(dt: number, time: number, wind: number) {
    for (const f of this.flakes) {
      f.y += f.speed * dt;
      f.x += (Math.cos(time * f.freq + f.phase) * f.amp + wind * 18) * dt;
      if (f.y - f.r > this.h)
        Object.assign(f, this.spawn(f.r > 5 ? 2 : f.r > 2.6 ? 1 : 0, false));
      if (f.x < -20) f.x = this.w + 10;
      else if (f.x > this.w + 20) f.x = -10;
    }
  }

  private getSprite(dark: boolean) {
    if (this.sprite && this.spriteDark === dark) return this.sprite;
    const size = 32;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const c = canvas.getContext("2d");
    if (c) {
      const rgb = dark ? "255, 255, 255" : "120, 165, 220";
      const g = c.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );
      g.addColorStop(0, `rgba(${rgb}, 1)`);
      g.addColorStop(0.45, `rgba(${rgb}, 0.7)`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      c.fillStyle = g;
      c.fillRect(0, 0, size, size);
    }
    this.sprite = canvas;
    this.spriteDark = dark;
    return canvas;
  }

  draw(ctx: CanvasRenderingContext2D, dark: boolean) {
    const sprite = this.getSprite(dark);
    for (const f of this.flakes) {
      ctx.globalAlpha = f.alpha;
      ctx.drawImage(sprite, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }
    ctx.globalAlpha = 1;
  }
}

/* ----------------------------- lightning ----------------------------- */

type Segment = [number, number, number, number];

export class Lightning {
  private nextAt = 2 + Math.random() * 3;
  private startedAt = -10;
  private segments: Segment[] = [];

  private build(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    disp: number,
    out: Segment[],
    depth = 0
  ) {
    if (disp < 3.5) {
      out.push([x0, y0, x1, y1]);
      return;
    }
    const mx = (x0 + x1) / 2 + rnd(-0.5, 0.5) * disp;
    const my = (y0 + y1) / 2 + rnd(-0.5, 0.5) * disp * 0.25;
    this.build(x0, y0, mx, my, disp / 2, out, depth);
    this.build(mx, my, x1, y1, disp / 2, out, depth);
    if (depth < 2 && Math.random() < 0.22) {
      this.build(
        mx,
        my,
        mx + rnd(-1, 1) * disp * 1.6,
        my + (y1 - y0) * 0.3,
        disp / 2.4,
        out,
        depth + 1
      );
    }
  }

  update(time: number, w: number, h: number) {
    if (time < this.nextAt) return;
    this.startedAt = time;
    this.nextAt = time + rnd(4.5, 9);
    this.segments = [];
    const x = rnd(0.2, 0.8) * w;
    this.build(
      x,
      -8,
      x + rnd(-0.12, 0.12) * w,
      rnd(0.5, 0.8) * h,
      w * 0.18,
      this.segments
    );
  }

  /** Brightness envelope: a main strike followed by a quick re-strike and a decay. */
  flash(time: number) {
    const a = time - this.startedAt;
    if (a < 0 || a > 0.8) return 0;
    if (a < 0.06) return a / 0.06;
    if (a < 0.12) return 1 - ((a - 0.06) / 0.06) * 0.7;
    if (a < 0.18) return 0.3 + ((a - 0.12) / 0.06) * 0.6;
    return 0.9 * Math.exp(-(a - 0.18) * 7);
  }

  draw(ctx: CanvasRenderingContext2D, time: number) {
    const a = time - this.startedAt;
    if (a < 0 || a > 0.3) return;
    const alpha = Math.min(1, this.flash(time) * 1.3);
    ctx.save();
    ctx.lineCap = "round";
    ctx.shadowColor = "rgba(150, 190, 255, 0.95)";
    ctx.shadowBlur = 14;
    ctx.strokeStyle = `rgba(235, 242, 255, ${alpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const [x0, y0, x1, y1] of this.segments) {
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
    }
    ctx.stroke();
    ctx.restore();
  }
}

/* --------------------------- shooting stars --------------------------- */

export class ShootingStars {
  private nextAt = 3 + Math.random() * 4;
  private active: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    start: number;
  } | null = null;

  update(time: number, w: number, h: number) {
    if (!this.active && time >= this.nextAt) {
      this.active = {
        x: rnd(0.45, 0.95) * w,
        y: rnd(0.02, 0.25) * h,
        vx: -rnd(380, 520),
        vy: rnd(120, 200),
        start: time,
      };
      this.nextAt = time + rnd(8, 16);
    }
    if (this.active && time - this.active.start > 0.9) this.active = null;
  }

  draw(ctx: CanvasRenderingContext2D, time: number, dark: boolean) {
    const s = this.active;
    if (!s) return;
    const age = time - s.start;
    const hx = s.x + s.vx * age;
    const hy = s.y + s.vy * age;
    const tail = 90;
    const len = Math.hypot(s.vx, s.vy);
    const tx = hx - (s.vx / len) * tail;
    const ty = hy - (s.vy / len) * tail;
    const fade = Math.sin((age / 0.9) * Math.PI);
    const rgb = dark ? "255, 255, 255" : "90, 100, 200";
    const g = ctx.createLinearGradient(tx, ty, hx, hy);
    g.addColorStop(0, `rgba(${rgb}, 0)`);
    g.addColorStop(1, `rgba(${rgb}, ${0.9 * fade})`);
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(hx, hy);
    ctx.stroke();
  }
}

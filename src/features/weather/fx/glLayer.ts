import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shader";

export interface ShaderUniforms {
  time: number;
  anchor: [number, number];
  cloud: number;
  dark: number;
  fog: number;
  sun: number;
  moon: number;
  stars: number;
  flash: number;
  night: number;
  ui: number;
  wind: number;
}

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile failed: ${log}`);
  }
  return shader;
};

/** Throws if WebGL is unavailable or the shader cannot be built; callers fall back to CSS. */
export const createGlLayer = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) throw new Error("WebGL is not available");

  const program = gl.createProgram();
  if (!program) throw new Error("Could not create program");
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Program link failed: ${gl.getProgramInfoLog(program)}`);
  }
  gl.useProgram(program);

  // One oversized triangle covering the viewport.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const loc = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    res: loc("uRes"),
    time: loc("uTime"),
    anchor: loc("uAnchor"),
    cloud: loc("uCloud"),
    dark: loc("uDark"),
    fog: loc("uFog"),
    sun: loc("uSun"),
    moon: loc("uMoon"),
    stars: loc("uStars"),
    flash: loc("uFlash"),
    night: loc("uNight"),
    ui: loc("uUI"),
    wind: loc("uWind"),
  };

  gl.clearColor(0, 0, 0, 0);

  return {
    resize(width: number, height: number) {
      canvas.width = Math.max(1, Math.floor(width));
      canvas.height = Math.max(1, Math.floor(height));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    render(v: ShaderUniforms) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.time, v.time);
      gl.uniform2f(u.anchor, v.anchor[0], v.anchor[1]);
      gl.uniform1f(u.cloud, v.cloud);
      gl.uniform1f(u.dark, v.dark);
      gl.uniform1f(u.fog, v.fog);
      gl.uniform1f(u.sun, v.sun);
      gl.uniform1f(u.moon, v.moon);
      gl.uniform1f(u.stars, v.stars);
      gl.uniform1f(u.flash, v.flash);
      gl.uniform1f(u.night, v.night);
      gl.uniform1f(u.ui, v.ui);
      gl.uniform1f(u.wind, v.wind);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
};

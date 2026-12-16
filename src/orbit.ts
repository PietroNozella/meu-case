const tau = Math.PI * 2;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
function smooth(x: number) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}
const unit = (v: number[]) => v.map((n) => n / Math.hypot(...v));

// An icosahedron. Split each face into four triangles, sharing edge midpoints.
function globe(level: number) {
  const g = (1 + Math.sqrt(5)) / 2;
  const points: number[][] = [];
  for (const a of [-1, 1]) for (const b of [-g, g]) points.push([0, a, b], [a, b, 0], [b, 0, a]);
  const near = (i: number, j: number) => Math.hypot(...points[i].map((x, k) => x - points[j][k])) < 2.01;
  let faces: number[][] = [];
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++)
      for (let k = j + 1; k < 12; k++) if (near(i, j) && near(i, k) && near(j, k)) faces.push([i, j, k]);
  const v = points.map(unit);
  const mids = new Map<string, number>();
  function mid(i: number, j: number) {
    const key = Math.min(i, j) + ',' + Math.max(i, j);
    if (!mids.has(key)) mids.set(key, v.push(unit(v[i].map((x, k) => x + v[j][k]))) - 1);
    return mids.get(key)!;
  }
  for (let n = 0; n < level; n++) {
    faces = faces.flatMap(([i, j, k]) => {
      const a = mid(i, j),
        b = mid(j, k),
        c = mid(k, i);
      return [
        [i, a, c],
        [j, b, a],
        [k, c, b],
        [a, b, c],
      ];
    });
  }
  const edges = new Map<string, number[]>();
  for (const [a, b, c] of faces)
    for (const [i, j] of [
      [a, b],
      [b, c],
      [c, a],
    ])
      edges.set(Math.min(i, j) + ',' + Math.max(i, j), [i, j]);
  return { v, edges: [...edges.values()] };
}
const meshes = [globe(1), globe(2)];
function spin(vertices: number[][], yaw: number, pitch: number, roll = 0) {
  const a = Math.cos(yaw),
    b = Math.sin(yaw),
    c = Math.cos(pitch),
    d = Math.sin(pitch),
    e = Math.cos(roll),
    f = Math.sin(roll);
  return vertices.map(([x, y, z]) => {
    const u = x * a + z * b,
      w = z * a - x * b,
      h = y * c - w * d;
    return [u * e - h * f, h * e + u * f, w * c + y * d];
  });
}
function shape(sides: number, height: number, twist: number) {
  const v: number[][] = [],
    edges: number[][] = [];
  for (let i = 0; i < sides * 2; i++) {
    const top = i < sides,
      t = (i * tau) / sides + (top ? 0 : twist);
    v.push([Math.cos(t) * 0.84, top ? -height : height, Math.sin(t) * 0.84]);
    edges.push([i, i % sides === sides - 1 ? i - sides + 1 : i + 1]);
    if (top) edges.push([i, i + sides]);
  }
  return { v, edges };
}
const symbols = [
  shape(4, 0.64, 0),
  {
    v: [
      [0, -1, 0],
      [0, 1, 0],
      [-1, 0, 0],
      [1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
    ],
    edges: [
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 2],
      [1, 3],
      [1, 4],
      [1, 5],
      [2, 4],
      [4, 3],
      [3, 5],
      [5, 2],
    ],
  },
  shape(3, 0.61, Math.PI / 3),
  shape(4, 0.52, Math.PI / 4),
  globe(0),
];
type SceneState = { dark: boolean; paused: boolean; covered: boolean; hot: number };
export function mountOrbit(stage: HTMLElement) {
  const core = stage.querySelector<HTMLButtonElement>('.core')!;
  const markEl = core.querySelector<HTMLElement>('.pn')!;
  const nodes = [...stage.querySelectorAll<HTMLElement>('.orb')];
  const lines = stage.querySelector<SVGElement>('.wires')!;
  const wires = [...lines.querySelectorAll('path')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const art = [core, ...nodes].map((el) => ({ ctx: el.querySelector('canvas')!.getContext('2d')!, size: 0 }));
  let state: SceneState = {
    dark: document.documentElement.dataset.theme === 'dark',
    paused: false,
    covered: false,
    hot: -1,
  };
  function sizeArt() {
    for (const item of art) {
      const { ctx } = item;
      const el = ctx.canvas;
      const size = el.offsetWidth,
        pixels = Math.round(size * Math.min(devicePixelRatio, 2.5));
      el.width = el.height = pixels;
      ctx.setTransform(pixels / size, 0, 0, pixels / size, pixels / 2, pixels / 2);
      item.size = size;
      ctx.lineCap = 'round';
    }
    const { width, height } = stage.getBoundingClientRect();
    const cx = core.offsetLeft,
      cy = core.offsetTop;
    const compact = width <= 750 || width <= height;
    wires.forEach((path, i) => {
      const x = nodes[i].offsetLeft,
        y = nodes[i].offsetTop + nodes[i].querySelector<HTMLElement>('.disc')!.offsetHeight / 2;
      const dir = x > cx ? 1 : -1;
      // Leave the name unobstructed.
      let curve =
        'M' + cx + ' ' + cy + ' Q' + (x + cx) / 2 + ' ' + (cy + (i < 2 ? 27 : -27)) + ' ' + x + ' ' + y;
      if (i >= 2)
        curve =
          'M' +
          cx +
          ' ' +
          cy +
          ' C' +
          (cx + dir * width * 0.28) +
          ' ' +
          (cy - height * 0.04) +
          ' ' +
          x +
          ' ' +
          cy +
          ' ' +
          x +
          ' ' +
          y;
      if (i === 4) curve = 'M' + cx + ' ' + height * 0.71 + ' L' + x + ' ' + y;
      path.setAttribute('d', compact ? '' : curve);
    });
    paint(0);
  }
  function circle(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    fill: string | CanvasGradient,
    stroke?: string,
  ) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }
  function wireframe(
    ctx: CanvasRenderingContext2D,
    vertices: number[][],
    edges: number[][],
    r: number,
    accent: number,
    alpha: number,
    small = false,
  ) {
    if (alpha <= 0) return;
    const tone = state.dark ? (small ? '#b7bfce' : '#d4def7') : small ? '#132846' : '#244478';
    ctx.lineWidth = small ? 0.98 : Math.max(0.75, r * 0.012);
    for (const [i, j] of edges) {
      const a = vertices[i],
        b = vertices[j],
        z = (a[2] + b[2] + 2) * 0.25;
      ctx.globalAlpha = alpha * (0.12 + 0.78 * z * z);
      ctx.strokeStyle =
        accent > 0.05 && (i * 7 + j * 3) % 13 < accent * 12 ? (state.dark ? '#86c2ff' : '#005fca') : tone;
      ctx.beginPath();
      ctx.moveTo(a[0] * r, a[1] * r);
      ctx.lineTo(b[0] * r, b[1] * r);
      ctx.stroke();
    }
    if (!small)
      for (const [x, y, z] of vertices) {
        ctx.globalAlpha = alpha * (0.34 + z * 0.32);
        circle(ctx, x * r, y * r, Math.max(0.85, r * 0.018), state.dark ? '#eef6ff' : '#083b83');
      }
    ctx.globalAlpha = 1;
  }
  let elapsed = 0,
    last = 0,
    raf = 0;
  let mouseX = 0,
    mouseY = 0,
    dx = 0,
    dy = 0,
    energy = 0;
  function paint(dt: number) {
    const { hot, dark } = state;
    const t = reduced.matches ? 5 : elapsed;
    const settle = smooth((t - 3.68) / 0.94);
    const pulse = smooth((t - 2.4) / 0.36) * (1 - smooth((t - 2.8) / 0.5));
    const blend = 1 - Math.exp(-dt * 7);
    dx += (mouseX - dx) * blend;
    dy += (mouseY - dy) * blend;
    energy += ((hot >= 0 || core.matches(':hover') ? 1 : 0) - energy) * blend;
    const { ctx, size } = art[0];
    const base = size / 8.4,
      r = base * (1.76 - 0.8 * settle);
    const y = -(1 - settle) * Math.min(stage.clientHeight * 0.048, base * 0.95);
    ctx.clearRect(-size / 2, -size / 2, size, size);
    ctx.save();
    ctx.translate(0, y);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2);
    glow.addColorStop(0, 'rgba(126,169,255,' + (0.16 + energy * 0.13) + ')');
    glow.addColorStop(0.54, 'rgba(123,155,229,' + (0.061 + energy * 0.04) + ')');
    glow.addColorStop(1, 'rgba(61,89,176,0)');
    circle(ctx, 0, 0, r * 2, glow);
    const yaw = t * 0.17 + dx * 0.35,
      pitch = 0.31 + dy * 0.27 + Math.sin(t * 0.32) * 0.14;
    const dissolve = smooth((t - 1.91) / 0.44);
    if (dissolve < 1) {
      const count = [1, 2, 4, 8, 16, 32, 64, 162][
        [0.37, 0.82, 1.18, 1.43, 1.63, 1.8, 1.96].filter((at) => t > at).length
      ];
      const spread = smooth((t - 0.1) / 1.9);
      const radius = r * (0.55 / Math.pow(count, 0.33));
      const points =
        count === 1
          ? [[0, 0, 0]]
          : count === 162
            ? meshes[1].v
            : Array.from({ length: count }, (_, i) => {
                const h = 1 - ((i + 0.5) * 2) / count,
                  f = Math.sqrt(1 - h * h),
                  a = i * 2.39996;
                return [f * Math.cos(a), h, f * Math.sin(a)];
              });
      ctx.lineWidth = 0.78;
      for (const [a, b, z] of spin(points, yaw, pitch, t * 0.25)) {
        const x = a * r * (0.59 + 0.41 * spread),
          v = b * r * (0.59 + 0.41 * spread);
        ctx.globalAlpha = (1 - dissolve) * (0.63 + z * 0.36);
        circle(ctx, x, v, radius, dark ? '#c7d5ff13' : '#356ed913', dark ? '#dae4ffac' : '#395278bf');
        circle(ctx, x, v, 1.1, dark ? 'white' : '#113368');
      }
      ctx.globalAlpha = 1;
    }
    const simplify = smooth((t - 3.78) / 0.51);
    meshes.forEach(({ v, edges }, i) => {
      const alpha = i ? dissolve * (1 - simplify) : simplify;
      if (alpha > 0) wireframe(ctx, spin(v, yaw, pitch, 0.15), edges, r, Math.max(energy, pulse), alpha);
    });
    const mark = smooth((t - 2.64) / 0.41);
    if (mark) {
      const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.61);
      shade.addColorStop(0, (dark ? 'rgba(13,18,30,' : 'rgba(250,252,255,') + mark + ')');
      shade.addColorStop(1, dark ? 'rgba(13,18,30,0)' : 'rgba(250,252,255,0)');
      circle(ctx, 0, 0, r * 0.61, shade);
    }
    ctx.restore();
    core.style.setProperty('--mark', String(mark));
    core.style.setProperty('--settle', String(settle));
    markEl.style.transform = 'translateY(' + y + 'px)';
    lines.style.opacity = String(smooth((t - 0.8) / 1.1));
    for (const [i, symbol] of symbols.entries()) {
      const { ctx: pen, size: s } = art[i + 1];
      pen.clearRect(-s / 2, -s / 2, s, s);
      const angle = t * (i % 2 ? -0.48 : 0.47) + i * 1.5;
      const v = spin(symbol.v, angle, 0.43 + 0.22 * Math.sin(angle), 0.25 * Math.cos(angle));
      wireframe(pen, v, symbol.edges, s * 0.336, hot === i ? 1 : 0, 1, true);
    }
  }
  function tick(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.075) : 0;
    last = now;
    elapsed += dt;
    paint(dt);
    raf = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(raf);
    last = 0;
    core.disabled = reduced.matches;
    if (!document.hidden && !state.covered && !state.paused && !reduced.matches)
      raf = requestAnimationFrame(tick);
    else paint(0);
  }
  function move(e: PointerEvent) {
    mouseX = (e.clientX / innerWidth) * 2 - 1;
    mouseY = (e.clientY / innerHeight) * 2 - 1;
  }
  stage.addEventListener('pointermove', move);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  const observer = new ResizeObserver(sizeArt);
  observer.observe(stage);
  sizeArt();
  return {
    update(next: SceneState) {
      state = next;
      sync();
    },
    replay() {
      elapsed = 0;
      sync();
    },
    dispose() {
      cancelAnimationFrame(raf);
      observer.disconnect();
      stage.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    },
  };
}

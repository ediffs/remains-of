// Falling ash/snow drawn on a canvas. No React in here so it's easy to tweak or test.
const ACID = "57, 255, 20"; // same green as --color-acid

type Flake = { x: number; y: number; r: number; vy: number; vx: number; sway: number; phase: number; alpha: number; rgb: string };

export function startSnow(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, raf = 0, last = 0;
  const flakes: Flake[] = [];

  function make(anywhere: boolean): Flake {
    const depth = Math.random(); // 0 = far (small, slow, faint), 1 = near (big, fast)
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: 0.8 + depth * 2.2,
      vy: 0.25 + depth * 0.9,
      vx: -0.1 + Math.random() * 0.2, // drift
      sway: 0.1 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + depth * 0.55,
      rgb: Math.random() < 0.04 ? ACID : "255, 255, 255", // a few green embers
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.round(Math.min(160, (w * h) / 12000)); // more on big screens, capped
    while (flakes.length < target) flakes.push(make(true));
    flakes.length = Math.min(flakes.length, target);
    if (reduced) draw();
  }

  function draw() {
    ctx!.clearRect(0, 0, w, h);
    for (const f of flakes) {
      ctx!.fillStyle = `rgba(${f.rgb}, ${f.alpha})`;
      ctx!.beginPath();
      ctx!.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx!.fill();
    }
  }

  function frame(t: number) {
    const dt = Math.min((t - last) / 16.67 || 1, 3); // 1 = one 60fps frame; capped after tab switches
    last = t;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += 0.012 * dt;
      f.x += (f.vx + Math.sin(f.phase) * f.sway) * dt;
      f.y += f.vy * dt;
      if (f.y > h + 10 || f.x < -20 || f.x > w + 20) {
        flakes[i] = make(false);
        flakes[i].x = Math.random() * w;
      }
    }
    draw();
    raf = requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  if (!reduced) raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
  };
}

import { useLayoutEffect, useRef } from "react";

// Draw each cell variant once at the current resolution, then stamp it onto the comb.
function makeTile(radius, scale, kind, light) {
  const isHoney = kind === "honey";
  const isPollen = kind === "pollen";
  const brood = kind === "brood";
  const tile = document.createElement("canvas");
  tile.width = tile.height = Math.ceil((radius + 1) * 2 * scale);
  const ctx = tile.getContext("2d");
  ctx.translate(tile.width / 2, tile.height / 2);
  ctx.scale(scale, scale);
  const hex = new Path2D();
  for (let i = 0; i < 6; i++) {
    const angle = i * Math.PI / 3;
    hex.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
  }
  hex.closePath();

  const shade = ctx.createRadialGradient(-radius * .24, -radius * .32, 0, 0, 0, radius);
  if (isHoney) {
    shade.addColorStop(0, 'hsl(45 78% ' + (78 + light) + '%)');
    shade.addColorStop(1, '#b58a46');
  } else if (isPollen) {
    shade.addColorStop(0, 'hsl(' + (20 + light * 2) + ' 88% 53%)');
    shade.addColorStop(1, '#753611');
  } else if (brood) {
    shade.addColorStop(0, 'hsl(33 65% ' + (53 + light) + '%)');
    shade.addColorStop(1, '#92501f');
  } else {
    shade.addColorStop(0, '#210e06');
    shade.addColorStop(.7, '#47200e');
    shade.addColorStop(1, '#975524');
  }
  ctx.fillStyle = shade;
  ctx.fill(hex);
  ctx.strokeStyle = isHoney ? '#f9e4aa' : '#e7ab64';
  ctx.lineWidth = radius * .13;
  ctx.stroke(hex);
  ctx.fillStyle = '#52270842';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect((Math.random() - .5) * radius, (Math.random() - .5) * radius, .9, .9);
  }
  return tile;
}

// Restart the same sequence on resize so a round keeps its brood pattern.
function paint(canvas, seed, cache) {
  let state = seed;
  function random() {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const scale = Math.min(window.devicePixelRatio, 2);
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.fillStyle = "#85401b";
  ctx.fillRect(0, 0, w, h);

  const radius = Math.min(7, Math.max(4.5, w / 108));
  if (cache.radius !== radius || cache.scale !== scale) {
    cache.radius = radius;
    cache.scale = scale;
    cache.tiles = new Map();
  }
  const tiles = cache.tiles;
  const step = Math.sqrt(3) * radius;
  const center = .39 + random() * .22;
  const depth = .09 + random() * .17;
  const spread = .28 + random() * .16;
  const phase = random() * Math.PI * 2;
  const tilt = random() * .28 - .14;
  const gaps = .035 + random() * .12;

  for (let col = 0; col * 1.5 * radius < w + radius; col++) {
    const x = col * 1.5 * radius;
    const u = x / w;
    const edge = depth + .46 * (u - center) ** 2 + .032 * Math.sin(15 * u + phase);
    for (let y = (col % 2) * step / 2; y < h + radius; y += step) {
      const v = y / h;
      const ripple = .045 * Math.sin(18 * u + 9 * v + phase) + .035 * Math.cos(22 * v - 8 * u);
      const distance = Math.hypot((u - center + tilt * (v - .5)) / spread,
        (v - .57 - depth / 3) / (.45 - depth / 2)) + ripple;
      const isHoney = v < edge + random() * .07 && random() > .06;
      const isPollen = !isHoney && v < edge + .13 + ripple && random() < .53;
      const brood = !isHoney && !isPollen && distance < .94 + random() * .13 && random() > gaps;
      const kind = isHoney ? "honey" : isPollen ? "pollen" : brood ? "brood" : "empty";
      const light = Math.floor(random() * 14);
      const key = kind + light;
      if (!tiles.has(key)) tiles.set(key, makeTile(radius, scale, kind, light));
      const tile = tiles.get(key);
      const side = tile.width / scale;
      ctx.drawImage(tile, x - side / 2, y - side / 2, side, side);
    }
  }
}

export default function BroodFrame({ seed, children }) {
  const canvas = useRef(null);
  const cache = useRef({});
  useLayoutEffect(() => {
    const board = canvas.current;
    const observer = new ResizeObserver(() => {
      if (board.clientWidth && board.clientHeight) paint(board, seed, cache.current);
    });
    observer.observe(board);
    return () => observer.disconnect();
  }, [seed]);

  return (
    <div className="wood-frame">
      <div className="top-bar" aria-hidden="true" />
      <div className="brood-board">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        {children}
      </div>
    </div>
  );
}

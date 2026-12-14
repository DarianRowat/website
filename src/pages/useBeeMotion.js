import { useLayoutEffect, useRef } from "react";

const random = (low, high) => low + Math.random() * (high - low);
const clamp = (n, max) => Math.max(0, Math.min(max, n));

// Small groups share a path while the rest roam independently.
function populate(count, width, height, size) {
  return Array.from({ length: count }, (_, i) => {
    const angle = random(0, 2 * Math.PI);
    return {
      x: random(0, width), y: random(0, height), angle, heading: angle,
      speed: size * .6, duration: 0,
      companion: i % 4 === 1,
      orbit: random(0, 2 * Math.PI),
      drift: random(.8, 1.6) * (Math.random() < .5 ? -1 : 1),
    };
  });
}

// Walk alongside a neighbor, crossing its wings as the pair turns.
function follow(bee, leader, dt, width, height, size) {
  bee.orbit += bee.drift * dt;
  const radius = size * (.31 + .05 * Math.sin(bee.orbit * 2));
  const x = clamp(leader.x + radius * Math.cos(bee.orbit), width);
  const y = clamp(leader.y + radius * Math.sin(bee.orbit), height);
  const heading = Math.atan2(y - bee.y, x - bee.x);
  const turn = heading - bee.angle;
  bee.angle += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 8);
  bee.x = x;
  bee.y = y;
}

function crawl(bee, dt, width, height, size, pace) {
  bee.duration -= dt;
  if (bee.duration <= 0) {
    bee.duration = random(.55, 2.4);
    bee.targetSpeed = random(.6, 1.25) * size * pace;
    bee.heading = bee.angle + random(-1.4, 1.4);
    bee.curve = random(-.55, .55);
  }
  bee.heading += bee.curve * dt;
  let dx = Math.cos(bee.heading);
  let dy = Math.sin(bee.heading);

  // Steer back before the rim. Nearby bees can cross wings and bodies.
  const margin = size * .85;
  if (bee.x < margin) dx += 1.8 * (1 - bee.x / margin);
  if (width - bee.x < margin) dx -= 1.8 * (1 - (width - bee.x) / margin);
  if (bee.y < margin) dy += 1.8 * (1 - bee.y / margin);
  if (height - bee.y < margin) dy -= 1.8 * (1 - (height - bee.y) / margin);
  const turn = Math.atan2(dy, dx) - bee.angle;
  const delta = Math.atan2(Math.sin(turn), Math.cos(turn));
  bee.angle += Math.max(-3 * dt, Math.min(3 * dt, delta * 5 * dt));
  const speed = bee.targetSpeed * Math.max(.58, Math.cos(delta));
  bee.speed += (speed - bee.speed) * 6 * dt;
  bee.x = clamp(bee.x + Math.cos(bee.angle) * bee.speed * dt, width);
  bee.y = clamp(bee.y + Math.sin(bee.angle) * bee.speed * dt, height);
}

export default function useBeeMotion(bees, playing) {
  const field = useRef(null);
  const motion = useRef(null);
  useLayoutEffect(() => {
    const board = field.current;
    if (!board || !bees.length) return;
    const nodes = Array.from(board.children);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let swarm, width, height, size, frame, last;
    const pace = 1 + Math.min(24, bees.length - 16) / 80;

    function draw(dt = 0) {
      swarm.forEach((bee, i) => {
        if (bee.companion) follow(bee, swarm[i - 1], dt, width, height, size);
        const { x, y, angle } = bee;
        // The artwork points up, while movement angles start at the right.
        nodes[i].style.transform = "translate(" + x + "px," + y + "px) rotate(" + (angle + Math.PI / 2) + "rad)";
      });
    }

    function resize() {
      if (!board.clientWidth) return;
      size = nodes[0].offsetWidth;
      const w = Math.max(1, board.clientWidth - size);
      const h = Math.max(1, board.clientHeight - size);
      if (swarm) {
        for (const bee of swarm) {
          bee.x *= w / width;
          bee.y *= h / height;
        }
      } else {
        swarm = populate(nodes.length, w, h, size);
      }
      width = w;
      height = h;
      draw();
    }

    function tick(time) {
      const dt = Math.max(0, Math.min(.05, (time - last) / 1000)) * (reduced.matches ? .25 : 1);
      last = time;
      for (const bee of swarm) {
        if (!bee.companion) crawl(bee, dt, width, height, size, pace);
      }
      draw(dt);
      frame = requestAnimationFrame(tick);
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(board);
    observer.observe(nodes[0]);
    motion.current = enabled => {
      cancelAnimationFrame(frame);
      if (enabled) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.current = null;
    };
  }, [bees]);

  useLayoutEffect(() => {
    motion.current?.(playing);
  }, [playing, bees]);
  return field;
}

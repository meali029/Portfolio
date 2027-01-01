import { useEffect, useRef } from "react";
import skills from "./skills";

// Everything is painted on one canvas, which stays smooth with many skills.

const AUTO_SPIN = 0.00012; // radians per millisecond

// Evenly spreads `count` points over a unit sphere (Fibonacci lattice).
const spherePoints = (count) =>
  Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(1 - y * y);
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(angle) * r, y, Math.sin(angle) * r];
  });

// react-icons are SVG paths, which a canvas can draw directly.
const iconPath = (Icon) => {
  const path = new Path2D();
  const { attr, children } = Icon({}).props;
  [children].flat().forEach((child) => path.addPath(new Path2D(child.props.d)));
  const [, , width, height] = attr.viewBox.split(" ").map(Number);
  return { path, width, height };
};

const points = spherePoints(skills.length);
const nodes = skills.map((skill, i) => ({ ...skill, point: points[i] }));

const SkillGlobe = ({ darkMode }) => {
  const canvasRef = useRef(null);
  const motion = useRef({ yaw: 0, pitch: -0.3, vx: 0, vy: 0, drag: null, pointer: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const font = getComputedStyle(canvas).fontFamily;
    const ink = darkMode ? "255,255,255" : "24,24,27";
    const icons = nodes.map((node) => iconPath(node.icon));
    const labels = nodes.map(() => 0); // current opacity of each label
    let width = 0;
    let height = 0;
    let radius = 0;
    let frame = 0;
    let last = 0;

    // Measuring text is slow, so do it on resize rather than on every frame.
    let fontSize = 13;
    let halves = [];
    const measure = () => {
      fontSize = width < 500 ? 11 : 13;
      ctx.font = `600 ${fontSize}px ${font}`;
      halves = nodes.map((node) => ctx.measureText(node.name).width / 2 + 4);
    };

    const draw = (elapsed) => {
      const { yaw, pitch, pointer } = motion.current;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      // Turns a point around both axes and places it on the canvas.
      const project = ([x, y, z]) => {
        const x1 = x * cosY + z * sinY;
        const z1 = z * cosY - x * sinY;
        const y1 = y * cosP - z1 * sinP;
        const z2 = y * sinP + z1 * cosP;
        const perspective = 1 + z2 * 0.12;
        return {
          x: width / 2 + x1 * radius * perspective,
          y: height / 2 + y1 * radius * perspective,
          depth: (z2 + 1) / 2, // 0 at the back, 1 at the front
        };
      };

      ctx.clearRect(0, 0, width, height);
      const placed = nodes.map((node, i) => ({ node, i, ...project(node.point) }));
      // The skill under the mouse or finger, if any, on the near side.
      const hovered =
        pointer &&
        placed
          .filter((p) => p.depth > 0.5 && Math.hypot(p.x - pointer.x, p.y - pointer.y) < 22)
          .sort((a, b) => b.depth - a.depth)[0];

      // Front to back: a label is shown only if it doesn't cover a nearer one.
      const taken = [];
      ctx.font = `600 ${fontSize}px ${font}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      [...placed]
        .sort((a, b) => (b === hovered) - (a === hovered) || b.depth - a.depth)
        .forEach((p) => {
          const half = halves[p.i];
          const box = [p.x - half, p.y + 14, p.x + half, p.y + 16 + fontSize];
          const free = taken.every(
            (t) => box[0] > t[2] || box[2] < t[0] || box[1] > t[3] || box[3] < t[1]
          );
          const show = p === hovered || (free && p.depth > 0.62);
          if (show) taken.push(box);
          p.show = show;
        });

      // Back to front, so near skills are painted on top.
      placed
        .sort((a, b) => a.depth - b.depth)
        .forEach((p) => {
          const { node, i, x, y, depth } = p;
          const active = p === hovered;
          const size = (10 + depth * 16) * (active ? 1.35 : 1);
          // Labels fade in and out instead of blinking.
          labels[i] += ((p.show ? 1 : 0) - labels[i]) * Math.min(elapsed / 160, 1);

          const faint = darkMode ? 0.15 : 0.4; // pale colours need more on white
          ctx.globalAlpha = faint + depth ** 2 * (1 - faint);
          ctx.fillStyle = node.color ?? `rgb(${ink})`;
          const icon = icons[i];
          const scale = size / Math.max(icon.width, icon.height);
          ctx.save();
          ctx.translate(x - (icon.width * scale) / 2, y - (icon.height * scale) / 2);
          ctx.scale(scale, scale);
          ctx.fill(icon.path);
          ctx.restore();

          if (labels[i] > 0.02) {
            ctx.globalAlpha = labels[i] * (active ? 1 : Math.min(depth, 1));
            ctx.fillStyle = `rgb(${ink})`;
            if (active) ctx.font = `700 ${fontSize + 2}px ${font}`;
            ctx.fillText(node.name, x, y + 15 + fontSize / 2);
            if (active) ctx.font = `600 ${fontSize}px ${font}`;
          }
        });
    };

    const tick = (time) => {
      const elapsed = Math.min(time - (last || time), 50);
      last = time;
      const m = motion.current;
      if (!m.drag) {
        // The speed of a flick fades out, leaving the slow automatic spin.
        const spin = reducedMotion.matches ? 0 : AUTO_SPIN;
        m.yaw += (m.vx + spin) * elapsed;
        m.pitch += m.vy * elapsed;
        const friction = Math.exp(-elapsed / 450);
        m.vx *= friction;
        m.vy *= friction;
      }
      draw(elapsed);
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      radius = Math.max(Math.min(width / 2 - 36, height / 2 - 40), 0);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      measure();
      draw(0);
    });
    resize.observe(canvas);

    // Only animate while the globe is on screen.
    const visibility = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      last = 0;
      // Several changes can arrive together; only the latest is current.
      if (entries.at(-1).isIntersecting) frame = requestAnimationFrame(tick);
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [darkMode]);

  const position = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const m = motion.current;
    m.drag = { x: e.clientX, y: e.clientY, time: e.timeStamp };
    m.pointer = position(e);
    m.vx = m.vy = 0;
  };

  const onPointerMove = (e) => {
    const m = motion.current;
    m.pointer = position(e);
    if (!m.drag) return;
    const dx = (e.clientX - m.drag.x) * 0.005;
    const dy = (e.clientY - m.drag.y) * -0.005;
    const elapsed = Math.max(e.timeStamp - m.drag.time, 8);
    m.yaw += dx;
    m.pitch += dy;
    m.vx = dx / elapsed;
    m.vy = dy / elapsed;
    m.drag = { x: e.clientX, y: e.clientY, time: e.timeStamp };
  };

  const onPointerEnd = (e) => {
    const m = motion.current;
    // Holding still before letting go should not fling the globe.
    if (m.drag && e.timeStamp - m.drag.time > 80) m.vx = m.vy = 0;
    m.drag = null;
    if (e.pointerType !== "mouse") m.pointer = null;
  };

  const onKeyDown = (e) => {
    const step = {
      ArrowLeft: [-0.2, 0],
      ArrowRight: [0.2, 0],
      ArrowUp: [0, 0.2],
      ArrowDown: [0, -0.2],
    }[e.key];
    if (!step) return;
    e.preventDefault();
    motion.current.yaw += step[0];
    motion.current.pitch += step[1];
  };

  return (
    <div className="max-w-4xl mx-auto">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label="Skill globe. Drag or use the arrow keys to turn it."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={() => (motion.current.pointer = null)}
        onKeyDown={onKeyDown}
        // pan-y: on touch screens, vertical swipes still scroll the page.
        className="block w-full h-[380px] md:h-[600px] select-none touch-pan-y cursor-grab active:cursor-grabbing rounded-2xl bg-[radial-gradient(closest-side,rgb(99_102_241/0.16),rgb(99_102_241/0.06)_75%,transparent)]"
      />

      {/* Screen readers can't read the canvas, so list the skills here. */}
      <p className="sr-only">{skills.map((skill) => skill.name).join(", ")}</p>
    </div>
  );
};

export default SkillGlobe;

import { useEffect, useRef } from "react";

export default function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const canvas = mountRef.current;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const PARTICLE_COUNT = 120;

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1,
    }));

    const nodes = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 30 + 10,
      rotation: 0,
      speed: (Math.random() - 0.5) * 0.005,
      pulse: Math.random() * Math.PI * 2,
      type: i % 3,
    }));

    let mouse = { x: w / 2, y: h / 2 };
    let frame = 0;
    let animId;

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const drawTriangle = (x, y, size, rot) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
        ctx[i === 0 ? "moveTo" : "lineTo"](
          Math.cos(a) * size,
          Math.sin(a) * size,
        );
      }
      ctx.closePath();
      ctx.restore();
    };

    const drawHexagon = (x, y, size, rot) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx[i === 0 ? "moveTo" : "lineTo"](
          Math.cos(a) * size,
          Math.sin(a) * size,
        );
      }
      ctx.closePath();
      ctx.restore();
    };

    const drawDiamond = (x, y, size, rot) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(size * 0.6, 0);
      ctx.lineTo(0, size);
      ctx.lineTo(-size * 0.6, 0);
      ctx.closePath();
      ctx.restore();
    };

    function draw() {
      frame++;
      ctx.clearRect(0, 0, w, h);

      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#020817");
      bg.addColorStop(0.5, "#050f28");
      bg.addColorStop(1, "#0a0a1a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(0, 200, 255, 0.04)";
      const gridSize = 80;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      nodes.forEach((node) => {
        node.rotation += node.speed;
        node.pulse += 0.02;
        const scale = 1 + Math.sin(node.pulse) * 0.15;
        const size = node.size * scale;
        const alpha = 0.08 + Math.sin(node.pulse) * 0.04;

        ctx.strokeStyle = `rgba(0,180,255,${alpha})`;
        ctx.fillStyle = `rgba(0,120,255,${alpha * 0.3})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();

        if (node.type === 0) drawTriangle(node.x, node.y, size, node.rotation);
        else if (node.type === 1)
          drawDiamond(node.x, node.y, size, node.rotation);
        else drawHexagon(node.x, node.y, size, node.rotation);

        ctx.fill();
        ctx.stroke();
      });

      particles.forEach((p, i) => {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 200) {
          p.vx += dx * 0.00005;
          p.vy += dy * 0.00005;
        }

        p.x = (p.x + p.vx * p.z + w) % w;
        p.y = (p.y + p.vy * p.z + h) % h;

        particles.slice(i + 1, i + 6).forEach((p2) => {
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0,200,255,${(1 - d / 120) * 0.3})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(100,210,255,0.9)";
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={mountRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

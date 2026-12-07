
"use client";

import { useEffect, useRef } from "react";

export default function PortfolioEffects() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame;
    let particles = [];

    const mouse = {
      x: null,
      y: null,
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;

      ctx.setTransform(
        window.devicePixelRatio,
        0,
        0,
        window.devicePixelRatio,
        0,
        0
      );

      particles = [];

      const count = Math.min(
        65,
        Math.floor((rect.width * rect.height) / 14000)
      );

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
        });
      }
    };

    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();

      ctx.clearRect(0, 0, rect.width, rect.height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > rect.width) {
          particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > rect.height) {
          particle.vy *= -1;
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - particle.x;
          const dy = mouse.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120 && distance > 0) {
            particle.x -= (dx / distance) * 0.4;
            particle.y -= (dy / distance) * 0.4;
          }
        }

        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = "rgba(34, 211, 238, 0.65)";
        ctx.fill();

        for (let j = index + 1; j < particles.length; j++) {
          const other = particles[j];

          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);

            ctx.strokeStyle = `rgba(34, 211, 238, ${
              0.15 * (1 - distance / 110)
            })`;

            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animationFrame = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handleMouseMove);
    window.addEventListener("pointerleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handleMouseMove);
      window.removeEventListener("pointerleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

      {/* Neural Network Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />

      {/* Holographic AI Orb */}
      <div className="ai-orb absolute right-[8%] top-[12%] z-0 hidden md:flex">
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10 shadow-[0_0_60px_rgba(34,211,238,0.3)]">
          <div className="absolute inset-2 rounded-full border border-cyan-300/40 animate-spin" />
          <div className="absolute inset-5 rounded-full border border-blue-400/40 animate-pulse" />
          <div className="h-12 w-12 rounded-full bg-cyan-300/30 blur-xl" />
          <span className="absolute text-3xl text-cyan-300">✧</span>
        </div>
      </div>

      {/* AI Robot Assistant */}
      <div className="ai-robot absolute left-[5%] top-[12%] z-0 hidden sm:flex">
        <div className="flex flex-col items-center">
          <div className="relative flex h-16 w-20 items-center justify-center rounded-2xl border border-cyan-400/50 bg-[#101c2c] shadow-[0_0_30px_rgba(34,211,238,0.25)]">
            <div className="absolute -top-4 h-4 w-1 rounded-full bg-cyan-400" />
            <div className="absolute -top-6 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />

            <div className="flex gap-5">
              <div className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
              <div className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
            </div>
          </div>

          <div className="mt-1 h-8 w-14 rounded-b-xl border border-cyan-400/40 bg-[#101c2c]" />

          <span className="mt-3 rounded-full border border-cyan-400/30 bg-[#080b14]/80 px-3 py-1 text-[10px] tracking-widest text-cyan-300">
            AI ASSISTANT
          </span>
        </div>
      </div>

    </div>
  );
}

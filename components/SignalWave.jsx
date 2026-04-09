"use client";

import { useEffect, useRef } from "react";

export default function SignalWave({ className = "" }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let time = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    const waves = [
      { amplitude: 40, frequency: 0.015, speed: 0.02, color: "rgba(242, 99, 137, 0.4)", lineWidth: 2 },
      { amplitude: 30, frequency: 0.02, speed: 0.025, color: "rgba(98, 13, 217, 0.5)", lineWidth: 2.5 },
      { amplitude: 50, frequency: 0.012, speed: 0.015, color: "rgba(56, 5, 242, 0.35)", lineWidth: 2 },
      { amplitude: 20, frequency: 0.025, speed: 0.03, color: "rgba(242, 99, 137, 0.2)", lineWidth: 1.5 },
      { amplitude: 35, frequency: 0.018, speed: 0.022, color: "rgba(98, 13, 217, 0.25)", lineWidth: 1.5 },
    ];

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Draw each wave
      waves.forEach((wave, index) => {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.lineWidth;

        for (let x = 0; x < width; x++) {
          const noise = Math.sin(x * 0.05 + time * 0.5 + index) * 5;
          const y =
            centerY +
            wave.amplitude *
              Math.sin(x * wave.frequency + time * wave.speed * 60 + index * 1.5) +
            wave.amplitude *
              0.3 *
              Math.sin(x * wave.frequency * 2.5 + time * wave.speed * 90 + index) +
            noise;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      });

      // Add subtle glow in the center
      const gradient = ctx.createRadialGradient(
        width / 2,
        centerY,
        0,
        width / 2,
        centerY,
        width * 0.4
      );
      gradient.addColorStop(0, "rgba(98, 13, 217, 0.05)");
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      time += 0.016;
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className={`signal-wave-container ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

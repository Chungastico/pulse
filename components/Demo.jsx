"use client";

import { useEffect, useRef } from "react";

function MiniWaveChart({ color = "#620DD9", amplitude = 30, frequency = 0.03, label = "" }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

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

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = "rgba(255,255,255,0.03)";
      ctx.lineWidth = 1;
      for (let y = 0; y < h; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Main wave
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;

      for (let x = 0; x < w; x++) {
        const noise = Math.sin(x * 0.08 + time * 2) * 5;
        const y =
          cy +
          amplitude * Math.sin(x * frequency + time * 1.5) +
          amplitude * 0.4 * Math.sin(x * frequency * 2.3 + time * 2) +
          noise;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Second wave (lower opacity)
      ctx.beginPath();
      ctx.strokeStyle = color.replace(")", ", 0.3)").replace("rgb", "rgba");
      ctx.lineWidth = 1;

      for (let x = 0; x < w; x++) {
        const y =
          cy +
          amplitude * 0.6 * Math.sin(x * frequency * 1.5 + time * 1.2 + 2) +
          amplitude * 0.2 * Math.sin(x * frequency * 3 + time * 2.5);

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      time += 0.016;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [color, amplitude, frequency]);

  return (
    <div className="demo-visual">
      <div className="demo-visual__label">{label}</div>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
      />
    </div>
  );
}

export default function Demo() {
  const results = [
    {
      title: "Detección de movimiento",
      text: "Variación clara de amplitud CSI al detectar presencia humana en el entorno.",
      color: "#F26389",
      amplitude: 35,
      frequency: 0.025,
      label: "CSI Amplitude — Movimiento detectado",
    },
    {
      title: "Captura en tiempo real",
      text: "Stream continuo de datos CSI a 921,600 baud con visualización instantánea de subportadoras.",
      color: "#620DD9",
      amplitude: 25,
      frequency: 0.035,
      label: "Subcarrier Stream — 921,600 baud",
    },
    {
      title: "Patrones identificables",
      text: "Los datos muestran patrones repetibles asociados a tipos de movimiento en el espacio monitoreado.",
      color: "#3805F2",
      amplitude: 40,
      frequency: 0.02,
      label: "Pattern Analysis — Actividad humana",
    },
  ];

  return (
    <section className="section" id="demo">
      <div className="container">
        <div className="section-header gsap-reveal">
          <div className="section-label">04 — Resultados</div>
          <h2>El sistema funciona.</h2>
          <p>
            En pruebas en entorno controlado, Pulse detecta con éxito cambios
            en la señal CSI cuando una persona se mueve en el área de
            cobertura.
          </p>
        </div>

        <div className="grid-3">
          {results.map((result, i) => (
            <div key={i} className="gsap-reveal">
              <MiniWaveChart
                color={result.color}
                amplitude={result.amplitude}
                frequency={result.frequency}
                label={result.label}
              />
              <div style={{ padding: "var(--space-5) 0" }}>
                <h3 className="card__title">{result.title}</h3>
                <p className="card__text">{result.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="note gsap-reveal">
          <span className="note__icon">ℹ</span>
          <p className="note__text">
            Métricas formales de precisión están en desarrollo. Los resultados
            actuales son cualitativos basados en pruebas controladas en un
            entorno cerrado.
          </p>
        </div>
      </div>
    </section>
  );
}

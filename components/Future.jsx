"use client";

import GradientBlob from "./GradientBlob";

export default function Future() {
  const phases = [
    {
      phase: "Fase 1",
      title: "Machine Learning",
      text: "Integración de modelos de clasificación para identificar tipos de actividad: caminar, sentarse, caer.",
    },
    {
      phase: "Fase 2",
      title: "Multi-nodo",
      text: "Triangulación con múltiples ESP32 para cobertura de áreas más grandes y localización aproximada.",
    },
    {
      phase: "Fase 3",
      title: "Visualización avanzada",
      text: "Representación 2D/3D del espacio con heatmaps de actividad y dashboard interactivo en tiempo real.",
    },
    {
      phase: "Fase 4",
      title: "Estabilidad",
      text: "Mejora en filtrado de señal, reducción de ruido y calibración automatizada del sistema.",
    },
  ];

  return (
    <section className="section section--alt" id="futuro">
      <GradientBlob
        size={350}
        top="20%"
        right="-8%"
        opacity={0.1}
        colors={["#F26389", "#620DD9", "#F26389"]}
      />

      <div className="container container--narrow">
        <div className="section-header gsap-reveal">
          <div className="section-label">09 — Futuro</div>
          <h2>Lo que viene.</h2>
        </div>

        <div className="timeline">
          {phases.map((item, i) => (
            <div key={i} className="timeline-item gsap-reveal">
              <div className="timeline-dot"></div>
              <div className="timeline-phase">{item.phase}</div>
              <div className="timeline-title">{item.title}</div>
              <p className="timeline-desc">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

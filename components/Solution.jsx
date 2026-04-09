"use client";

import GradientBlob from "./GradientBlob";

export default function Solution() {
  const features = [
    {
      icon: "👁‍🗨",
      title: "No intrusivo",
      text: "Funciona con señales WiFi existentes. Sin hardware adicional visible en el espacio.",
    },
    {
      icon: "🔒",
      title: "Privacidad total",
      text: "No captura imágenes, audio ni datos personales. Solo analiza la propagación de la señal.",
    },
    {
      icon: "⚡",
      title: "Tiempo real",
      text: "Captura continua a 921,600 baud con procesamiento y visualización en tiempo real.",
    },
    {
      icon: "📈",
      title: "Escalable",
      text: "Preparado para integrar modelos de ML, triangulación con múltiples nodos y clasificación de actividades.",
    },
  ];

  return (
    <section className="section" id="solucion">
      <GradientBlob
        size={500}
        top="10%"
        right="-10%"
        opacity={0.15}
        colors={["#620DD9", "#3805F2", "#620DD9"]}
      />

      <div className="container">
        <div className="section-header gsap-reveal">
          <div className="section-label">02 — La solución</div>
          <h2>Tu red WiFi ya puede ver.</h2>
          <p>
            Pulse intercepta la información de estado del canal (CSI) de
            señales WiFi estándar para detectar variaciones causadas por la
            presencia y movimiento de personas en el entorno.
          </p>
        </div>

        <div className="grid-2">
          {features.map((feature, i) => (
            <div key={i} className="card gsap-reveal">
              <div className="card__icon">{feature.icon}</div>
              <h3 className="card__title">{feature.title}</h3>
              <p className="card__text">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

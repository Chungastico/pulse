"use client";

import GradientBlob from "./GradientBlob";

export default function CTADocs() {
  return (
    <section className="section cta-section" id="docs">
      <GradientBlob
        size={600}
        top="50%"
        left="50%"
        opacity={0.15}
        colors={["#620DD9", "#3805F2", "#F26389"]}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="gsap-reveal">
          <h2>¿Quieres entender cómo funciona?</h2>
          <p style={{ margin: "0 auto", textAlign: "center" }}>
            Consulta la documentación técnica completa: arquitectura detallada,
            configuración del hardware, protocolo de captura CSI y análisis de
            resultados.
          </p>
          <div style={{ marginTop: "var(--space-10)", display: "flex", justifyContent: "center", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/docs" className="btn btn--primary">
              Ir a la documentación
              <span className="btn-arrow">→</span>
            </a>
            <a href="#" className="btn btn--secondary">
              Ver repositorio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

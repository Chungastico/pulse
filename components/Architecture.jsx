"use client";

import GradientBlob from "./GradientBlob";

export default function Architecture() {
  const nodes = [
    {
      icon: "📶",
      name: "Router WiFi",
      role: "Emisión de señal 802.11",
    },
    {
      icon: "📟",
      name: "ESP32",
      role: "Captura CSI + extracción",
    },
    {
      icon: "🖥",
      name: "Jetson Orin Nano",
      role: "Procesamiento en tiempo real",
    },
    {
      icon: "📊",
      name: "Visualización",
      role: "Interfaz de resultados",
    },
  ];

  const arrows = [
    "WiFi 802.11",
    "Serial 921,600 baud",
    "Datos procesados",
  ];

  return (
    <section className="section" id="arquitectura">
      <GradientBlob
        size={400}
        bottom="0"
        left="-5%"
        opacity={0.12}
        colors={["#3805F2", "#620DD9", "#3805F2"]}
      />

      <div className="container">
        <div className="section-header gsap-reveal">
          <div className="section-label">06 — Arquitectura</div>
          <h2>Flujo del sistema.</h2>
          <p>
            El router emite señales WiFi estándar. El ESP32 las captura y
            extrae la información CSI de cada paquete. Estos datos se
            transmiten al Jetson Orin Nano vía conexión serial, donde se
            procesan y se visualizan en tiempo real.
          </p>
        </div>

        <div className="arch-flow gsap-reveal">
          {nodes.map((node, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div className="arch-node">
                <div className="arch-node__icon">{node.icon}</div>
                <div className="arch-node__name">{node.name}</div>
                <div className="arch-node__role">{node.role}</div>
              </div>
              {i < nodes.length - 1 && (
                <div className="arch-arrow" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <span>→</span>
                  <span className="arch-arrow__label">{arrows[i]}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Processing details */}
        <div className="grid-3" style={{ marginTop: "var(--space-12)" }}>
          <div className="card gsap-reveal">
            <h3 className="card__title">Filtrado de ruido</h3>
            <p className="card__text">
              Eliminación de variaciones espurias en las subportadoras CSI para
              aislar los cambios causados por actividad humana.
            </p>
          </div>
          <div className="card gsap-reveal">
            <h3 className="card__title">Análisis de variación</h3>
            <p className="card__text">
              Monitoreo de amplitud y cambios temporales en la señal para
              detectar patrones asociados a presencia y movimiento.
            </p>
          </div>
          <div className="card gsap-reveal">
            <h3 className="card__title">Detección de actividad</h3>
            <p className="card__text">
              Identificación de estados del entorno: vacío, presencia estática
              o movimiento activo en el área de cobertura.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

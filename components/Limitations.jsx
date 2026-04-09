"use client";

export default function Limitations() {
  const limitations = [
    {
      title: "Alta dependencia del entorno físico",
      text: "Los cambios en el espacio (mobiliario, puertas, personas estáticas) afectan la señal base y pueden generar falsos positivos.",
    },
    {
      title: "Ruido en la señal CSI",
      text: "Las subportadoras presentan variaciones no relacionadas con actividad humana que requieren filtrado adicional.",
    },
    {
      title: "Detección de persona única",
      text: "El sistema no distingue entre múltiples personas en el mismo espacio — solo detecta cambio general.",
    },
    {
      title: "Sin localización exacta",
      text: "Pulse detecta cambio y actividad, pero no puede determinar la posición exacta de la persona en el espacio.",
    },
    {
      title: "Limitaciones de fase del ESP32",
      text: "La información de fase extraída por el ESP32 no es lo suficientemente precisa para análisis avanzado de dirección.",
    },
    {
      title: "Calibración requerida",
      text: "Cada nuevo entorno necesita una fase inicial de calibración para establecer la línea base de la señal.",
    },
  ];

  return (
    <section className="section" id="limitaciones">
      <div className="container container--narrow">
        <div className="section-header gsap-reveal">
          <div className="section-label">08 — Limitaciones</div>
          <h2>Lo que aún no resolvemos.</h2>
          <p>
            Pulse es un proyecto en desarrollo activo. Estas son las
            limitaciones actuales del sistema.
          </p>
        </div>

        <div>
          {limitations.map((item, i) => (
            <div key={i} className="limitation-item gsap-reveal">
              <div className="limitation-marker">✕</div>
              <div className="limitation-text">
                <strong>{item.title}</strong> — {item.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

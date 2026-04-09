"use client";

export default function UseCases() {
  const cases = [
    {
      icon: "🏠",
      title: "Smart Home",
      text: "Detección de presencia para automatización del hogar sin instalar cámaras ni sensores adicionales.",
    },
    {
      icon: "🏥",
      title: "Monitoreo de pacientes",
      text: "Supervisión de actividad en habitaciones hospitalarias o residencias de adultos mayores preservando la privacidad.",
    },
    {
      icon: "🏢",
      title: "Espacios inteligentes",
      text: "Ocupación de oficinas, salas de reuniones y espacios compartidos para optimización de recursos.",
    },
    {
      icon: "🔒",
      title: "Seguridad pasiva",
      text: "Detección de intrusión en espacios controlados usando la infraestructura WiFi existente.",
    },
  ];

  return (
    <section className="section section--alt" id="casos">
      <div className="container">
        <div className="section-header gsap-reveal">
          <div className="section-label">07 — Casos de uso</div>
          <h2>Aplicaciones reales.</h2>
        </div>

        <div className="grid-4">
          {cases.map((c, i) => (
            <div key={i} className="card gsap-reveal">
              <div className="card__icon">{c.icon}</div>
              <h3 className="card__title">{c.title}</h3>
              <p className="card__text">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

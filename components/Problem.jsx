"use client";

export default function Problem() {
  const cards = [
    {
      icon: "📹",
      title: "Cámaras",
      text: "Los sistemas basados en video requieren infraestructura visual, generan preocupaciones de privacidad y fallan en condiciones de baja luz o espacios reducidos.",
    },
    {
      icon: "🔴",
      title: "Sensores PIR",
      text: "Los sensores de movimiento infrarrojo solo detectan presencia binaria, son fáciles de evadir con movimiento lento, y no ofrecen granularidad sobre el tipo de actividad.",
    },
    {
      icon: "⌚",
      title: "Wearables",
      text: "Los dispositivos portátiles requieren cooperación del usuario, no escalan a espacios públicos, y presentan barreras de adopción significativas.",
    },
  ];

  return (
    <section className="section section--alt" id="problema">
      <div className="container">
        <div className="section-header gsap-reveal">
          <div className="section-label">01 — El problema</div>
          <h2>
            La detección tradicional tiene
            <br />
            un costo invisible.
          </h2>
        </div>

        <div className="grid-3">
          {cards.map((card, i) => (
            <div key={i} className="card gsap-reveal">
              <div className="card__icon">{card.icon}</div>
              <h3 className="card__title">{card.title}</h3>
              <p className="card__text">{card.text}</p>
            </div>
          ))}
        </div>

        <div className="conclusion gsap-reveal">
          <p>
            No existía una forma de detectar actividad humana que fuera
            no intrusiva, que preservara la privacidad, y que funcionara
            con infraestructura ya existente.
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "📡",
      title: "Captura",
      text: "El ESP32 se conecta a la red WiFi y extrae datos CSI de cada paquete recibido — amplitud y fase de cada subportadora OFDM.",
    },
    {
      number: "02",
      icon: "🔌",
      title: "Transmisión",
      text: "Los datos CSI se envían por conexión serial a 921,600 baud hacia el Jetson Orin Nano para procesamiento.",
    },
    {
      number: "03",
      icon: "🧠",
      title: "Procesamiento",
      text: "El Jetson analiza las variaciones en la señal en tiempo real, filtrando ruido y detectando patrones asociados a actividad humana.",
    },
    {
      number: "04",
      icon: "📊",
      title: "Visualización",
      text: "Los resultados se presentan en una interfaz gráfica que muestra la variación de señal y el estado de detección en tiempo real.",
    },
  ];

  return (
    <section className="section section--alt" id="funcionamiento">
      <div className="container">
        <div className="section-header gsap-reveal">
          <div className="section-label">03 — Cómo funciona</div>
          <h2>De la señal al dato.</h2>
        </div>

        <div className="steps-container">
          {steps.map((step, i) => (
            <div key={i} className="step gsap-reveal">
              <div className="step__number">{step.number}</div>
              <div className="step__icon">{step.icon}</div>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
              {i < steps.length - 1 && (
                <div className="step__connector" aria-hidden="true"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

export default function TechStack() {
  const hardware = [
    {
      icon: "📟",
      name: "ESP32",
      desc: "Microcontrolador WiFi con soporte CSI",
      tags: ["Captura de datos", "Conexión serial"],
    },
    {
      icon: "🖥",
      name: "Jetson Orin Nano Super",
      desc: "Edge computing con GPU integrada",
      tags: ["Procesamiento en tiempo real", "GPU CUDA"],
    },
    {
      icon: "📶",
      name: "Router WiFi",
      desc: "Access point estándar 2.4/5GHz",
      tags: ["Fuente de señal CSI", "802.11n/ac"],
    },
  ];

  const software = [
    {
      icon: "⚙️",
      name: "ESP-IDF",
      desc: "Framework de firmware para ESP32",
      tags: ["CSI extraction", "UART"],
    },
    {
      icon: "🐍",
      name: "Python",
      desc: "Procesamiento y análisis de datos",
      tags: ["Serial", "Visualización"],
    },
    {
      icon: "🔗",
      name: "UART Serial",
      desc: "Comunicación ESP32 → Jetson",
      tags: ["921,600 baud", "Baja latencia"],
    },
    {
      icon: "📊",
      name: "Matplotlib",
      desc: "Visualización de señales en tiempo real",
      tags: ["Gráficas CSI", "Tiempo real"],
    },
  ];

  return (
    <section className="section section--alt" id="stack">
      <div className="container">
        <div className="section-header gsap-reveal">
          <div className="section-label">05 — Stack tecnológico</div>
          <h2>Hardware y software.</h2>
        </div>

        <div style={{ marginBottom: "var(--space-12)" }}>
          <h3 className="gsap-reveal" style={{ marginBottom: "var(--space-6)", color: "var(--gray-300)", fontSize: "var(--text-sm)", fontFamily: "var(--font-body)", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Hardware
          </h3>
          <div className="grid-3">
            {hardware.map((item, i) => (
              <div key={i} className="tech-card gsap-reveal">
                <div className="tech-card__icon">{item.icon}</div>
                <div className="tech-card__content">
                  <div className="tech-card__name">{item.name}</div>
                  <div className="tech-card__desc">{item.desc}</div>
                  <div className="tech-card__tags">
                    {item.tags.map((tag, j) => (
                      <span key={j} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="gsap-reveal" style={{ marginBottom: "var(--space-6)", color: "var(--gray-300)", fontSize: "var(--text-sm)", fontFamily: "var(--font-body)", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Software
          </h3>
          <div className="grid-4">
            {software.map((item, i) => (
              <div key={i} className="tech-card gsap-reveal">
                <div className="tech-card__icon">{item.icon}</div>
                <div className="tech-card__content">
                  <div className="tech-card__name">{item.name}</div>
                  <div className="tech-card__desc">{item.desc}</div>
                  <div className="tech-card__tags">
                    {item.tags.map((tag, j) => (
                      <span key={j} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import SignalWave from "./SignalWave";
import GradientBlob from "./GradientBlob";

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      {/* Decorative blobs */}
      <GradientBlob
        size={700}
        top="-20%"
        right="-15%"
        opacity={0.35}
      />
      <GradientBlob
        size={400}
        bottom="-10%"
        left="-5%"
        opacity={0.2}
        colors={["#3805F2", "#620DD9", "#F26389"]}
      />

      <div className="container">
        <div className="hero__content gsap-reveal">
          <div className="hero__badge">
            <span className="badge">
              <span className="badge__dot"></span>
              Detección de actividad · WiFi CSI
            </span>
          </div>

          <h1 className="hero__title">
            Detecta presencia humana{" "}
            <span className="gradient-text">usando solo WiFi.</span>
          </h1>

          <p className="hero__subtitle">
            Pulse analiza las variaciones de Channel State Information para
            identificar actividad en tiempo real — sin cámaras, sin sensores
            físicos, sin comprometer la privacidad.
          </p>

          <div className="hero__ctas">
            <a href="/docs" className="btn btn--primary">
              Ver documentación
              <span className="btn-arrow">→</span>
            </a>
            <a href="#solucion" className="btn btn--secondary">
              Explorar el sistema
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <SignalWave />
        </div>
      </div>
    </section>
  );
}

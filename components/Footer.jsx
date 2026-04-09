"use client";

export default function Footer() {
  const navLinks = [
    { label: "Problema", href: "#problema" },
    { label: "Solución", href: "#solucion" },
    { label: "Demo", href: "#demo" },
    { label: "Stack", href: "#stack" },
    { label: "Arquitectura", href: "#arquitectura" },
  ];

  const projectLinks = [
    { label: "Documentación", href: "#" },
    { label: "Repositorio", href: "#" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div>
            <div className="navbar__logo" style={{ marginBottom: 0 }}>
              <span className="navbar__logo-dot"></span>
              Pulse
            </div>
            <p className="footer__brand-desc">
              Detección de actividad humana por señales WiFi.
              Sistema no intrusivo basado en Channel State Information.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="footer__heading">Navegación</div>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="footer__link">
                {link.label}
              </a>
            ))}
          </div>

          {/* Project */}
          <div>
            <div className="footer__heading">Proyecto</div>
            {projectLinks.map((link) => (
              <a key={link.label} href={link.href} className="footer__link">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__bottom-text">
            Desarrollado por Gabriel Campos y Josue Pineda
          </span>
          <span className="footer__bottom-text">
            2025 — Proyecto académico
          </span>
        </div>
      </div>
    </footer>
  );
}

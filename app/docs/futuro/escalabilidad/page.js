"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";

const headings = [
  { id: "escalabilidad-horizontal", text: "Escalabilidad horizontal", level: 2 },
  { id: "escalabilidad-funcional", text: "Escalabilidad funcional", level: 2 },
  { id: "integraciones", text: "Integraciones potenciales", level: 2 },
];

export default function EscalabilidadPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Escalabilidad"
          description="Cómo puede crecer el sistema Pulse en el futuro."
        >
          <h2 id="escalabilidad-horizontal">Escalabilidad horizontal</h2>
          <p>
            El diseño actual permite escalar de varias formas:
          </p>
          <ul>
            <li>
              <strong>Más nodos de captura</strong> — Añadir más pares ESP32 AP/STA para cubrir 
              espacios más grandes. Cada par puede reportar a un Jetson central.
            </li>
            <li>
              <strong>Múltiples Jetson</strong> — En instalaciones grandes, cada zona puede tener 
              su propio procesador con un servidor central de agregación.
            </li>
            <li>
              <strong>Edge computing</strong> — Procesar en el borde (Jetson) y solo enviar 
              alertas/resúmenes a la nube.
            </li>
          </ul>

          <h2 id="escalabilidad-funcional">Escalabilidad funcional</h2>
          <ul>
            <li>
              <strong>De detección a clasificación</strong> — Pasar de detectar "hay movimiento" a 
              clasificar "qué tipo de actividad".
            </li>
            <li>
              <strong>De un espacio a múltiples</strong> — Coordinar detección entre habitaciones.
            </li>
            <li>
              <strong>De visualización a automatización</strong> — Integrar con sistemas domóticos 
              para respuestas automáticas.
            </li>
          </ul>

          <h2 id="integraciones">Integraciones potenciales</h2>
          <ul>
            <li><strong>Home Assistant</strong> — Integrar como sensor de presencia.</li>
            <li><strong>MQTT</strong> — Publicar eventos de detección en broker MQTT.</li>
            <li><strong>InfluxDB + Grafana</strong> — Almacenamiento temporal y dashboards.</li>
            <li><strong>Cloud (AWS/GCP)</strong> — Entrenamiento de modelos ML en la nube.</li>
            <li><strong>API REST</strong> — Exponer datos de detección vía HTTP para integraciones.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

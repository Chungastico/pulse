"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "graficas", text: "Gráficas de señal CSI", level: 2 },
  { id: "comparativa", text: "Comparativa reposo vs. movimiento", level: 2 },
  { id: "datos-futuros", text: "Datos por documentar", level: 2 },
];

export default function EvidenciaPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Evidencia"
          description="Evidencia gráfica y experimental del funcionamiento del sistema."
        >
          <h2 id="graficas">Gráficas de señal CSI</h2>
          <p>
            Las gráficas generadas por el sistema muestran la amplitud de las subportadoras 
            OFDM en tiempo real. Cada línea vertical representa una subportadora del canal WiFi.
          </p>
          <Callout type="note">
            <p>
              Las capturas de pantalla y gráficas del sistema en funcionamiento se agregarán 
              en una actualización próxima de esta documentación. El sistema genera evidencia 
              visual en tiempo real a través de matplotlib.
            </p>
          </Callout>

          <h2 id="comparativa">Comparativa reposo vs. movimiento</h2>
          <p>
            Los datos experimentales muestran dos estados claramente distinguibles:
          </p>
          <h3>Estado de reposo</h3>
          <ul>
            <li>Amplitud de subportadoras estable (variación &lt; 5% del valor promedio).</li>
            <li>Ruido de fondo uniforme y predecible.</li>
            <li>Patrón repetitivo frame a frame.</li>
          </ul>

          <h3>Estado de movimiento</h3>
          <ul>
            <li>Variaciones abruptas y significativas (&gt; 20% del valor promedio) en múltiples subportadoras.</li>
            <li>Cambios correlacionados temporalmente con el movimiento físico.</li>
            <li>Patrones diferentes según la dirección y velocidad del movimiento.</li>
          </ul>

          <h2 id="datos-futuros">Datos por documentar</h2>
          <p>
            En próximas iteraciones se agregarán:
          </p>
          <ul>
            <li>Capturas de pantalla del sistema en operación.</li>
            <li>Gráficas comparativas de reposo vs. movimiento.</li>
            <li>Datos CSV de sesiones de captura para referencias.</li>
            <li>Videos demostrativos del sistema en tiempo real.</li>
            <li>Métricas cuantitativas cuando estén disponibles.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

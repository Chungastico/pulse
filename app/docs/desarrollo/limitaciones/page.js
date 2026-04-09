"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";

const headings = [
  { id: "limitaciones-hardware", text: "Limitaciones de hardware", level: 2 },
  { id: "limitaciones-software", text: "Limitaciones de software", level: 2 },
  { id: "limitaciones-del-metodo", text: "Limitaciones del método", level: 2 },
];

export default function LimitacionesPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Limitaciones"
          description="Limitaciones actuales del sistema y sus implicaciones."
        >
          <h2 id="limitaciones-hardware">Limitaciones de hardware</h2>
          <ul>
            <li><strong>Sin información de fase confiable</strong> — El ESP32 provee fase pero con alta variabilidad, haciéndola inútil para técnicas que la requieren (como AoA).</li>
            <li><strong>Antena única</strong> — La mayoría de ESP32 DevKit tienen una sola antena, limitando las capacidades de análisis espacial.</li>
            <li><strong>Resolución temporal</strong> — La tasa de paquetes CSI depende del tráfico WiFi, no es configurable directamente como frecuencia de muestreo.</li>
            <li><strong>Procesamiento limitado en ESP32</strong> — No es viable hacer procesamiento pesado en el microcontrolador, todo se delega al Jetson.</li>
          </ul>

          <h2 id="limitaciones-software">Limitaciones de software</h2>
          <ul>
            <li><strong>Sin Machine Learning</strong> — La versión actual no incluye modelos entrenados para clasificación automática.</li>
            <li><strong>Visualización básica</strong> — matplotlib no es ideal para dashboards interactivos en producción.</li>
            <li><strong>Sin persistencia estructurada</strong> — Los datos se guardan en CSV plano, sin base de datos.</li>
            <li><strong>Sin interfaz web</strong> — No hay dashboard accesible remotamente.</li>
          </ul>

          <h2 id="limitaciones-del-metodo">Limitaciones del método</h2>
          <ul>
            <li><strong>Sensibilidad al entorno</strong> — Cada espacio físico requiere ajustar umbrales y observar la línea base.</li>
            <li><strong>No distingue personas</strong> — El sistema detecta "actividad" pero no puede distinguir entre 1 o más personas.</li>
            <li><strong>No localiza</strong> — Con 2 ESP32 no es posible triangular la posición de una persona.</li>
            <li><strong>Falsos positivos</strong> — Movimientos de objetos (puertas, ventiladores) pueden generar detecciones falsas.</li>
            <li><strong>Sin métricas formales</strong> — No se ha evaluado precisión, recall ni F1-score contra ground truth.</li>
            <li><strong>Solo indoor</strong> — El sistema está diseñado y probado solo para espacios interiores.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

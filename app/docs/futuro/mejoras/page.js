"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "machine-learning", text: "Machine Learning", level: 2 },
  { id: "visualizacion-avanzada", text: "Visualización avanzada", level: 2 },
  { id: "multi-nodo", text: "Sistema multi-nodo", level: 2 },
  { id: "estabilidad", text: "Mejoras de estabilidad", level: 2 },
  { id: "metricas", text: "Métricas formales", level: 2 },
];

export default function MejorasPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Mejoras planificadas"
          description="Roadmap de mejoras para futuras versiones del sistema."
        >
          <h2 id="machine-learning">Machine Learning</h2>
          <p>
            La integración de modelos de ML es la mejora más significativa planificada:
          </p>
          <ul>
            <li><strong>Clasificación de actividades</strong> — Distinguir entre caminar, sentarse, caer, gestos.</li>
            <li><strong>Detección de anomalías</strong> — Identificar patrones inusuales automáticamente.</li>
            <li><strong>Modelos ligeros</strong> — CNN o LSTM optimizados para el Jetson (TensorRT).</li>
            <li><strong>Aprendizaje continuo</strong> — Adaptar el modelo al entorno específico con el tiempo.</li>
          </ul>

          <Callout type="note">
            <p>
              El Jetson Orin Nano con 40 TOPS de rendimiento en inferencia es ideal para 
              ejecutar estos modelos en tiempo real sin hardware adicional.
            </p>
          </Callout>

          <h2 id="visualizacion-avanzada">Visualización avanzada</h2>
          <ul>
            <li><strong>Dashboard web</strong> — Interfaz accesible vía navegador con gráficas interactivas.</li>
            <li><strong>Heatmaps 2D</strong> — Visualización espacial de la actividad detectada.</li>
            <li><strong>Historial</strong> — Timeline de actividad con zoom y filtros.</li>
            <li><strong>Alertas</strong> — Notificaciones cuando se detecta actividad o inactividad prolongada.</li>
          </ul>

          <h2 id="multi-nodo">Sistema multi-nodo</h2>
          <p>
            Usar más de 2 ESP32 para mejorar capacidades:
          </p>
          <ul>
            <li><strong>Triangulación</strong> — Con 3+ nodos, estimar la posición de la persona.</li>
            <li><strong>Cobertura</strong> — Cubrir áreas más grandes con múltiples pares AP/STA.</li>
            <li><strong>Redundancia</strong> — Mejorar la confiabilidad con datos de múltiples fuentes.</li>
          </ul>

          <h2 id="estabilidad">Mejoras de estabilidad</h2>
          <ul>
            <li>Reconexión automática si la comunicación se interrumpe.</li>
            <li>Buffer circular para manejar picos de datos.</li>
            <li>Logging estructurado para debug y análisis post-hoc.</li>
            <li>Calibración automática de línea base.</li>
          </ul>

          <h2 id="metricas">Métricas formales</h2>
          <ul>
            <li>Recolección de ground truth etiquetado (con video sincronizado).</li>
            <li>Cálculo de precisión, recall y F1-score.</li>
            <li>Comparación con sensores PIR como baseline.</li>
            <li>Evaluación en múltiples entornos y condiciones.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

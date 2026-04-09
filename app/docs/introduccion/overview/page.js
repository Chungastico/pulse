"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import Callout from "@/components/docs/Callout";
import InlineCode from "@/components/docs/InlineCode";

const headings = [
  { id: "que-es-pulse", text: "¿Qué es Pulse?", level: 2 },
  { id: "como-funciona", text: "¿Cómo funciona?", level: 2 },
  { id: "que-no-es-pulse", text: "¿Qué NO es Pulse?", level: 2 },
  { id: "por-que-importa", text: "¿Por qué importa?", level: 2 },
  { id: "estado-actual", text: "Estado actual", level: 2 },
];

export default function OverviewPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Overview"
          description="Visión general de Pulse: qué es, cómo funciona y por qué existe este proyecto."
        >
          <h2 id="que-es-pulse">¿Qué es Pulse?</h2>
          <p>
            <strong>Pulse</strong> es un sistema de detección de actividad humana basado en señales WiFi. 
            Utiliza <strong>Channel State Information (CSI)</strong> para identificar cambios en el entorno 
            en tiempo real, sin necesidad de cámaras, sensores físicos ni dispositivos sobre las personas.
          </p>
          <p>
            Cuando una persona se mueve en un espacio donde hay señal WiFi, su cuerpo altera la propagación 
            de la señal inalámbrica. Pulse captura y analiza estas alteraciones para determinar si hay 
            actividad o movimiento en el área monitoreada.
          </p>

          <h2 id="como-funciona">¿Cómo funciona?</h2>
          <p>
            El sistema se compone de tres elementos principales:
          </p>
          <ul>
            <li>
              <strong>ESP32 Access Point (AP)</strong> — Crea una red WiFi dedicada para la captura de datos.
            </li>
            <li>
              <strong>ESP32 Station (STA)</strong> — Se conecta a la red y genera tráfico WiFi constante. 
              Durante esta comunicación, se extrae el CSI de cada paquete recibido.
            </li>
            <li>
              <strong>Jetson Orin Nano</strong> — Recibe los datos CSI vía conexión serial USB, procesa la 
              información en tiempo real y genera visualizaciones que muestran la correlación entre 
              movimiento humano y variaciones en la señal.
            </li>
          </ul>

          <Callout type="note">
            <p>
              CSI (Channel State Information) describe cómo una señal WiFi se propaga entre transmisor 
              y receptor. Incluye información sobre amplitud y fase de cada subportadora OFDM, lo que 
              permite detectar cambios sutiles en el entorno.
            </p>
          </Callout>

          <h2 id="que-no-es-pulse">¿Qué NO es Pulse?</h2>
          <p>
            Es importante establecer las expectativas correctas sobre el alcance actual del proyecto:
          </p>
          <ul>
            <li>No es un sistema de vigilancia — no captura imágenes ni video.</li>
            <li>No mide señales biométricas directas (frecuencia cardíaca, respiración, etc.).</li>
            <li>No localiza con precisión la posición exacta de una persona.</li>
            <li>No distingue entre múltiples personas en el mismo espacio.</li>
            <li>No es un producto comercial — es un proyecto de investigación y experimentación.</li>
          </ul>

          <h2 id="por-que-importa">¿Por qué importa?</h2>
          <p>
            Los sistemas tradicionales de detección de presencia dependen de tecnologías que presentan 
            problemas significativos:
          </p>
          <ul>
            <li>
              <strong>Cámaras</strong> — Problemas de privacidad, requieren línea de visión directa, 
              sensibles a condiciones de iluminación.
            </li>
            <li>
              <strong>Sensores PIR</strong> — Detectan solo movimiento activo, no presencia estática, 
              rango limitado.
            </li>
            <li>
              <strong>Wearables</strong> — Requieren que la persona lleve un dispositivo, intrusivos, 
              necesitan carga y mantenimiento.
            </li>
          </ul>
          <p>
            Pulse explora una alternativa <strong>no intrusiva</strong> que aprovecha infraestructura WiFi 
            existente. La señal WiFi atraviesa paredes, no requiere iluminación y no compromete la 
            privacidad visual de las personas.
          </p>

          <h2 id="estado-actual">Estado actual</h2>
          <p>
            El sistema se encuentra en una fase funcional de investigación:
          </p>
          <ul>
            <li>✅ Detección de movimiento en tiempo real verificada</li>
            <li>✅ Visualización de correlación entre movimiento y señal CSI</li>
            <li>✅ Sistema ejecutándose en hardware real (ESP32 + Jetson Orin Nano)</li>
            <li>✅ Pipeline completo: captura → transmisión → procesamiento → visualización</li>
            <li>⏳ Métricas formales de precisión (en desarrollo)</li>
            <li>⏳ Integración de Machine Learning para clasificación</li>
          </ul>

          <Callout type="tip">
            <p>
              Si quieres replicar este sistema desde cero, dirígete a la sección 
              de <a href="/docs/replicacion/requisitos">Replicación</a> para seguir la guía paso a paso.
            </p>
          </Callout>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "objetivo-general", text: "Objetivo general", level: 2 },
  { id: "objetivos-especificos", text: "Objetivos específicos", level: 2 },
  { id: "problema-a-resolver", text: "Problema a resolver", level: 2 },
  { id: "propuesta-de-valor", text: "Propuesta de valor", level: 2 },
];

export default function ObjetivoPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Objetivo del proyecto"
          description="Qué busca lograr Pulse y el problema específico que resuelve."
        >
          <h2 id="objetivo-general">Objetivo general</h2>
          <p>
            Diseñar e implementar un sistema funcional de detección de actividad humana basado en el 
            análisis de Channel State Information (CSI) de señales WiFi, utilizando hardware accesible 
            (ESP32) y procesamiento en tiempo real (Jetson Orin Nano).
          </p>

          <h2 id="objetivos-especificos">Objetivos específicos</h2>
          <ol>
            <li>
              <strong>Captura de CSI</strong> — Configurar dos dispositivos ESP32 (AP y STA) para generar 
              tráfico WiFi y extraer información del canal inalámbrico en cada paquete transmitido.
            </li>
            <li>
              <strong>Transmisión de datos</strong> — Establecer comunicación serial confiable entre el 
              ESP32 y el Jetson Orin Nano a 921600 baud para transmisión en tiempo real.
            </li>
            <li>
              <strong>Procesamiento</strong> — Desarrollar scripts en Python que parseen los datos CSI 
              crudos, extraigan amplitud por subportadora y calculen variaciones temporales.
            </li>
            <li>
              <strong>Visualización</strong> — Generar gráficas en tiempo real que evidencien la 
              correlación entre movimiento humano y alteraciones en la señal WiFi.
            </li>
            <li>
              <strong>Documentación</strong> — Crear documentación técnica completa que permita a 
              cualquier persona replicar el sistema de forma independiente.
            </li>
          </ol>

          <h2 id="problema-a-resolver">Problema a resolver</h2>
          <p>
            Los sistemas de detección de presencia actuales presentan limitaciones fundamentales:
          </p>
          <ul>
            <li>
              Las cámaras comprometen la privacidad y requieren condiciones específicas de iluminación 
              y ángulo.
            </li>
            <li>
              Los sensores PIR solo detectan movimiento activo, no presencia estática, y tienen un 
              rango efectivo limitado.
            </li>
            <li>
              Los dispositivos wearable son intrusivos y dependen de la cooperación del usuario.
            </li>
            <li>
              No existen soluciones accesibles y bien documentadas para experimentar con detección 
              basada en CSI WiFi.
            </li>
          </ul>

          <Callout type="note">
            <p>
              Pulse no pretende reemplazar sistemas comerciales de seguridad. Su objetivo es 
              demostrar la viabilidad técnica de la detección por WiFi CSI y servir como base 
              para investigación futura.
            </p>
          </Callout>

          <h2 id="propuesta-de-valor">Propuesta de valor</h2>
          <p>
            Pulse ofrece una alternativa no intrusiva que:
          </p>
          <ul>
            <li>No requiere hardware especializado costoso — usa ESP32 (~$5 USD) y Jetson Nano.</li>
            <li>Respeta la privacidad — no captura imágenes ni audio.</li>
            <li>Penetra obstáculos — la señal WiFi atraviesa paredes y muebles.</li>
            <li>Funciona en cualquier condición de iluminación.</li>
            <li>Es completamente replicable con componentes comerciales estándar.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

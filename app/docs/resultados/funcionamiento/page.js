"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "funcionalidades-confirmadas", text: "Funcionalidades confirmadas", level: 2 },
  { id: "pipeline-completo", text: "Pipeline completo", level: 2 },
  { id: "observaciones", text: "Observaciones experimentales", level: 2 },
];

export default function FuncionamientoPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Qué funciona"
          description="Estado actual de funcionalidades verificadas del sistema."
        >
          <h2 id="funcionalidades-confirmadas">Funcionalidades confirmadas</h2>
          <ul>
            <li>✅ <strong>Red WiFi dedicada</strong> — El ESP32 AP crea la red de forma estable y persistente.</li>
            <li>✅ <strong>Conexión automática</strong> — El ESP32 STA se conecta al AP sin intervención manual.</li>
            <li>✅ <strong>Extracción de CSI</strong> — Los callbacks de ESP-IDF capturan datos CSI en cada paquete.</li>
            <li>✅ <strong>Transmisión serial</strong> — Datos CSI llegan al Jetson a 921600 baud de forma confiable.</li>
            <li>✅ <strong>Parsing de datos</strong> — Los scripts Python interpretan correctamente el formato CSI.</li>
            <li>✅ <strong>Visualización en tiempo real</strong> — Las gráficas muestran las subportadoras correctamente.</li>
            <li>✅ <strong>Detección de movimiento</strong> — Se observa correlación clara entre movimiento y variaciones en la señal.</li>
          </ul>

          <h2 id="pipeline-completo">Pipeline completo</h2>
          <p>
            El pipeline de datos funciona de extremo a extremo:
          </p>
          <ol>
            <li>AP crea red → STA se conecta → CSI se extrae → datos llegan al Jetson → se parsean → se grafican.</li>
          </ol>
          <p>
            El sistema ha sido probado en sesiones continuas de prueba, demostrando estabilidad 
            sostenida durante el período de operación.
          </p>

          <h2 id="observaciones">Observaciones experimentales</h2>
          <p>
            Durante las pruebas se han observado los siguientes comportamientos:
          </p>
          <ul>
            <li>
              <strong>Reposo</strong> — Cuando no hay personas en el área, la amplitud de las 
              subportadoras permanece relativamente estable, con variaciones menores (ruido de fondo).
            </li>
            <li>
              <strong>Movimiento</strong> — Cuando una persona camina entre los ESP32, se observan 
              variaciones significativas y rápidas en múltiples subportadoras simultáneamente.
            </li>
            <li>
              <strong>Presencia estática</strong> — Una persona quieta produce cambios sutiles, 
              detectables pero menos pronunciados que el movimiento activo.
            </li>
            <li>
              <strong>Distancia</strong> — La sensibilidad disminuye con la distancia a la línea 
              entre los ESP32.
            </li>
          </ul>

          <Callout type="note">
            <p>
              Estas observaciones son cualitaturas. No se han realizado mediciones formales 
              de precisión o sensibilidad contra ground truth etiquetado.
            </p>
          </Callout>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

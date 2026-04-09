"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "dentro-del-alcance", text: "Dentro del alcance", level: 2 },
  { id: "fuera-del-alcance", text: "Fuera del alcance", level: 2 },
  { id: "supuestos", text: "Supuestos", level: 2 },
];

export default function AlcancePage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Alcance"
          description="Qué incluye y qué no incluye esta versión del proyecto."
        >
          <h2 id="dentro-del-alcance">Dentro del alcance</h2>
          <ul>
            <li>Configuración de red WiFi entre dos ESP32 (AP + STA).</li>
            <li>Extracción y transmisión de datos CSI vía serial USB.</li>
            <li>Parsing de datos CSI crudos en Python.</li>
            <li>Visualización en tiempo real de amplitud por subportadora.</li>
            <li>Detección de cambios en el entorno (movimiento vs. reposo).</li>
            <li>Ejecución sobre Jetson Orin Nano con Ubuntu.</li>
            <li>Documentación técnica completa para replicación.</li>
          </ul>

          <h2 id="fuera-del-alcance">Fuera del alcance</h2>
          <ul>
            <li>Clasificación automática de actividades (caminar, sentarse, caer).</li>
            <li>Localización precisa de personas en el espacio.</li>
            <li>Distinción entre múltiples personas.</li>
            <li>Integración con sistemas domóticos o de seguridad.</li>
            <li>Aplicación móvil o dashboard web.</li>
            <li>Modelos de Machine Learning entrenados.</li>
            <li>Métricas formales de precisión, recall o F1-score.</li>
          </ul>

          <Callout type="warning">
            <p>
              Esta es la primera versión funcional del sistema. Muchas de las funcionalidades 
              fuera del alcance están planificadas para iteraciones futuras. Consulta la 
              sección <a href="/docs/futuro/mejoras">Mejoras planificadas</a>.
            </p>
          </Callout>

          <h2 id="supuestos">Supuestos</h2>
          <ul>
            <li>El usuario tiene acceso a los componentes de hardware listados.</li>
            <li>El entorno de pruebas es un espacio interior (indoor).</li>
            <li>Se dispone de una conexión eléctrica estable para todos los dispositivos.</li>
            <li>El usuario tiene conocimientos básicos de terminal Linux, Python y programación embebida.</li>
            <li>ESP-IDF está instalado o el usuario puede instalarlo siguiendo la documentación oficial.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

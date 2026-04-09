"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";

const headings = [
  { id: "seguridad-del-hogar", text: "Seguridad del hogar", level: 2 },
  { id: "cuidado-de-personas", text: "Cuidado de personas mayores", level: 2 },
  { id: "espacios-inteligentes", text: "Espacios inteligentes", level: 2 },
  { id: "investigacion", text: "Investigación académica", level: 2 },
];

export default function CasosDeUsoPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Casos de uso"
          description="Aplicaciones potenciales de la detección de actividad por WiFi CSI."
        >
          <h2 id="seguridad-del-hogar">Seguridad del hogar</h2>
          <p>
            Detección de intrusión sin necesidad de cámaras. El sistema puede alertar cuando 
            detecta movimiento en un espacio que debería estar vacío, respetando la privacidad 
            de los habitantes.
          </p>
          <ul>
            <li>No captura imágenes — ideal para dormitorios y baños.</li>
            <li>Funciona en oscuridad total — no depende de iluminación.</li>
            <li>Puede complementar sensores de puertas y ventanas.</li>
          </ul>

          <h2 id="cuidado-de-personas">Cuidado de personas mayores</h2>
          <p>
            Monitoreo de actividad para adultos mayores que viven solos. El sistema puede 
            detectar inactividad prolongada que podría indicar una situación de emergencia.
          </p>
          <ul>
            <li>No requiere que la persona lleve ningún dispositivo.</li>
            <li>Puede detectar caídas (cambio abrupto de movimiento a inactividad).</li>
            <li>Monitoreo continuo sin intrusión visual.</li>
          </ul>

          <h2 id="espacios-inteligentes">Espacios inteligentes</h2>
          <p>
            Automatización de espacios basada en presencia:
          </p>
          <ul>
            <li>Encender/apagar luces y climatización según presencia.</li>
            <li>Conteo de ocupación en oficinas o salas de reuniones.</li>
            <li>Optimización energética en edificios.</li>
          </ul>

          <h2 id="investigacion">Investigación académica</h2>
          <p>
            Pulse sirve como plataforma para investigación en:
          </p>
          <ul>
            <li>Análisis de propagación de señales WiFi indoor.</li>
            <li>Desarrollo de algoritmos de detección de actividad.</li>
            <li>Experimentación con Machine Learning aplicado a señales inalámbricas.</li>
            <li>Estudio de CSI y su relación con el entorno físico.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

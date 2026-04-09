"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "ruido-en-la-senal", text: "Ruido en la señal", level: 2 },
  { id: "estabilidad-serial", text: "Estabilidad de la comunicación serial", level: 2 },
  { id: "calibracion", text: "Calibración del entorno", level: 2 },
  { id: "interpretacion-de-datos", text: "Interpretación de datos", level: 2 },
  { id: "reproducibilidad", text: "Reproducibilidad", level: 2 },
];

export default function RetosPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Retos"
          description="Desafíos técnicos encontrados durante el desarrollo del proyecto."
        >
          <h2 id="ruido-en-la-senal">Ruido en la señal</h2>
          <p>
            El principal reto ha sido separar la señal útil del ruido. La señal CSI es inherentemente 
            ruidosa porque:
          </p>
          <ul>
            <li>Otros dispositivos WiFi en el mismo canal generan interferencia.</li>
            <li>Reflexiones multipath del entorno crean patrones complejos.</li>
            <li>El hardware del ESP32 tiene limitaciones en la precisión de las mediciones.</li>
            <li>Variaciones de temperatura y humedad afectan la propagación de la señal.</li>
          </ul>
          <Callout type="note">
            <p>
              El ESP32 no proporciona información de fase confiable, solo amplitud. Esto limita 
              las técnicas de análisis disponibles comparado con plataformas como Intel 5300.
            </p>
          </Callout>

          <h2 id="estabilidad-serial">Estabilidad de la comunicación serial</h2>
          <p>
            A 921600 baud, la comunicación serial requirió ajustes para ser confiable:
          </p>
          <ul>
            <li>Cables USB de baja calidad causan pérdida de bytes.</li>
            <li>Buffers seriales insuficientes pierden datos cuando el procesamiento es lento.</li>
            <li>Necesidad de manejo robusto de errores en el parsing (líneas truncadas).</li>
          </ul>

          <h2 id="calibracion">Calibración del entorno</h2>
          <p>
            Cada entorno físico produce una "línea base" diferente en la señal CSI:
          </p>
          <ul>
            <li>Un espacio abierto produce señales diferentes a una habitación con muebles.</li>
            <li>La posición y orientación de los ESP32 afecta significativamente los resultados.</li>
            <li>No hay un proceso de calibración automático — se requiere observación manual.</li>
          </ul>

          <h2 id="interpretacion-de-datos">Interpretación de datos</h2>
          <p>
            Interpretar las variaciones de CSI para determinar presencia vs. no-presencia presentó 
            desafíos:
          </p>
          <ul>
            <li>Definir umbrales de variación que indiquen movimiento real.</li>
            <li>Diferenciar movimiento humano de otros cambios ambientales (ventiladores, puertas).</li>
            <li>Las subportadoras tienen diferentes niveles de sensibilidad al movimiento.</li>
          </ul>

          <h2 id="reproducibilidad">Reproducibilidad</h2>
          <p>
            Garantizar que el sistema sea replicable por otros:
          </p>
          <ul>
            <li>Documentar cada paso sin asumir conocimiento previo.</li>
            <li>Manejar diferencias en versiones de ESP-IDF y Python.</li>
            <li>Adaptar a diferentes modelos de ESP32 (variaciones en el pinout USB).</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

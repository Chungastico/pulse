"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "diagrama-general", text: "Diagrama general", level: 2 },
  { id: "capa-de-captura", text: "Capa de captura", level: 2 },
  { id: "capa-de-transmision", text: "Capa de transmisión", level: 2 },
  { id: "capa-de-procesamiento", text: "Capa de procesamiento", level: 2 },
  { id: "capa-de-visualizacion", text: "Capa de visualización", level: 2 },
];

export default function ArquitecturaPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Arquitectura"
          description="Cómo se organiza el sistema Pulse a nivel de hardware, comunicación y software."
        >
          <h2 id="diagrama-general">Diagrama general</h2>
          <p>
            Pulse sigue una arquitectura de tres capas que separa la captura de señales, 
            la transmisión de datos y el procesamiento/visualización:
          </p>

          <CodeBlock filename="Arquitectura del sistema" language="text">{`┌─────────────────┐     WiFi 802.11     ┌─────────────────┐
│   ESP32 (AP)    │◄───────────────────►│   ESP32 (STA)   │
│   Access Point  │   Canal dedicado     │   Station       │
│   Crea la red   │                     │   Genera tráfico│
└─────────────────┘                     └────────┬────────┘
                                                 │
                                          Serial USB
                                         921600 baud
                                                 │
                                        ┌────────▼────────┐
                                        │  Jetson Orin    │
                                        │  Nano           │
                                        │                 │
                                        │  • Parsing CSI  │
                                        │  • Análisis     │
                                        │  • Visualización│
                                        └─────────────────┘`}</CodeBlock>

          <h2 id="capa-de-captura">Capa de captura</h2>
          <p>
            La capa de captura está compuesta por los dos dispositivos ESP32:
          </p>
          <ul>
            <li>
              <strong>ESP32 AP (Access Point)</strong> — Crea una red WiFi dedicada exclusivamente 
              para la captura CSI. Opera en un canal fijo para mantener consistencia en las mediciones.
            </li>
            <li>
              <strong>ESP32 STA (Station)</strong> — Se conecta a la red creada por el AP y genera 
              tráfico constante. En cada paquete recibido, el firmware de ESP-IDF extrae el CSI y lo 
              envía por serial.
            </li>
          </ul>

          <Callout type="note">
            <p>
              El CSI se extrae usando las funciones nativas de ESP-IDF. Cada paquete WiFi contiene 
              información sobre las 52 subportadoras del canal OFDM, proporcionando una "huella" 
              detallada del estado del canal inalámbrico.
            </p>
          </Callout>

          <h2 id="capa-de-transmision">Capa de transmisión</h2>
          <p>
            Los datos fluyen del ESP32 STA al Jetson a través de una conexión serial USB:
          </p>
          <ul>
            <li><strong>Protocolo:</strong> UART sobre USB</li>
            <li><strong>Baud rate:</strong> 921600</li>
            <li><strong>Formato:</strong> Datos CSI crudos con delimitadores de línea</li>
            <li><strong>Frecuencia:</strong> Un paquete CSI por cada frame WiFi recibido</li>
          </ul>

          <Callout type="warning">
            <p>
              El baud rate de 921600 es significativamente más alto que el estándar (9600/115200). 
              Asegúrate de que tu cable USB soporte esta velocidad. Cables USB largos o de baja 
              calidad pueden causar pérdida de datos.
            </p>
          </Callout>

          <h2 id="capa-de-procesamiento">Capa de procesamiento</h2>
          <p>
            El Jetson Orin Nano ejecuta los scripts de Python que realizan:
          </p>
          <ol>
            <li><strong>Lectura serial</strong> — Recibe el stream continuo de datos CSI.</li>
            <li><strong>Parsing</strong> — Interpreta cada línea, extrae los valores de amplitud de las subportadoras.</li>
            <li><strong>Filtrado</strong> — Elimina datos corruptos o incompletos.</li>
            <li><strong>Análisis</strong> — Calcula variaciones temporales (diferencia entre frames consecutivos).</li>
          </ol>

          <h2 id="capa-de-visualizacion">Capa de visualización</h2>
          <p>
            La visualización se realiza en tiempo real usando matplotlib (o similar), mostrando:
          </p>
          <ul>
            <li>Amplitud de cada subportadora en un instante dado.</li>
            <li>Evolución temporal de la amplitud promedio.</li>
            <li>Detección de picos de variación que indican movimiento.</li>
          </ul>
          <p>
            Cuando una persona se mueve en el area de captura, las gráficas muestran variaciones 
            significativas en la amplitud. Cuando el entorno está en reposo, la señal permanece 
            relativamente estable, con solo ruido de fondo.
          </p>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

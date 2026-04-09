"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "esp32-sobre-alternativas", text: "ESP32 sobre alternativas", level: 2 },
  { id: "esp-idf-sobre-arduino", text: "ESP-IDF sobre Arduino", level: 2 },
  { id: "serial-sobre-wifi", text: "Serial sobre WiFi/Bluetooth", level: 2 },
  { id: "python-para-procesamiento", text: "Python para procesamiento", level: 2 },
  { id: "jetson-como-procesador", text: "Jetson como procesador", level: 2 },
];

export default function DecisionesPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Decisiones técnicas"
          description="Justificación de las decisiones de diseño tomadas durante el desarrollo del proyecto."
        >
          <h2 id="esp32-sobre-alternativas">ESP32 sobre alternativas</h2>
          <p>
            Se evaluaron varias plataformas de hardware para la captura de CSI:
          </p>
          <ul>
            <li><strong>Intel 5300 NIC</strong> — La plataforma de referencia en investigación de CSI, pero requiere una laptop con Linux y una tarjeta de red específica que ya no se fabrica.</li>
            <li><strong>Atheros NIC</strong> — Soporte parcial de CSI, difícil de conseguir, driver inestable.</li>
            <li><strong>Raspberry Pi (Nexmon)</strong> — Posible pero complejo, requiere firmwares modificados del chip WiFi.</li>
            <li><strong>ESP32</strong> — Económico (~$5), soporte oficial de CSI en ESP-IDF, amplia documentación, fácil de conseguir.</li>
          </ul>
          <p>
            Se eligió ESP32 por ser la opción más <strong>accesible, replicable y bien documentada</strong>.
          </p>

          <h2 id="esp-idf-sobre-arduino">ESP-IDF sobre Arduino</h2>
          <p>
            Arduino es más popular, pero no expone las APIs de WiFi de bajo nivel necesarias para CSI. 
            ESP-IDF es el framework oficial de Espressif y provee acceso directo a:
          </p>
          <ul>
            <li><code className="inline-code">esp_wifi_set_csi_config()</code></li>
            <li><code className="inline-code">esp_wifi_set_csi_rx_cb()</code></li>
            <li>Callbacks por cada paquete WiFi recibido</li>
          </ul>
          <Callout type="note">
            <p>
              No es posible extraer CSI con Arduino IDE estándar. Esta fue la razón principal 
              para usar ESP-IDF, a pesar de su mayor curva de aprendizaje.
            </p>
          </Callout>

          <h2 id="serial-sobre-wifi">Serial sobre WiFi/Bluetooth</h2>
          <p>
            Se evaluó enviar datos CSI del ESP32 al Jetson por WiFi o Bluetooth en lugar de serial USB:
          </p>
          <ul>
            <li><strong>WiFi</strong> — Usar la misma interfaz WiFi para CSI y transmisión de datos causa interferencia y conflictos.</li>
            <li><strong>Bluetooth</strong> — Baud rate limitado para el volumen de datos CSI en tiempo real.</li>
            <li><strong>Serial USB</strong> — Confiable, alta velocidad (921600 baud), sin interferencia con la captura WiFi.</li>
          </ul>

          <h2 id="python-para-procesamiento">Python para procesamiento</h2>
          <p>
            Se eligió Python sobre C++ para el lado del procesamiento porque:
          </p>
          <ul>
            <li>Ecosistema científico maduro (NumPy, Matplotlib, SciPy).</li>
            <li>Prototipado rápido — permite iterar sobre algoritmos de análisis rápidamente.</li>
            <li>El cuello de botella no es el procesamiento CPU, sino la velocidad del serial.</li>
            <li>Futura integración con TensorFlow/PyTorch para ML.</li>
          </ul>

          <h2 id="jetson-como-procesador">Jetson como procesador</h2>
          <p>
            Aunque un laptop o Raspberry Pi podrían ejecutar los scripts de Python actuales, 
            se eligió el Jetson Orin Nano por:
          </p>
          <ul>
            <li><strong>GPU integrada</strong> — Preparado para futura integración de modelos de ML.</li>
            <li><strong>Factor de forma</strong> — Compacto, puede funcionar como nodo edge dedicado.</li>
            <li><strong>Performance</strong> — 40 TOPS para inferencia, suficiente para procesamiento en tiempo real.</li>
            <li><strong>Ecosistema NVIDIA</strong> — JetPack, CUDA, TensorRT disponibles.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

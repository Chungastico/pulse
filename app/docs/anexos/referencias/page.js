"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";

const headings = [
  { id: "documentacion-oficial", text: "Documentación oficial", level: 2 },
  { id: "papers-academicos", text: "Papers académicos", level: 2 },
  { id: "proyectos-relacionados", text: "Proyectos relacionados", level: 2 },
  { id: "herramientas", text: "Herramientas", level: 2 },
];

export default function ReferenciasPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Referencias"
          description="Recursos, documentación y enlaces relevantes para el proyecto."
        >
          <h2 id="documentacion-oficial">Documentación oficial</h2>
          <ul>
            <li>
              <a href="https://docs.espressif.com/projects/esp-idf/en/latest/" target="_blank" rel="noopener noreferrer">
                ESP-IDF Programming Guide
              </a> — Documentación oficial del framework de desarrollo para ESP32.
            </li>
            <li>
              <a href="https://docs.espressif.com/projects/esp-idf/en/latest/esp32/api-reference/network/esp_wifi.html" target="_blank" rel="noopener noreferrer">
                ESP-IDF WiFi API Reference
              </a> — APIs de WiFi incluyendo funciones de CSI.
            </li>
            <li>
              <a href="https://developer.nvidia.com/embedded/jetpack" target="_blank" rel="noopener noreferrer">
                NVIDIA JetPack SDK
              </a> — SDK para Jetson Orin Nano.
            </li>
            <li>
              <a href="https://pyserial.readthedocs.io/" target="_blank" rel="noopener noreferrer">
                PySerial Documentation
              </a> — Documentación de la librería de comunicación serial.
            </li>
          </ul>

          <h2 id="papers-academicos">Papers académicos</h2>
          <ul>
            <li>
              <strong>Halperin, D. et al. (2011)</strong> — &quot;Tool Release: Gathering 802.11n Traces with Channel State Information.&quot; ACM SIGCOMM Computer Communication Review. — Paper fundacional sobre CSI con Intel 5300.
            </li>
            <li>
              <strong>Wang, W. et al. (2017)</strong> — &quot;RT-Fall: A Real-Time and Contactless Fall Detection System with Commodity WiFi Devices.&quot; IEEE Transactions on Mobile Computing. — Detección de caídas con WiFi CSI.
            </li>
            <li>
              <strong>Ma, Y. et al. (2019)</strong> — &quot;WiFi Sensing with Channel State Information: A Survey.&quot; ACM Computing Surveys. — Survey comprensivo de WiFi sensing.
            </li>
            <li>
              <strong>Atif, M. et al. (2020)</strong> — &quot;ESP32 Based WiFi CSI Sensing.&quot; — Trabajo de referencia para CSI con ESP32.
            </li>
          </ul>

          <h2 id="proyectos-relacionados">Proyectos relacionados</h2>
          <ul>
            <li>
              <a href="https://github.com/espressif/esp-csi" target="_blank" rel="noopener noreferrer">
                espressif/esp-csi
              </a> — Repositorio oficial de Espressif con ejemplos de CSI para ESP32.
            </li>
            <li>
              <a href="https://github.com/StevenMHernandez/ESP32-CSI-Tool" target="_blank" rel="noopener noreferrer">
                ESP32-CSI-Tool
              </a> — Herramienta para captura y análisis de CSI con ESP32.
            </li>
            <li>
              <a href="https://dhalperi.github.io/linux-80211n-csitool/" target="_blank" rel="noopener noreferrer">
                Linux 802.11n CSI Tool
              </a> — Tool clásico para CSI con Intel 5300 NIC.
            </li>
          </ul>

          <h2 id="herramientas">Herramientas</h2>
          <ul>
            <li>
              <a href="https://www.python.org/" target="_blank" rel="noopener noreferrer">Python</a> — Lenguaje principal de procesamiento.
            </li>
            <li>
              <a href="https://numpy.org/" target="_blank" rel="noopener noreferrer">NumPy</a> — Procesamiento numérico.
            </li>
            <li>
              <a href="https://matplotlib.org/" target="_blank" rel="noopener noreferrer">Matplotlib</a> — Visualización de datos.
            </li>
            <li>
              <a href="https://git-scm.com/" target="_blank" rel="noopener noreferrer">Git</a> — Control de versiones.
            </li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

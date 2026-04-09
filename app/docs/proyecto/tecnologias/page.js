"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import DocsTable from "@/components/docs/DocsTable";

const headings = [
  { id: "stack-principal", text: "Stack principal", level: 2 },
  { id: "firmware", text: "Firmware (ESP32)", level: 2 },
  { id: "procesamiento", text: "Procesamiento (Jetson)", level: 2 },
  { id: "por-que-estas-tecnologias", text: "¿Por qué estas tecnologías?", level: 2 },
];

export default function TecnologiasPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Tecnologías usadas"
          description="Stack tecnológico completo del proyecto Pulse."
        >
          <h2 id="stack-principal">Stack principal</h2>
          <DocsTable
            headers={["Tecnología", "Uso", "Versión"]}
            rows={[
              ["ESP-IDF", "Framework de desarrollo para ESP32", "v5.x"],
              ["Python", "Captura, parsing y análisis de CSI", "3.8+"],
              ["PySerial", "Comunicación serial con ESP32", "3.5+"],
              ["Matplotlib", "Visualización en tiempo real", "3.x"],
              ["NumPy", "Procesamiento numérico de datos CSI", "1.x"],
              ["Ubuntu/Linux", "Sistema operativo del Jetson", "20.04+"],
              ["C", "Firmware de los ESP32", "C11"],
            ]}
          />

          <h2 id="firmware">Firmware (ESP32)</h2>
          <p>
            El firmware de ambos ESP32 está escrito en C usando el framework ESP-IDF de Espressif. 
            ESP-IDF proporciona acceso directo a las funciones de WiFi de bajo nivel necesarias 
            para extraer CSI, algo que no es posible con Arduino IDE de forma nativa.
          </p>
          <DocsTable
            headers={["Componente", "Descripción"]}
            rows={[
              ["esp_wifi", "Configuración de WiFi (AP y STA)"],
              ["esp_wifi_set_csi_config", "Habilitación y configuración de captura CSI"],
              ["esp_wifi_set_csi_rx_cb", "Callback para recibir datos CSI por paquete"],
              ["UART driver", "Transmisión de datos por serial USB"],
            ]}
          />

          <h2 id="procesamiento">Procesamiento (Jetson)</h2>
          <p>
            El lado de procesamiento usa Python por su ecosistema científico maduro y la facilidad 
            para prototipado rápido:
          </p>
          <DocsTable
            headers={["Librería", "Función"]}
            rows={[
              ["pyserial", "Leer datos del puerto serial USB"],
              ["numpy", "Operaciones vectorizadas sobre arrays de subportadoras"],
              ["matplotlib", "Gráficas en tiempo real (amplitud, variación temporal)"],
              ["struct (stdlib)", "Deserialización de datos binarios si es necesario"],
              ["csv (stdlib)", "Logging de datos para análisis posterior"],
            ]}
          />

          <h2 id="por-que-estas-tecnologias">¿Por qué estas tecnologías?</h2>
          <ul>
            <li>
              <strong>ESP-IDF sobre Arduino</strong> — Arduino no expone las APIs de CSI de bajo 
              nivel. ESP-IDF es el framework oficial de Espressif con acceso completo al hardware.
            </li>
            <li>
              <strong>ESP32 sobre otros MCU</strong> — Es uno de los pocos microcontroladores 
              accesibles que permite extracción de CSI WiFi.
            </li>
            <li>
              <strong>Python sobre C++ en el Jetson</strong> — El procesamiento no requiere 
              rendimiento extremo, y Python permite iteración rápida con visualización integrada.
            </li>
            <li>
              <strong>Jetson sobre Raspberry Pi</strong> — El Jetson Orin Nano ofrece GPU para 
              futura integración de ML, además de mayor capacidad de procesamiento.
            </li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

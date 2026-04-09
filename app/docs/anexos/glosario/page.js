"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import DocsTable from "@/components/docs/DocsTable";

const headings = [
  { id: "comunicaciones", text: "Comunicaciones", level: 2 },
  { id: "hardware", text: "Hardware", level: 2 },
  { id: "software", text: "Software", level: 2 },
  { id: "senales", text: "Señales y procesamiento", level: 2 },
];

export default function GlosarioPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Glosario"
          description="Definiciones de términos técnicos utilizados en la documentación."
        >
          <h2 id="comunicaciones">Comunicaciones</h2>
          <DocsTable
            headers={["Término", "Definición"]}
            rows={[
              ["WiFi", "Tecnología de red inalámbrica basada en el estándar IEEE 802.11"],
              ["CSI", "Channel State Information — información sobre cómo la señal WiFi se propaga en el canal entre transmisor y receptor"],
              ["OFDM", "Orthogonal Frequency Division Multiplexing — técnica de modulación que divide el canal en múltiples subportadoras"],
              ["Subportadora", "Cada una de las frecuencias individuales dentro de un canal OFDM"],
              ["RSSI", "Received Signal Strength Indicator — medida general de la fuerza de la señal (menos detallada que CSI)"],
              ["AP", "Access Point — dispositivo que crea una red WiFi"],
              ["STA", "Station — dispositivo que se conecta a un Access Point"],
              ["SSID", "Service Set Identifier — nombre de la red WiFi"],
              ["Baud rate", "Velocidad de transmisión en bits por segundo de una conexión serial"],
            ]}
          />

          <h2 id="hardware">Hardware</h2>
          <DocsTable
            headers={["Término", "Definición"]}
            rows={[
              ["ESP32", "Microcontrolador de Espressif con WiFi y Bluetooth integrado"],
              ["Jetson Orin Nano", "Plataforma de edge computing de NVIDIA con GPU integrada"],
              ["UART", "Universal Asynchronous Receiver-Transmitter — protocolo de comunicación serial"],
              ["GPIO", "General Purpose Input/Output — pines programables del microcontrolador"],
              ["DevKit", "Development Kit — placa de desarrollo con el microcontrolador y componentes básicos"],
            ]}
          />

          <h2 id="software">Software</h2>
          <DocsTable
            headers={["Término", "Definición"]}
            rows={[
              ["ESP-IDF", "Espressif IoT Development Framework — SDK oficial para programar el ESP32"],
              ["JetPack", "SDK de NVIDIA para Jetson que incluye SO, drivers y librerías de AI"],
              ["PySerial", "Librería de Python para comunicación serial"],
              ["Matplotlib", "Librería de Python para visualización de datos y gráficas"],
              ["NumPy", "Librería de Python para cálculos numéricos"],
            ]}
          />

          <h2 id="senales">Señales y procesamiento</h2>
          <DocsTable
            headers={["Término", "Definición"]}
            rows={[
              ["Amplitud", "Magnitud de la señal, calculada como √(I² + Q²)"],
              ["Fase", "Ángulo de la señal, calculado como arctan(Q/I)"],
              ["I/Q", "Componentes In-phase (real) y Quadrature (imaginaria) de la señal"],
              ["LTF", "Long Training Field — campo de entrenamiento en paquetes WiFi, usado para estimar el canal"],
              ["Multipath", "Propagación múltiple de la señal por reflexiones en el entorno"],
              ["Noise floor", "Nivel base de ruido en el receptor"],
              ["Moving average", "Promedio móvil — filtro que suaviza datos calculando el promedio de una ventana deslizante"],
            ]}
          />
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

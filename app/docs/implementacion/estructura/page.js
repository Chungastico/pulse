"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";

const headings = [
  { id: "estructura-general", text: "Estructura general", level: 2 },
  { id: "firmware-esp32", text: "Firmware ESP32", level: 2 },
  { id: "scripts-python", text: "Scripts Python", level: 2 },
];

export default function EstructuraPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Estructura del proyecto"
          description="Organización de archivos y directorios del proyecto Pulse."
        >
          <h2 id="estructura-general">Estructura general</h2>
          <CodeBlock filename="Directorio raíz" language="text">{`pulse/
├── firmware/
│   ├── ap/                      # Firmware del ESP32 Access Point
│   │   ├── main/
│   │   │   ├── main.c           # Código principal del AP
│   │   │   └── CMakeLists.txt
│   │   ├── CMakeLists.txt
│   │   └── sdkconfig            # Configuración del proyecto ESP-IDF
│   │
│   └── sta/                     # Firmware del ESP32 Station
│       ├── main/
│       │   ├── main.c           # Código principal del STA + CSI
│       │   └── CMakeLists.txt
│       ├── CMakeLists.txt
│       └── sdkconfig
│
├── scripts/
│   ├── capture.py               # Captura de datos CSI por serial
│   ├── parser.py                # Parsing de datos CSI crudos
│   ├── visualize.py             # Visualización en tiempo real
│   └── utils.py                 # Funciones auxiliares
│
├── data/                        # Datos capturados (CSV, logs)
│   └── .gitkeep
│
├── docs/                        # Documentación adicional
│
├── requirements.txt             # Dependencias Python
└── README.md`}</CodeBlock>

          <h2 id="firmware-esp32">Firmware ESP32</h2>
          <p>
            Cada ESP32 tiene su propio proyecto ESP-IDF independiente:
          </p>
          <ul>
            <li>
              <strong>firmware/ap/</strong> — Proyecto del Access Point. Contiene la configuración 
              WiFi para crear la red y mantenerse en espera de conexiones.
            </li>
            <li>
              <strong>firmware/sta/</strong> — Proyecto de la Station. Además de conectarse a la red, 
              contiene el callback de CSI y la lógica de transmisión serial.
            </li>
          </ul>
          <p>
            Cada directorio es un proyecto ESP-IDF completo con su propio <strong>CMakeLists.txt</strong> y 
            <strong>sdkconfig</strong>.
          </p>

          <h2 id="scripts-python">Scripts Python</h2>
          <ul>
            <li>
              <strong>capture.py</strong> — Lee datos del puerto serial y los almacena en archivos CSV para 
              análisis posterior. Puede ejecutarse de forma independiente para solo capturar datos.
            </li>
            <li>
              <strong>parser.py</strong> — Contiene la lógica para interpretar las líneas de CSI crudo, 
              extraer los valores I/Q y calcular amplitudes por subportadora.
            </li>
            <li>
              <strong>visualize.py</strong> — Genera gráficas en tiempo real usando matplotlib. Muestra 
              amplitud por subportadora y variación temporal.
            </li>
            <li>
              <strong>utils.py</strong> — Funciones compartidas: filtrado, cálculos estadísticos, 
              conversiones de formato.
            </li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

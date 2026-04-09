"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import DocsTable from "@/components/docs/DocsTable";

const headings = [
  { id: "esp-idf-comandos", text: "Comandos ESP-IDF", level: 2 },
  { id: "scripts-python", text: "Scripts Python", level: 2 },
  { id: "utilidades", text: "Utilidades del sistema", level: 2 },
];

export default function ComandosPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Comandos principales"
          description="Referencia rápida de todos los comandos del proyecto."
        >
          <h2 id="esp-idf-comandos">Comandos ESP-IDF</h2>
          <DocsTable
            headers={["Comando", "Descripción"]}
            rows={[
              ["idf.py build", "Compila el firmware"],
              ["idf.py flash", "Flashea el firmware al ESP32 conectado"],
              ["idf.py monitor", "Abre monitor serial (Ctrl+] para salir)"],
              ["idf.py flash monitor", "Flash + monitor en un solo comando"],
              ["idf.py menuconfig", "Abre configuración del proyecto"],
              ["idf.py fullclean", "Limpia toda la build"],
              ["idf.py set-target esp32", "Configura target como ESP32"],
            ]}
          />
          <CodeBlock filename="Terminal" language="bash">{`# Ejemplo: compilar y flashear el firmware del AP
cd firmware/ap
idf.py set-target esp32
idf.py build
idf.py -p /dev/ttyUSB0 flash monitor`}</CodeBlock>

          <h2 id="scripts-python">Scripts Python</h2>
          <DocsTable
            headers={["Comando", "Descripción"]}
            rows={[
              ["python3 capture.py --port /dev/ttyUSB0 --baud 921600 --output data.csv", "Captura CSI a archivo"],
              ["python3 visualize.py --port /dev/ttyUSB0 --baud 921600", "Visualización en tiempo real"],
              ["python3 parser.py --input data.csv", "Parsea un archivo CSV de captura"],
            ]}
          />

          <h2 id="utilidades">Utilidades del sistema</h2>
          <DocsTable
            headers={["Comando", "Descripción"]}
            rows={[
              ["ls /dev/ttyUSB*", "Listar puertos serial"],
              ["screen /dev/ttyUSB0 921600", "Monitor serial directo"],
              ["dmesg | tail -20", "Ver últimos mensajes del kernel (debug USB)"],
              ["lsusb", "Listar dispositivos USB conectados"],
              ["sudo chmod 666 /dev/ttyUSB0", "Dar permisos al puerto serial (temporal)"],
            ]}
          />
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

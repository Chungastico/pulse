"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import DocsTable from "@/components/docs/DocsTable";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "lista-de-componentes", text: "Lista de componentes", level: 2 },
  { id: "esp32", text: "ESP32 DevKit", level: 2 },
  { id: "jetson-orin-nano", text: "Jetson Orin Nano", level: 2 },
  { id: "conexiones", text: "Conexiones físicas", level: 2 },
  { id: "donde-comprar", text: "Dónde comprar", level: 2 },
];

export default function HardwarePage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Hardware requerido"
          description="Componentes físicos necesarios para construir el sistema Pulse."
        >
          <h2 id="lista-de-componentes">Lista de componentes</h2>
          <DocsTable
            headers={["Componente", "Cantidad", "Función", "Precio aprox."]}
            rows={[
              ["ESP32 DevKit V1", "2", "AP y STA para captura CSI", "~$5-8 USD c/u"],
              ["Jetson Orin Nano", "1", "Procesamiento y visualización", "~$199 USD"],
              ["Cable USB Micro/Type-C", "2-3", "Alimentación y datos serial", "~$3 USD c/u"],
              ["Fuente de alimentación 5V", "1", "Alimentar el Jetson", "Incluida con Jetson"],
              ["MicroSD (64GB+)", "1", "Almacenamiento del Jetson", "~$10 USD"],
              ["Monitor + teclado", "1", "Configuración inicial del Jetson", "—"],
            ]}
          />

          <h2 id="esp32">ESP32 DevKit</h2>
          <p>
            Se necesitan <strong>dos unidades</strong> del ESP32. Cualquier variante con WiFi 
            funciona (ESP32-WROOM-32, ESP32-DevKitC, etc.), pero es importante que:
          </p>
          <ul>
            <li>Tenga chip WiFi integrado (todos los ESP32 lo tienen).</li>
            <li>Tenga puerto USB para programación y comunicación serial.</li>
            <li>Sea compatible con ESP-IDF v5.x.</li>
          </ul>

          <Callout type="warning">
            <p>
              <strong>No usar ESP32-S3 ni ESP32-C3 sin verificar compatibilidad.</strong> La 
              extracción de CSI está mejor documentada y probada en el ESP32 original 
              (WROOM-32). Las variantes S3 y C3 pueden tener diferencias en las APIs de CSI.
            </p>
          </Callout>

          <h2 id="jetson-orin-nano">Jetson Orin Nano</h2>
          <p>
            El Jetson Orin Nano actúa como la unidad de procesamiento central. Características 
            relevantes:
          </p>
          <DocsTable
            headers={["Especificación", "Valor"]}
            rows={[
              ["GPU", "NVIDIA Ampere (1024 CUDA cores)"],
              ["CPU", "6-core Arm Cortex-A78AE"],
              ["RAM", "8GB LPDDR5"],
              ["Almacenamiento", "MicroSD / NVMe SSD"],
              ["SO", "Ubuntu 20.04+ (JetPack)"],
              ["Puertos USB", "4x USB 3.0 + USB-C"],
              ["AI Performance", "40 TOPS (INT8)"],
            ]}
          />

          <Callout type="tip">
            <p>
              Si no tienes un Jetson, puedes usar una Raspberry Pi 4 o incluso un laptop con 
              Linux para las etapas de parsing y visualización. El Jetson es ideal por su GPU 
              para futura integración de ML, pero no es estrictamente necesario para la versión 
              actual del sistema.
            </p>
          </Callout>

          <h2 id="conexiones">Conexiones físicas</h2>
          <p>
            El setup físico es minimal:
          </p>
          <ol>
            <li>ESP32 AP alimentado vía USB (puede ser un cargador USB estándar).</li>
            <li>ESP32 STA conectado al Jetson vía USB (datos + alimentación).</li>
            <li>Jetson conectado a monitor para visualización (HDMI/DP).</li>
          </ol>
          <p>
            Los dos ESP32 se comunican entre sí por WiFi de forma inalámbrica. No se necesitan 
            cables entre ellos.
          </p>

          <h2 id="donde-comprar">Dónde comprar</h2>
          <ul>
            <li><strong>ESP32:</strong> Amazon, AliExpress, Mouser, DigiKey, tiendas locales de electrónica.</li>
            <li><strong>Jetson Orin Nano:</strong> NVIDIA Store, Amazon, distribuidores autorizados.</li>
            <li><strong>Cables y accesorios:</strong> Cualquier tienda de electrónica o Amazon.</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

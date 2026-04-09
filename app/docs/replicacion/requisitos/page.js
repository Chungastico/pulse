"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import DocsTable from "@/components/docs/DocsTable";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "hardware-necesario", text: "Hardware necesario", level: 2 },
  { id: "software-necesario", text: "Software necesario", level: 2 },
  { id: "conocimientos-previos", text: "Conocimientos previos", level: 2 },
  { id: "entorno-fisico", text: "Entorno físico", level: 2 },
];

export default function RequisitosPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Requisitos previos"
          description="Todo lo que necesitas antes de comenzar a replicar el sistema Pulse."
        >
          <h2 id="hardware-necesario">Hardware necesario</h2>
          <DocsTable
            headers={["Componente", "Cant.", "Notas"]}
            rows={[
              ["ESP32 DevKit (WROOM-32)", "2", "No usar ESP32-S2 (sin WiFi completo)"],
              ["Jetson Orin Nano ó PC Linux", "1", "Alternativa: Raspberry Pi 4 o laptop con Ubuntu"],
              ["Cables USB", "2-3", "Micro-USB o Type-C según tu ESP32"],
              ["Fuente de alimentación", "1", "Para el ESP32 AP (cargador USB)"],
              ["Monitor/Teclado", "1", "Para setup inicial del Jetson"],
            ]}
          />

          <h2 id="software-necesario">Software necesario</h2>
          <DocsTable
            headers={["Software", "Versión mínima"]}
            rows={[
              ["Ubuntu / JetPack", "20.04+"],
              ["Python 3", "3.8+"],
              ["ESP-IDF", "v5.x"],
              ["Git", "2.x"],
              ["pip", "21+"],
            ]}
          />

          <h2 id="conocimientos-previos">Conocimientos previos</h2>
          <p>Para seguir esta guía, se recomienda tener familiaridad con:</p>
          <ul>
            <li><strong>Terminal Linux</strong> — navegación, ejecución de scripts, gestión de archivos.</li>
            <li><strong>Python básico</strong> — ejecución de scripts, instalación de paquetes.</li>
            <li><strong>Conceptos de WiFi</strong> — SSID, canales, AP/STA (nivel básico).</li>
            <li><strong>Comunicación serial</strong> — puertos USB, baud rate (nivel básico).</li>
          </ul>
          <Callout type="tip">
            <p>
              No necesitas ser experto en ninguna de estas áreas. La documentación guía 
              cada paso con los comandos exactos. Pero algo de familiaridad con la terminal 
              facilitará la resolución de problemas.
            </p>
          </Callout>

          <h2 id="entorno-fisico">Entorno físico</h2>
          <ul>
            <li>Espacio interior (indoor) de al menos 3×3 metros.</li>
            <li>Los ESP32 deben estar separados entre 2-5 metros.</li>
            <li>Evitar entornos con muchos dispositivos WiFi activos en el mismo canal.</li>
            <li>Acceso a enchufes eléctricos para alimentar los dispositivos.</li>
            <li>Mesa o superficie estable para colocar los dispositivos (evitar movimiento accidental).</li>
          </ul>
          <Callout type="warning">
            <p>
              Si los ESP32 se mueven durante la captura, esto introducirá variaciones 
              en la señal que no corresponden a actividad humana. Asegúrate de que los 
              dispositivos estén fijos.
            </p>
          </Callout>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

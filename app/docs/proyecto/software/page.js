"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import DocsTable from "@/components/docs/DocsTable";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "software-jetson", text: "Software en el Jetson", level: 2 },
  { id: "software-esp32", text: "Software para ESP32", level: 2 },
  { id: "dependencias-python", text: "Dependencias Python", level: 2 },
  { id: "verificacion", text: "Verificación rápida", level: 2 },
];

export default function SoftwarePage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Software requerido"
          description="Todas las dependencias de software necesarias para el proyecto."
        >
          <h2 id="software-jetson">Software en el Jetson</h2>
          <DocsTable
            headers={["Software", "Versión mínima", "Propósito"]}
            rows={[
              ["JetPack SDK", "5.x", "SO y drivers del Jetson"],
              ["Python", "3.8+", "Lenguaje principal de procesamiento"],
              ["pip", "21+", "Gestor de paquetes Python"],
              ["Git", "2.x", "Control de versiones"],
              ["Screen / Minicom", "Cualquiera", "Debug de conexión serial (opcional)"],
            ]}
          />

          <h2 id="software-esp32">Software para ESP32</h2>
          <DocsTable
            headers={["Software", "Versión", "Propósito"]}
            rows={[
              ["ESP-IDF", "v5.x", "Framework de desarrollo para ESP32"],
              ["CMake", "3.16+", "Build system (incluido en ESP-IDF)"],
              ["Ninja", "1.10+", "Build tool (incluido en ESP-IDF)"],
              ["Python", "3.8+", "Requerido por ESP-IDF tools"],
            ]}
          />

          <Callout type="note">
            <p>
              ESP-IDF incluye su propia instalación de herramientas (CMake, Ninja, cross-compiler). 
              No necesitas instalarlas manualmente si sigues el proceso estándar de instalación de ESP-IDF.
            </p>
          </Callout>

          <h2 id="dependencias-python">Dependencias Python</h2>
          <CodeBlock filename="requirements.txt" language="text">{`pyserial>=3.5
numpy>=1.21
matplotlib>=3.5`}</CodeBlock>

          <p>Instalación:</p>
          <CodeBlock filename="Terminal" language="bash">{`pip install pyserial numpy matplotlib`}</CodeBlock>

          <h2 id="verificacion">Verificación rápida</h2>
          <p>
            Ejecuta estos comandos para verificar que tienes todo instalado:
          </p>
          <CodeBlock filename="Terminal" language="bash">{`# Verificar Python
python3 --version
# Esperado: Python 3.8+

# Verificar pip
pip3 --version

# Verificar Git
git --version

# Verificar ESP-IDF (si ya está instalado)
idf.py --version

# Verificar librerías Python
python3 -c "import serial; import numpy; import matplotlib; print('OK')"
# Esperado: OK`}</CodeBlock>

          <Callout type="tip">
            <p>
              Si estás en el Jetson y usas JetPack, Python ya viene preinstalado. Solo necesitas 
              instalar las librerías adicionales con pip.
            </p>
          </Callout>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

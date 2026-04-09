"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Steps, { Step } from "@/components/docs/Steps";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "instalar-esp-idf", text: "Instalar ESP-IDF", level: 2 },
  { id: "configurar-jetson", text: "Configurar el Jetson", level: 2 },
  { id: "clonar-repositorio", text: "Clonar el repositorio", level: 2 },
  { id: "instalar-firmware", text: "Instalar firmware en ESP32", level: 2 },
];

export default function InstalacionPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Instalación"
          description="Guía completa para instalar todas las dependencias y preparar el entorno de desarrollo."
        >
          <h2 id="instalar-esp-idf">Instalar ESP-IDF</h2>
          <p>
            ESP-IDF es el framework oficial de Espressif para programar el ESP32. Es necesario 
            para compilar y flashear el firmware de ambos ESP32.
          </p>
          <Steps>
            <Step number={1} title="Instalar dependencias del sistema">
              <CodeBlock filename="Terminal" language="bash">{`sudo apt-get install git wget flex bison gperf python3 python3-pip python3-venv cmake ninja-build ccache libffi-dev libssl-dev dfu-util libusb-1.0-0`}</CodeBlock>
            </Step>
            <Step number={2} title="Clonar ESP-IDF">
              <CodeBlock filename="Terminal" language="bash">{`mkdir -p ~/esp
cd ~/esp
git clone -b v5.1.2 --recursive https://github.com/espressif/esp-idf.git`}</CodeBlock>
            </Step>
            <Step number={3} title="Instalar herramientas de ESP-IDF">
              <CodeBlock filename="Terminal" language="bash">{`cd ~/esp/esp-idf
./install.sh esp32`}</CodeBlock>
            </Step>
            <Step number={4} title="Configurar variables de entorno">
              <CodeBlock filename="Terminal" language="bash">{`# Ejecutar cada vez que abras una terminal, o añadir a ~/.bashrc
. ~/esp/esp-idf/export.sh`}</CodeBlock>
              <Callout type="tip">
                <p>
                  Añade la línea anterior a tu <strong>~/.bashrc</strong> para que se ejecute 
                  automáticamente cada vez que abras una terminal.
                </p>
              </Callout>
            </Step>
          </Steps>

          <h2 id="configurar-jetson">Configurar el Jetson</h2>
          <Steps>
            <Step number={1} title="Actualizar el sistema">
              <CodeBlock filename="Terminal" language="bash">{`sudo apt update && sudo apt upgrade -y`}</CodeBlock>
            </Step>
            <Step number={2} title="Instalar dependencias Python">
              <CodeBlock filename="Terminal" language="bash">{`pip3 install pyserial numpy matplotlib`}</CodeBlock>
            </Step>
            <Step number={3} title="Configurar permisos del puerto serial">
              <CodeBlock filename="Terminal" language="bash">{`# Añadir tu usuario al grupo dialout para acceso al puerto serial
sudo usermod -a -G dialout $USER

# Reiniciar sesión para aplicar cambios
# (o reiniciar el sistema)`}</CodeBlock>
              <Callout type="warning">
                <p>
                  Sin este paso, necesitarás <strong>sudo</strong> para acceder al puerto serial, 
                  lo cual puede causar problemas con las librerías Python.
                </p>
              </Callout>
            </Step>
          </Steps>

          <h2 id="clonar-repositorio">Clonar el repositorio</h2>
          <CodeBlock filename="Terminal" language="bash">{`git clone https://github.com/tu-usuario/pulse.git
cd pulse`}</CodeBlock>
          <Callout type="note">
            <p>
              El repositorio está pendiente de publicación. Actualiza la URL cuando esté disponible.
            </p>
          </Callout>

          <h2 id="instalar-firmware">Instalar firmware en ESP32</h2>
          <p>
            Consulta la sección de <a href="/docs/replicacion/dispositivos">Configuración de dispositivos</a> para 
            instrucciones detalladas sobre cómo compilar y flashear el firmware en cada ESP32.
          </p>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

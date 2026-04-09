"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Steps, { Step } from "@/components/docs/Steps";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "resumen", text: "Resumen de pasos", level: 2 },
  { id: "guia-completa", text: "Guía completa", level: 2 },
];

export default function PasoAPasoPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Paso a paso"
          description="Guía completa de replicación del sistema Pulse desde cero."
        >
          <h2 id="resumen">Resumen de pasos</h2>
          <ol>
            <li>Instalar ESP-IDF en tu máquina de desarrollo</li>
            <li>Clonar el repositorio Pulse</li>
            <li>Flashear firmware del AP al primer ESP32</li>
            <li>Flashear firmware del STA al segundo ESP32</li>
            <li>Configurar el Jetson (o PC Linux)</li>
            <li>Conectar ESP32 STA al Jetson vía USB</li>
            <li>Encender ESP32 AP</li>
            <li>Ejecutar script de captura/visualización</li>
            <li>Validar que la detección funciona</li>
          </ol>

          <h2 id="guia-completa">Guía completa</h2>
          <Steps>
            <Step number={1} title="Preparar el entorno de desarrollo">
              <p>Instala ESP-IDF siguiendo las instrucciones de la sección de <a href="/docs/implementacion/instalacion">Instalación</a>.</p>
              <CodeBlock filename="Terminal" language="bash">{`# Verificar que ESP-IDF está configurado
. ~/esp/esp-idf/export.sh
idf.py --version`}</CodeBlock>
            </Step>
            <Step number={2} title="Clonar y preparar el proyecto">
              <CodeBlock filename="Terminal" language="bash">{`git clone https://github.com/tu-usuario/pulse.git
cd pulse`}</CodeBlock>
            </Step>
            <Step number={3} title="Flashear el ESP32 Access Point">
              <p>Conecta el primer ESP32 por USB a tu computadora de desarrollo:</p>
              <CodeBlock filename="Terminal" language="bash">{`cd firmware/ap
idf.py set-target esp32
idf.py build
idf.py -p /dev/ttyUSB0 flash

# Desconectar este ESP32 y etiquetarlo como "AP"`}</CodeBlock>
              <Callout type="tip">
                <p>
                  Etiqueta físicamente cada ESP32 con cinta o un marcador para no confundirlos. 
                  El firmware del AP y STA son diferentes y no son intercambiables.
                </p>
              </Callout>
            </Step>
            <Step number={4} title="Flashear el ESP32 Station">
              <p>Conecta el segundo ESP32:</p>
              <CodeBlock filename="Terminal" language="bash">{`cd ../sta
idf.py set-target esp32
idf.py build
idf.py -p /dev/ttyUSB0 flash

# Etiquetarlo como "STA"`}</CodeBlock>
            </Step>
            <Step number={5} title="Preparar el Jetson">
              <CodeBlock filename="Terminal (en el Jetson)" language="bash">{`sudo apt update && sudo apt upgrade -y
pip3 install pyserial numpy matplotlib
sudo usermod -a -G dialout $USER
# Reiniciar sesión`}</CodeBlock>
            </Step>
            <Step number={6} title="Posicionar el hardware">
              <p>
                Coloca el ESP32 AP y el ESP32 STA separados entre 2-5 metros en el espacio 
                de prueba. Ambos deben estar sobre superficies estables.
              </p>
            </Step>
            <Step number={7} title="Encender y conectar">
              <p>
                Alimenta el ESP32 AP con un cargador USB. Conecta el ESP32 STA al Jetson 
                por USB. El STA se conectará automáticamente al AP.
              </p>
            </Step>
            <Step number={8} title="Ejecutar y observar">
              <CodeBlock filename="Terminal (en el Jetson)" language="bash">{`cd pulse/scripts
python3 visualize.py --port /dev/ttyUSB0 --baud 921600`}</CodeBlock>
              <p>
                Camina entre los ESP32 y observa cómo la gráfica muestra variaciones en la 
                señal WiFi. ¡Sistema funcionando!
              </p>
            </Step>
          </Steps>

          <Callout type="note">
            <p>
              Si encuentras problemas, consulta la sección de <a href="/docs/replicacion/troubleshooting">Troubleshooting</a> para soluciones a errores comunes.
            </p>
          </Callout>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

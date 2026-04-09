"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Steps, { Step } from "@/components/docs/Steps";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "iniciar-sistema", text: "Iniciar el sistema", level: 2 },
  { id: "verificar-conexion", text: "Verificar conexión serial", level: 2 },
  { id: "ejecutar-captura", text: "Ejecutar captura", level: 2 },
  { id: "ejecutar-visualizacion", text: "Ejecutar visualización", level: 2 },
];

export default function EjecucionPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Ejecución"
          description="Cómo encender y ejecutar el sistema Pulse paso a paso."
        >
          <h2 id="iniciar-sistema">Iniciar el sistema</h2>
          <Steps>
            <Step number={1} title="Encender el ESP32 AP">
              <p>
                Conecta el ESP32 AP a una fuente de alimentación USB. Una vez alimentado, 
                automáticamente crea la red WiFi &quot;PulseCSI&quot;.
              </p>
            </Step>
            <Step number={2} title="Conectar el ESP32 STA al Jetson">
              <p>
                Conecta el ESP32 STA al Jetson vía USB. El STA se conectará automáticamente 
                a la red del AP y comenzará a enviar datos CSI por serial.
              </p>
            </Step>
            <Step number={3} title="Verificar conexión">
              <p>
                Confirma que el Jetson detecta el ESP32 como dispositivo serial.
              </p>
            </Step>
          </Steps>

          <h2 id="verificar-conexion">Verificar conexión serial</h2>
          <CodeBlock filename="Terminal" language="bash">{`# Verificar que el dispositivo serial está conectado
ls /dev/ttyUSB*
# Esperado: /dev/ttyUSB0

# (Opcional) Ver datos crudos con screen
screen /dev/ttyUSB0 921600

# Para salir de screen: Ctrl+A luego K, confirmar con Y`}</CodeBlock>

          <Callout type="note">
            <p>
              Si ves datos fluyendo en screen, la conexión serial está funcionando correctamente. 
              Deberías ver líneas de texto con datos CSI. Si no ves nada, revisa la sección 
              de <a href="/docs/replicacion/troubleshooting">Troubleshooting</a>.
            </p>
          </Callout>

          <h2 id="ejecutar-captura">Ejecutar captura</h2>
          <CodeBlock filename="Terminal" language="bash">{`cd pulse/scripts

# Capturar datos CSI y guardarlos en un archivo
python3 capture.py --port /dev/ttyUSB0 --baud 921600 --output ../data/captura_01.csv`}</CodeBlock>

          <Callout type="tip">
            <p>
              Puedes ejecutar la captura en segundo plano mientras trabajas con otra terminal:
            </p>
          </Callout>
          <CodeBlock filename="Terminal" language="bash">{`python3 capture.py --port /dev/ttyUSB0 --baud 921600 --output ../data/captura_01.csv &`}</CodeBlock>

          <h2 id="ejecutar-visualizacion">Ejecutar visualización</h2>
          <CodeBlock filename="Terminal" language="bash">{`# Visualización en tiempo real
python3 visualize.py --port /dev/ttyUSB0 --baud 921600`}</CodeBlock>
          <p>
            Esto abrirá una ventana de matplotlib mostrando la amplitud de las subportadoras 
            CSI en tiempo real. Muévete frente a los ESP32 para ver cómo cambia la señal.
          </p>

          <Callout type="warning">
            <p>
              No puedes ejecutar <strong>capture.py</strong> y <strong>visualize.py</strong> al 
              mismo tiempo en el mismo puerto serial. El puerto solo puede ser abierto por un 
              proceso a la vez.
            </p>
          </Callout>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

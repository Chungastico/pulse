"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Steps, { Step } from "@/components/docs/Steps";

const headings = [
  { id: "flujo-completo", text: "Flujo completo", level: 2 },
  { id: "detalle-por-etapa", text: "Detalle por etapa", level: 2 },
  { id: "formato-de-datos", text: "Formato de datos CSI", level: 2 },
];

export default function FlujoPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Flujo del sistema"
          description="Recorrido detallado de los datos desde la captura WiFi hasta la visualización."
        >
          <h2 id="flujo-completo">Flujo completo</h2>
          <Steps>
            <Step number={1} title="Creación de la red WiFi">
              <p>
                El ESP32 configurado como Access Point crea una red WiFi dedicada. El SSID y canal 
                son fijos para garantizar consistencia en las mediciones.
              </p>
            </Step>
            <Step number={2} title="Conexión y generación de tráfico">
              <p>
                El ESP32 Station se conecta automáticamente a la red del AP. Una vez conectado, 
                comienza a enviar paquetes de forma continua para generar comunicación WiFi constante.
              </p>
            </Step>
            <Step number={3} title="Extracción de CSI">
              <p>
                Con cada paquete WiFi recibido, el firmware del ESP32 STA extrae el Channel State 
                Information usando los callbacks de ESP-IDF. Esta información incluye valores complejos 
                (amplitud y fase estimada) para cada subportadora OFDM.
              </p>
            </Step>
            <Step number={4} title="Transmisión serial">
              <p>
                Los datos CSI se formatean como texto y se envían por el puerto serial USB a 921600 baud. 
                Cada línea contiene un set completo de datos CSI para un paquete.
              </p>
            </Step>
            <Step number={5} title="Recepción y parsing">
              <p>
                El script de Python en el Jetson lee el puerto serial, parsea cada línea y extrae 
                los valores numéricos de amplitud para cada subportadora.
              </p>
            </Step>
            <Step number={6} title="Análisis y visualización">
              <p>
                Los datos procesados se grafican en tiempo real. Las variaciones en la amplitud 
                se correlacionan con actividad física en el entorno.
              </p>
            </Step>
          </Steps>

          <h2 id="detalle-por-etapa">Detalle por etapa</h2>
          <h3>Comunicación ESP32 ↔ ESP32</h3>
          <p>
            La comunicación entre los ESP32 ocurre en capa 2 (WiFi). El AP opera en un canal fijo 
            y el STA se conecta usando credenciales predefinidas en el firmware. No se usa Internet 
            ni protocolos de capa superior para la captura.
          </p>

          <h3>Comunicación ESP32 → Jetson</h3>
          <p>
            Se utiliza UART sobre USB. El ESP32 STA actúa como un dispositivo serial desde la 
            perspectiva del Jetson. Al conectarse vía USB, aparece como un dispositivo en:
          </p>
          <CodeBlock filename="Terminal" language="bash">{`ls /dev/ttyUSB*
# Salida esperada: /dev/ttyUSB0`}</CodeBlock>

          <h2 id="formato-de-datos">Formato de datos CSI</h2>
          <p>
            Cada línea de datos CSI enviada por serial tiene el siguiente formato general:
          </p>
          <CodeBlock filename="formato_csi.txt" language="text">{`CSI_DATA,<mac>,<rssi>,<rate>,<sig_mode>,<mcs>,<bandwidth>,<smoothing>,<not_sounding>,<aggregation>,<stbc>,<fec_coding>,<sgi>,<noise_floor>,<ampdu_cnt>,<channel>,<secondary_channel>,<local_timestamp>,<ant>,<sig_len>,<rx_state>,<len>,<first_word>,<data>
# <data> contiene los valores I/Q (parte real e imaginaria)
# para cada subportadora OFDM del canal WiFi`}</CodeBlock>
          <p>
            El campo <strong>data</strong> contiene pares de valores [imaginary, real] para cada 
            subportadora. La amplitud se calcula como:
          </p>
          <CodeBlock filename="amplitud.py" language="python">{`import math

# Para cada par (imaginary, real) en el array de datos CSI:
amplitude = math.sqrt(imaginary**2 + real**2)`}</CodeBlock>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

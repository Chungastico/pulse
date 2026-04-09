"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "no-puerto-serial", text: "No se detecta el puerto serial", level: 2 },
  { id: "no-datos", text: "No llegan datos CSI", level: 2 },
  { id: "datos-corruptos", text: "Datos corruptos o incompletos", level: 2 },
  { id: "build-falla", text: "La compilación falla", level: 2 },
  { id: "no-deteccion", text: "No se detecta movimiento", level: 2 },
  { id: "visualizacion-lenta", text: "Visualización lenta", level: 2 },
];

export default function TroubleshootingPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Troubleshooting"
          description="Soluciones a los errores más comunes del sistema."
        >
          <h2 id="no-puerto-serial">No se detecta el puerto serial</h2>
          <p><strong>Síntoma:</strong> <code className="inline-code">ls /dev/ttyUSB*</code> no muestra ningún resultado.</p>
          <p><strong>Posibles causas y soluciones:</strong></p>
          <ul>
            <li>Cable USB defectuoso — prueba con otro cable.</li>
            <li>Cable USB de solo carga (sin datos) — usa un cable de datos.</li>
            <li>Driver no instalado — verifica con <code className="inline-code">dmesg | tail -20</code>.</li>
          </ul>
          <CodeBlock filename="Terminal" language="bash">{`# Verificar conexión USB
dmesg | grep -i "usb\|tty" | tail -10

# Si ves "ch341" o "cp210x", el driver está funcionando
# Si no ves nada, el cable o el ESP32 pueden estar defectuosos`}</CodeBlock>

          <h2 id="no-datos">No llegan datos CSI</h2>
          <p><strong>Síntoma:</strong> El puerto serial existe pero no llegan datos.</p>
          <ul>
            <li>El ESP32 STA no se conectó al AP — verifica que el AP está encendido.</li>
            <li>Credenciales no coinciden — revisa SSID y password en ambos firmwares.</li>
            <li>El firmware no se flasheó correctamente — re-flashea con <code className="inline-code">idf.py flash</code>.</li>
          </ul>
          <CodeBlock filename="Terminal" language="bash">{`# Verificar con monitor de ESP-IDF
idf.py -p /dev/ttyUSB0 monitor
# Buscar mensajes de conexión WiFi exitosa`}</CodeBlock>

          <Callout type="warning">
            <p>
              Si usas <code className="inline-code">idf.py monitor</code>, no podrás ejecutar los scripts 
              Python al mismo tiempo. Cierra el monitor (Ctrl+]) antes de ejecutar los scripts.
            </p>
          </Callout>

          <h2 id="datos-corruptos">Datos corruptos o incompletos</h2>
          <p><strong>Síntoma:</strong> Los datos llegan pero contienen caracteres extraños o líneas incompletas.</p>
          <ul>
            <li><strong>Baud rate incorrecto</strong> — asegúrate de usar 921600 en ambos lados.</li>
            <li><strong>Cable USB largo o de baja calidad</strong> — usa cables cortos (&lt;1 metro).</li>
            <li><strong>Interferencia electromagnética</strong> — aleja cables del router WiFi.</li>
          </ul>

          <h2 id="build-falla">La compilación falla</h2>
          <p><strong>Síntoma:</strong> <code className="inline-code">idf.py build</code> falla con errores.</p>
          <ul>
            <li>ESP-IDF no configurado — ejecuta <code className="inline-code">. ~/esp/esp-idf/export.sh</code></li>
            <li>Target incorrecto — ejecuta <code className="inline-code">idf.py set-target esp32</code></li>
            <li>Build cache corrupta — ejecuta <code className="inline-code">idf.py fullclean</code> y luego <code className="inline-code">idf.py build</code></li>
          </ul>
          <CodeBlock filename="Terminal" language="bash">{`# Solución completa para errores de build
. ~/esp/esp-idf/export.sh
idf.py fullclean
idf.py set-target esp32
idf.py build`}</CodeBlock>

          <h2 id="no-deteccion">No se detecta movimiento</h2>
          <p><strong>Síntoma:</strong> La gráfica muestra datos pero no cambia con el movimiento.</p>
          <ul>
            <li>ESP32 demasiado lejos entre sí — acércalos a 2-3 metros.</li>
            <li>Movimiento fuera del área de cobertura — camina entre los ESP32.</li>
            <li>Demasiada interferencia WiFi — cambia el canal en la configuración.</li>
            <li>Posición de los ESP32 — intenta orientar las antenas de forma diferente.</li>
          </ul>

          <h2 id="visualizacion-lenta">Visualización lenta</h2>
          <p><strong>Síntoma:</strong> La gráfica se actualiza muy lento o se congela.</p>
          <ul>
            <li>matplotlib usa backend lento — instala <code className="inline-code">pyqt5</code> para mejor rendimiento.</li>
            <li>Demasiados datos acumulados — el script puede necesitar un buffer circular.</li>
          </ul>
          <CodeBlock filename="Terminal" language="bash">{`# Instalar backend Qt para matplotlib
pip3 install pyqt5

# O usar el backend TkAgg
export MPLBACKEND=TkAgg`}</CodeBlock>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

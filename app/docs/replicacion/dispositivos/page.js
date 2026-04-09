"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "configurar-esp32-ap", text: "Configurar ESP32 AP", level: 2 },
  { id: "configurar-esp32-sta", text: "Configurar ESP32 STA", level: 2 },
  { id: "configurar-jetson", text: "Configurar Jetson Orin Nano", level: 2 },
  { id: "verificar-comunicacion", text: "Verificar comunicación", level: 2 },
];

export default function DispositivosPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Configuración de dispositivos"
          description="Configuración detallada de cada dispositivo del sistema."
        >
          <h2 id="configurar-esp32-ap">Configurar ESP32 AP</h2>
          <p>
            El Access Point es el dispositivo más simple de configurar. Su única función es
            crear una red WiFi estable.
          </p>
          <h3>Modificar credenciales (opcional)</h3>
          <p>
            Si necesitas cambiar el SSID o password, edita el archivo <strong>firmware/ap/main/main.c</strong>:
          </p>
          <CodeBlock filename="firmware/ap/main/main.c" language="c">{`#define ESP_WIFI_SSID      "PulseCSI"     // Cambiar si deseas
#define ESP_WIFI_PASS      "pulse1234"   // Mínimo 8 caracteres
#define ESP_WIFI_CHANNEL   6             // Canal WiFi (1-13)`}</CodeBlock>

          <h3>Compilar y flashear</h3>
          <CodeBlock filename="Terminal" language="bash">{`cd firmware/ap
. ~/esp/esp-idf/export.sh        # Si no lo has hecho en esta sesión
idf.py set-target esp32
idf.py build
idf.py -p /dev/ttyUSB0 flash`}</CodeBlock>

          <h2 id="configurar-esp32-sta">Configurar ESP32 STA</h2>
          <p>
            La Station es el componente más importante: se conecta al AP, extrae CSI y lo 
            transmite por serial.
          </p>
          <h3>Credenciales</h3>
          <p>
            Las credenciales deben coincidir con las del AP:
          </p>
          <CodeBlock filename="firmware/sta/main/main.c" language="c">{`#define ESP_WIFI_SSID      "PulseCSI"     // Debe coincidir con el AP
#define ESP_WIFI_PASS      "pulse1234"   // Debe coincidir con el AP`}</CodeBlock>

          <Callout type="danger">
            <p>
              Si las credenciales no coinciden, el STA no se conectará al AP y no habrá 
              datos CSI. Verifica que ambos archivos tengan exactamente los mismos valores.
            </p>
          </Callout>

          <h3>Compilar y flashear</h3>
          <CodeBlock filename="Terminal" language="bash">{`cd firmware/sta
idf.py set-target esp32
idf.py build
idf.py -p /dev/ttyUSB0 flash`}</CodeBlock>

          <h2 id="configurar-jetson">Configurar Jetson Orin Nano</h2>
          <h3>JetPack</h3>
          <p>
            Asegúrate de que el Jetson tiene JetPack 5.x instalado. Puedes verificar con:
          </p>
          <CodeBlock filename="Terminal" language="bash">{`cat /etc/nv_tegra_release
# Debería mostrar la versión de JetPack/L4T`}</CodeBlock>

          <h3>Driver USB-Serial</h3>
          <p>
            Los drivers USB-Serial (CP210x, CH340) generalmente vienen instalados con el kernel 
            de Linux. Verifica con:
          </p>
          <CodeBlock filename="Terminal" language="bash">{`# Conectar el ESP32 por USB y verificar
dmesg | grep tty
# Buscar: cp210x o ch341-uart converter now attached to ttyUSB0`}</CodeBlock>

          <h2 id="verificar-comunicacion">Verificar comunicación</h2>
          <p>Con todos los dispositivos conectados y encendidos:</p>
          <CodeBlock filename="Terminal" language="bash">{`# 1. Verificar que el ESP32 STA está conectado
ls /dev/ttyUSB0
# Esperado: /dev/ttyUSB0

# 2. Ver datos CSI crudos
python3 -c "
import serial
ser = serial.Serial('/dev/ttyUSB0', 921600, timeout=2)
for i in range(5):
    line = ser.readline().decode('utf-8', errors='ignore').strip()
    if line:
        print(f'Línea {i}: {line[:80]}...')
ser.close()
"`}</CodeBlock>

          <Callout type="tip">
            <p>
              Si ves líneas de datos que comienzan con &quot;CSI_DATA&quot;, la comunicación es exitosa 
              y puedes proceder a ejecutar los scripts de análisis.
            </p>
          </Callout>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

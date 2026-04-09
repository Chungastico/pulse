"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Callout from "@/components/docs/Callout";

const headings = [
  { id: "validacion-serial", text: "Validación serial", level: 2 },
  { id: "validacion-datos", text: "Validación de datos", level: 2 },
  { id: "validacion-deteccion", text: "Validación de detección", level: 2 },
  { id: "checklist", text: "Checklist final", level: 2 },
];

export default function ValidacionPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Validación"
          description="Cómo verificar que el sistema Pulse está funcionando correctamente."
        >
          <h2 id="validacion-serial">Validación serial</h2>
          <p>Confirma la comunicación serial con el ESP32 STA:</p>
          <CodeBlock filename="Terminal" language="bash">{`# Paso 1: Verificar que el puerto existe
ls /dev/ttyUSB0

# Paso 2: Leer datos crudos
screen /dev/ttyUSB0 921600
# Deberías ver líneas de texto fluyendo
# Ctrl+A, K, Y para salir`}</CodeBlock>

          <h2 id="validacion-datos">Validación de datos</h2>
          <p>Verifica que los datos CSI se parsean correctamente:</p>
          <CodeBlock filename="Terminal" language="bash">{`python3 -c "
import serial
import numpy as np

ser = serial.Serial('/dev/ttyUSB0', 921600, timeout=2)
count = 0
valid = 0

for i in range(100):
    line = ser.readline().decode('utf-8', errors='ignore').strip()
    if 'CSI_DATA' in line:
        count += 1
        parts = line.split(',')
        if len(parts) > 20:
            valid += 1

ser.close()
print(f'Paquetes recibidos: {count}')
print(f'Paquetes válidos: {valid}')
print(f'Tasa de éxito: {valid/max(count,1)*100:.1f}%')
"`}</CodeBlock>

          <Callout type="note">
            <p>
              Una tasa de éxito superior al 90% es aceptable. Si es menor al 70%, revisa 
              la calidad del cable USB y la estabilidad de la conexión WiFi entre los ESP32.
            </p>
          </Callout>

          <h2 id="validacion-deteccion">Validación de detección</h2>
          <p>
            Para validar que el sistema detecta movimiento:
          </p>
          <ol>
            <li>Ejecuta la visualización en tiempo real.</li>
            <li>Mantén el entorno en reposo durante 10 segundos — la señal debe ser estable.</li>
            <li>Camina entre los ESP32 — deberías ver variaciones claras en las gráficas.</li>
            <li>Detente nuevamente — la señal debe estabilizarse.</li>
            <li>Repite el ciclo para confirmar la correlación.</li>
          </ol>

          <Callout type="tip">
            <p>
              Si las variaciones no son claras, intenta: acercar los ESP32 (2–3 metros), 
              reducir interferencia WiFi en el entorno, y asegurar que los ESP32 están fijos 
              en superficies estables.
            </p>
          </Callout>

          <h2 id="checklist">Checklist final</h2>
          <ul>
            <li>☐ ESP32 AP encendido y creando red &quot;PulseCSI&quot;</li>
            <li>☐ ESP32 STA conectado al Jetson por USB</li>
            <li>☐ Puerto serial detectado (/dev/ttyUSB0)</li>
            <li>☐ Datos CSI fluyendo (verificado con screen)</li>
            <li>☐ Script de visualización ejecutándose</li>
            <li>☐ Señal estable en reposo</li>
            <li>☐ Variaciones detectadas con movimiento</li>
            <li>☐ Señal se estabiliza al detenerse</li>
          </ul>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

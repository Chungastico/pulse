"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import FAQ from "@/components/docs/FAQ";

const headings = [
  { id: "preguntas-generales", text: "Preguntas generales", level: 2 },
  { id: "preguntas-tecnicas", text: "Preguntas técnicas", level: 2 },
];

const generalFAQ = [
  {
    question: "¿Qué es CSI (Channel State Information)?",
    answer: "CSI describe cómo una señal WiFi se propaga entre transmisor y receptor. Incluye información sobre la amplitud y fase de cada subportadora OFDM del canal WiFi, lo que permite detectar cómo el entorno físico afecta la señal.",
  },
  {
    question: "¿Pulse puede ver a través de las paredes?",
    answer: "La señal WiFi puede atravesar paredes, pero Pulse no 've' como una cámara. Detecta cambios en la propagación de la señal causados por movimiento. El alcance y sensibilidad dependen del material de las paredes y la distancia.",
  },
  {
    question: "¿Es seguro para la salud?",
    answer: "Sí. Pulse usa señales WiFi estándar (2.4 GHz) a niveles de potencia muy bajos, iguales a los de un router doméstico. No emite radiación adicional más allá del tráfico WiFi normal.",
  },
  {
    question: "¿Compromete la privacidad?",
    answer: "No. A diferencia de las cámaras, Pulse solo analiza las características de la señal WiFi. No captura imágenes, video, audio ni datos biométricos directos.",
  },
  {
    question: "¿Puede reemplazar un sistema de seguridad?",
    answer: "No en su estado actual. Pulse es un proyecto de investigación que demuestra la viabilidad de detección por WiFi CSI. No tiene la confiabilidad ni las certificaciones necesarias para ser un sistema de seguridad comercial.",
  },
];

const technicalFAQ = [
  {
    question: "¿Por qué no usar Arduino en lugar de ESP-IDF?",
    answer: "Arduino no expone las APIs de bajo nivel necesarias para extraer CSI. esp_wifi_set_csi_rx_cb() solo está disponible en ESP-IDF, que es el framework oficial de Espressif.",
  },
  {
    question: "¿Puedo usar un ESP32-S3 o ESP32-C3?",
    answer: "Potencialmente sí, pero estas variantes tienen APIs de CSI diferentes y menos documentadas. El ESP32 original (WROOM-32) es la opción más probada y compatible.",
  },
  {
    question: "¿Necesito necesariamente un Jetson?",
    answer: "No. Cualquier computadora con Linux y Python puede ejecutar los scripts de captura y visualización. El Jetson es ventajoso por su GPU para futura integración de ML, pero un laptop o Raspberry Pi 4 funcionan para la versión actual.",
  },
  {
    question: "¿Por qué 921600 baud y no 115200?",
    answer: "A 115200 baud, los datos CSI se generan más rápido de lo que pueden transmitirse, causando pérdida de datos y latencia. 921600 baud proporciona suficiente ancho de banda para transmisión en tiempo real.",
  },
  {
    question: "¿Cuántas subportadoras tiene un paquete CSI?",
    answer: "Un canal WiFi de 20 MHz (802.11n) tiene 52 subportadoras de datos + 4 subportadoras piloto. El ESP32 reporta datos para las 52 subportadoras como pares de valores I/Q (parte real e imaginaria).",
  },
  {
    question: "¿Puedo usar esto con WiFi 5 GHz?",
    answer: "No, el ESP32 original solo opera en 2.4 GHz. Para CSI en 5 GHz necesitarías hardware diferente como Intel 5300 NIC o plataformas Atheros.",
  },
];

export default function FAQPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="FAQ"
          description="Preguntas frecuentes sobre el proyecto Pulse."
        >
          <h2 id="preguntas-generales">Preguntas generales</h2>
          <FAQ items={generalFAQ} />

          <h2 id="preguntas-tecnicas">Preguntas técnicas</h2>
          <FAQ items={technicalFAQ} />
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

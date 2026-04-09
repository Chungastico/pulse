"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";
import Callout from "@/components/docs/Callout";
import DocsTable from "@/components/docs/DocsTable";

const headings = [
  { id: "configuracion-ap", text: "Configuración del AP", level: 2 },
  { id: "configuracion-sta", text: "Configuración del STA", level: 2 },
  { id: "configuracion-csi", text: "Configuración CSI", level: 2 },
  { id: "parametros-serial", text: "Parámetros seriales", level: 2 },
];

export default function ConfiguracionPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Configuración"
          description="Archivos y parámetros de configuración del sistema Pulse."
        >
          <h2 id="configuracion-ap">Configuración del AP</h2>
          <p>
            El ESP32 Access Point se configura con los siguientes parámetros en el código fuente:
          </p>
          <CodeBlock filename="ap_config.c" language="c">{`#define ESP_WIFI_SSID      "PulseCSI"
#define ESP_WIFI_PASS      "pulse1234"
#define ESP_WIFI_CHANNEL   6
#define MAX_STA_CONN       1

wifi_config_t wifi_config = {
    .ap = {
        .ssid = ESP_WIFI_SSID,
        .ssid_len = strlen(ESP_WIFI_SSID),
        .channel = ESP_WIFI_CHANNEL,
        .password = ESP_WIFI_PASS,
        .max_connection = MAX_STA_CONN,
        .authmode = WIFI_AUTH_WPA2_PSK,
    },
};`}</CodeBlock>

          <DocsTable
            headers={["Parámetro", "Valor", "Descripción"]}
            rows={[
              ["SSID", "PulseCSI", "Nombre de la red WiFi"],
              ["Password", "pulse1234", "Contraseña WPA2"],
              ["Channel", "6", "Canal WiFi (1-13)"],
              ["Max connections", "1", "Solo permite 1 estación"],
            ]}
          />

          <Callout type="tip">
            <p>
              Usa un canal WiFi con poca interferencia en tu entorno. Puedes escanear 
              con herramientas como <strong>WiFi Analyzer</strong> para encontrar el canal menos congestionado.
            </p>
          </Callout>

          <h2 id="configuracion-sta">Configuración del STA</h2>
          <CodeBlock filename="sta_config.c" language="c">{`#define ESP_WIFI_SSID      "PulseCSI"
#define ESP_WIFI_PASS      "pulse1234"

wifi_config_t wifi_config = {
    .sta = {
        .ssid = ESP_WIFI_SSID,
        .password = ESP_WIFI_PASS,
        .threshold.authmode = WIFI_AUTH_WPA2_PSK,
    },
};`}</CodeBlock>

          <Callout type="warning">
            <p>
              El SSID y password del STA <strong>deben coincidir exactamente</strong> con los 
              del AP. Incluyendo mayúsculas y minúsculas.
            </p>
          </Callout>

          <h2 id="configuracion-csi">Configuración CSI</h2>
          <CodeBlock filename="csi_config.c" language="c">{`wifi_csi_config_t csi_config = {
    .lltf_en = true,           // Long Training Field
    .htltf_en = true,          // HT Long Training Field
    .stbc_htltf2_en = true,    // STBC HT-LTF2
    .ltf_merge_en = true,      // Merge LTFs
    .channel_filter_en = false, // No filtrar canal
    .manu_scale = false,       // No escalado manual
};

// Registrar callback de CSI
esp_wifi_set_csi_rx_cb(&csi_rx_callback, NULL);
esp_wifi_set_csi_config(&csi_config);
esp_wifi_set_csi(true);`}</CodeBlock>

          <h2 id="parametros-serial">Parámetros seriales</h2>
          <DocsTable
            headers={["Parámetro", "Valor"]}
            rows={[
              ["Baud rate", "921600"],
              ["Data bits", "8"],
              ["Stop bits", "1"],
              ["Parity", "None"],
              ["Flow control", "None"],
            ]}
          />

          <CodeBlock filename="serial_read.py" language="python">{`import serial

ser = serial.Serial(
    port='/dev/ttyUSB0',
    baudrate=921600,
    bytesize=serial.EIGHTBITS,
    stopbits=serial.STOPBITS_ONE,
    parity=serial.PARITY_NONE,
    timeout=1
)`}</CodeBlock>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

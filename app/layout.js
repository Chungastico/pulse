import "./globals.css";

export const metadata = {
  title: "Pulse — Detección de actividad humana por señales WiFi",
  description:
    "Sistema de detección de presencia y movimiento basado en Channel State Information (CSI). Sin cámaras, sin sensores físicos, sin comprometer la privacidad.",
  keywords: [
    "WiFi CSI",
    "Channel State Information",
    "detección de actividad",
    "ESP32",
    "Jetson Orin Nano",
    "presencia humana",
    "señales WiFi",
  ],
  authors: [{ name: "Gabriel Campos" }, { name: "Josue Pineda" }],
  openGraph: {
    title: "Pulse — Detección de actividad humana por señales WiFi",
    description:
      "Sistema no intrusivo que detecta presencia humana analizando variaciones en señales WiFi estándar.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

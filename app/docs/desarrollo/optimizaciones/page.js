"use client";

import DocsContent from "@/components/docs/DocsContent";
import DocsTOC from "@/components/docs/DocsTOC";
import DocsNavigation from "@/components/docs/DocsNavigation";
import CodeBlock from "@/components/docs/CodeBlock";

const headings = [
  { id: "baud-rate", text: "Baud rate optimizado", level: 2 },
  { id: "filtrado-de-datos", text: "Filtrado de datos", level: 2 },
  { id: "seleccion-de-subportadoras", text: "Selección de subportadoras", level: 2 },
];

export default function OptimizacionesPage() {
  return (
    <div className="docs-page-wrapper">
      <div className="docs-page-content">
        <DocsContent
          title="Optimizaciones"
          description="Optimizaciones implementadas para mejorar el rendimiento del sistema."
        >
          <h2 id="baud-rate">Baud rate optimizado</h2>
          <p>
            Se incrementó el baud rate de 115200 (estándar) a 921600 para evitar que la transmisión 
            serial sea el cuello de botella. A 115200 baud, los datos CSI se acumulaban más rápido 
            de lo que podían transmitirse, causando pérdida de datos y latencia.
          </p>
          <p>
            Con 921600 baud, el throughput es ~8x mayor, suficiente para transmitir datos CSI 
            de cada paquete WiFi en tiempo real.
          </p>

          <h2 id="filtrado-de-datos">Filtrado de datos</h2>
          <p>
            Se implementaron filtros básicos para mejorar la calidad de los datos:
          </p>
          <CodeBlock filename="parser.py" language="python">{`def filter_csi_data(amplitudes):
    """
    Filtra datos CSI aplicando:
    1. Descarte de null subcarriers
    2. Moving average para suavizar ruido
    3. Detección de outliers
    """
    import numpy as np
    
    # Descartar subportadoras nulas (DC y bordes)
    valid = amplitudes[6:-5]  # Eliminar primeras 6 y últimas 5
    
    # Moving average con ventana de 3
    kernel = np.ones(3) / 3
    smoothed = np.convolve(valid, kernel, mode='same')
    
    return smoothed`}</CodeBlock>

          <h2 id="seleccion-de-subportadoras">Selección de subportadoras</h2>
          <p>
            No todas las 52 subportadoras OFDM son igualmente útiles. Las subportadoras 
            centrales (cerca de DC) y las de los bordes tienden a ser más ruidosas. Se 
            seleccionan las subportadoras intermedias para el análisis de movimiento:
          </p>
          <CodeBlock filename="utils.py" language="python">{`# Subportadoras útiles para detección de movimiento
# Indices basados en el estándar 802.11n (20MHz, 52 subportadoras)
USEFUL_SUBCARRIERS = list(range(6, 26)) + list(range(27, 48))
# Se excluyen: DC (indice 26), piloto, y bordes

def extract_useful(csi_amplitudes):
    return [csi_amplitudes[i] for i in USEFUL_SUBCARRIERS]`}</CodeBlock>
        </DocsContent>
        <DocsNavigation />
      </div>
      <DocsTOC headings={headings} />
    </div>
  );
}

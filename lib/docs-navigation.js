/**
 * Pulse Documentation — Navigation Structure
 * Defines the sidebar hierarchy, page order, and prev/next logic.
 */

export const docsNavigation = [
  {
    title: "Introducción",
    items: [
      { title: "Overview", href: "/docs/introduccion/overview" },
      { title: "Objetivo del proyecto", href: "/docs/introduccion/objetivo" },
      { title: "Alcance", href: "/docs/introduccion/alcance" },
    ],
  },
  {
    title: "Proyecto",
    items: [
      { title: "Arquitectura", href: "/docs/proyecto/arquitectura" },
      { title: "Flujo del sistema", href: "/docs/proyecto/flujo-del-sistema" },
      { title: "Tecnologías usadas", href: "/docs/proyecto/tecnologias" },
      { title: "Hardware requerido", href: "/docs/proyecto/hardware" },
      { title: "Software requerido", href: "/docs/proyecto/software" },
    ],
  },
  {
    title: "Implementación",
    items: [
      { title: "Instalación", href: "/docs/implementacion/instalacion" },
      { title: "Configuración", href: "/docs/implementacion/configuracion" },
      { title: "Estructura del proyecto", href: "/docs/implementacion/estructura" },
      { title: "Ejecución", href: "/docs/implementacion/ejecucion" },
      { title: "Comandos principales", href: "/docs/implementacion/comandos" },
    ],
  },
  {
    title: "Replicación",
    items: [
      { title: "Requisitos previos", href: "/docs/replicacion/requisitos" },
      { title: "Paso a paso", href: "/docs/replicacion/paso-a-paso" },
      { title: "Configuración de dispositivos", href: "/docs/replicacion/dispositivos" },
      { title: "Validación", href: "/docs/replicacion/validacion" },
      { title: "Troubleshooting", href: "/docs/replicacion/troubleshooting" },
    ],
  },
  {
    title: "Desarrollo",
    items: [
      { title: "Decisiones técnicas", href: "/docs/desarrollo/decisiones" },
      { title: "Retos", href: "/docs/desarrollo/retos" },
      { title: "Limitaciones", href: "/docs/desarrollo/limitaciones" },
      { title: "Optimizaciones", href: "/docs/desarrollo/optimizaciones" },
    ],
  },
  {
    title: "Resultados",
    items: [
      { title: "Qué funciona", href: "/docs/resultados/funcionamiento" },
      { title: "Evidencia", href: "/docs/resultados/evidencia" },
      { title: "Casos de uso", href: "/docs/resultados/casos-de-uso" },
    ],
  },
  {
    title: "Futuro",
    items: [
      { title: "Mejoras planificadas", href: "/docs/futuro/mejoras" },
      { title: "Escalabilidad", href: "/docs/futuro/escalabilidad" },
    ],
  },
  {
    title: "Anexos",
    items: [
      { title: "FAQ", href: "/docs/anexos/faq" },
      { title: "Glosario", href: "/docs/anexos/glosario" },
      { title: "Referencias", href: "/docs/anexos/referencias" },
    ],
  },
];

/**
 * Flatten navigation into a single ordered array of items.
 */
export function flattenNavigation() {
  return docsNavigation.flatMap((section) =>
    section.items.map((item) => ({
      ...item,
      section: section.title,
    }))
  );
}

/**
 * Get previous and next pages for a given path.
 */
export function getPrevNext(currentPath) {
  const flat = flattenNavigation();
  const index = flat.findIndex((item) => item.href === currentPath);

  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? flat[index - 1] : null,
    next: index < flat.length - 1 ? flat[index + 1] : null,
  };
}

/**
 * Get breadcrumb data for a given path.
 */
export function getBreadcrumb(currentPath) {
  for (const section of docsNavigation) {
    const item = section.items.find((i) => i.href === currentPath);
    if (item) {
      return [
        { title: "Docs", href: "/docs" },
        { title: section.title, href: null },
        { title: item.title, href: item.href },
      ];
    }
  }
  return [{ title: "Docs", href: "/docs" }];
}

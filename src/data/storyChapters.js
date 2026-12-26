export const EXTERNAL_LINKS = {
  firefoxAddon: "https://addons.mozilla.org/en-US/firefox/addon/odoo-super-inspector/",
  githubIssues: "https://github.com/emilmarcuarez/odoocito/issues",
  creatorLinkedin: "https://www.linkedin.com/in/emilmar-patricia-cuarez-garofalo"
};

export const STORY_CHAPTERS = [
  {
    id: "prologue",
    indexLabel: "01",
    sectionTag: "Prólogo",
    label: "Inicio",
    title: "El bosque silencioso de Odoo",
    subtitle: "Odoocito es un búho detective para Mozilla Firefox que vive junto a tus pantallas de Odoo v14 a v20+ y te muestra, sin buscar a ciegas, cómo está armado cada campo, vista y acción.",
    highlights: [
      { value: "v14–v20+", label: "Versiones" },
      { value: "Alt + O", label: "Atajo" },
      { value: "Firefox", label: "Solo por ahora" }
    ]
  },
  {
    id: "author",
    indexLabel: "02",
    sectionTag: "Nosotros",
    label: "Nosotros",
    title: "Emilmar Cuarez",
    subtitle: "Tengo 24 años, soy amante de la tecnología y me mueve crear herramientas útiles que vuelvan más ligero el trabajo real.",
    creatorAge: "24 años",
    creatorRole: "Creadora de Odoocito",
    storyParagraphs: [
      "Esta extensión nació entre pantallas de desarrollo Odoo, cansada de abrir diez archivos distintos solo para saber qué vista heredaba un campo o dónde vivía un compute.",
      "Cuando una solución ahorra tiempo y devuelve claridad al equipo, merece compartirse en abierto y seguir creciendo con quienes la usan."
    ]
  },
  {
    id: "improvements",
    indexLabel: "03",
    sectionTag: "Lo que mejora",
    label: "Mejoras",
    title: "Menos búsquedas eternas, más claridad",
    subtitle: "Elige un escenario cotidiano para comparar el antes y el después dentro de tu navegador.",
    comparisons: [
      {
        id: "field-inspector",
        tabLabel: "Campos",
        beforeTitle: "Antes",
        beforeText: "Buscar a mano en el repositorio, cruzar herencias y adivinar si el campo pertenece a Community, Enterprise, Studio o un módulo propio.",
        afterTitle: "Con Odoocito",
        afterText: "Apuntas, haces clic y —tras un spinner en vivo— tienes nombre técnico, modelo, tipo ORM, compute/inverse/related, @api.depends y ruta exacta."
      },
      {
        id: "inherited-views",
        tabLabel: "Vistas XML",
        beforeTitle: "Antes",
        beforeText: "Saltar entre menús técnicos para rastrear cuál vista heredada modifica un formulario o un botón específico.",
        afterTitle: "Con Odoocito",
        afterText: "Todas las vistas heredadas sin límite y paginadas (10 / 25 / 50 / 100). Un clic abre su ficha completa y te deja copiar el XML."
      },
      {
        id: "record-debug",
        tabLabel: "Registros",
        beforeTitle: "Antes",
        beforeText: "Escribir consultas temporales solo para leer valores ocultos o seguir relaciones Many2one y One2many de un registro.",
        afterTitle: "Con Odoocito",
        afterText: "Debugger integral del registro activo con filtros instantáneos y navegación bidireccional por migas de pan."
      }
    ]
  },
  {
    id: "powers",
    indexLabel: "04",
    sectionTag: "Capacidades",
    label: "Poderes",
    title: "Un estudio técnico en el panel lateral",
    subtitle: "Herramientas concretas pensadas para desarrolladores y consultores funcionales.",
    powers: [
      {
        id: "shell",
        tabLabel: "Shell ORM",
        commandTag: "call_kw",
        title: "Consola ORM interactiva",
        description: "Ejecuta search_read, read, write, create, unlink o métodos propios con tu sesión autenticada y conserva el historial local.",
        bullets: [
          "Selector dinámico entre modelo principal y relaciones",
          "Atajo Ctrl + Enter y modal expandible para resultados largos",
          "Sin salir de la pantalla que estás depurando"
        ]
      },
      {
        id: "owl",
        tabLabel: "OWL & PoS",
        commandTag: "owl.Component",
        title: "Inspector reactivo OWL y PoS",
        description: "Recorre el árbol vivo de componentes montados, revisa props, state, servicios y selecciona elementos directamente desde el Punto de Venta.",
        bullets: [
          "Selección visual Pick Component sobre la interfaz",
          "Evaluación bajo demanda de getters computados",
          "Resaltado directo del nodo en el DOM"
        ]
      },
      {
        id: "views",
        tabLabel: "Vistas & ACL",
        commandTag: "ir.ui.view",
        title: "Vistas heredadas y permisos",
        description: "Consulta toda la cadena de herencia sin recortes, crea vistas extension o primary con XPath y gestiona grupos y reglas ir.model.access.",
        bullets: [
          "Detalle clicable con XML completo y copiado rápido",
          "Vistas activas e inactivas con paginación integrada",
          "Matriz clara de permisos de lectura, escritura y borrado"
        ]
      },
      {
        id: "debug",
        tabLabel: "Debug & Flujos",
        commandTag: "?debug=assets",
        title: "Debug, menús y automatizaciones",
        description: "Alterna Off, Debug y Assets en un clic, rastrea menús con su acción de ventana y revisa automatizaciones, cron e ir.rule del modelo.",
        bullets: [
          "Traza del ciclo onchange → depends → write",
          "Temas claro y oscuro con botón flotante opcional",
          "Acceso inmediato con Alt + O"
        ]
      }
    ]
  },
  {
    id: "sanctuary",
    indexLabel: "05",
    sectionTag: "Seguridad",
    label: "Seguridad",
    title: "El santuario de producción",
    subtitle: "Cuando el búho entra al árbol, guarda sus herramientas: las instancias que decides excluir quedan intactas.",
    pillars: [
      {
        title: "Huella cero",
        description: "Sin CSS, sin puente JS, sin nodos DOM, sin atajos y sin llamadas RPC en sitios bloqueados."
      },
      {
        title: "Exclusiones en vivo",
        description: "Soporta URLs exactas, comodines (*.dominio.com) y puertos (localhost:8069) con indicador OFF."
      },
      {
        title: "Código abierto",
        description: "Sin rastreo ni servidores externos. Licencia GNU LGPL-3.0 que protege autoría y apertura."
      }
    ],
    sampleRules: [
      { label: "https://produccion.ejemplo.com", status: "OFF" },
      { label: "*.cliente-sensible.ejemplo", status: "OFF" },
      { label: "localhost:8069", status: "OFF" }
    ]
  },
  {
    id: "epilogue",
    indexLabel: "06",
    sectionTag: "Epílogo",
    label: "Descargar",
    title: "Lleva a Odoocito contigo",
    subtitle: "Disponible por el momento exclusivamente en Mozilla Firefox. Pruébalo en tus entornos de Odoo v14 a v20+, propón mejoras o conéctate conmigo.",
    firefoxNote: "Disponible solo en Mozilla Firefox · Odoo v14 a v20+ · LGPL-3.0"
  }
];

export const OWL_FLIGHT_KEYFRAMES = [
  {
    leftPercent: 74,
    topPercent: 28,
    scale: 1.06,
    rotationDeg: -3,
    glowIntensity: 0.45,
    opacity: 1
  },
  {
    leftPercent: 78.5,
    topPercent: 35,
    scale: 0.96,
    rotationDeg: 5,
    glowIntensity: 0.6,
    opacity: 1
  },
  {
    leftPercent: 69.5,
    topPercent: 42,
    scale: 0.9,
    rotationDeg: -6,
    glowIntensity: 0.72,
    opacity: 1
  },
  {
    leftPercent: 75.5,
    topPercent: 49,
    scale: 0.82,
    rotationDeg: 4,
    glowIntensity: 0.85,
    opacity: 1
  },
  {
    leftPercent: 73,
    topPercent: 54.5,
    scale: 0.72,
    rotationDeg: -2,
    glowIntensity: 1,
    opacity: 1
  },
  {
    leftPercent: 73,
    topPercent: 59,
    scale: 0.64,
    rotationDeg: 0,
    glowIntensity: 1.15,
    opacity: 1
  }
];

export const FIREFLY_SEEDS = [
  { id: "fly-1", leftPercent: 8, topPercent: 22, sizePx: 3, durationSec: 8.2, delaySec: 0.2, colorVariant: "teal" },
  { id: "fly-2", leftPercent: 52, topPercent: 76, sizePx: 4, durationSec: 9.5, delaySec: 1.1, colorVariant: "amber" },
  { id: "fly-3", leftPercent: 58, topPercent: 18, sizePx: 3, durationSec: 7.4, delaySec: 2.3, colorVariant: "teal" },
  { id: "fly-4", leftPercent: 64, topPercent: 82, sizePx: 4, durationSec: 10.1, delaySec: 0.6, colorVariant: "amber" },
  { id: "fly-5", leftPercent: 61, topPercent: 34, sizePx: 3, durationSec: 8.8, delaySec: 3.0, colorVariant: "teal" },
  { id: "fly-6", leftPercent: 68, topPercent: 64, sizePx: 4, durationSec: 7.9, delaySec: 1.5, colorVariant: "amber" },
  { id: "fly-7", leftPercent: 72, topPercent: 24, sizePx: 3, durationSec: 9.2, delaySec: 0.9, colorVariant: "teal" },
  { id: "fly-8", leftPercent: 77, topPercent: 72, sizePx: 4, durationSec: 8.4, delaySec: 2.7, colorVariant: "amber" },
  { id: "fly-9", leftPercent: 82, topPercent: 20, sizePx: 3, durationSec: 7.1, delaySec: 0.4, colorVariant: "teal" },
  { id: "fly-10", leftPercent: 85, topPercent: 58, sizePx: 4, durationSec: 10.4, delaySec: 1.9, colorVariant: "amber" },
  { id: "fly-11", leftPercent: 90, topPercent: 36, sizePx: 3, durationSec: 8.6, delaySec: 3.3, colorVariant: "teal" },
  { id: "fly-12", leftPercent: 93, topPercent: 70, sizePx: 4, durationSec: 9.7, delaySec: 0.8, colorVariant: "amber" },
  { id: "fly-13", leftPercent: 70, topPercent: 52, sizePx: 4, durationSec: 6.9, delaySec: 1.2, colorVariant: "amber" },
  { id: "fly-14", leftPercent: 75, topPercent: 56, sizePx: 3, durationSec: 6.5, delaySec: 2.2, colorVariant: "amber" },
  { id: "fly-15", leftPercent: 66, topPercent: 46, sizePx: 3, durationSec: 8.1, delaySec: 0.7, colorVariant: "teal" },
  { id: "fly-16", leftPercent: 80, topPercent: 46, sizePx: 3, durationSec: 9.0, delaySec: 1.6, colorVariant: "amber" },
  { id: "fly-17", leftPercent: 49, topPercent: 55, sizePx: 3, durationSec: 8.3, delaySec: 0.5, colorVariant: "teal" },
  { id: "fly-18", leftPercent: 56, topPercent: 66, sizePx: 3, durationSec: 9.4, delaySec: 2.8, colorVariant: "amber" }
];

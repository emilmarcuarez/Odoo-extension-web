# Odoocito Web

Sitio web interactivo de **Odoocito**, la extension de inspeccion y desarrollo para **Odoo ERP (v14 a v20+)** construida en **Vue 3 + Vite**.

> Hasta el momento, la extension **Odoocito** esta disponible unicamente para **Mozilla Firefox**.

## Enlaces Oficiales

- **Sitio web en vivo (Cloudflare Workers):** https://odoocito.emilmarcuarez.workers.dev
- **Descargar extension (Mozilla Firefox):** https://addons.mozilla.org/en-US/firefox/addon/odoo-super-inspector/
- **Repositorio de la extension:** https://github.com/emilmarcuarez/odoocito
- **Reportar problemas o proponer mejoras (Issues):** https://github.com/emilmarcuarez/odoocito/issues
- **Creadora — Emilmar Cuarez (LinkedIn):** https://www.linkedin.com/in/emilmar-patricia-cuarez-garofalo

## Caracteristicas del Sitio

- **Bosque nocturno en capas (escritorio `100vh`):** cielo estrellado, luna llena, arbol milenario con simbolo `</>` y hueco dorado luminoso.
- **Buho detective animado en SVG puro:** sin imagenes estaticas, con camiseta `odoo` sin cortes, alas articuladas que aletean suavemente al hacer scroll y 5 expresiones animadas (`calm`, `thinking`, `laptop`, `amazed` y `sleeping`).
- **4 escenas rotativas automaticas (capitulos `01`–`04`):** el buho piensa, saca su laptop para inspeccionar un componente/registro/vista/consulta ORM de Odoo y reacciona sorprendido antes de pasar a la siguiente escena.
- **Escenas unicas en capitulos `05` y `06`:** al entrar en el capitulo `05` se despide del recorrido (`"¡Es todo lo que vas a necesitar!"`), y al entrar en el capitulo `06` dice `"No digas que no te lo dije, ¡nos vemos!"` y cierra los ojos dentro del arbol (solo se repite si sales y vuelves a entrar).
- **Libro editorial 3D en papel marfil:** tipografia `Instrument Serif` + `Inter` + `JetBrains Mono` con HUD flotante minimo y pestanas interactivas.
- **Experiencia mobile dedicada (`< 960px`):** folios independientes separados sobre el bosque nocturno, espaciado optimizado para laptop/inspector y cierre interactivo activado con `IntersectionObserver`.

## Arquitectura Modular

```text
src/
├── App.vue
├── main.js
├── style.css
├── data/
│   ├── owlScenes.js
│   └── storyChapters.js
├── composables/
│   ├── useForestScroll.js
│   └── useOwlBehaviorCycle.js
└── components/
    ├── hud/
    │   └── DesktopCinemaHud.vue
    ├── forest/
    │   ├── EnchantedForestScene.vue
    │   ├── ForestBackdropLayer.vue
    │   └── AncientTreeLayer.vue
    ├── owl/
    │   ├── OdoocitoOwlActor.vue
    │   ├── OwlCharacterSvg.vue
    │   ├── OwlThoughtBubble.vue
    │   └── OwlLaptopInspector.vue
    ├── storybook/
    │   ├── StorybookReader.vue
    │   ├── ChapterPrologue.vue
    │   ├── ChapterAuthor.vue
    │   ├── ChapterImprovements.vue
    │   ├── ChapterPowers.vue
    │   ├── ChapterSanctuary.vue
    │   └── ChapterEpilogue.vue
    └── mobile/
        └── MobileForestExperience.vue
```

## Comandos Locales

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Despliegue en Cloudflare Workers (Plan Gratuito)

El proyecto esta configurado con `cf` (`cloudflare.config.ts`) y `@cloudflare/vite-plugin` para desplegarse como sitio estatico SPA (100% gratuito con **Workers Static Assets**) usando `base: "/"` en `vite.config.js`:

```bash
npm run build
npm run deploy
```

URL en produccion: https://odoocito.emilmarcuarez.workers.dev

## Autora

**Emilmar Cuarez** — amante de la tecnologia y de crear soluciones practicas que faciliten el trabajo real.

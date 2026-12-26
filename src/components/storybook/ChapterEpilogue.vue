<script setup>
import { EXTERNAL_LINKS } from "../../data/storyChapters.js";

defineProps({
  chapter: { type: Object, required: true },
  variant: { type: String, default: "light" }
});
</script>

<template>
  <section class="chapter-section" :class="`epilogue-${variant}`">
    <div class="epilogue-rows">
      <a
        :href="EXTERNAL_LINKS.firefoxAddon"
        target="_blank"
        rel="noopener noreferrer"
        class="epilogue-row row-featured"
      >
        <div>
          <strong>Instalar en Mozilla Firefox</strong>
          <span>Única plataforma disponible por ahora · v14 a v20+</span>
        </div>
        <span class="row-arrow">↗</span>
      </a>

      <a
        :href="EXTERNAL_LINKS.githubIssues"
        target="_blank"
        rel="noopener noreferrer"
        class="epilogue-row"
      >
        <div>
          <strong>Proponer mejora o reportar un problema</strong>
          <span>Issues en GitHub · Licencia LGPL-3.0</span>
        </div>
        <span class="row-arrow">↗</span>
      </a>

      <a
        :href="EXTERNAL_LINKS.creatorLinkedin"
        target="_blank"
        rel="noopener noreferrer"
        class="epilogue-row"
      >
        <div>
          <strong>Emilmar Cuarez en LinkedIn</strong>
          <span>24 años · Tecnología y soluciones prácticas</span>
        </div>
        <span class="row-arrow">↗</span>
      </a>
    </div>

    <p v-if="variant === 'light'" class="folio-footnote">{{ chapter.firefoxNote }}</p>
  </section>
</template>

<style scoped>
.chapter-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.epilogue-rows {
  display: flex;
  flex-direction: column;
}

.epilogue-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 4px;
  text-decoration: none;
  transition: padding-left 0.2s ease, background 0.2s ease;
}

.epilogue-row strong {
  display: block;
  font-size: 0.94rem;
  font-weight: 600;
}

.epilogue-row div span {
  display: block;
  font-size: 0.78rem;
  margin-top: 2px;
}

.row-arrow {
  font-size: 1.1rem;
  flex-shrink: 0;
}

.epilogue-light .epilogue-rows {
  border-top: 1px solid rgba(25, 20, 33, 0.16);
}

.epilogue-light .epilogue-row {
  border-bottom: 1px solid rgba(25, 20, 33, 0.16);
  color: #191421;
}

.epilogue-light .epilogue-row:hover {
  padding-left: 10px;
  background: rgba(113, 75, 103, 0.06);
}

.epilogue-light .row-featured strong {
  color: #56374e;
}

.epilogue-light .epilogue-row div span {
  color: #5b5368;
}

.epilogue-light .row-arrow {
  color: #714b67;
}

.epilogue-dark .epilogue-rows {
  border-top: 1px solid rgba(246, 241, 231, 0.18);
}

.epilogue-dark .epilogue-row {
  border-bottom: 1px solid rgba(246, 241, 231, 0.18);
  color: #f6f1e7;
}

.epilogue-dark .row-featured strong {
  color: #fef08a;
}

.epilogue-dark .epilogue-row div span {
  color: rgba(246, 241, 231, 0.65);
}

.epilogue-dark .row-arrow {
  color: #fef08a;
}

.folio-footnote {
  font-size: 0.74rem;
  color: #6b5f73;
}
</style>

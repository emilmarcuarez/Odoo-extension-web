<script setup>
import { EXTERNAL_LINKS } from "../../data/storyChapters.js";

defineProps({
  chapter: { type: Object, required: true }
});

const emit = defineEmits(["stepChapter"]);
</script>

<template>
  <section class="chapter-section">
    <dl class="folio-facts-row">
      <div v-for="highlightItem in chapter.highlights" :key="highlightItem.label" class="folio-fact">
        <dt>{{ highlightItem.value }}</dt>
        <dd>{{ highlightItem.label }}</dd>
      </div>
    </dl>

    <div class="folio-actions">
      <a
        :href="EXTERNAL_LINKS.firefoxAddon"
        target="_blank"
        rel="noopener noreferrer"
        class="folio-btn-primary"
      >
        Instalar en Firefox ↗
      </a>
      <button type="button" class="folio-btn-text" @click="emit('stepChapter', 1)">
        Leer el libro →
      </button>
    </div>

    <p class="folio-whisper-note">Desplaza hacia abajo para ver cómo el búho entra al árbol.</p>
  </section>
</template>

<style scoped>
.chapter-section {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.folio-facts-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding: 16px 0;
  border-top: 1px solid rgba(25, 20, 33, 0.14);
  border-bottom: 1px solid rgba(25, 20, 33, 0.14);
}

.folio-fact dt {
  font-family: "Instrument Serif", Georgia, serif;
  font-size: 1.45rem;
  color: #191421;
  line-height: 1.1;
}

.folio-fact dd {
  font-size: 0.74rem;
  color: #6b5f73;
  margin-top: 3px;
}

.folio-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.folio-btn-primary {
  display: inline-flex;
  align-items: center;
  padding: 12px 22px;
  border-radius: 999px;
  background: #191421;
  color: #faf6ee;
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
}

.folio-btn-primary:hover {
  background: #714b67;
  transform: translateY(-1px);
}

.folio-btn-text {
  background: none;
  border: none;
  border-bottom: 1px solid rgba(25, 20, 33, 0.35);
  padding: 4px 0;
  color: #191421;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.18s ease, border-color 0.18s ease;
}

.folio-btn-text:hover {
  color: #714b67;
  border-color: #714b67;
}

.folio-whisper-note {
  font-size: 0.78rem;
  font-style: italic;
  color: #6b5f73;
}
</style>

<script setup>
import { EXTERNAL_LINKS } from "../../data/storyChapters.js";

defineProps({
  chapter: { type: Object, required: true }
});
</script>

<template>
  <section class="chapter-section">
    <div class="folio-author-line">
      <strong>{{ chapter.creatorRole }}</strong>
      <span>{{ chapter.creatorAge }}</span>
    </div>

    <p
      v-for="(paragraphText, paragraphIndex) in chapter.storyParagraphs"
      :key="paragraphIndex"
      class="folio-paragraph"
    >
      {{ paragraphText }}
    </p>

    <div class="folio-actions">
      <a
        :href="EXTERNAL_LINKS.creatorLinkedin"
        target="_blank"
        rel="noopener noreferrer"
        class="folio-btn-outline"
      >
        Conectar en LinkedIn ↗
      </a>
    </div>
  </section>
</template>

<style scoped>
.chapter-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.folio-author-line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 12px 0;
  border-top: 1px solid rgba(25, 20, 33, 0.14);
  border-bottom: 1px solid rgba(25, 20, 33, 0.14);
  font-size: 0.84rem;
}

.folio-author-line strong {
  color: #714b67;
  font-weight: 600;
}

.folio-author-line span {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.76rem;
  color: #5b5368;
}

.folio-paragraph {
  font-size: 0.9rem;
  line-height: 1.66;
  color: #3a3345;
}

.folio-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.folio-btn-outline {
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border-radius: 999px;
  border: 1px solid #191421;
  color: #191421;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}

.folio-btn-outline:hover {
  background: #191421;
  color: #faf6ee;
}
</style>

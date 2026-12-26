<script setup>
import { EXTERNAL_LINKS, STORY_CHAPTERS } from "../../data/storyChapters.js";

defineProps({
  activeChapterIndex: { type: Number, required: true }
});

const emit = defineEmits(["selectChapter"]);
</script>

<template>
  <header class="cinema-hud-top">
    <button type="button" class="hud-wordmark" @click="emit('selectChapter', 0)">
      odoocito
    </button>

    <div class="hud-floating-actions">
      <a :href="EXTERNAL_LINKS.githubIssues" target="_blank" rel="noopener noreferrer" class="hud-link">
        Issues
      </a>
      <a :href="EXTERNAL_LINKS.creatorLinkedin" target="_blank" rel="noopener noreferrer" class="hud-link">
        LinkedIn
      </a>
      <a :href="EXTERNAL_LINKS.firefoxAddon" target="_blank" rel="noopener noreferrer" class="hud-cta">
        Firefox ↗
      </a>
    </div>
  </header>

  <nav class="cinema-chapter-rail" aria-label="Capítulos">
    <button
      v-for="(chapterItem, chapterIndex) in STORY_CHAPTERS"
      :key="chapterItem.id"
      type="button"
      class="rail-tick-btn"
      :class="{ 'is-active': chapterIndex === activeChapterIndex }"
      :title="chapterItem.label"
      @click="emit('selectChapter', chapterIndex)"
    >
      <span class="rail-tick-label">{{ chapterItem.indexLabel }}</span>
      <span class="rail-tick-line"></span>
    </button>
  </nav>
</template>

<style scoped>
.cinema-hud-top {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 26px clamp(28px, 4.8vw, 72px);
  pointer-events: none;
}

.hud-wordmark {
  pointer-events: auto;
  background: none;
  border: none;
  font-family: "Instrument Serif", Georgia, serif;
  font-style: italic;
  font-size: 1.85rem;
  font-weight: 400;
  line-height: 1;
  color: #f6f1e7;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: color 0.2s ease;
}

.hud-wordmark:hover {
  color: #fef08a;
}

.hud-floating-actions {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 22px;
}

.hud-link {
  color: rgba(246, 241, 231, 0.78);
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  transition: color 0.2s ease;
}

.hud-link:hover {
  color: #ffffff;
}

.hud-cta {
  padding: 8px 16px;
  border-radius: 999px;
  background: rgba(246, 241, 231, 0.12);
  border: 1px solid rgba(246, 241, 231, 0.36);
  color: #f6f1e7;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 600;
  backdrop-filter: blur(8px);
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.hud-cta:hover {
  background: #f6f1e7;
  border-color: #f6f1e7;
  color: #191421;
}

.cinema-chapter-rail {
  position: fixed;
  right: 26px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
}

.rail-tick-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  padding: 2px 0;
  cursor: pointer;
}

.rail-tick-label {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.68rem;
  color: rgba(246, 241, 231, 0.38);
  letter-spacing: 0.08em;
  transition: color 0.2s ease;
}

.rail-tick-line {
  width: 14px;
  height: 1px;
  background: rgba(246, 241, 231, 0.3);
  transition: width 0.25s ease, background 0.25s ease;
}

.rail-tick-btn:hover .rail-tick-label,
.rail-tick-btn.is-active .rail-tick-label {
  color: #fef08a;
}

.rail-tick-btn:hover .rail-tick-line {
  width: 24px;
  background: rgba(246, 241, 231, 0.72);
}

.rail-tick-btn.is-active .rail-tick-line {
  width: 34px;
  height: 2px;
  background: #eab308;
}

@media (max-height: 780px) {
  .cinema-hud-top {
    padding: 18px clamp(24px, 4vw, 68px);
  }
}
</style>

<script setup>
import { computed } from "vue";
import ChapterPrologue from "./ChapterPrologue.vue";
import ChapterAuthor from "./ChapterAuthor.vue";
import ChapterImprovements from "./ChapterImprovements.vue";
import ChapterPowers from "./ChapterPowers.vue";
import ChapterSanctuary from "./ChapterSanctuary.vue";
import ChapterEpilogue from "./ChapterEpilogue.vue";

const CHAPTER_COMPONENT_REGISTRY = {
  prologue: ChapterPrologue,
  author: ChapterAuthor,
  improvements: ChapterImprovements,
  powers: ChapterPowers,
  sanctuary: ChapterSanctuary,
  epilogue: ChapterEpilogue
};

const props = defineProps({
  activeChapter: { type: Object, required: true },
  activeChapterIndex: { type: Number, required: true },
  totalChapters: { type: Number, required: true },
  pageTurnDirection: { type: String, default: "forward" }
});

const emit = defineEmits(["selectChapter", "stepChapter"]);

const activeChapterComponent = computed(() => {
  return CHAPTER_COMPONENT_REGISTRY[props.activeChapter.id] || ChapterPrologue;
});

const pageTransitionName = computed(() => {
  return props.pageTurnDirection === "backward" ? "folio-flip-back" : "folio-flip-forward";
});

const isFirstChapter = computed(() => props.activeChapterIndex === 0);
const isLastChapter = computed(() => props.activeChapterIndex >= props.totalChapters - 1);
const formattedPageCount = computed(() => {
  const currentText = String(props.activeChapterIndex + 1).padStart(2, "0");
  const totalText = String(props.totalChapters).padStart(2, "0");
  return `${currentText} / ${totalText}`;
});
</script>

<template>
  <aside class="folio-dock" aria-label="Historia de Odoocito">
    <div class="folio-edge-stack">
      <div class="folio-book">
        <div class="folio-spine-shadow" aria-hidden="true"></div>

        <div class="folio-body-viewport">
          <Transition :name="pageTransitionName" mode="out-in">
            <article :key="activeChapter.id" class="folio-page">
              <header class="folio-header">
                <div class="folio-index-line">
                  <span class="folio-numeral">{{ activeChapter.indexLabel }}</span>
                  <span class="folio-rule"></span>
                  <span class="folio-section-caption">{{ activeChapter.sectionTag }}</span>
                </div>
                <h1 v-if="activeChapterIndex === 0" class="folio-title folio-title-hero">{{ activeChapter.title }}</h1>
                <h2 v-else class="folio-title">{{ activeChapter.title }}</h2>
                <p class="folio-lead">{{ activeChapter.subtitle }}</p>
              </header>

              <component
                :is="activeChapterComponent"
                :chapter="activeChapter"
                :variant="activeChapter.id === 'epilogue' ? 'light' : undefined"
                @step-chapter="emit('stepChapter', $event)"
              />
            </article>
          </Transition>
        </div>

        <footer class="folio-footer">
          <button type="button" class="folio-nav-arrow" :disabled="isFirstChapter" @click="emit('stepChapter', -1)">
            ← Anterior
          </button>
          <span class="folio-counter">{{ formattedPageCount }}</span>
          <button type="button" class="folio-nav-arrow" :disabled="isLastChapter" @click="emit('stepChapter', 1)">
            Siguiente →
          </button>
        </footer>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.folio-dock {
  position: fixed;
  left: clamp(24px, 4vw, 68px);
  top: 53%;
  transform: translateY(-50%);
  width: min(500px, 40vw);
  max-height: calc(100vh - 112px);
  z-index: 6;
  perspective: 1800px;
}

.folio-edge-stack {
  position: relative;
  border-radius: 4px 18px 18px 4px;
  box-shadow:
    6px 6px 0 -1px #e5dac7,
    12px 12px 0 -2px #cbbba4,
    0 32px 72px rgba(0, 0, 0, 0.58);
}

.folio-book {
  position: relative;
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 112px);
  border-radius: 4px 18px 18px 4px;
  background: linear-gradient(150deg, #faf6ee 0%, #f4ede0 68%, #ede3d1 100%);
  color: #191421;
  border: 1px solid rgba(25, 20, 33, 0.16);
  overflow: hidden;
}

.folio-spine-shadow {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 24px;
  background: linear-gradient(90deg, rgba(64, 42, 60, 0.22) 0%, rgba(64, 42, 60, 0.05) 55%, transparent 100%);
  pointer-events: none;
}

.folio-body-viewport {
  flex: 1;
  overflow-y: auto;
  padding: 34px 36px 24px 44px;
}

.folio-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  transform-origin: left center;
}

.folio-header {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.folio-index-line {
  display: flex;
  align-items: center;
  gap: 12px;
}

.folio-numeral {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  font-weight: 500;
  color: #714b67;
  letter-spacing: 0.08em;
}

.folio-rule {
  width: 28px;
  height: 1px;
  background: rgba(113, 75, 103, 0.45);
}

.folio-section-caption {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #6b5f73;
}

.folio-title {
  font-family: "Instrument Serif", Georgia, serif;
  font-size: clamp(2rem, 2.95vw, 2.65rem);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.015em;
  color: #191421;
}

.folio-title-hero {
  font-size: clamp(2.45rem, 3.65vw, 3.35rem);
}

.folio-lead {
  font-size: 0.94rem;
  line-height: 1.62;
  color: #463e52;
}

.folio-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 36px 14px 44px;
  border-top: 1px solid rgba(25, 20, 33, 0.12);
  background: rgba(235, 226, 210, 0.55);
}

.folio-nav-arrow {
  background: none;
  border: none;
  font-size: 0.78rem;
  font-weight: 600;
  color: #191421;
  cursor: pointer;
  padding: 4px 0;
  transition: color 0.18s ease;
}

.folio-nav-arrow:hover:not(:disabled) {
  color: #714b67;
}

.folio-nav-arrow:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.folio-counter {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  color: #5b5368;
  letter-spacing: 0.08em;
}

.folio-flip-forward-enter-active,
.folio-flip-forward-leave-active,
.folio-flip-back-enter-active,
.folio-flip-back-leave-active {
  transition: opacity 0.28s ease, transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.folio-flip-forward-enter-from {
  opacity: 0;
  transform: perspective(1200px) rotateY(-11deg) translateX(18px);
}

.folio-flip-forward-leave-to {
  opacity: 0;
  transform: perspective(1200px) rotateY(9deg) translateX(-14px);
}

.folio-flip-back-enter-from {
  opacity: 0;
  transform: perspective(1200px) rotateY(11deg) translateX(-18px);
}

.folio-flip-back-leave-to {
  opacity: 0;
  transform: perspective(1200px) rotateY(-9deg) translateX(14px);
}

@media (max-width: 1120px) {
  .folio-dock {
    width: min(500px, 54vw);
  }
}

@media (max-height: 780px) {
  .folio-body-viewport {
    padding: 24px 28px 18px 34px;
  }

  .folio-page {
    gap: 14px;
  }

  .folio-title-hero {
    font-size: clamp(2.1rem, 3.1vw, 2.85rem);
  }
}
</style>

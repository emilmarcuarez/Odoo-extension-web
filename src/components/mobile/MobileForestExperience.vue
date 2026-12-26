<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import OdoocitoOwlActor from "../owl/OdoocitoOwlActor.vue";
import ChapterAuthor from "../storybook/ChapterAuthor.vue";
import ChapterImprovements from "../storybook/ChapterImprovements.vue";
import ChapterPowers from "../storybook/ChapterPowers.vue";
import ChapterSanctuary from "../storybook/ChapterSanctuary.vue";
import ChapterEpilogue from "../storybook/ChapterEpilogue.vue";
import { EXTERNAL_LINKS, STORY_CHAPTERS } from "../../data/storyChapters.js";

defineProps({
  readingProgress: { type: Number, default: 0 },
  pointerOffsetX: { type: Number, default: 0 },
  pointerOffsetY: { type: Number, default: 0 }
});

const MOBILE_CHAPTER_COMPONENTS = {
  author: ChapterAuthor,
  improvements: ChapterImprovements,
  powers: ChapterPowers,
  sanctuary: ChapterSanctuary
};

const prologueChapter = STORY_CHAPTERS[0];
const middleChapters = STORY_CHAPTERS.slice(1, 5);
const epilogueChapter = STORY_CHAPTERS[5];

const finaleSectionRef = ref(null);
const isFinaleVisible = ref(false);
let finaleObserver = null;

onMounted(() => {
  if (!finaleSectionRef.value || typeof IntersectionObserver === "undefined") {
    isFinaleVisible.value = true;
    return;
  }
  finaleObserver = new IntersectionObserver(
    (entriesList) => {
      const targetEntry = entriesList[0];
      if (!targetEntry) {
        return;
      }
      isFinaleVisible.value = targetEntry.isIntersecting;
    },
    { threshold: 0.35 }
  );
  finaleObserver.observe(finaleSectionRef.value);
});

onBeforeUnmount(() => {
  if (finaleObserver) {
    finaleObserver.disconnect();
    finaleObserver = null;
  }
});
</script>

<template>
  <div class="mobile-editorial-shell">
    <div class="mobile-hairline-progress" aria-hidden="true">
      <div class="mobile-hairline-fill" :style="{ width: `${readingProgress * 100}%` }"></div>
    </div>

    <header class="mobile-floating-header">
      <span class="mobile-wordmark">odoocito</span>
      <a
        :href="EXTERNAL_LINKS.firefoxAddon"
        target="_blank"
        rel="noopener noreferrer"
        class="mobile-header-cta"
      >
        Firefox ↗
      </a>
    </header>

    <section class="mobile-hero-scene" data-mobile-chapter-index="0">
      <div class="mobile-hero-moon" aria-hidden="true"></div>
      <div class="mobile-hero-owl-wrap">
        <OdoocitoOwlActor
          mode="inline"
          :active-chapter-index="0"
          :pointer-offset-x="pointerOffsetX"
          :pointer-offset-y="pointerOffsetY"
        />
      </div>

      <div class="mobile-hero-copy">
        <p class="mobile-hero-caption">Odoo v14 a v20+ · Solo Mozilla Firefox</p>
        <h1 class="mobile-hero-title">{{ prologueChapter.title }}</h1>
        <p class="mobile-hero-lead">{{ prologueChapter.subtitle }}</p>
        <a
          :href="EXTERNAL_LINKS.firefoxAddon"
          target="_blank"
          rel="noopener noreferrer"
          class="mobile-hero-btn"
        >
          Instalar en Firefox ↗
        </a>
      </div>
    </section>

    <main class="mobile-vellum-book">
      <section
        v-for="(chapterItem, chapterOffsetIndex) in middleChapters"
        :key="chapterItem.id"
        class="mobile-folio-section"
        :data-mobile-chapter-index="chapterOffsetIndex + 1"
      >
        <div class="mobile-index-line">
          <span>{{ chapterItem.indexLabel }}</span>
          <i></i>
          <em>{{ chapterItem.sectionTag }}</em>
        </div>
        <h2>{{ chapterItem.title }}</h2>
        <p class="mobile-body-ink">{{ chapterItem.subtitle }}</p>
        <component :is="MOBILE_CHAPTER_COMPONENTS[chapterItem.id]" :chapter="chapterItem" />
      </section>
    </main>

    <section ref="finaleSectionRef" class="mobile-hollow-finale" data-mobile-chapter-index="5">
      <div class="mobile-tree-sanctuary">
        <svg viewBox="0 0 320 210" class="mobile-hollow-svg" aria-hidden="true">
          <defs>
            <radialGradient id="mobileHollowGlow" cx="50%" cy="56%" r="54%">
              <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.96" />
              <stop offset="34%" stop-color="#fbbf24" stop-opacity="0.86" />
              <stop offset="72%" stop-color="#9a3412" stop-opacity="0.58" />
              <stop offset="100%" stop-color="#1e1529" stop-opacity="1" />
            </radialGradient>
          </defs>
          <path d="M0 210 L0 0 L320 0 L320 210 Z" fill="#1b1426" />
          <path
            d="M160 22 C214 22 246 62 248 118 C250 158 238 184 222 198 L98 198 C82 184 70 158 72 118 C74 62 106 22 160 22 Z"
            fill="url(#mobileHollowGlow)"
            stroke="#46312d"
            stroke-width="2.5"
          />
        </svg>

        <div class="mobile-nestled-owl">
          <OdoocitoOwlActor
            mode="inline"
            :active-chapter-index="5"
            :is-active-in-view="isFinaleVisible"
            :nestled="true"
          />
        </div>

        <svg viewBox="0 0 320 210" class="mobile-hollow-front-svg" aria-hidden="true">
          <path d="M0 180 C54 176 96 184 160 186 C224 184 266 176 320 180 L320 210 L0 210 Z" fill="#1b1426" />
          <path d="M88 182 C126 190 194 190 232 182" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.72" />
        </svg>
      </div>

      <div class="mobile-finale-copy">
        <p class="mobile-finale-caption">{{ epilogueChapter.indexLabel }} · {{ epilogueChapter.sectionTag }}</p>
        <h2>{{ epilogueChapter.title }}</h2>
        <p class="mobile-finale-lead">{{ epilogueChapter.subtitle }}</p>
      </div>

      <div class="mobile-finale-links-wrap">
        <ChapterEpilogue :chapter="epilogueChapter" variant="dark" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.mobile-editorial-shell {
  min-height: 100vh;
  background: #070a10;
  color: #f6f1e7;
}

.mobile-hairline-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: 40;
  background: rgba(255, 255, 255, 0.08);
}

.mobile-hairline-fill {
  height: 100%;
  background: linear-gradient(90deg, #4fd1c5, #eab308);
}

.mobile-floating-header {
  position: absolute;
  top: 2px;
  left: 0;
  right: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
}

.mobile-wordmark {
  font-family: "Instrument Serif", Georgia, serif;
  font-style: italic;
  font-size: 1.55rem;
  color: #f6f1e7;
  line-height: 1;
}

.mobile-header-cta {
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(246, 241, 231, 0.14);
  border: 1px solid rgba(246, 241, 231, 0.34);
  color: #f6f1e7;
  font-size: 0.78rem;
  font-weight: 600;
  text-decoration: none;
  backdrop-filter: blur(10px);
}

.mobile-hero-scene {
  position: relative;
  min-height: 92vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 104px 24px 52px;
  text-align: center;
  background:
    radial-gradient(circle at 76% 18%, rgba(254, 243, 199, 0.18), transparent 34%),
    radial-gradient(circle at 30% 44%, rgba(79, 209, 197, 0.1), transparent 44%),
    linear-gradient(180deg, #070a10 0%, #101625 56%, #181728 100%);
  overflow: hidden;
}

.mobile-hero-moon {
  position: absolute;
  top: 76px;
  right: 26px;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 32%, #ffffff 0%, #fef3c7 62%, #f5d08a 100%);
  box-shadow: 0 0 42px rgba(254, 243, 199, 0.56);
}

.mobile-hero-owl-wrap {
  margin-bottom: 12px;
}

.mobile-hero-copy {
  position: relative;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.mobile-hero-caption {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(246, 241, 231, 0.68);
}

.mobile-hero-title {
  font-family: "Instrument Serif", Georgia, serif;
  font-size: 2.6rem;
  font-weight: 400;
  line-height: 1.04;
  color: #faf6ee;
}

.mobile-hero-lead {
  font-size: 0.94rem;
  line-height: 1.62;
  color: rgba(246, 241, 231, 0.78);
}

.mobile-hero-btn {
  margin-top: 6px;
  display: inline-flex;
  align-items: center;
  padding: 13px 26px;
  border-radius: 999px;
  background: #f6f1e7;
  color: #191421;
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
}

.mobile-vellum-book {
  background: transparent;
  color: #191421;
  position: relative;
  z-index: 2;
  padding: 20px 16px 26px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.mobile-folio-section {
  padding: 26px 20px;
  background: linear-gradient(155deg, #faf6ee 0%, #f2eadc 100%);
  border-radius: 18px;
  border: 1px solid rgba(25, 20, 33, 0.14);
  border-left: 3px solid rgba(113, 75, 103, 0.45);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.36);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.mobile-index-line {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.7rem;
  color: #6b5f73;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.mobile-index-line span {
  font-family: "JetBrains Mono", monospace;
  color: #714b67;
  font-weight: 500;
}

.mobile-index-line i {
  width: 24px;
  height: 1px;
  background: rgba(113, 75, 103, 0.45);
}

.mobile-index-line em {
  font-style: normal;
  font-weight: 600;
}

.mobile-folio-section h2 {
  font-family: "Instrument Serif", Georgia, serif;
  font-size: 2.05rem;
  font-weight: 400;
  line-height: 1.08;
  color: #191421;
}

.mobile-body-ink {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #463e52;
}

.mobile-hollow-finale {
  padding: 40px 22px 54px;
  background: linear-gradient(180deg, #100d18 0%, #070a10 100%);
  color: #f6f1e7;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.mobile-tree-sanctuary {
  position: relative;
  width: 280px;
  height: 224px;
  border-radius: 18px;
  overflow: visible;
  border: 1px solid rgba(234, 179, 8, 0.25);
  margin-top: 32px;
}

.mobile-hollow-svg,
.mobile-hollow-front-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 17px;
  pointer-events: none;
}

.mobile-hollow-front-svg {
  z-index: 3;
}

.mobile-nestled-owl {
  position: absolute;
  left: 50%;
  top: 56%;
  transform: translate(-50%, -50%) scale(0.74);
  z-index: 2;
}

.mobile-finale-copy {
  text-align: center;
  max-width: 400px;
}

.mobile-finale-caption {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(254, 240, 138, 0.78);
  margin-bottom: 8px;
}

.mobile-finale-copy h2 {
  font-family: "Instrument Serif", Georgia, serif;
  font-size: 2.2rem;
  font-weight: 400;
  line-height: 1.08;
  margin-bottom: 10px;
}

.mobile-finale-lead {
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(246, 241, 231, 0.74);
}

.mobile-finale-links-wrap {
  width: 100%;
  max-width: 440px;
}
</style>

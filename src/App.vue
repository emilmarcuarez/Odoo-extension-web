<script setup>
import { computed } from "vue";
import DesktopCinemaHud from "./components/hud/DesktopCinemaHud.vue";
import EnchantedForestScene from "./components/forest/EnchantedForestScene.vue";
import OdoocitoOwlActor from "./components/owl/OdoocitoOwlActor.vue";
import StorybookReader from "./components/storybook/StorybookReader.vue";
import MobileForestExperience from "./components/mobile/MobileForestExperience.vue";
import { STORY_CHAPTERS } from "./data/storyChapters.js";
import { useForestScroll } from "./composables/useForestScroll.js";

const {
  isMobileViewport,
  smoothedProgress,
  flightIntensity,
  mobileReadingProgress,
  activeChapterIndex,
  pageTurnDirection,
  pointerOffsetX,
  pointerOffsetY,
  navigateToChapter,
  stepChapter
} = useForestScroll(STORY_CHAPTERS.length);

const activeChapter = computed(() => {
  return STORY_CHAPTERS[activeChapterIndex.value] || STORY_CHAPTERS[0];
});

const scrollTrackStyle = computed(() => {
  return {
    height: `${STORY_CHAPTERS.length * 100}vh`
  };
});
</script>

<template>
  <MobileForestExperience
    v-if="isMobileViewport"
    :reading-progress="mobileReadingProgress"
    :pointer-offset-x="pointerOffsetX"
    :pointer-offset-y="pointerOffsetY"
  />

  <div v-else class="desktop-cinema-stage">
    <DesktopCinemaHud
      :active-chapter-index="activeChapterIndex"
      @select-chapter="navigateToChapter"
    />

    <div class="desktop-scroll-track" :style="scrollTrackStyle" aria-hidden="true"></div>

    <EnchantedForestScene
      layer-mode="background"
      :progress="smoothedProgress"
      :pointer-offset-x="pointerOffsetX"
      :pointer-offset-y="pointerOffsetY"
    />

    <OdoocitoOwlActor
      mode="flight"
      :progress="smoothedProgress"
      :flight-intensity="flightIntensity"
      :active-chapter-index="activeChapterIndex"
      :pointer-offset-x="pointerOffsetX"
      :pointer-offset-y="pointerOffsetY"
    />

    <EnchantedForestScene
      layer-mode="foreground"
      :progress="smoothedProgress"
      :pointer-offset-x="pointerOffsetX"
      :pointer-offset-y="pointerOffsetY"
    />

    <StorybookReader
      :active-chapter="activeChapter"
      :active-chapter-index="activeChapterIndex"
      :total-chapters="STORY_CHAPTERS.length"
      :page-turn-direction="pageTurnDirection"
      @select-chapter="navigateToChapter"
      @step-chapter="stepChapter"
    />
  </div>
</template>

<style scoped>
.desktop-cinema-stage {
  position: relative;
  min-height: 100vh;
}

.desktop-scroll-track {
  position: relative;
  width: 100%;
  pointer-events: none;
}
</style>

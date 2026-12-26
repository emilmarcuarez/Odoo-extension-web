<script setup>
import { computed } from "vue";
import { FIREFLY_SEEDS } from "../../data/storyChapters.js";
import ForestBackdropLayer from "./ForestBackdropLayer.vue";
import AncientTreeLayer from "./AncientTreeLayer.vue";

const props = defineProps({
  progress: { type: Number, required: true },
  pointerOffsetX: { type: Number, default: 0 },
  pointerOffsetY: { type: Number, default: 0 },
  layerMode: { type: String, required: true }
});

const distantParallaxStyle = computed(() => {
  const shiftX = props.pointerOffsetX * -8;
  const shiftY = props.progress * -14 + props.pointerOffsetY * -4;
  return {
    transform: `translate3d(${shiftX}px, ${shiftY}px, 0) scale(${1 + props.progress * 0.03})`
  };
});

const midgroundParallaxStyle = computed(() => {
  const shiftX = props.pointerOffsetX * -14;
  const shiftY = props.progress * -22 + props.pointerOffsetY * -6;
  return {
    transform: `translate3d(${shiftX}px, ${shiftY}px, 0) scale(${1 + props.progress * 0.06})`
  };
});

const treeParallaxStyle = computed(() => {
  const shiftX = props.pointerOffsetX * -9;
  const shiftY = props.pointerOffsetY * -3;
  const zoomScale = 1 + props.progress * 0.12;
  return {
    transform: `translate3d(${shiftX}px, ${shiftY}px, 0) scale(${zoomScale})`,
    transformOrigin: "73% 58%"
  };
});

const portalGlowOpacity = computed(() => {
  return Math.min(1, 0.48 + props.progress * 0.52);
});

const runeGlowOpacity = computed(() => {
  return Math.min(0.95, 0.24 + props.progress * 0.68);
});
</script>

<template>
  <div v-if="layerMode === 'background'" class="forest-layer forest-layer-background" aria-hidden="true">
    <ForestBackdropLayer
      :distant-parallax-style="distantParallaxStyle"
      :midground-parallax-style="midgroundParallaxStyle"
    />

    <div class="enchanted-moon" :style="distantParallaxStyle">
      <div class="moon-halo"></div>
      <div class="moon-core"></div>
    </div>

    <AncientTreeLayer
      layer-mode="background"
      :tree-parallax-style="treeParallaxStyle"
      :portal-glow-opacity="portalGlowOpacity"
      :rune-glow-opacity="runeGlowOpacity"
    />
  </div>

  <div v-else class="forest-layer forest-layer-foreground" aria-hidden="true">
    <AncientTreeLayer
      layer-mode="foreground"
      :tree-parallax-style="treeParallaxStyle"
      :portal-glow-opacity="portalGlowOpacity"
      :rune-glow-opacity="runeGlowOpacity"
    />

    <svg class="forest-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" :style="midgroundParallaxStyle">
      <g fill="#06090f">
        <path d="M0 900 C60 810 140 765 220 794 C175 824 155 862 150 900 Z" />
        <path d="M1440 900 C1375 798 1290 744 1195 782 C1245 818 1270 862 1280 900 Z" />
      </g>
    </svg>

    <div class="fireflies-field">
      <span
        v-for="fireflyItem in FIREFLY_SEEDS"
        :key="fireflyItem.id"
        class="firefly-dot"
        :class="`firefly-${fireflyItem.colorVariant}`"
        :style="{
          left: `${fireflyItem.leftPercent}%`,
          top: `${fireflyItem.topPercent}%`,
          width: `${fireflyItem.sizePx}px`,
          height: `${fireflyItem.sizePx}px`,
          animationDuration: `${fireflyItem.durationSec}s`,
          animationDelay: `${fireflyItem.delaySec}s`
        }"
      ></span>
    </div>
  </div>
</template>

<style scoped>
.forest-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.forest-layer-background {
  z-index: 1;
}

.forest-layer-foreground {
  z-index: 4;
}

.forest-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  will-change: transform;
}

.enchanted-moon {
  position: absolute;
  top: clamp(26px, 4.8vh, 52px);
  left: 45.5vw;
  width: clamp(68px, 5.6vw, 86px);
  height: clamp(68px, 5.6vw, 86px);
}

.moon-halo {
  position: absolute;
  inset: -48px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(254, 243, 199, 0.36), rgba(79, 209, 197, 0.08) 52%, transparent 72%);
}

.moon-core {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 32%, #ffffff 0%, #fef3c7 58%, #f5d08a 100%);
  box-shadow: 0 0 46px rgba(254, 243, 199, 0.62);
}

.fireflies-field {
  position: absolute;
  inset: 0;
}

.firefly-dot {
  position: absolute;
  border-radius: 50%;
  animation-name: fireflyDrift;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

.firefly-teal {
  background: #5eead4;
  box-shadow: 0 0 10px 2px rgba(79, 209, 197, 0.72);
}

.firefly-amber {
  background: #fef08a;
  box-shadow: 0 0 12px 2px rgba(234, 179, 8, 0.76);
}

@keyframes fireflyDrift {
  0% {
    transform: translate3d(0, 0, 0) scale(0.85);
    opacity: 0.2;
  }
  40% {
    transform: translate3d(12px, -20px, 0) scale(1.1);
    opacity: 0.9;
  }
  75% {
    transform: translate3d(-10px, -32px, 0) scale(0.95);
    opacity: 0.55;
  }
  100% {
    transform: translate3d(0, 0, 0) scale(0.85);
    opacity: 0.2;
  }
}
</style>

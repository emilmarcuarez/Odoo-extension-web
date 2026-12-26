<script setup>
import { computed, toRef, useId } from "vue";
import { OWL_FLIGHT_KEYFRAMES } from "../../data/storyChapters.js";
import { useOwlBehaviorCycle } from "../../composables/useOwlBehaviorCycle.js";
import OwlCharacterSvg from "./OwlCharacterSvg.vue";
import OwlThoughtBubble from "./OwlThoughtBubble.vue";
import OwlLaptopInspector from "./OwlLaptopInspector.vue";

const props = defineProps({
  mode: { type: String, default: "flight" },
  progress: { type: Number, default: 0 },
  flightIntensity: { type: Number, default: 0 },
  activeChapterIndex: { type: Number, default: 0 },
  isActiveInView: { type: Boolean, default: true },
  pointerOffsetX: { type: Number, default: 0 },
  pointerOffsetY: { type: Number, default: 0 },
  nestled: { type: Boolean, default: false }
});

const chapterIndexRef = toRef(props, "activeChapterIndex");
const isActiveInViewRef = toRef(props, "isActiveInView");

const {
  currentExpression,
  activeBubbleText,
  bubbleVariant,
  isLaptopVisible,
  activeInspectorPayload
} = useOwlBehaviorCycle(chapterIndexRef, isActiveInViewRef);

const uniqueInstanceToken = useId().replace(/[^a-zA-Z0-9_-]/g, "");

const gradientIds = computed(() => {
  return {
    halo: `owl-halo-${uniqueInstanceToken}`,
    shirt: `owl-shirt-${uniqueInstanceToken}`,
    hatCrown: `owl-hat-crown-${uniqueInstanceToken}`,
    bodyFeather: `owl-body-${uniqueInstanceToken}`,
    wingMain: `owl-wing-${uniqueInstanceToken}`,
    irisWarm: `owl-iris-${uniqueInstanceToken}`,
    plaidPattern: `owl-plaid-${uniqueInstanceToken}`
  };
});

function interpolateScalar(startValue, endValue, blendFactor) {
  return startValue + (endValue - startValue) * blendFactor;
}

function applySmoothstep(normalizedFactor) {
  return normalizedFactor * normalizedFactor * (3 - 2 * normalizedFactor);
}

const currentOwlPose = computed(() => {
  const maxSegmentIndex = OWL_FLIGHT_KEYFRAMES.length - 1;
  const scaledProgress = Math.min(maxSegmentIndex, Math.max(0, props.progress * maxSegmentIndex));
  const lowerIndex = Math.floor(scaledProgress);
  const upperIndex = Math.min(maxSegmentIndex, lowerIndex + 1);
  const localFraction = applySmoothstep(scaledProgress - lowerIndex);
  const startFrame = OWL_FLIGHT_KEYFRAMES[lowerIndex];
  const endFrame = OWL_FLIGHT_KEYFRAMES[upperIndex];

  return {
    leftPercent: interpolateScalar(startFrame.leftPercent, endFrame.leftPercent, localFraction),
    topPercent: interpolateScalar(startFrame.topPercent, endFrame.topPercent, localFraction),
    scale: interpolateScalar(startFrame.scale, endFrame.scale, localFraction),
    rotationDeg: interpolateScalar(startFrame.rotationDeg, endFrame.rotationDeg, localFraction)
  };
});

const isInsideTreeHollow = computed(() => {
  return props.nestled || (props.mode === "flight" && props.progress >= 0.78);
});

const isActivelyFlying = computed(() => {
  return props.mode === "flight" && props.flightIntensity > 0.035 && !isInsideTreeHollow.value;
});

const shouldShowBubble = computed(() => {
  return !isActivelyFlying.value && Boolean(activeBubbleText.value);
});

const shouldShowLaptop = computed(() => {
  return !isActivelyFlying.value && isLaptopVisible.value;
});

const flightRigStyle = computed(() => {
  if (props.mode !== "flight") {
    return {};
  }
  const pose = currentOwlPose.value;
  const hoverFreedom = 1 - Math.max(0, (props.progress - 0.72) * 3.1);
  const parallaxShiftX = props.pointerOffsetX * 12 * hoverFreedom;
  const parallaxShiftY = props.pointerOffsetY * 8 * hoverFreedom;
  return {
    left: `${pose.leftPercent}%`,
    top: `${pose.topPercent}%`,
    transform: `translate(-50%, -50%) translate3d(${parallaxShiftX}px, ${parallaxShiftY}px, 0) scale(${pose.scale}) rotate(${pose.rotationDeg}deg)`
  };
});

const pupilTransform = computed(() => {
  const offsetX = Math.max(-3.0, Math.min(3.0, props.pointerOffsetX * 3.0));
  const offsetY = Math.max(-2.2, Math.min(2.2, props.pointerOffsetY * 2.2));
  return `translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)})`;
});
</script>

<template>
  <div
    class="animated-owl-root"
    :class="[
      mode === 'flight' ? 'owl-mode-flight' : 'owl-mode-inline',
      nestled ? 'owl-inline-nestled' : ''
    ]"
    aria-hidden="true"
  >
    <div class="owl-transform-rig" :style="flightRigStyle">
      <div class="owl-breath-vessel">
        <OwlThoughtBubble
          :is-visible="shouldShowBubble"
          :message-text="activeBubbleText"
          :variant="bubbleVariant"
          :is-centered="mode === 'inline'"
        />

        <OwlCharacterSvg
          :gradient-ids="gradientIds"
          :facial-expression="currentExpression"
          :is-laptop-visible="shouldShowLaptop"
          :is-actively-flying="isActivelyFlying"
          :is-inside-tree-hollow="isInsideTreeHollow"
          :pupil-transform="pupilTransform"
        />

        <OwlLaptopInspector
          :is-visible="shouldShowLaptop"
          :inspector-data="activeInspectorPayload"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.owl-mode-flight {
  position: fixed;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  overflow: hidden;
}

.owl-mode-inline {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  padding-bottom: 128px;
}

.owl-inline-nestled {
  padding-bottom: 0;
}

.owl-mode-flight .owl-transform-rig {
  position: absolute;
  width: clamp(168px, 25vh, 240px);
  height: clamp(168px, 25vh, 240px);
  will-change: transform, left, top;
}

.owl-mode-inline .owl-transform-rig {
  width: 196px;
  height: 196px;
}

.owl-breath-vessel {
  position: relative;
  width: 100%;
  height: 100%;
  animation: owlIdleFloat 4.6s ease-in-out infinite;
  filter: drop-shadow(0 18px 34px rgba(0, 0, 0, 0.48));
}

@keyframes owlIdleFloat {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-8px);
  }
}
</style>

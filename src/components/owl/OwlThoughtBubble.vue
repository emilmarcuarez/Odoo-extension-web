<script setup>
defineProps({
  isVisible: { type: Boolean, default: false },
  messageText: { type: String, default: "" },
  variant: { type: String, default: "thought" },
  isCentered: { type: Boolean, default: false }
});
</script>

<template>
  <Transition name="thought-pop">
    <div
      v-if="isVisible && messageText"
      class="owl-bubble-container"
      :class="isCentered ? 'bubble-centered' : 'bubble-offset-left'"
      role="status"
      aria-live="polite"
    >
      <div class="bubble-cloud" :class="variant === 'speech' ? 'cloud-speech' : 'cloud-thought'">
        {{ messageText }}
      </div>
      <template v-if="variant === 'thought'">
        <span class="thought-bead bead-large"></span>
        <span class="thought-bead bead-small"></span>
      </template>
      <span v-else class="speech-tail"></span>
    </div>
  </Transition>
</template>

<style scoped>
.owl-bubble-container {
  position: absolute;
  bottom: calc(100% - 10px);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 8;
  pointer-events: none;
}

.bubble-offset-left {
  left: 44%;
  transform: translateX(-50%);
}

.bubble-centered {
  left: 50%;
  transform: translateX(-50%);
}

.bubble-cloud {
  width: max-content;
  max-width: 196px;
  padding: 8px 13px;
  border-radius: 14px;
  background: #faf6ee;
  color: #191421;
  border: 1px solid rgba(25, 20, 33, 0.16);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.38);
  font-size: 0.76rem;
  font-weight: 500;
  line-height: 1.36;
  text-align: center;
}

.cloud-speech {
  font-weight: 600;
  border-color: rgba(113, 75, 103, 0.34);
}

.thought-bead {
  border-radius: 50%;
  background: #faf6ee;
  border: 1px solid rgba(25, 20, 33, 0.14);
  margin-top: 4px;
}

.bead-large {
  width: 9px;
  height: 9px;
}

.bead-small {
  width: 5px;
  height: 5px;
}

.speech-tail {
  width: 10px;
  height: 10px;
  background: #faf6ee;
  border-right: 1px solid rgba(113, 75, 103, 0.3);
  border-bottom: 1px solid rgba(113, 75, 103, 0.3);
  transform: translateY(-5px) rotate(45deg);
}

.thought-pop-enter-active,
.thought-pop-leave-active {
  transition: opacity 0.32s ease, transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.thought-pop-enter-from,
.thought-pop-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px) scale(0.92);
}

@media (max-height: 780px) {
  .bubble-cloud {
    max-width: 184px;
    padding: 6px 11px;
    font-size: 0.71rem;
    line-height: 1.3;
  }
}
</style>

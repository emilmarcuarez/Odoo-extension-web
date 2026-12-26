<script setup>
defineProps({
  isVisible: { type: Boolean, default: false },
  inspectorData: {
    type: Object,
    default: () => ({
      header: "odoocito · Record & Field",
      lineOne: "<FormRenderer />",
      lineTwo: "└ <Field name=\"partner_id\" />",
      metaModel: "sale.order",
      metaExtra: "48 campos"
    })
  }
});
</script>

<template>
  <Transition name="laptop-rise">
    <div v-if="isVisible" class="owl-laptop-stage" aria-hidden="true">
      <div class="mini-laptop-device">
        <div class="laptop-screen-back">
          <div class="laptop-glow-badge"></div>
        </div>
        <div class="laptop-keyboard-base"></div>
      </div>

      <div class="mini-inspector-popup">
        <div class="inspector-popup-head">
          <span class="inspector-dot"></span>
          <span class="inspector-title">{{ inspectorData.header }}</span>
        </div>
        <div class="inspector-code-lines">
          <div class="code-line">{{ inspectorData.lineOne }}</div>
          <div class="code-line code-indent">{{ inspectorData.lineTwo }}</div>
          <div class="code-meta">
            <span>model:</span> {{ inspectorData.metaModel }} · {{ inspectorData.metaExtra }}
          </div>
        </div>
        <div class="inspector-scan-track">
          <div class="inspector-scan-bar"></div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.owl-laptop-stage {
  position: absolute;
  left: 50%;
  top: 76%;
  transform: translateX(-50%);
  width: 222px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 9;
  pointer-events: none;
}

.mini-inspector-popup {
  width: 100%;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(16, 13, 26, 0.94);
  border: 1px solid rgba(79, 209, 197, 0.5);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55);
  color: #f3edf9;
}

.inspector-popup-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 5px;
}

.inspector-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4fd1c5;
  box-shadow: 0 0 8px #4fd1c5;
}

.inspector-title {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.62rem;
  font-weight: 600;
  color: #99f6e4;
}

.inspector-code-lines {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.61rem;
  line-height: 1.4;
  color: #e2e8f0;
}

.code-indent {
  padding-left: 8px;
  color: #fde68a;
}

.code-meta {
  margin-top: 3px;
  font-size: 0.56rem;
  color: #cbd5e1;
}

.code-meta span {
  color: #5eead4;
}

.inspector-scan-track {
  margin-top: 6px;
  height: 2px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.inspector-scan-bar {
  height: 100%;
  width: 45%;
  background: linear-gradient(90deg, transparent, #4fd1c5, #eab308);
  animation: scanSweep 1.6s ease-in-out infinite;
}

.mini-laptop-device {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.laptop-screen-back {
  width: 96px;
  height: 54px;
  border-radius: 6px 6px 2px 2px;
  background: linear-gradient(155deg, #2d243b, #161221);
  border: 1.5px solid #473d59;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 -8px 24px rgba(79, 209, 197, 0.25);
}

.laptop-glow-badge {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2.5px solid #a78bfa;
  opacity: 0.85;
}

.laptop-keyboard-base {
  width: 118px;
  height: 7px;
  border-radius: 2px 2px 8px 8px;
  background: linear-gradient(180deg, #645a75, #2b2438);
  border-top: 1px solid #9489a6;
}

.laptop-rise-enter-active,
.laptop-rise-leave-active {
  transition: opacity 0.35s ease, transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}

.laptop-rise-enter-from,
.laptop-rise-leave-to {
  opacity: 0;
  transform: translate(-50%, 14px) scale(0.92);
}

@keyframes scanSweep {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(240%);
  }
}

@media (max-height: 780px) {
  .owl-laptop-stage {
    top: 74%;
    width: 194px;
    gap: 6px;
  }

  .laptop-screen-back {
    width: 82px;
    height: 46px;
  }

  .laptop-keyboard-base {
    width: 102px;
    height: 6px;
  }

  .mini-inspector-popup {
    padding: 6px 8px;
  }

  .inspector-title,
  .inspector-code-lines {
    font-size: 0.56rem;
  }
}
</style>

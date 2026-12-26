<script setup>
defineProps({
  distantParallaxStyle: { type: Object, required: true },
  midgroundParallaxStyle: { type: Object, required: true }
});

const backgroundStars = [
  { id: "star-1", horizontalPos: 47, verticalPos: 14, radius: 1.5 },
  { id: "star-2", horizontalPos: 52, verticalPos: 8, radius: 1.1 },
  { id: "star-3", horizontalPos: 57, verticalPos: 19, radius: 1.8 },
  { id: "star-4", horizontalPos: 61, verticalPos: 11, radius: 1.2 },
  { id: "star-5", horizontalPos: 66, verticalPos: 7, radius: 1.6 },
  { id: "star-6", horizontalPos: 74, verticalPos: 6, radius: 1.4 },
  { id: "star-7", horizontalPos: 82, verticalPos: 10, radius: 1.9 },
  { id: "star-8", horizontalPos: 88, verticalPos: 16, radius: 1.3 },
  { id: "star-9", horizontalPos: 93, verticalPos: 9, radius: 1.7 },
  { id: "star-10", horizontalPos: 50, verticalPos: 26, radius: 1.1 },
  { id: "star-11", horizontalPos: 62, verticalPos: 30, radius: 1.4 },
  { id: "star-12", horizontalPos: 89, verticalPos: 27, radius: 1.5 },
  { id: "star-13", horizontalPos: 14, verticalPos: 10, radius: 1.2 },
  { id: "star-14", horizontalPos: 28, verticalPos: 14, radius: 1.4 },
  { id: "star-15", horizontalPos: 39, verticalPos: 9, radius: 1.3 }
];
</script>

<template>
  <div class="backdrop-wrapper" aria-hidden="true">
    <div class="twilight-sky"></div>

    <div class="stars-field" :style="distantParallaxStyle">
      <span
        v-for="starItem in backgroundStars"
        :key="starItem.id"
        class="sky-star"
        :style="{
          left: `${starItem.horizontalPos}%`,
          top: `${starItem.verticalPos}%`,
          width: `${starItem.radius * 2}px`,
          height: `${starItem.radius * 2}px`,
          animationDelay: `${starItem.horizontalPos * 0.04}s`
        }"
      ></span>
    </div>

    <svg class="forest-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" :style="distantParallaxStyle">
      <defs>
        <linearGradient id="farHillGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#192136" stop-opacity="0.92" />
          <stop offset="100%" stop-color="#070a10" stop-opacity="1" />
        </linearGradient>
        <linearGradient id="midMistGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3f626e" stop-opacity="0" />
          <stop offset="55%" stop-color="#28585b" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#070a10" stop-opacity="0.82" />
        </linearGradient>
      </defs>
      <path d="M0 645 Q240 535 500 612 T980 578 T1440 562 L1440 900 L0 900 Z" fill="url(#farHillGrad)" />
      <g fill="#0e1422" opacity="0.92">
        <path d="M520 650 L548 410 L576 650 Z" />
        <path d="M608 640 L638 355 L668 640 Z" />
        <path d="M708 632 L736 420 L764 632 Z" />
        <path d="M792 630 L822 380 L852 630 Z" />
        <path d="M1230 622 L1266 340 L1302 622 Z" />
        <path d="M1325 620 L1358 400 L1390 620 Z" />
      </g>
      <rect x="0" y="540" width="1440" height="360" fill="url(#midMistGrad)" />
    </svg>

    <svg class="forest-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" :style="midgroundParallaxStyle">
      <defs>
        <radialGradient id="mistPoolTeal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#4fd1c5" stop-opacity="0.26" />
          <stop offset="100%" stop-color="#4fd1c5" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="mistPoolGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#eab308" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#eab308" stop-opacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 745 Q320 660 660 735 T1440 700 L1440 900 L0 900 Z" fill="#090d16" />
      <ellipse cx="805" cy="795" rx="95" ry="42" fill="url(#mistPoolTeal)" />
      <ellipse cx="1308" cy="788" rx="110" ry="48" fill="url(#mistPoolGold)" />
      <g fill="none" stroke="#245354" stroke-width="3" stroke-linecap="round" opacity="0.68">
        <path d="M775 820 Q785 776 808 758" />
        <path d="M800 822 Q808 785 832 772" />
        <path d="M1282 818 Q1294 770 1320 752" />
        <path d="M1310 820 Q1322 782 1348 770" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.backdrop-wrapper {
  position: absolute;
  inset: 0;
}

.twilight-sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 57% 20%, rgba(254, 243, 199, 0.14), transparent 34%),
    radial-gradient(circle at 75% 58%, rgba(234, 179, 8, 0.1), transparent 38%),
    linear-gradient(180deg, #06090f 0%, #0e1322 46%, #1a182d 78%, #070a10 100%);
}

.stars-field {
  position: absolute;
  inset: 0;
}

.sky-star {
  position: absolute;
  border-radius: 50%;
  background: #f8fafc;
  box-shadow: 0 0 8px rgba(248, 250, 252, 0.78);
  animation: starTwinkle 4.2s ease-in-out infinite alternate;
}

.forest-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  will-change: transform;
}

@keyframes starTwinkle {
  0% {
    opacity: 0.3;
    transform: scale(0.8);
  }
  100% {
    opacity: 0.95;
    transform: scale(1.2);
  }
}
</style>

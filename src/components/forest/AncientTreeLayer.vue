<script setup>
defineProps({
  layerMode: { type: String, required: true },
  treeParallaxStyle: { type: Object, required: true },
  portalGlowOpacity: { type: Number, required: true },
  runeGlowOpacity: { type: Number, required: true }
});
</script>

<template>
  <svg
    v-if="layerMode === 'background'"
    class="forest-svg"
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    :style="treeParallaxStyle"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="trunkSharedGrad" x1="852" y1="0" x2="1302" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#110f1d" />
        <stop offset="28%" stop-color="#22192e" />
        <stop offset="52%" stop-color="#2b2038" />
        <stop offset="78%" stop-color="#1f172a" />
        <stop offset="100%" stop-color="#0f0d19" />
      </linearGradient>
      <radialGradient id="hollowSingleGlow" cx="50%" cy="56%" r="54%">
        <stop offset="0%" stop-color="#fff8d6" :stop-opacity="portalGlowOpacity" />
        <stop offset="30%" stop-color="#fbbf24" :stop-opacity="portalGlowOpacity * 0.92" />
        <stop offset="62%" stop-color="#9a3412" :stop-opacity="portalGlowOpacity * 0.62" />
        <stop offset="88%" stop-color="#2a192e" stop-opacity="0.96" />
        <stop offset="100%" stop-color="#1e1529" stop-opacity="1" />
      </radialGradient>
      <radialGradient id="hollowAmbientHalo" cx="50%" cy="52%" r="50%">
        <stop offset="0%" stop-color="#eab308" :stop-opacity="portalGlowOpacity * 0.3" />
        <stop offset="60%" stop-color="#4fd1c5" :stop-opacity="portalGlowOpacity * 0.08" />
        <stop offset="100%" stop-color="#4fd1c5" stop-opacity="0" />
      </radialGradient>
    </defs>

    <circle cx="1051" cy="522" r="215" fill="url(#hollowAmbientHalo)" />

    <g>
      <path d="M840 245 Q955 110 1125 90 Q1295 108 1410 240 Q1440 160 1440 0 L790 0 Q800 155 840 245 Z" fill="#101826" opacity="0.94" />
      <ellipse cx="970" cy="182" rx="165" ry="105" fill="#13232c" opacity="0.82" />
      <ellipse cx="1220" cy="166" rx="185" ry="118" fill="#17192b" opacity="0.92" />
      <ellipse cx="1090" cy="96" rx="205" ry="96" fill="#141a2b" opacity="0.95" />
    </g>

    <path
      d="M852 900 C892 752 904 606 892 458 C882 346 842 246 782 178 L882 156 C936 232 974 294 1006 294 C1074 294 1142 212 1216 128 L1302 168 C1242 260 1202 366 1196 488 C1192 628 1232 764 1302 900 Z"
      fill="url(#trunkSharedGrad)"
    />

    <g stroke="#3d2f49" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.38">
      <path d="M926 280 C936 390 932 520 924 680" />
      <path d="M948 320 C956 410 952 530 944 710" />
      <path d="M1176 285 C1168 395 1172 530 1182 700" />
      <path d="M1154 330 C1148 420 1152 560 1160 740" />
    </g>

    <path d="M908 394 C852 364 808 334 742 308" stroke="#1b1526" stroke-width="24" stroke-linecap="round" fill="none" />
    <path d="M1192 380 C1252 348 1316 324 1402 302" stroke="#171222" stroke-width="22" stroke-linecap="round" fill="none" />

    <g class="bark-runes" :style="{ opacity: runeGlowOpacity }">
      <path d="M928 446 L918 455 L928 464" stroke="#4fd1c5" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <path d="M939 442 L933 468" stroke="#4fd1c5" stroke-width="2.3" stroke-linecap="round" fill="none" />
      <path d="M944 446 L954 455 L944 464" stroke="#4fd1c5" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <circle cx="1156" cy="449" r="7.5" stroke="#4fd1c5" stroke-width="2.2" fill="none" />
      <path d="M1162 455 L1171 464" stroke="#4fd1c5" stroke-width="2.2" stroke-linecap="round" />
    </g>

    <path
      d="M1051 402 C1094 402 1126 444 1130 502 C1134 552 1124 598 1110 620 L992 620 C976 596 968 552 972 502 C976 444 1008 402 1051 402 Z"
      fill="url(#hollowSingleGlow)"
      stroke="#46312d"
      stroke-width="3"
    />
  </svg>

  <svg
    v-else
    class="forest-svg"
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    :style="treeParallaxStyle"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="trunkFrontBlend" x1="852" y1="0" x2="1302" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#110f1d" />
        <stop offset="28%" stop-color="#22192e" />
        <stop offset="52%" stop-color="#2b2038" />
        <stop offset="78%" stop-color="#1f172a" />
        <stop offset="100%" stop-color="#0f0d19" />
      </linearGradient>
    </defs>

    <path
      d="M895 588 C942 588 970 594 988 598 C1028 608 1074 608 1114 598 C1132 594 1160 588 1205 588 C1222 696 1256 802 1302 900 L852 900 C880 798 892 694 895 588 Z"
      fill="url(#trunkFrontBlend)"
    />
    <path
      d="M982 598 C1026 610 1076 610 1120 598"
      stroke="#f59e0b"
      stroke-width="2.6"
      stroke-linecap="round"
      fill="none"
      :opacity="portalGlowOpacity * 0.65"
    />
    <g stroke="#3d2f49" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.34">
      <path d="M936 618 C932 690 924 776 914 862" />
      <path d="M1168 620 C1176 694 1188 780 1204 868" />
    </g>
  </svg>
</template>

<style scoped>
.forest-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  will-change: transform;
}

.bark-runes {
  filter: drop-shadow(0 0 8px rgba(79, 209, 197, 0.62));
  transition: opacity 0.35s ease;
}
</style>

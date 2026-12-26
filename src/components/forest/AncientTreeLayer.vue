<script setup>
const TRUNK_SILHOUETTE_PATH =
  "M844 950 C888 786 904 618 892 458 C882 346 854 248 806 164 C784 124 764 78 746 22 L848 16 C892 114 948 278 1006 288 C1074 288 1146 196 1226 62 L1328 84 C1260 206 1204 344 1196 488 C1192 634 1236 786 1314 950 Z";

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
      <path d="M724 238 Q812 96 980 68 Q1142 38 1318 78 Q1435 104 1520 206 L1520 -90 L700 -90 Q692 126 724 238 Z" fill="#0d1522" opacity="0.96" />
      <ellipse cx="820" cy="182" rx="146" ry="88" fill="#101c28" opacity="0.92" />
      <ellipse cx="1010" cy="146" rx="190" ry="114" fill="#121e2b" opacity="0.94" />
      <ellipse cx="1260" cy="156" rx="205" ry="120" fill="#131829" opacity="0.95" />
      <ellipse cx="1410" cy="198" rx="148" ry="96" fill="#0f1524" opacity="0.94" />
    </g>

    <path
      :d="TRUNK_SILHOUETTE_PATH"
      fill="url(#trunkSharedGrad)"
    />

    <g stroke="#3d2f49" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.38">
      <path d="M926 280 C936 390 932 520 924 680" />
      <path d="M948 320 C956 410 952 530 944 710" />
      <path d="M1176 285 C1168 395 1172 530 1182 700" />
      <path d="M1154 330 C1148 420 1152 560 1160 740" />
    </g>

    <path d="M908 394 C848 362 794 334 732 314" stroke="#1b1526" stroke-width="24" stroke-linecap="round" fill="none" />
    <path d="M1192 380 C1256 346 1326 322 1418 300" stroke="#171222" stroke-width="22" stroke-linecap="round" fill="none" />

    <g>
      <ellipse cx="730" cy="300" rx="54" ry="30" fill="#13232c" opacity="0.88" />
      <ellipse cx="766" cy="284" rx="44" ry="26" fill="#111d2a" opacity="0.86" />
      <ellipse cx="1408" cy="286" rx="64" ry="34" fill="#15192b" opacity="0.9" />
    </g>

    <g>
      <path d="M712 198 C736 124 804 82 882 96 C928 42 1018 22 1094 52 C1168 18 1272 28 1336 78 C1408 72 1476 112 1510 176 L1510 -85 L700 -85 Z" fill="#111c2b" opacity="0.96" />
      <ellipse cx="834" cy="170" rx="134" ry="74" fill="#13232e" opacity="0.9" />
      <ellipse cx="998" cy="150" rx="168" ry="90" fill="#152130" opacity="0.92" />
      <ellipse cx="1214" cy="154" rx="176" ry="94" fill="#181b2e" opacity="0.94" />
      <ellipse cx="1376" cy="176" rx="140" ry="78" fill="#14182a" opacity="0.92" />
      <path d="M718 192 C734 142 778 106 832 98" stroke="#dbeafe" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.16" />
    </g>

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
      <clipPath id="trunkLowerLipClip">
        <path d="M800 588 L964 588 C974 592 982 596 988 598 C1028 608 1074 608 1114 598 C1120 596 1128 592 1138 588 L1360 588 L1360 960 L800 960 Z" />
      </clipPath>
    </defs>

    <path
      :d="TRUNK_SILHOUETTE_PATH"
      fill="url(#trunkFrontBlend)"
      clip-path="url(#trunkLowerLipClip)"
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

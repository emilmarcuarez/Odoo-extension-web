<script setup>
import { computed } from "vue";

const props = defineProps({
  gradientIds: { type: Object, required: true },
  facialExpression: { type: String, default: "calm" },
  isLaptopVisible: { type: Boolean, default: false },
  isActivelyFlying: { type: Boolean, default: false },
  isInsideTreeHollow: { type: Boolean, default: false },
  pupilTransform: { type: String, default: "translate(0, 0)" }
});

const isThinking = computed(() => props.facialExpression === "thinking" && !props.isActivelyFlying);
const isUsingLaptop = computed(() => props.isLaptopVisible && !props.isActivelyFlying);
const isAmazed = computed(() => props.facialExpression === "amazed" && !props.isActivelyFlying);
const isSleeping = computed(() => props.facialExpression === "sleeping" && !props.isActivelyFlying);

const effectivePupilTransform = computed(() => {
  if (isThinking.value) {
    return "translate(3.4, -2.8)";
  }
  if (props.facialExpression === "laptop" && !props.isActivelyFlying) {
    return "translate(0.5, 3.0)";
  }
  if (isAmazed.value) {
    return "translate(0, -0.5)";
  }
  return props.pupilTransform;
});
</script>

<template>
  <svg viewBox="0 0 280 280" class="owl-svg-character" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="gradientIds.halo" cx="50%" cy="52%" r="50%">
        <stop offset="0%" :stop-color="isInsideTreeHollow ? '#fef08a' : '#4fd1c5'" :stop-opacity="isInsideTreeHollow ? 0.5 : 0.22" />
        <stop offset="56%" :stop-color="isInsideTreeHollow ? '#eab308' : '#714b67'" :stop-opacity="isInsideTreeHollow ? 0.2 : 0.12" />
        <stop offset="100%" stop-color="#070a10" stop-opacity="0" />
      </radialGradient>

      <linearGradient :id="gradientIds.shirt" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8b6180" />
        <stop offset="58%" stop-color="#714b67" />
        <stop offset="100%" stop-color="#53354b" />
      </linearGradient>

      <linearGradient :id="gradientIds.hatCrown" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8b607f" />
        <stop offset="100%" stop-color="#563650" />
      </linearGradient>

      <linearGradient :id="gradientIds.bodyFeather" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8f6350" />
        <stop offset="100%" stop-color="#5e3c2e" />
      </linearGradient>

      <linearGradient :id="gradientIds.wingMain" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#966854" />
        <stop offset="70%" stop-color="#694335" />
        <stop offset="100%" stop-color="#452a20" />
      </linearGradient>

      <radialGradient :id="gradientIds.irisWarm" cx="40%" cy="36%" r="60%">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="60%" stop-color="#f59e0b" />
        <stop offset="100%" stop-color="#c2650c" />
      </radialGradient>

      <pattern :id="gradientIds.plaidPattern" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="#1e7f77" />
        <line x1="0" y1="6" x2="12" y2="6" stroke="#5eead4" stroke-width="1.5" opacity="0.5" />
        <line x1="6" y1="0" x2="6" y2="12" stroke="#5eead4" stroke-width="1.5" opacity="0.5" />
      </pattern>
    </defs>

    <circle cx="140" cy="146" r="122" :fill="`url(#${gradientIds.halo})`" />

    <g class="owl-wing-left" :class="{ 'wing-flying': isActivelyFlying, 'wing-tucked': isInsideTreeHollow, 'wing-laptop': isUsingLaptop }">
      <path
        d="M84 176 C58 164 32 172 24 194 C20 206 32 216 48 214 C44 222 54 228 68 222 C80 218 88 208 92 198 Z"
        :fill="`url(#${gradientIds.wingMain})`"
        stroke="#3b231b"
        stroke-width="2.1"
        stroke-linejoin="round"
      />
      <path d="M40 194 C54 188 70 188 82 194" stroke="#b98b74" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.65" />
      <path d="M48 210 C60 206 72 204 82 206" stroke="#b98b74" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.52" />
    </g>

    <g class="owl-wing-right" :class="{ 'wing-flying': isActivelyFlying, 'wing-tucked': isInsideTreeHollow, 'wing-laptop': isUsingLaptop }">
      <path
        d="M196 176 C222 164 248 172 256 194 C260 206 248 216 232 214 C236 222 226 228 212 222 C200 218 192 208 188 198 Z"
        :fill="`url(#${gradientIds.wingMain})`"
        stroke="#3b231b"
        stroke-width="2.1"
        stroke-linejoin="round"
      />
      <path d="M240 194 C226 188 210 188 198 194" stroke="#b98b74" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.65" />
      <path d="M232 210 C220 206 208 204 198 206" stroke="#b98b74" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.52" />
    </g>

    <g v-if="!isInsideTreeHollow" class="owl-talons">
      <path d="M114 236 L109 249 M122 238 L122 251 M130 236 L134 248" stroke="#f59e0b" stroke-width="5.2" stroke-linecap="round" />
      <path d="M150 236 L146 248 M158 238 L158 251 M166 236 L171 249" stroke="#f59e0b" stroke-width="5.2" stroke-linecap="round" />
    </g>

    <g class="owl-seamless-tshirt">
      <path
        d="M108 156 L172 156 C188 156 202 164 210 176 L202 197 C198 196 194 194 191 190 L194 226 C194 237 176 242 140 242 C104 242 86 237 86 226 L89 190 C86 194 82 196 78 197 L70 176 C78 164 92 156 108 156 Z"
        :fill="`url(#${gradientIds.shirt})`"
        stroke="#3b2437"
        stroke-width="2.2"
        stroke-linejoin="round"
      />

      <path
        d="M118 157 C126 174 154 174 162 157"
        fill="none"
        stroke="#9f7594"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path d="M121 157 C128 170 152 170 159 157 Z" fill="#f7efe1" />
      <path d="M90 227 C112 234 168 234 190 227" stroke="#a67c9a" stroke-width="1.8" fill="none" opacity="0.45" />

      <g class="shirt-odoo-logo" transform="translate(140, 203)">
        <circle cx="-27" cy="2" r="7.5" fill="none" stroke="#e9d8e4" stroke-width="3.6" />
        <circle cx="-9" cy="2" r="7.5" fill="none" stroke="#faf6ee" stroke-width="3.6" />
        <line x1="-1.5" y1="-11" x2="-1.5" y2="9.5" stroke="#faf6ee" stroke-width="3.6" stroke-linecap="round" />
        <circle cx="9.5" cy="2" r="7.5" fill="none" stroke="#faf6ee" stroke-width="3.6" />
        <circle cx="27.5" cy="2" r="7.5" fill="none" stroke="#faf6ee" stroke-width="3.6" />
      </g>
    </g>

    <g class="owl-head-group" :class="{ 'head-thinking': isThinking, 'head-laptop': facialExpression === 'laptop' && !isActivelyFlying, 'head-amazed': isAmazed }">
      <path d="M92 98 L81 74 L107 87 Z" fill="#7c5240" stroke="#3b231b" stroke-width="2.1" stroke-linejoin="round" />
      <path d="M188 98 L199 74 L173 87 Z" fill="#7c5240" stroke="#3b231b" stroke-width="2.1" stroke-linejoin="round" />

      <ellipse cx="140" cy="126" rx="56" ry="47" :fill="`url(#${gradientIds.bodyFeather})`" stroke="#3b231b" stroke-width="2.3" />

      <path
        d="M90 126 C90 99 114 96 140 110 C166 96 190 99 190 126 C190 154 166 168 140 168 C114 168 90 154 90 126 Z"
        fill="#fbf3e6"
        stroke="#6c493b"
        stroke-width="1.7"
      />

      <ellipse cx="100" cy="146" :rx="isAmazed ? 8.5 : 7" :ry="isAmazed ? 5.2 : 4.2" fill="#f4a28c" :opacity="isAmazed ? 0.55 : 0.34" />
      <ellipse cx="180" cy="146" :rx="isAmazed ? 8.5 : 7" :ry="isAmazed ? 5.2 : 4.2" fill="#f4a28c" :opacity="isAmazed ? 0.55 : 0.34" />

      <g v-if="isSleeping" class="owl-sleeping-eyes">
        <path d="M98 128 Q114 139 130 128" stroke="#4a2e25" stroke-width="4" stroke-linecap="round" fill="none" />
        <path d="M150 128 Q166 139 182 128" stroke="#4a2e25" stroke-width="4" stroke-linecap="round" fill="none" />
        <path d="M104 134 L100 139 M114 136 L114 142 M124 134 L128 139" stroke="#5b392c" stroke-width="1.8" stroke-linecap="round" opacity="0.5" />
        <path d="M156 134 L152 139 M166 136 L166 142 M176 134 L180 139" stroke="#5b392c" stroke-width="1.8" stroke-linecap="round" opacity="0.5" />
      </g>

      <g v-else>
        <g class="owl-eye-left" :class="{ 'eye-amazed': isAmazed }">
          <circle cx="114" cy="126" :r="isAmazed ? 21 : 19" fill="#523329" />
          <g class="owl-pupil-group" :transform="effectivePupilTransform">
            <circle cx="114" cy="126" :r="isAmazed ? 16.5 : 14.5" :fill="`url(#${gradientIds.irisWarm})`" />
            <circle cx="114" cy="126" :r="isAmazed ? 6.2 : 7.4" fill="#1e141c" />
            <circle cx="108.5" cy="120.5" :r="isAmazed ? 5.2 : 4.3" fill="#ffffff" />
            <circle cx="119.5" cy="131.5" :r="isAmazed ? 2.6 : 2.1" fill="#fef9c3" />
          </g>
          <rect class="owl-eyelid" x="92" y="104" width="44" height="44" rx="22" fill="#7c5240" />
        </g>

        <g class="owl-eye-right" :class="{ 'eye-amazed': isAmazed }">
          <circle cx="166" cy="126" :r="isAmazed ? 21 : 19" fill="#523329" />
          <g class="owl-pupil-group" :transform="effectivePupilTransform">
            <circle cx="166" cy="126" :r="isAmazed ? 16.5 : 14.5" :fill="`url(#${gradientIds.irisWarm})`" />
            <circle cx="166" cy="126" :r="isAmazed ? 6.2 : 7.4" fill="#1e141c" />
            <circle cx="160.5" cy="120.5" :r="isAmazed ? 5.2 : 4.3" fill="#ffffff" />
            <circle cx="171.5" cy="131.5" :r="isAmazed ? 2.6 : 2.1" fill="#fef9c3" />
          </g>
          <rect class="owl-eyelid" x="144" y="104" width="44" height="44" rx="22" fill="#7c5240" />
        </g>
      </g>

      <g v-if="isAmazed" class="owl-wow-sparkles">
        <path d="M74 114 L77 122 L85 125 L77 128 L74 136 L71 128 L63 125 L71 122 Z" fill="#fef08a" />
        <path d="M206 112 L208 118 L214 120 L208 122 L206 128 L204 122 L198 120 L204 118 Z" fill="#5eead4" />
      </g>

      <g v-if="isAmazed">
        <path d="M140 131 Q130 139 133 148 Q140 156 147 148 Q150 139 140 131 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round" />
        <ellipse cx="140" cy="146" rx="4.2" ry="5" fill="#7c2d12" />
      </g>
      <g v-else>
        <path d="M140 131 Q130 139 134 147 Q140 153 146 147 Q150 139 140 131 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round" />
        <path d="M136 142 Q140 146 144 142" stroke="#fef3c7" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.85" />
      </g>

      <g class="owl-brows">
        <path
          :d="isAmazed ? 'M94 96 Q112 85 128 96' : (isThinking ? 'M96 105 Q112 99 128 105' : 'M95 103 Q112 94 128 102')"
          stroke="#5b392c"
          stroke-width="3.8"
          stroke-linecap="round"
          fill="none"
        />
        <path
          :d="isAmazed ? 'M152 96 Q168 85 186 96' : (isThinking ? 'M152 98 Q168 87 185 97' : 'M152 102 Q168 94 185 103')"
          stroke="#5b392c"
          stroke-width="3.8"
          stroke-linecap="round"
          fill="none"
        />
      </g>

      <g class="owl-deerstalker-hat">
        <path
          d="M180 62 C196 66 205 79 205 94 C192 96 180 92 173 85 Z"
          :fill="`url(#${gradientIds.plaidPattern})`"
          stroke="#321b2f"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <path
          d="M84 89 C84 53 108 38 140 38 C172 38 196 53 196 89 Z"
          :fill="`url(#${gradientIds.hatCrown})`"
          stroke="#321b2f"
          stroke-width="2.3"
          stroke-linejoin="round"
        />
        <path d="M140 38 C126 55 122 73 122 89" stroke="#452740" stroke-width="1.7" fill="none" opacity="0.6" />
        <path d="M140 38 C154 55 158 73 158 89" stroke="#452740" stroke-width="1.7" fill="none" opacity="0.6" />
        <path
          d="M72 87 C95 74 185 74 208 87 C185 100 95 100 72 87 Z"
          fill="#52314c"
          stroke="#2c1829"
          stroke-width="2.1"
          stroke-linejoin="round"
        />
        <path d="M132 38 Q140 28 148 38" stroke="#321b2f" stroke-width="3.6" stroke-linecap="round" fill="none" />
        <g class="owl-hat-gear">
          <circle cx="158" cy="64" r="9" fill="#1e293b" stroke="#5eead4" stroke-width="1.8" />
          <circle cx="158" cy="64" r="3.8" fill="#0f172a" stroke="#fde68a" stroke-width="1.4" />
          <line x1="158" y1="52" x2="158" y2="55" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round" />
          <line x1="158" y1="73" x2="158" y2="76" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round" />
          <line x1="146" y1="64" x2="149" y2="64" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round" />
          <line x1="167" y1="64" x2="170" y2="64" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round" />
        </g>
      </g>
    </g>

  </svg>
</template>

<style scoped>
.owl-svg-character {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.owl-wing-left {
  transform-origin: 86px 180px;
  transition: transform 0.35s ease, opacity 0.3s ease;
  animation: wingGentleLeft 4.4s ease-in-out infinite;
}

.owl-wing-right {
  transform-origin: 194px 180px;
  transition: transform 0.35s ease, opacity 0.3s ease;
  animation: wingGentleRight 4.4s ease-in-out infinite;
}

.owl-wing-left.wing-flying {
  animation: wingGlideLeft 0.62s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate;
}

.owl-wing-right.wing-flying {
  animation: wingGlideRight 0.62s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate;
}

.owl-wing-left.wing-tucked,
.owl-wing-right.wing-tucked {
  opacity: 0.72;
}

.owl-wing-left.wing-laptop {
  transform: rotate(18deg) translate(8px, 6px);
  animation: none;
}

.owl-wing-right.wing-laptop {
  transform: rotate(-18deg) translate(-8px, 6px);
  animation: none;
}

.owl-head-group {
  transform-origin: 140px 146px;
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.owl-head-group.head-thinking {
  transform: rotate(-4.5deg) translateY(-1px);
}

.owl-head-group.head-laptop {
  transform: translateY(3px) rotate(1.5deg);
}

.owl-head-group.head-amazed {
  transform: translateY(-3px) scale(1.03);
}

.owl-pupil-group {
  transition: transform 0.35s ease;
}

.owl-eyelid {
  transform-box: fill-box;
  transform-origin: center top;
  transform: scaleY(0);
  animation: owlBlink 5.4s ease-in-out infinite;
}

.owl-wow-sparkles {
  animation: sparklePulse 0.9s ease-in-out infinite alternate;
}

.owl-hat-gear {
  transform-origin: 158px 64px;
  animation: gearSlowSpin 9s linear infinite;
}

@keyframes wingGentleLeft {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(3.5deg);
  }
}

@keyframes wingGentleRight {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(-3.5deg);
  }
}

@keyframes wingGlideLeft {
  0% {
    transform: rotate(-16deg) translateY(-4px);
  }
  100% {
    transform: rotate(12deg) translateY(5px);
  }
}

@keyframes wingGlideRight {
  0% {
    transform: rotate(16deg) translateY(-4px);
  }
  100% {
    transform: rotate(-12deg) translateY(5px);
  }
}

@keyframes owlBlink {
  0%, 44%, 48%, 92%, 96%, 100% {
    transform: scaleY(0);
  }
  46%, 94% {
    transform: scaleY(1);
  }
}

@keyframes sparklePulse {
  0% {
    opacity: 0.55;
    transform: scale(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1.12);
  }
}

@keyframes gearSlowSpin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>

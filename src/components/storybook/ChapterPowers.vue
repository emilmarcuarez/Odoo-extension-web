<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  chapter: { type: Object, required: true }
});

const selectedPowerIndex = ref(0);

const currentPower = computed(() => {
  const chapterPowers = props.chapter.powers || [];
  return chapterPowers[selectedPowerIndex.value] || chapterPowers[0] || null;
});
</script>

<template>
  <section class="chapter-section">
    <div class="editorial-tabs">
      <button
        v-for="(powerItem, powerIndex) in chapter.powers"
        :key="powerItem.id"
        type="button"
        class="editorial-tab"
        :class="{ 'is-active': selectedPowerIndex === powerIndex }"
        @click="selectedPowerIndex = powerIndex"
      >
        {{ powerItem.tabLabel }}
      </button>
    </div>

    <div v-if="currentPower" class="power-editorial-block">
      <div class="power-editorial-head">
        <h3>{{ currentPower.title }}</h3>
        <code>{{ currentPower.commandTag }}</code>
      </div>
      <p class="folio-paragraph">{{ currentPower.description }}</p>
      <ul class="folio-list">
        <li v-for="bulletItem in currentPower.bullets" :key="bulletItem">
          {{ bulletItem }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.chapter-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.editorial-tabs {
  display: flex;
  gap: 16px 18px;
  border-bottom: 1px solid rgba(25, 20, 33, 0.14);
  flex-wrap: wrap;
}

.editorial-tab {
  position: relative;
  background: none;
  border: none;
  padding: 0 0 10px;
  font-size: 0.82rem;
  font-weight: 500;
  color: #6b5f73;
  cursor: pointer;
  transition: color 0.18s ease;
}

.editorial-tab::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: #714b67;
  transform: scaleX(0);
  transition: transform 0.22s ease;
}

.editorial-tab:hover,
.editorial-tab.is-active {
  color: #191421;
  font-weight: 600;
}

.editorial-tab.is-active::after {
  transform: scaleX(1);
}

.power-editorial-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.power-editorial-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.power-editorial-head h3 {
  font-family: "Instrument Serif", Georgia, serif;
  font-size: 1.55rem;
  font-weight: 400;
  color: #191421;
}

.power-editorial-head code {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.74rem;
  color: #115e59;
}

.folio-paragraph {
  font-size: 0.9rem;
  line-height: 1.62;
  color: #3a3345;
}

.folio-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 0.84rem;
  color: #3a3345;
}

.folio-list li {
  padding-left: 22px;
  position: relative;
}

.folio-list li::before {
  content: "—";
  position: absolute;
  left: 0;
  color: #714b67;
}
</style>

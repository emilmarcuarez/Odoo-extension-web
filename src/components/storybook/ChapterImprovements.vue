<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  chapter: { type: Object, required: true }
});

const selectedComparisonIndex = ref(0);

const currentComparison = computed(() => {
  const chapterComparisons = props.chapter.comparisons || [];
  return chapterComparisons[selectedComparisonIndex.value] || chapterComparisons[0] || null;
});
</script>

<template>
  <section class="chapter-section">
    <div class="editorial-tabs">
      <button
        v-for="(comparisonItem, comparisonIndex) in chapter.comparisons"
        :key="comparisonItem.id"
        type="button"
        class="editorial-tab"
        :class="{ 'is-active': selectedComparisonIndex === comparisonIndex }"
        @click="selectedComparisonIndex = comparisonIndex"
      >
        {{ comparisonItem.tabLabel }}
      </button>
    </div>

    <div v-if="currentComparison" class="comparison-ledger">
      <div class="ledger-entry">
        <span class="ledger-label ledger-before">{{ currentComparison.beforeTitle }}</span>
        <p>{{ currentComparison.beforeText }}</p>
      </div>
      <div class="ledger-entry ledger-after-entry">
        <span class="ledger-label ledger-after">{{ currentComparison.afterTitle }}</span>
        <p>{{ currentComparison.afterText }}</p>
      </div>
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
  gap: 18px;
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

.comparison-ledger {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ledger-entry {
  padding-left: 14px;
  border-left: 2px solid rgba(153, 27, 27, 0.35);
}

.ledger-after-entry {
  border-left-color: #115e59;
}

.ledger-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.ledger-before {
  color: #991b1b;
}

.ledger-after {
  color: #115e59;
}

.ledger-entry p {
  font-size: 0.87rem;
  line-height: 1.56;
  color: #342d3e;
}
</style>

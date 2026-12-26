<script setup>
defineProps({
  chapter: { type: Object, required: true }
});
</script>

<template>
  <section class="chapter-section">
    <div class="exclusions-ledger">
      <div v-for="ruleSample in chapter.sampleRules" :key="ruleSample.label" class="exclusion-row">
        <code>{{ ruleSample.label }}</code>
        <span class="exclusion-off">{{ ruleSample.status }}</span>
      </div>
    </div>

    <div class="pillars-editorial">
      <div v-for="pillarItem in chapter.pillars" :key="pillarItem.title" class="pillar-editorial-item">
        <strong>{{ pillarItem.title }}</strong>
        <p>{{ pillarItem.description }}</p>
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

.exclusions-ledger {
  border-top: 1px solid rgba(25, 20, 33, 0.14);
  border-bottom: 1px solid rgba(25, 20, 33, 0.14);
}

.exclusion-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 0;
  border-bottom: 1px dashed rgba(25, 20, 33, 0.12);
}

.exclusion-row:last-child {
  border-bottom: none;
}

.exclusion-row code {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.76rem;
  color: #191421;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.exclusion-off {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.68rem;
  font-weight: 600;
  color: #991b1b;
  letter-spacing: 0.08em;
}

.pillars-editorial {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.pillar-editorial-item strong {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  color: #191421;
  margin-bottom: 4px;
}

.pillar-editorial-item p {
  font-size: 0.78rem;
  line-height: 1.48;
  color: #4f475b;
}

@media (max-width: 1120px) {
  .pillars-editorial {
    grid-template-columns: 1fr;
  }
}
</style>

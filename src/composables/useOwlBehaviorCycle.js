import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { CHAPTER_SCRIPTED_LINES, OWL_EXPLORATION_SCENES } from "../data/owlScenes.js";

const THINKING_DURATION_MS = 5000;
const LAPTOP_DURATION_MS = 5000;
const AMAZED_DURATION_MS = 4000;
const CALM_GAP_DURATION_MS = 2000;
const CHAPTER_FIVE_HOLD_MS = 4500;
const CHAPTER_SIX_FAREWELL_MS = 4200;

export function useOwlBehaviorCycle(activeChapterIndexRef, isActiveInViewRef) {
  const currentExpression = ref("calm");
  const activeBubbleText = ref("");
  const bubbleVariant = ref("thought");
  const isLaptopVisible = ref(false);
  const activeInspectorPayload = ref(OWL_EXPLORATION_SCENES[0].inspector);

  let activeTimerHandle = null;
  let activeSceneIndex = 0;
  let isLoopRunning = false;

  function clearScheduledTimer() {
    if (activeTimerHandle !== null) {
      window.clearTimeout(activeTimerHandle);
      activeTimerHandle = null;
    }
  }

  function runExplorationStep(stepName) {
    clearScheduledTimer();
    const currentScene = OWL_EXPLORATION_SCENES[activeSceneIndex % OWL_EXPLORATION_SCENES.length];

    if (stepName === "thinking") {
      currentExpression.value = "thinking";
      isLaptopVisible.value = false;
      bubbleVariant.value = "thought";
      activeBubbleText.value = currentScene.thoughtText;
      activeTimerHandle = window.setTimeout(() => {
        runExplorationStep("laptop");
      }, THINKING_DURATION_MS);
      return;
    }

    if (stepName === "laptop") {
      currentExpression.value = "laptop";
      activeInspectorPayload.value = currentScene.inspector;
      isLaptopVisible.value = true;
      activeBubbleText.value = "";
      activeTimerHandle = window.setTimeout(() => {
        runExplorationStep("amazed");
      }, LAPTOP_DURATION_MS);
      return;
    }

    if (stepName === "amazed") {
      currentExpression.value = "amazed";
      isLaptopVisible.value = true;
      bubbleVariant.value = "speech";
      activeBubbleText.value = currentScene.reactionText;
      activeTimerHandle = window.setTimeout(() => {
        runExplorationStep("calm_gap");
      }, AMAZED_DURATION_MS);
      return;
    }

    currentExpression.value = "calm";
    isLaptopVisible.value = false;
    activeBubbleText.value = "";
    activeSceneIndex = (activeSceneIndex + 1) % OWL_EXPLORATION_SCENES.length;
    activeTimerHandle = window.setTimeout(() => {
      runExplorationStep("thinking");
    }, CALM_GAP_DURATION_MS);
  }

  function triggerChapterFiveScript() {
    clearScheduledTimer();
    isLoopRunning = false;
    isLaptopVisible.value = false;
    currentExpression.value = "amazed";
    bubbleVariant.value = "speech";
    activeBubbleText.value = CHAPTER_SCRIPTED_LINES.chapterFiveText;
    activeTimerHandle = window.setTimeout(() => {
      activeBubbleText.value = "";
      currentExpression.value = "calm";
    }, CHAPTER_FIVE_HOLD_MS);
  }

  function triggerChapterSixScript() {
    clearScheduledTimer();
    isLoopRunning = false;
    isLaptopVisible.value = false;
    currentExpression.value = "calm";
    bubbleVariant.value = "speech";
    activeBubbleText.value = CHAPTER_SCRIPTED_LINES.chapterSixText;
    activeTimerHandle = window.setTimeout(() => {
      activeBubbleText.value = "";
      currentExpression.value = "sleeping";
    }, CHAPTER_SIX_FAREWELL_MS);
  }

  function applyStateForChapter(chapterIndex, isInView) {
    if (!isInView) {
      clearScheduledTimer();
      isLoopRunning = false;
      isLaptopVisible.value = false;
      activeBubbleText.value = "";
      currentExpression.value = "calm";
      return;
    }

    if (chapterIndex === 4) {
      triggerChapterFiveScript();
      return;
    }

    if (chapterIndex === 5) {
      triggerChapterSixScript();
      return;
    }

    if (!isLoopRunning) {
      isLoopRunning = true;
      runExplorationStep("thinking");
    }
  }

  watch(
    [activeChapterIndexRef, isActiveInViewRef],
    ([nextChapterIndex, nextIsInView]) => {
      applyStateForChapter(nextChapterIndex, nextIsInView);
    }
  );

  onMounted(() => {
    applyStateForChapter(activeChapterIndexRef.value, isActiveInViewRef.value);
  });

  onBeforeUnmount(() => {
    clearScheduledTimer();
    isLoopRunning = false;
  });

  return {
    currentExpression,
    activeBubbleText,
    bubbleVariant,
    isLaptopVisible,
    activeInspectorPayload
  };
}

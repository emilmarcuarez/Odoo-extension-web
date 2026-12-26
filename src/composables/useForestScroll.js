import { onBeforeUnmount, onMounted, ref } from "vue";

export function useForestScroll(totalChaptersCount) {
  const isMobileViewport = ref(typeof window !== "undefined" ? window.innerWidth < 960 : false);
  const targetProgress = ref(0);
  const smoothedProgress = ref(0);
  const flightIntensity = ref(0);
  const mobileReadingProgress = ref(0);
  const activeChapterIndex = ref(0);
  const pageTurnDirection = ref("forward");
  const pointerOffsetX = ref(0);
  const pointerOffsetY = ref(0);

  let animationFrameHandle = null;

  function clampUnitInterval(numericValue) {
    return Math.min(1, Math.max(0, numericValue));
  }

  function updateViewportClassification() {
    isMobileViewport.value = window.innerWidth < 960;
    syncScrollProgressFromWindow();
  }

  function computeScrollableHeight() {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function updateActiveChapterFromProgress(currentProgressValue) {
    const scaledChapterPosition = currentProgressValue * Math.max(1, totalChaptersCount - 1);
    const roundedChapterIndex = Math.round(scaledChapterPosition);
    const boundedChapterIndex = Math.min(totalChaptersCount - 1, Math.max(0, roundedChapterIndex));
    if (boundedChapterIndex === activeChapterIndex.value) {
      return;
    }
    pageTurnDirection.value = boundedChapterIndex > activeChapterIndex.value ? "forward" : "backward";
    activeChapterIndex.value = boundedChapterIndex;
  }

  function syncScrollProgressFromWindow() {
    const scrollableHeight = computeScrollableHeight();
    const rawRatio = clampUnitInterval(window.scrollY / scrollableHeight);
    if (isMobileViewport.value) {
      mobileReadingProgress.value = rawRatio;
      return;
    }
    targetProgress.value = rawRatio;
    updateActiveChapterFromProgress(rawRatio);
  }

  function handlePointerMove(pointerEvent) {
    const normalizedHorizontal = (pointerEvent.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const normalizedVertical = (pointerEvent.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    pointerOffsetX.value = normalizedHorizontal;
    pointerOffsetY.value = normalizedVertical;
  }

  function navigateToChapter(destinationChapterIndex) {
    const boundedIndex = Math.min(totalChaptersCount - 1, Math.max(0, destinationChapterIndex));
    if (isMobileViewport.value) {
      const targetSection = document.querySelector(`[data-mobile-chapter-index="${boundedIndex}"]`);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    const scrollableHeight = computeScrollableHeight();
    const chapterFraction = boundedIndex / Math.max(1, totalChaptersCount - 1);
    const destinationScrollTop = Math.round(chapterFraction * scrollableHeight);
    pageTurnDirection.value = boundedIndex >= activeChapterIndex.value ? "forward" : "backward";
    activeChapterIndex.value = boundedIndex;
    targetProgress.value = chapterFraction;
    window.scrollTo({ top: destinationScrollTop, behavior: "auto" });
  }

  function stepChapter(stepDelta) {
    navigateToChapter(activeChapterIndex.value + stepDelta);
  }

  function handleKeyboardNavigation(keyboardEvent) {
    if (isMobileViewport.value) {
      return;
    }
    const activeElementTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : "";
    if (activeElementTag === "input" || activeElementTag === "textarea" || activeElementTag === "button") {
      return;
    }
    const forwardKeys = ["ArrowDown", "ArrowRight", "PageDown"];
    const backwardKeys = ["ArrowUp", "ArrowLeft", "PageUp"];
    if (forwardKeys.includes(keyboardEvent.key)) {
      keyboardEvent.preventDefault();
      stepChapter(1);
      return;
    }
    if (backwardKeys.includes(keyboardEvent.key)) {
      keyboardEvent.preventDefault();
      stepChapter(-1);
    }
  }

  function runAnimationLoop() {
    const deltaProgress = targetProgress.value - smoothedProgress.value;
    if (Math.abs(deltaProgress) < 0.0004) {
      smoothedProgress.value = targetProgress.value;
    } else {
      smoothedProgress.value += deltaProgress * 0.1;
    }
    const rawVelocity = Math.min(1, Math.abs(deltaProgress) * 14);
    flightIntensity.value += (rawVelocity - flightIntensity.value) * 0.16;
    animationFrameHandle = window.requestAnimationFrame(runAnimationLoop);
  }

  onMounted(() => {
    updateViewportClassification();
    window.addEventListener("scroll", syncScrollProgressFromWindow, { passive: true });
    window.addEventListener("resize", updateViewportClassification, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("keydown", handleKeyboardNavigation);
    animationFrameHandle = window.requestAnimationFrame(runAnimationLoop);
  });

  onBeforeUnmount(() => {
    window.removeEventListener("scroll", syncScrollProgressFromWindow);
    window.removeEventListener("resize", updateViewportClassification);
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("keydown", handleKeyboardNavigation);
    if (animationFrameHandle !== null) {
      window.cancelAnimationFrame(animationFrameHandle);
    }
  });

  return {
    isMobileViewport,
    smoothedProgress,
    flightIntensity,
    mobileReadingProgress,
    activeChapterIndex,
    pageTurnDirection,
    pointerOffsetX,
    pointerOffsetY,
    navigateToChapter,
    stepChapter
  };
}

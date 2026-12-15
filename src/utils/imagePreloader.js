/* =========================================================================
   IMAGE PRELOADER — Preload & Decode Story Slide Visuals Early
   - Starts preloading on App mount during Intro/Wonder phases
   - Prioritizes the active slide and its adjacent slides in StoryPhase
   - Tracks decoded readiness so switching panels has zero flash
   ========================================================================= */

export const STORY_IMAGE_PATHS = Array.from(
  { length: 10 },
  (_, idx) => `/assets/images/slide${idx + 1}.jpg`
);

const loadedSet = new Set();
const inFlightMap = new Map();

export function isImageReady(src) {
  return Boolean(src && loadedSet.has(src));
}

export function preloadImage(src, { highPriority = false } = {}) {
  if (!src || typeof window === 'undefined') return Promise.resolve();
  if (loadedSet.has(src)) return Promise.resolve();
  if (inFlightMap.has(src)) return inFlightMap.get(src);

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    if ('fetchPriority' in img) {
      img.fetchPriority = highPriority ? 'high' : 'low';
    }

    const markDone = () => {
      loadedSet.add(src);
      inFlightMap.delete(src);
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(markDone, markDone);
      } else {
        markDone();
      }
    };

    img.onerror = () => {
      inFlightMap.delete(src);
      resolve();
    };

    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(markDone, markDone);
      } else {
        markDone();
      }
    }
  });

  inFlightMap.set(src, promise);
  return promise;
}

export function preloadStoryImages(priorityIndex = 0) {
  if (typeof window === 'undefined') return;

  const total = STORY_IMAGE_PATHS.length;
  const clamped = Math.max(0, Math.min(total - 1, priorityIndex));

  // Order: current slide -> next 2 slides -> prev slide -> remaining slides
  const orderedIndices = [clamped];
  if (clamped + 1 < total) orderedIndices.push(clamped + 1);
  if (clamped - 1 >= 0) orderedIndices.push(clamped - 1);
  if (clamped + 2 < total) orderedIndices.push(clamped + 2);
  for (let i = 0; i < total; i++) {
    if (!orderedIndices.includes(i)) orderedIndices.push(i);
  }

  const queue = orderedIndices.map((idx, orderPos) => ({
    src: STORY_IMAGE_PATHS[idx],
    highPriority: orderPos < 2,
  }));

  // Concurrency-limited worker pool (max 3 concurrent downloads)
  let cursor = 0;
  const runWorker = () => {
    if (cursor >= queue.length) return Promise.resolve();
    const item = queue[cursor++];
    return preloadImage(item.src, { highPriority: item.highPriority }).then(runWorker);
  };

  const workers = Array.from({ length: Math.min(3, queue.length) }, runWorker);
  return Promise.all(workers);
}

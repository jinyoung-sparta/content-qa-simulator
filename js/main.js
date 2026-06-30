import { state } from './state.js';
import { showScreen } from './utils.js';
import { renderGuide, guideNav } from './guide.js';
import { renderExercise, submitExercise, resetExercise, submitAskPM } from './exercise.js';
import { toggleWord, playWord, openWaveform, closeWaveform, applyWaveform } from './editor.js';
import { updateSubText } from './subtitle.js';
import { togglePlay, seekVideo, initSpacebarHandler } from './video.js';
import { showFinalResult, retryAll, submitResult } from './result.js';

// Expose to global for inline HTML handlers
window.showScreen = showScreen;
window.guideNav = guideNav;
window.togglePlay = togglePlay;
window.seekVideo = seekVideo;
window.toggleWord = toggleWord;
window.openWaveform = openWaveform;
window.closeWaveform = closeWaveform;
window.applyWaveform = applyWaveform;
window.updateSubText = updateSubText;
window.submitExercise = submitExercise;
window.resetExercise = resetExercise;
window.submitAskPM = submitAskPM;
window.showFinalResult = showFinalResult;
window.retryAll = retryAll;
window.submitResult = submitResult;

window.selectRole = function (r) {
  state.currentRole = r;
  state.currentGuideStep = 0;
  state.exerciseResults = [];
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  setTimeout(() => { renderGuide(); showScreen('screen-guide'); }, 200);
};

// Event delegation for dynamically created elements
document.addEventListener('click', (e) => {
  const wb = e.target.closest('.word-block');
  if (wb && wb.dataset.ci !== undefined) {
    toggleWord(Number(wb.dataset.ci), Number(wb.dataset.wi));
  }

  const playBtn = e.target.closest('#vid-play-btn');
  if (playBtn) togglePlay();

  const progressWrap = e.target.closest('#vid-progress-wrap');
  if (progressWrap) seekVideo(e);

  // Accordion toggle
  const accItem = e.target.closest('.accordion-item');
  if (accItem) {
    accItem.classList.toggle('open');
    // Close other siblings
    const accordion = accItem.closest('.accordion');
    if (accordion) {
      accordion.querySelectorAll('.accordion-item').forEach(el => {
        if (el !== accItem) el.classList.remove('open');
      });
    }
    return;
  }

  // Custom video player + guide word sync
  const videoWrap = e.target.closest('.video-wrap');
  if (videoWrap) {
    const vid = videoWrap.querySelector('video');
    if (vid.paused) {
      vid.play();
      videoWrap.classList.add('playing');
      startGuideSync(videoWrap, vid);
      vid.onended = () => {
        videoWrap.classList.remove('playing');
        stopGuideSync();
        vid.currentTime = 0;
      };
    } else {
      vid.pause();
      videoWrap.classList.remove('playing');
      stopGuideSync();
    }
    return;
  }

  // Step tabs
  const tab = e.target.closest('.step-tab');
  if (tab) {
    const idx = tab.dataset.tab;
    const container = tab.closest('.guide-body') || tab.closest('.guide-card');
    container.querySelectorAll('.step-tab').forEach(t => t.classList.remove('active'));
    container.querySelectorAll('.step-tab-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    container.querySelector(`.step-tab-panel[data-panel="${idx}"]`)?.classList.add('active');
    return;
  }

  // Three-col card click → show detail below
  const colItem = e.target.closest('.three-col-item[data-detail]');
  if (colItem) {
    const detail = colItem.dataset.detail;
    // Find the closest detail box (supports multiple per page)
    const parent = colItem.closest('.guide-body') || colItem.closest('.guide-card');
    const detailBox = parent?.querySelector('.three-col-detail');
    if (!detailBox) return;
    const wasActive = colItem.classList.contains('active');

    // Reset all within same card
    parent.querySelectorAll('.three-col-item').forEach(el => el.classList.remove('active'));

    if (wasActive) {
      detailBox.style.display = 'none';
    } else {
      colItem.classList.add('active');
      detailBox.innerHTML = detail;
      detailBox.style.display = 'block';
    }
  }
});

document.addEventListener('dblclick', (e) => {
  const wb = e.target.closest('.word-block');
  if (wb && wb.dataset.ci !== undefined) {
    e.preventDefault();
    playWord(Number(wb.dataset.ci), Number(wb.dataset.wi));
  }
});

document.addEventListener('input', (e) => {
  const input = e.target.closest('.sub-edit-input');
  if (input && input.dataset.ci !== undefined) {
    updateSubText(Number(input.dataset.ci), input.value);
  }
});

// Guide video-word sync
let guideSyncInterval = null;
function startGuideSync(videoWrap, vid) {
  stopGuideSync();
  // Find the nearest vrew-preview (sibling or within same step-panel-card)
  const card = videoWrap.closest('.step-panel-card') || videoWrap.parentElement;
  const preview = card?.querySelector('.vrew-preview');
  if (!preview) return;
  const words = preview.querySelectorAll('.word-preview[data-s]');
  if (!words.length) return;

  // Build timing ranges — each word extends to the next word's start
  const timings = [];
  for (let i = 0; i < words.length; i++) {
    const s = parseFloat(words[i].dataset.s);
    const nextS = i < words.length - 1 ? parseFloat(words[i + 1].dataset.s) : s + (parseFloat(words[i].dataset.d) || 0.5);
    timings.push({ el: words[i], start: s, end: nextS });
  }

  guideSyncInterval = setInterval(() => {
    if (vid.paused) return;
    const t = vid.currentTime;
    timings.forEach(({ el, start, end }) => {
      if (t >= start && t < end) {
        if (!el.classList.contains('guide-playing')) {
          el.classList.add('guide-playing');
          el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      } else {
        el.classList.remove('guide-playing');
      }
    });
  }, 50);
}
function stopGuideSync() {
  if (guideSyncInterval) { clearInterval(guideSyncInterval); guideSyncInterval = null; }
  document.querySelectorAll('.word-preview.guide-playing').forEach(el => el.classList.remove('guide-playing'));
}

// Init
initSpacebarHandler();

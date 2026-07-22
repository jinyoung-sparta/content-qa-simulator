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

  // Audio player
  const audioBtn = e.target.closest('.audio-play-btn');
  if (audioBtn) {
    const player = audioBtn.closest('.audio-player');
    let audio = player._audio;
    if (!audio) {
      audio = new Audio(audioBtn.dataset.src);
      player._audio = audio;
      audio.addEventListener('timeupdate', () => {
        const pct = audio.duration ? (audio.currentTime / audio.duration * 100) : 0;
        player.querySelector('.audio-progress-fill').style.width = pct + '%';
        const s = Math.floor(audio.currentTime);
        player.querySelector('.audio-time').textContent = `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
      });
      audio.addEventListener('ended', () => { audioBtn.innerHTML = '&#9654;'; });
      player.querySelector('.audio-progress').addEventListener('click', (ev) => {
        const rect = ev.currentTarget.getBoundingClientRect();
        audio.currentTime = (ev.clientX - rect.left) / rect.width * audio.duration;
      });
    }
    if (audio.paused) {
      audio.play();
      audioBtn.innerHTML = '&#9646;&#9646;';
    } else {
      audio.pause();
      audioBtn.innerHTML = '&#9654;';
    }
    return;
  }

  // Custom video player + guide word sync
  const videoWrap = e.target.closest('.video-wrap');
  if (videoWrap) {
    const vid = videoWrap.querySelector('video');
    if (videoWrap.classList.contains('video-peek')) {
      videoWrap.classList.add('video-expanded');
    }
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

  // Step tabs — support nested tabs
  const tab = e.target.closest('.step-tab');
  if (tab) {
    const idx = tab.dataset.tab;
    const tabsRow = tab.closest('.step-tabs');
    const panels = tabsRow.nextElementSibling;
    tabsRow.querySelectorAll('.step-tab').forEach(t => t.classList.remove('active'));
    if (panels && panels.classList.contains('step-tab-panels')) {
      // Only affect direct children panels
      Array.from(panels.children).forEach(p => {
        if (p.classList.contains('step-tab-panel')) p.classList.remove('active');
      });
      const target = Array.from(panels.children).find(p => p.dataset.panel === idx);
      if (target) target.classList.add('active');
    }
    tab.classList.add('active');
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
    const ci = Number(input.dataset.ci);
    const li = input.dataset.li !== undefined ? Number(input.dataset.li) : null;
    updateSubText(ci, input.value, li);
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

// Tutorial screen: render role-specific content + "문제 풀기" button
window.renderTutorial = renderTutorial;
function renderTutorial() {
  const isEditor = state.currentRole === 'editor';
  const items = isEditor ? [
    {title:'영상 확인', desc:'상단 영상에서 강의 내용을 확인하세요. 스페이스바로 재생/일시정지할 수 있습니다.'},
    {title:'워드 삭제/복원', desc:'Vrew 에디터에서 워드를 <strong>클릭</strong>하면 삭제 표시(취소선)됩니다. 다시 클릭하면 복원됩니다.'},
    {title:'워드 재생', desc:'워드를 <strong>더블클릭</strong>하면 해당 구간만 재생됩니다. 삭제할지 판단할 때 활용하세요.'},
    {title:'범위 조정', desc:'워드 오른쪽의 파형 버튼을 누르면 워드의 시작/끝 범위를 조정할 수 있습니다.'},
  ] : [
    {title:'영상 확인', desc:'상단 영상에서 강의 화면을 확인하세요. 스페이스바로 재생/일시정지할 수 있습니다.'},
    {title:'자막 편집', desc:'하단 에디터에서 각 클립의 텍스트를 직접 수정하세요.'},
    {title:'클립 분할', desc:'<kbd>Enter</kbd> 키를 누르면 커서 위치에서 클립이 두 개로 나뉩니다.'},
    {title:'클립 합치기', desc:'입력칸 맨 앞에서 <kbd>Backspace</kbd>를 누르면 위 클립과 합쳐집니다.'},
    {title:'자막 길이 확인', desc:'영상 위 격자선이 표시됩니다. 가운데 6칸 안에 자막이 들어오면 적정 길이입니다.'},
    {title:'자막 미리보기', desc:'입력칸을 클릭하면 해당 자막이 영상 위에 오버레이로 표시됩니다.'},
  ];
  let html = '';
  items.forEach((item, i) => {
    html += `<div class="tutorial-item"><div class="tutorial-num">${i+1}</div><div class="tutorial-text"><strong>${item.title}</strong> — ${item.desc}</div></div>`;
  });
  document.getElementById('tutorial-items').innerHTML = html;
  document.getElementById('tutorial-modal-items').innerHTML = html;
}

document.getElementById('tutorial-start-btn').addEventListener('click', () => {
  renderExercise();
  showScreen('screen-exercise');
});

// Tutorial modal (replay from exercise page)
document.getElementById('btn-tutorial-help').addEventListener('click', () => {
  document.getElementById('tutorial-modal-overlay').classList.add('show');
});
document.getElementById('tutorial-modal-close').addEventListener('click', () => {
  document.getElementById('tutorial-modal-overlay').classList.remove('show');
});
document.getElementById('tutorial-modal-ok').addEventListener('click', () => {
  document.getElementById('tutorial-modal-overlay').classList.remove('show');
});
document.getElementById('tutorial-modal-overlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    e.currentTarget.classList.remove('show');
  }
});

// Init
initSpacebarHandler();

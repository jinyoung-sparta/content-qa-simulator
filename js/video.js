import { state } from './state.js';
import { formatTime } from './utils.js';

let syncInterval = null;

export function setupVideo(ex) {
  if (ex.videoStart === undefined && !ex.videoFile) return;
  state.vidSegStart = ex.videoStart || 0;
  const vid = document.getElementById('exercise-video');
  if (!vid) return;
  // videoFile 방식이면 영상 전체 재생, 아니면 구간 재생
  const useFullVideo = !!ex.videoFile && ex.videoStart === undefined;
  vid.addEventListener('loadedmetadata', function () {
    state.vidSegEnd = useFullVideo ? vid.duration : (ex.videoEnd || getExerciseEndTime(ex));
  });
  state.vidSegEnd = ex.videoEnd || getExerciseEndTime(ex);
  vid.currentTime = state.vidSegStart;
  vid.addEventListener('timeupdate', function () {
    if (!useFullVideo && vid.currentTime >= state.vidSegEnd) { vid.pause(); vid.currentTime = state.vidSegEnd; }
    if (vid.currentTime < state.vidSegStart) vid.currentTime = state.vidSegStart;
    updateVidUI();
  });
  vid.addEventListener('play', function () { startVideoSync(); updatePlayBtn(true); });
  vid.addEventListener('pause', function () { stopVideoSync(); updatePlayBtn(false); });
  vid.addEventListener('seeking', function () {
    if (vid.currentTime < state.vidSegStart) vid.currentTime = state.vidSegStart;
    if (vid.currentTime > state.vidSegEnd) vid.currentTime = state.vidSegEnd;
  });
}

export function togglePlay() {
  const vid = document.getElementById('exercise-video');
  if (vid) { vid.paused ? vid.play() : vid.pause(); }
}

function updatePlayBtn(playing) {
  const btn = document.getElementById('vid-play-btn');
  if (btn) btn.innerHTML = playing ? '&#9646;&#9646;' : '&#9654;';
}

function updateVidUI() {
  const vid = document.getElementById('exercise-video');
  if (!vid) return;
  const segDur = state.vidSegEnd - state.vidSegStart;
  const elapsed = Math.max(0, vid.currentTime - state.vidSegStart);
  const pct = segDur > 0 ? (elapsed / segDur * 100) : 0;
  const fill = document.getElementById('vid-progress-fill');
  if (fill) fill.style.width = Math.min(pct, 100) + '%';
  const timeEl = document.getElementById('vid-time');
  if (timeEl) timeEl.textContent = `${formatTime(elapsed)} / ${formatTime(segDur)}`;
}

export function seekVideo(e) {
  const vid = document.getElementById('exercise-video');
  const wrap = document.getElementById('vid-progress-wrap');
  if (!vid || !wrap) return;
  const rect = wrap.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  const segDur = state.vidSegEnd - state.vidSegStart;
  vid.currentTime = state.vidSegStart + pct * segDur;
}

function getExerciseEndTime(ex) {
  if (!ex.clips) return 0;
  let maxEnd = 0;
  ex.clips.forEach(c => {
    if (!c.words) return;
    c.words.forEach(w => {
      if (w.s !== undefined) {
        const end = w.s + (w.d || 0);
        if (end > maxEnd) maxEnd = end;
      }
    });
  });
  return maxEnd;
}

export function renderVideoPlayer(ex) {
  if (ex.videoStart === undefined && !ex.videoFile) return '';
  const segStart = ex.videoStart || 0;
  const segEnd = ex.videoEnd || getExerciseEndTime(ex);
  const segDur = segEnd - segStart;
  const videoSrc = ex.videoFile || '';
  return `<div class="ex-video-card">
    <div class="video-wrap" id="exercise-video-wrap">
      <video id="exercise-video" src="${videoSrc}" preload="metadata"></video>
      <div class="play-overlay"><span>&#9654;</span></div>
    </div>
  </div>`;
}

function startVideoSync() {
  if (syncInterval) clearInterval(syncInterval);
  syncInterval = setInterval(() => {
    const vid = document.getElementById('exercise-video');
    if (!vid || vid.paused) return;
    const t = vid.currentTime;
    document.querySelectorAll('.word-block.playing').forEach(el => el.classList.remove('playing'));
    if (!state.exState || !state.exState.clips) return;
    state.exState.clips.forEach((clip, ci) => {
      clip.words.forEach((w, wi) => {
        if (w.s !== undefined && t >= w.s && t < w.s + Math.max(w.d, 0.05)) {
          const el = document.getElementById(`wb-${ci}-${wi}`);
          if (el) { el.classList.add('playing'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        }
      });
    });
  }, 50);
}

function stopVideoSync() {
  if (syncInterval) { clearInterval(syncInterval); syncInterval = null; }
}

export function initSpacebarHandler() {
  document.addEventListener('keydown', function (e) {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      togglePlay();
    }
  });
}

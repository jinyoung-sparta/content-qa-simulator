import { state } from './state.js';
import { renderVideoPlayer } from './video.js';

export function renderEditorExercise(ex) {
  state.exState = {
    clips: ex.clips.map(c => ({
      ...c, words: c.words.map(w => ({ ...w, userDel: false, adjusted: false }))
    }))
  };

  let html = '<div class="ex-edit-card">';
  html += renderVideoPlayer(ex);
  html += '<div class="vrew-sim"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">편집 과제 영상.vrew</span></div>';
  html += '<div class="vrew-clips" id="editor-clips">';

  state.exState.clips.forEach((clip, ci) => {
    html += `<div class="vrew-clip"><div class="vrew-clip-num">${clip.num}</div><div class="vrew-clip-body">`;
    html += `<div class="word-row" id="word-row-${ci}">`;
    clip.words.forEach((w, wi) => {
      html += `<span class="word-block" id="wb-${ci}-${wi}" data-ci="${ci}" data-wi="${wi}">${w.t}</span>`;
    });
    html += '</div></div></div>';
  });

  html += '</div></div></div>';
  document.getElementById('ex-workspace').innerHTML = html;
}

export function toggleWord(ci, wi) {
  const w = state.exState.clips[ci].words[wi];
  const el = document.getElementById(`wb-${ci}-${wi}`);
  w.userDel = !w.userDel;
  el.classList.toggle('deleted', w.userDel);
}

export function playWord(ci, wi) {
  const w = state.exState.clips[ci].words[wi];
  if (w.s !== undefined) {
    const vid = document.getElementById('exercise-video');
    if (vid) {
      vid.currentTime = w.s;
      vid.play();
      const wrap = vid.closest('.video-wrap');
      if (wrap) wrap.classList.add('playing');
    }
  }
}

// Waveform popup
let wfTarget = null;

export function openWaveform(ci, wi) {
  wfTarget = { ci, wi };
  const w = state.exState.clips[ci].words[wi];
  document.getElementById('wf-title').textContent = `워드 범위 조정: "${w.t}"`;
  document.getElementById('wf-word-label').textContent = w.t;
  document.getElementById('wf-dur').textContent = w.note || '0.3초';

  const canvas = document.getElementById('wf-canvas');
  let bars = '';
  for (let i = 0; i < 60; i++) {
    const h = Math.random() * 40 + 5;
    const inRange = i >= 15 && i <= 45;
    bars += `<div class="wf-bar ${inRange ? 'in-range' : ''}" style="width:3px;height:${h}px"></div>`;
  }
  canvas.innerHTML = `<div class="waveform-bars">${bars}</div>`;

  const handles = document.getElementById('wf-handles');
  handles.innerHTML = `<div class="wf-range" style="left:25%;width:50%"></div><div class="wf-handle" style="left:calc(25% - 6px)" id="wf-h-left"></div><div class="wf-handle" style="left:calc(75% - 6px)" id="wf-h-right"></div>`;

  document.getElementById('waveform-overlay').classList.add('show');
  setupHandleDrag();
}

function setupHandleDrag() {
  ['wf-h-left', 'wf-h-right'].forEach(id => {
    const h = document.getElementById(id);
    if (!h) return;
    let startX, startLeft;
    h.onmousedown = e => {
      e.preventDefault(); startX = e.clientX; startLeft = parseInt(h.style.left) || 0;
      const move = ev => { h.style.left = (startLeft + ev.clientX - startX) + 'px'; };
      const up = () => { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); };
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    };
  });
}

export function closeWaveform() {
  document.getElementById('waveform-overlay').classList.remove('show');
  wfTarget = null;
}

export function applyWaveform() {
  if (wfTarget) {
    state.exState.clips[wfTarget.ci].words[wfTarget.wi].adjusted = true;
    const el = document.getElementById(`wb-${wfTarget.ci}-${wfTarget.wi}`);
    el.style.outline = '2px solid #007aff';
    el.style.outlineOffset = '1px';
  }
  closeWaveform();
}

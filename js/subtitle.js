import { state } from './state.js';
import { escHTML } from './utils.js';
import { renderVideoPlayer } from './video.js';

export function renderSubtitleExercise(ex) {
  state.exState = { clips: ex.clips.map(c => ({ ...c, userText: c.original })) };

  let html = renderVideoPlayer(ex);
  html += buildClipsHtml();
  document.getElementById('ex-workspace').innerHTML = html;

  injectOverlay();
  attachInputListeners();
}

function buildClipsHtml() {
  let html = '<div class="sub-clips" id="vrew-clips-container">';
  state.exState.clips.forEach((clip, ci) => {
    html += `<div class="sub-clip" id="vrew-clip-${ci}">`;
    html += `<div class="sub-clip-num">${ci + 1}</div>`;
    html += `<input type="text" class="sub-edit-input" id="sub-input-${ci}" value="${escHTML(clip.userText)}" data-ci="${ci}">`;
    html += `</div>`;
  });
  html += '</div>';
  return html;
}

function attachInputListeners() {
  state.exState.clips.forEach((clip, ci) => {
    const input = document.getElementById(`sub-input-${ci}`);
    if (!input) return;
    input.addEventListener('input', () => {
      state.exState.clips[ci].userText = input.value;
      updateOverlay(input);
    });
    input.addEventListener('focus', () => updateOverlay(input));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        splitClip(ci, input);
      }
      if (e.key === 'Backspace' && input.selectionStart === 0 && input.selectionEnd === 0 && ci > 0) {
        e.preventDefault();
        mergeClipUp(ci);
      }
    });
  });
}

function splitClip(ci, input) {
  const pos = input.selectionStart;
  const before = input.value.substring(0, pos);
  const after = input.value.substring(pos);

  state.exState.clips[ci].userText = before;
  state.exState.clips.splice(ci + 1, 0, {
    num: 0, original: '', answer: '', userText: after, _split: true
  });

  reRenderClips(ci + 1);
}

function mergeClipUp(ci) {
  const prevText = state.exState.clips[ci - 1].userText;
  const curText = state.exState.clips[ci].userText;
  const cursorPos = prevText.length;

  state.exState.clips[ci - 1].userText = prevText + curText;
  state.exState.clips.splice(ci, 1);

  reRenderClips(ci - 1, cursorPos);
}

function reRenderClips(focusIndex, cursorPos) {
  const container = document.getElementById('vrew-clips-container');
  if (!container) return;

  let html = '';
  state.exState.clips.forEach((clip, ci) => {
    html += `<div class="sub-clip" id="vrew-clip-${ci}">`;
    html += `<div class="sub-clip-num">${ci + 1}</div>`;
    html += `<input type="text" class="sub-edit-input" id="sub-input-${ci}" value="${escHTML(clip.userText)}" data-ci="${ci}">`;
    html += `</div>`;
  });
  container.innerHTML = html;
  attachInputListeners();

  if (focusIndex !== undefined) {
    const el = document.getElementById(`sub-input-${focusIndex}`);
    if (el) {
      el.focus();
      const pos = cursorPos !== undefined ? cursorPos : 0;
      el.setSelectionRange(pos, pos);
    }
  }
}

function injectOverlay() {
  const videoWrap = document.getElementById('exercise-video-wrap');
  if (!videoWrap) return;
  videoWrap.style.position = 'relative';

  let gridSegs = '';
  for (let i = 0; i < 10; i++) {
    const safe = (i >= 2 && i <= 7) ? ' safe' : '';
    gridSegs += `<div class="grid-seg${safe}"></div>`;
  }
  const grid = document.createElement('div');
  grid.className = 'sub-overlay-grid';
  grid.innerHTML = gridSegs;
  videoWrap.appendChild(grid);

  const text = document.createElement('div');
  text.className = 'sub-overlay';
  text.id = 'sub-overlay';
  text.innerHTML = `<div class="sub-overlay-text" id="sub-overlay-text"></div>`;
  videoWrap.appendChild(text);
}

function updateOverlay(input) {
  const el = document.getElementById('sub-overlay-text');
  if (el) el.textContent = input.value || '\u00A0';
}

export function updateSubText(ci, val) {
  if (state.exState.clips[ci]) state.exState.clips[ci].userText = val;
}

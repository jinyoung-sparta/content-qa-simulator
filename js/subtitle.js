import { state } from './state.js';
import { escHTML } from './utils.js';
import { renderVideoPlayer } from './video.js';

export function renderSubtitleExercise(ex) {
  state.exState = { clips: ex.clips.map(c => ({ ...c, userText: c.original })) };

  let html = renderVideoPlayer(ex);
  html += '<div class="vrew-sim"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">편집 과제 영상.vrew</span></div>';
  html += '<div class="vrew-clips">';

  state.exState.clips.forEach((clip, ci) => {
    html += `<div class="vrew-clip"><div class="vrew-clip-num">${clip.num}</div><div class="vrew-clip-body">`;
    html += `<span class="vrew-clip-tag">자막편집</span>`;
    html += `<input type="text" class="sub-edit-input" id="sub-input-${ci}" value="${escHTML(clip.original)}" data-ci="${ci}">`;
    html += '</div></div>';
  });

  html += '</div></div>';
  document.getElementById('ex-workspace').innerHTML = html;
}

export function updateSubText(ci, val) {
  state.exState.clips[ci].userText = val;
}

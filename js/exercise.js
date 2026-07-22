import { state } from './state.js';
import { showScreen } from './utils.js';
import { exerciseData } from './data/exerciseData.js';
import { setupVideo } from './video.js';
import { renderEditorExercise } from './editor.js';
import { renderSubtitleExercise } from './subtitle.js';

export function renderExercise() {
  const data = exerciseData[state.currentRole];
  const ex = data[state.currentExIndex];
  document.getElementById('ex-title').textContent = `문제 ${state.currentExIndex + 1}`;
  document.getElementById('ex-counter').textContent = `${state.currentExIndex + 1} / ${data.length}`;

  if (state.currentRole === 'editor') {
    document.getElementById('ex-instruction').innerHTML = `
      <div class="inst-title">영상을 들어보고 편집하세요. <span style="font-weight:400;color:var(--text-light);font-size:.85rem">클릭 = 삭제/복원 · 더블클릭 = 재생</span></div>
    `;
    document.getElementById('ex-instruction').style.display = '';
    document.getElementById('btn-tutorial-help').style.display = 'none';
  } else {
    document.getElementById('ex-instruction').style.display = 'none';
    document.getElementById('btn-tutorial-help').style.display = '';
  }
  document.getElementById('ex-submit-btn').textContent = '편집 완료';

  if (state.currentRole === 'editor') renderEditorExercise(ex);
  else renderSubtitleExercise(ex);

  setupVideo(ex);
}

export function submitExercise() {
  const data = exerciseData[state.currentRole];
  const ex = data[state.currentExIndex];
  let result;

  if (state.currentRole === 'editor') {
    // ask-pm 문제는 무조건 오답
    if (ex.answerType === 'ask-pm') {
      result = { score: 0, correctDels: 0, totalCorrect: 1, wrongDels: 0, missedDels: 0, details: [], feedback: ex.feedback, askedPM: true };
      state.exerciseResults[state.currentExIndex] = result;
      showExResult(result);
      return;
    }

    let correctDels = 0, totalCorrect = 0, wrongDels = 0, missedDels = 0;
    const details = [];
    state.exState.clips.forEach((clip, ci) => {
      clip.words.forEach((w, wi) => {
        const shouldDel = ex.clips[ci].words[wi].del;
        const userDid = w.userDel;
        if (shouldDel && userDid) correctDels++;
        else if (shouldDel && !userDid) missedDels++;
        else if (!shouldDel && userDid) wrongDels++;
        else correctDels++;
        totalCorrect++;
        details.push({ word: w.t, shouldDel, userDid, type: w.type });
      });
    });
    const score = Math.round((correctDels / totalCorrect) * 100);
    result = { score, correctDels, totalCorrect, wrongDels, missedDels, details, feedback: ex.feedback };
  } else {
    // Expand answer clips (split \n) into flat list
    const expandedAnswers = [];
    ex.clips.forEach(exClip => {
      if (exClip.skipGrading) {
        expandedAnswers.push({ expected: '', skipped: true });
      } else {
        const lines = exClip.answer.split('\n');
        lines.forEach(line => expandedAnswers.push({ expected: line }));
      }
    });

    // User clips are already individual
    const userClips = state.exState.clips.map(c => c.userText.trim());

    // Compare
    const maxLen = Math.max(expandedAnswers.length, userClips.length);
    let correct = 0;
    let gradedCount = 0;
    const details = [];
    for (let i = 0; i < maxLen; i++) {
      const ans = expandedAnswers[i] || { expected: '' };
      const user = userClips[i] || '';
      if (ans.skipped) {
        details.push({ clipNum: i + 1, expected: ans.expected, user, isCorrect: null, skipped: true });
        continue;
      }
      const isCorrect = user === ans.expected;
      if (isCorrect) correct++;
      gradedCount++;
      details.push({ clipNum: i + 1, expected: ans.expected, user, isCorrect });
    }
    const total = gradedCount || 1;
    const score = Math.round((correct / total) * 100);
    result = { score, correct, total, details, feedback: ex.feedback };
  }

  state.exerciseResults[state.currentExIndex] = result;
  showExResult(result);
}

function showExResult(result) {
  let html = '<div class="exercise-result">';
  const scoreCls = result.score >= 80 ? 'good' : result.score >= 50 ? 'ok' : 'bad';
  html += `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h2 style="margin:0">편집 결과</h2><span class="score-badge ${scoreCls}">${result.score}%</span></div>`;

  if (state.currentRole === 'editor') {
    html += '<div class="result-compare"><div class="result-col yours"><h4>내 편집</h4><div class="result-text">';
    result.details.forEach(d => {
      if (d.userDid) html += `<span class="removed">${d.word}</span> `;
      else html += `<span class="kept">${d.word}</span> `;
    });
    html += '</div></div><div class="result-col"><h4>정답</h4><div class="result-text">';
    result.details.forEach(d => {
      if (d.shouldDel) html += `<span class="removed">${d.word}</span> `;
      else html += `<span class="kept">${d.word}</span> `;
    });
    html += '</div></div></div>';
    if (result.missedDels > 0) html += `<p style="color:#e65100;font-size:.88rem">&#9888; 삭제해야 하는데 남긴 워드: ${result.missedDels}개</p>`;
    if (result.wrongDels > 0) html += `<p style="color:#c62828;font-size:.88rem">&#9888; 유지해야 하는데 삭제한 워드: ${result.wrongDels}개</p>`;
  } else {
    // Feedback first (top)
    // Feedback at top
    const fmtFeedback = result.feedback.replace(/\(\d+\)/g, m => `<br>${m}`).replace(/^<br>/, '');
    html += `<div class="feedback-card" style="margin-bottom:20px"><strong>해설</strong><br>${fmtFeedback}</div>`;

    // Clip-by-clip comparison
    html += `<h3 style="font-size:.92rem;color:var(--text-sub);margin-bottom:10px">클립별 비교</h3>`;
    result.details.forEach(d => {
      if (d.skipped) {
        html += `<div class="result-clip result-clip-skipped">`;
        html += `<div class="result-clip-header">클립 ${d.clipNum} <span style="font-size:.7rem;background:#e8e8e8;padding:1px 6px;border-radius:3px;margin-left:4px">채점 제외</span></div>`;
        html += `<div class="result-user">${d.user || '(빈칸)'}</div>`;
        html += `</div>`;
        return;
      }
      const cls = d.isCorrect ? 'result-clip-correct' : 'result-clip-wrong';
      const icon = d.isCorrect ? '&#10004;' : '&#10008;';
      const color = d.isCorrect ? '#34c759' : '#ff3b30';
      html += `<div class="result-clip ${cls}">`;
      html += `<div class="result-clip-header">클립 ${d.clipNum}</div>`;
      if (!d.isCorrect) {
        html += `<div class="result-user"><span style="color:${color}">${icon}</span> ${d.user || '(빈칸)'}</div>`;
        html += `<div class="result-answer">&#10142; ${d.expected || '(빈칸)'}</div>`;
      } else {
        html += `<div class="result-user"><span style="color:${color}">${icon}</span> ${d.user}</div>`;
      }
      html += `</div>`;
    });
  }

  if (state.currentRole === 'editor') {
    const fmtFeedback = result.feedback.replace(/\(\d+\)/g, m => `<br>${m}`).replace(/^<br>/, '');
    html += `<div class="feedback-card"><strong>해설</strong><br>${fmtFeedback}</div>`;
  }

  const isLast = state.currentExIndex >= exerciseData[state.currentRole].length - 1;
  html += `<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:24px">`;
  html += `<button class="btn btn-secondary btn-sm" id="btn-retry-ex">다시 하기</button>`;
  html += isLast
    ? `<button class="btn btn-primary btn-sm" id="btn-final-result">최종 결과</button>`
    : `<button class="btn btn-primary btn-sm" id="btn-next-ex">다음 문제</button>`;
  html += `</div></div>`;

  document.getElementById('ex-result-content').innerHTML = html;
  showScreen('screen-exresult');

  // Bind dynamic buttons
  document.getElementById('btn-retry-ex')?.addEventListener('click', retryExercise);
  document.getElementById('btn-next-ex')?.addEventListener('click', nextExercise);
  document.getElementById('btn-final-result')?.addEventListener('click', () => {
    import('./result.js').then(m => m.showFinalResult());
  });
}

export function nextExercise() {
  state.currentExIndex++;
  renderExercise();
  showScreen('screen-exercise');
}

export function retryExercise() {
  renderExercise();
  showScreen('screen-exercise');
}

export function submitAskPM() {
  const data = exerciseData[state.currentRole];
  const ex = data[state.currentExIndex];
  const isCorrect = ex.answerType === 'ask-pm';
  const score = isCorrect ? 100 : 0;
  const result = {
    score,
    feedback: isCorrect
      ? ex.feedback
      : '이 문제는 PM에게 문의해야 하는 케이스가 아닙니다. 직접 편집해보세요.',
    details: [],
    askedPM: true
  };
  state.exerciseResults[state.currentExIndex] = result;
  showExResult(result);
}

export function resetExercise() {
  renderExercise();
}

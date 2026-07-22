import { state } from './state.js';
import { showScreen } from './utils.js';
import { exerciseData } from './data/exerciseData.js';
import { renderExercise } from './exercise.js';

export function showFinalResult() {
  const data = exerciseData[state.currentRole];
  let totalScore = 0;
  state.exerciseResults.forEach(r => { if (r) totalScore += r.score; });
  const avgScore = Math.round(totalScore / data.length);

  let html = '';
  data.forEach((ex, i) => {
    const r = state.exerciseResults[i];
    const scoreCls = r && r.score >= 80 ? 'good' : r && r.score >= 50 ? 'ok' : 'bad';
    html += `<div class="result-item"><div class="result-item-header"><span class="q-num">문제 ${i + 1}: ${ex.title}</span><span class="score-badge ${scoreCls}">${r ? r.score : 0}%</span></div><div style="font-size:.82rem;color:#888">${ex.feedback}</div></div>`;
  });

  document.getElementById('result-score').textContent = `${avgScore}%`;
  document.getElementById('result-list').innerHTML = html;
  document.getElementById('submit-role-label').textContent = state.currentRole === 'editor' ? '편집 담당자' : '자막 담당자';
  document.getElementById('submit-score-label').textContent = `${avgScore}%`;
  document.getElementById('submit-time-label').textContent = new Date().toLocaleString('ko-KR');
  showScreen('screen-result');
}

export function retryAll() {
  state.currentExIndex = 0;
  state.exerciseResults = [];
  renderExercise();
  showScreen('screen-exercise');
}

export async function submitResult() {
  const name = document.getElementById('submit-name').value.trim();
  if (!name) { alert('이름을 입력해주세요.'); return; }

  // 로딩 UI
  const btn = document.getElementById('btn-submit-result');
  btn.disabled = true;
  btn.textContent = '제출 중...';

  const payload = {
    name,
    role: state.currentRole,
    scores: state.exerciseResults.map(r => r ? r.score : 0),
    pm: '<@U07QCHNTDJB>'
  };
  const SUBMIT_URL = 'https://script.google.com/macros/s/AKfycbwWd_YkGdja7pH0HgaPpjWtvL5iewNFIqeTo3xpdf6W801nnMfZQlvI0Rdzxz2emJF_Vg/exec';
  try {
    await fetch(SUBMIT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload) });
    document.getElementById('submit-form-area').style.display = 'none';
    document.getElementById('submit-success').style.display = 'block';
  } catch (e) {
    console.error('Submit error:', e);
    btn.disabled = false;
    btn.textContent = '제출하기';
    alert('제출에 실패했습니다. 다시 시도해주세요.');
  }
}

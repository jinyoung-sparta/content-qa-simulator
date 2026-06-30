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
  const payload = {
    name,
    role: state.currentRole === 'editor' ? '편집 담당자' : '자막 담당자',
    scores: state.exerciseResults.map(r => r ? r.score : 0),
    timestamp: new Date().toISOString()
  };
  const SUBMIT_URL = '';
  if (SUBMIT_URL) {
    try { await fetch(SUBMIT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); } catch (e) { /* ignore */ }
  } else {
    console.log('Payload:', payload);
  }
  document.getElementById('submit-form-area').style.display = 'none';
  document.getElementById('submit-success').style.display = 'block';
}

import { state } from './state.js';
import { showScreen } from './utils.js';
import { guideData } from './data/guideData.js';
import { renderExercise } from './exercise.js';

function renderGuideContent() {
  const s = guideData[state.currentRole];
  const step = s[state.currentGuideStep];
  const t = s.length;

  // Render step dots
  let dotsHtml = '';
  for (let i = 0; i < t; i++) {
    const cls = i === state.currentGuideStep ? 'active' : i < state.currentGuideStep ? 'done' : '';
    dotsHtml += `<div class="guide-dot ${cls}" data-step="${i}">${i + 1}</div>`;
    if (i < t - 1) {
      dotsHtml += `<div class="guide-dot-line ${i < state.currentGuideStep ? 'done' : ''}"></div>`;
    }
  }
  document.getElementById('guide-steps').innerHTML = dotsHtml;

  // Click on dots to navigate
  document.querySelectorAll('.guide-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const target = Number(dot.dataset.step);
      if (target !== state.currentGuideStep) {
        animateTransition(target);
      }
    });
  });

  // Render card content
  const card = document.getElementById('guide-content');
  card.innerHTML = `
    <div class="guide-body">
      <span class="step-badge">${step.badge}</span>
      <h2>${step.title}</h2>
      ${step.content}
    </div>`;

  document.getElementById('guide-prev').disabled = state.currentGuideStep === 0;

  const nb = document.getElementById('guide-next');
  if (state.currentGuideStep === t - 1) {
    nb.textContent = '실전 연습 시작';
    nb.onclick = () => {
      state.currentExIndex = 0;
      if (window.renderTutorial) window.renderTutorial();
      showScreen('screen-tutorial');
    };
  } else {
    nb.textContent = '다음';
    nb.onclick = () => guideNav(1);
  }
}

function animateTransition(targetStep) {
  const card = document.getElementById('guide-content');
  card.classList.add('slide-out');
  card.addEventListener('animationend', () => {
    card.classList.remove('slide-out');
    state.currentGuideStep = targetStep;
    renderGuideContent();
  }, { once: true });
}

export function renderGuide() {
  renderGuideContent();
}

export function guideNav(d) {
  const max = guideData[state.currentRole].length - 1;
  const target = Math.max(0, Math.min(max, state.currentGuideStep + d));
  if (target !== state.currentGuideStep) {
    animateTransition(target);
  }
}

export const guideData = {
  editor: [
    {
      title: '편집의 목표',
      badge: 'Step 1',
      emotion: 'basic',
      content: `
        <div class="highlight"><strong>누구나 방해 없이 강의를 수강할 수 있는 환경</strong>을 만드는 것입니다.</div>
        <div class="do-dont">
          <div class="do-box"><div class="do-dont-icon good-icon"></div><div class="do-dont-bubble"><strong>Good</strong><br>말의 끊김이 없이 자연스러운 강의</div></div>
          <div class="dont-box"><div class="do-dont-icon bad-icon"></div><div class="do-dont-bubble"><strong>Bad</strong><br>침묵 구간이 길거나, 과하게 빨라 끊겨 들리는 강의</div></div>
        </div>`
    },
    {
      title: '편집 전 필수 확인',
      badge: 'Step 2',
      emotion: 'basic',
      content: `
        <div class="highlight">아래 사항을 발견했다면 <strong>편집하지 않고</strong> PM에게 즉시 공유합니다.</div>
        <div class="three-col">
          <div class="three-col-item" data-detail="노이즈, 울림, 클리핑(찢어지는 소리) 등 수강에 방해가 되는 오디오 현상이 있는지 확인해 주세요.">
            <span class="three-col-num">1</span>
            <strong>마이크 잡음</strong>
          </div>
          <div class="three-col-item" data-detail="화면에 나타난 글자, 코드, UI 등을 알아볼 수 없을 정도로 심각한 가독성 문제가 없는지 확인해 주세요.">
            <span class="three-col-num">2</span>
            <strong>화면 해상도</strong>
          </div>
          <div class="three-col-item" data-detail="튜터가 촬영 가이드를 준수하지 않았는지 확인해주세요. 촬영 가이드는 노션 가이드 내용을 참고해 주세요.">
            <span class="three-col-num">3</span>
            <strong>촬영 가이드 미준수</strong>
          </div>
        </div>
        <div class="three-col-detail" id="three-col-detail" style="display:none"></div>
        <p class="three-col-hint">각 <strong>카드를 눌러</strong> 자세한 내용을 확인해주세요.</p>`
    },
    {
      title: 'Vrew 특수 워드 이해하기',
      badge: 'Step 3',
      emotion: 'basic',
      content: `
        <div class="highlight">Vrew는 영상의 음성을 분석해 <strong>워드(단어) 단위</strong>로 자동 분할합니다.<br>이때 AI가 인식하지 못한 구간이 <strong>특수 워드</strong>로 표시됩니다.</div>
        <div class="keyword-list">
          <div class="keyword-card">
            <span class="keyword-badge">[?]</span>
            <div class="keyword-text"><strong>[?] 워드</strong><br>오디오는 있지만 AI가 인식하지 못한 구간 <span style="color:var(--text-sub)">(숨소리, 추임새, 말끝)</span></div>
          </div>
          <div class="keyword-card">
            <span class="keyword-badge">[:]</span>
            <div class="keyword-text"><strong>[:] 워드</strong><br>완전한 무음 구간 <span style="color:var(--text-sub)">(말 사이 침묵, 화면 전환 대기)</span></div>
          </div>
        </div>`
    },
    {
      title: 'Vrew 화면 미리보기',
      badge: 'Step 4',
      emotion: 'basic',
      content: `
        <div class="vrew-preview">
          <div class="vrew-sim-mini">
            <div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">강의 영상.vrew</span></div>
            <div class="vrew-preview-clips">
              <div class="vrew-preview-clip">
                <span class="vrew-clip-num">1</span>
                <div class="vrew-preview-words">
                  <span class="word-preview silence">[:]<em>0.4초</em></span>
                  <span class="word-preview normal">자,</span>
                  <span class="word-preview silence">[:]<em>0.5초</em></span>
                  <span class="word-preview unknown">[?]<em>숨소리</em></span>
                  <span class="word-preview silence">[:]<em>0.5초</em></span>
                </div>
              </div>
              <div class="vrew-preview-clip">
                <span class="vrew-clip-num">2</span>
                <div class="vrew-preview-words">
                  <span class="word-preview normal">이제</span>
                  <span class="word-preview normal">지금까지</span>
                  <span class="word-preview normal">이야기했었던</span>
                  <span class="word-preview normal">것들은</span>
                  <span class="word-preview unknown">[?]<em>0초</em></span>
                  <span class="word-preview normal">진짜</span>
                  <span class="word-preview unknown">[?]<em>0.3초</em></span>
                </div>
              </div>
            </div>
          </div>
          <div class="vrew-preview-legend">
            <span><span class="word-preview normal" style="font-size:.75rem">일반 워드</span></span>
            <span><span class="word-preview unknown" style="font-size:.75rem">[?] 미인식</span></span>
            <span><span class="word-preview silence" style="font-size:.75rem">[:] 무음</span></span>
          </div>
        </div>
        <div class="accordion" style="margin-top:14px">
          <div class="accordion-item">
            <div class="accordion-header"><span class="accordion-arrow">›</span><strong>실제 Vrew 화면</strong></div>
            <div class="accordion-body" style="padding-left:18px;padding-right:18px">
              <img src="assets/img/guide-s4-vrew-screenshot.png" alt="Vrew 편집 화면" style="width:100%;border-radius:8px;border:1px solid #e8e8e8">
            </div>
          </div>
        </div>`
    },
    {
      title: '문장 끝 [?] [:] 삭제하기',
      badge: 'Step 5',
      emotion: 'basic',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 삭제</div>
          <div class="step-tab" data-tab="1">2. 확인</div>
          <div class="step-tab" data-tab="2">3. 다듬기</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="step-panel-card">
              <p>먼저, 문장 끝에 붙은 <strong>[?]</strong>와 <strong>[:]</strong>를 삭제해 주세요.<br>아래 실제 예시를 보면, 클립 10번 끝에 <strong>[?]</strong>가 붙어있습니다. 이런 구간을 삭제합니다.</p>
              <img src="assets/img/guide-s5-1-before.png" alt="삭제 전">
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="step-panel-card">
              <p>[?]를 삭제했더니 "뭐냐면은"의 말끝이 잘렸습니다. 워드를 <strong>더블클릭</strong>해서 파형을 확인합니다.</p>
              <img src="assets/img/guide-s5-2-cut.png" alt="삭제 후 말끝 잘림">
            </div>
          </div>
          <div class="step-tab-panel" data-panel="2">
            <div class="step-panel-card">
              <p>워드 끝 지점을 뒤로 늘려 말끝이 자연스럽게 들리도록 조정합니다. 이때 꼭 <strong>0.3~0.5초 정도 여유</strong>를 두세요.</p>
              <img src="assets/img/guide-s5-3-adjust.png" alt="범위 조정 후">
            </div>
          </div>
        </div>
        <div class="emotion-bubble">
          <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
          <div class="do-dont-bubble"><strong>"삭제 → 들어보기 → 다듬기"</strong> 이 순서를 꼭 지켜주세요!</div>
        </div>`
    },
    {
      title: '문장 중간 [:] [?] 삭제하기',
      badge: 'Step 6',
      emotion: 'basic',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 삭제</div>
          <div class="step-tab" data-tab="1">2. 확인</div>
          <div class="step-tab" data-tab="2">3. 다듬기</div>
          <div class="step-tab" data-tab="3">4. 재확인</div>
          <div class="step-tab" data-tab="4">5. 필러 제거</div>
          <div class="step-tab" data-tab="5">6. 완성</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="step-panel-card">
              <p>문장 사이에 있는 <strong>[:]</strong>와 <strong>[?]</strong>도 삭제 대상입니다.<br>아래 실제 예시를 보면, 문장 중간에 <strong>[:]</strong>와 <strong>[?]</strong> 워드가 보입니다. 이 구간을 삭제합니다.</p>
              <img src="assets/img/guide-s6-1-original.png" alt="원본" style="margin-bottom:8px">
              <img src="assets/img/guide-s6-2-deleted.png" alt="삭제">
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="step-panel-card">
              <p>삭제한 뒤 들어봅니다. "AI를" 부분이 잘렸네요?</p>
              <div class="audio-player"><button class="audio-play-btn" data-src="assets/video/guide-s6-1-listen.mov">&#9654;</button><div class="audio-progress"><div class="audio-progress-fill"></div></div><span class="audio-time">0:00</span></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="2">
            <div class="step-panel-card">
              <p>워드를 확인해보니 잘린 것이 확인됩니다. 잘린 워드의 범위를 <strong>더블클릭으로 늘려줍니다.</strong></p>
              <img src="assets/img/guide-s6-3-check.png" alt="잘림 확인" style="margin-bottom:8px">
              <img src="assets/img/guide-s6-4-extend.png" alt="범위 늘리기">
            </div>
          </div>
          <div class="step-tab-panel" data-panel="3">
            <div class="step-panel-card">
              <p>다시 들어볼까요? "AI를"이 잘 들어왔는데, 앞에 <strong>"어.."</strong> 부분도 같이 들어왔네요?</p>
              <div class="audio-player"><button class="audio-play-btn" data-src="assets/video/guide-s6-2-listen2.mov">&#9654;</button><div class="audio-progress"><div class="audio-progress-fill"></div></div><span class="audio-time">0:00</span></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="4">
            <div class="step-panel-card">
              <p>워드를 확인해 "어.." 부분을 찾고, 범위를 잘라서 삭제해줍니다.</p>
              <img src="assets/img/guide-s6-5-filler-check.png" alt="필러 확인" style="margin-bottom:8px">
              <img src="assets/img/guide-s6-6-filler-cut.png" alt="필러 자르기" style="margin-bottom:8px">
              <img src="assets/img/guide-s6-7-filler-delete.png" alt="필러 삭제">
            </div>
          </div>
          <div class="step-tab-panel" data-panel="5">
            <div class="step-panel-card">
              <p>완성입니다! 결과를 같이 확인해봅시다.</p>
              <div class="audio-player"><button class="audio-play-btn" data-src="assets/video/guide-s6-3-final.mov">&#9654;</button><div class="audio-progress"><div class="audio-progress-fill"></div></div><span class="audio-time">0:00</span></div>
            </div>
          </div>
        </div>
        <div class="emotion-bubble">
          <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
          <div class="do-dont-bubble"><strong>"삭제 → 들어보기 → 다듬기"</strong> 문장 중간도 같은 순서입니다!</div>
        </div>`
    },
    {
      title: '영상을 보며 편집하기',
      badge: 'Step 7',
      emotion: 'fighting',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 원본</div>
          <div class="step-tab" data-tab="1">2. 공식만 적용</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="step-panel-card">
              <p>실제 편집에서는 배운 공식만 적용하면 영상이 이상해집니다. 반드시 <strong>영상을 보면서</strong> 판단해 주세요.<br>예시로 살펴볼 전체 구간입니다. 첫 워드 빼고 <strong>나머지는 거의 무음</strong>이지만, 화면에서는 <strong>타이핑이 진행</strong> 중입니다.</p>
              <div class="video-wrap"><video src="assets/video/guide-s7-1.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview">
                <div class="vrew-sim-mini">
                  <div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">원본 워드</span></div>
                  <div class="vrew-preview-clips">
                    <div class="vrew-preview-clip"><span class="vrew-clip-num">103</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="0.00" data-d="0.72">VIP</span><span class="word-preview silence" data-s="0.72" data-d="0.39">[:]</span><span class="word-preview unknown" data-s="1.11" data-d="0.44">[??]</span><span class="word-preview unknown" data-s="1.55" data-d="0.80">[??]</span><span class="word-preview silence" data-s="2.35" data-d="0.39">[:]</span><span class="word-preview unknown" data-s="2.74" data-d="0.16">[??]</span><span class="word-preview silence" data-s="2.90" data-d="0.16">[:]</span><span class="word-preview normal" data-s="3.06" data-d="0.51">없으면?</span><span class="word-preview unknown" data-s="3.57" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="4.57" data-d="0.41">[??]</span><span class="word-preview unknown" data-s="4.98" data-d="0.00">[?]</span></div></div>
                    <div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="4.98" data-d="0.24">없으면</span><span class="word-preview unknown" data-s="5.22" data-d="0.40">[??]</span><span class="word-preview silence" data-s="5.62" data-d="0.16">[:]</span><span class="word-preview unknown" data-s="5.78" data-d="0.29">[??]</span><span class="word-preview normal" data-s="6.07" data-d="0.22">그냥</span><span class="word-preview unknown" data-s="6.29" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="7.29" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="8.29" data-d="0.21">[??]</span><span class="word-preview unknown" data-s="8.50" data-d="0.45">[??]</span><span class="word-preview silence" data-s="8.95" data-d="0.32">[:]</span><span class="word-preview unknown" data-s="9.27" data-d="0.16">[??]</span><span class="word-preview silence" data-s="9.43" data-d="0.19">[:]</span><span class="word-preview normal" data-s="9.62" data-d="0.07">뭐</span><span class="word-preview unknown" data-s="9.69" data-d="0.76">[??]</span><span class="word-preview normal" data-s="10.45" data-d="0.18">이렇게</span><span class="word-preview normal" data-s="10.63" data-d="0.31">표시해도</span><span class="word-preview unknown" data-s="10.94" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="11.94" data-d="0.59">[??]</span><span class="word-preview silence" data-s="12.53" data-d="0.83">[:]</span><span class="word-preview normal" data-s="13.36" data-d="0.17">되지</span><span class="word-preview unknown" data-s="13.53" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="14.53" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="15.53" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="16.53" data-d="0.56">[??]</span><span class="word-preview normal" data-s="17.09" data-d="0.51">않을까요?</span><span class="word-preview normal" data-s="17.60" data-d="1.25">아닌가?</span><span class="word-preview unknown" data-s="18.85" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="19.85" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="20.85" data-d="0.54">[??]</span><span class="word-preview normal" data-s="21.39" data-d="0.26">어?</span><span class="word-preview unknown" data-s="21.65" data-d="0.48">[??]</span><span class="word-preview unknown" data-s="22.13" data-d="0.00">[?]</span></div></div>
                    <div class="vrew-preview-clip"><span class="vrew-clip-num">105</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="22.13" data-d="0.20">이</span><span class="word-preview normal" data-s="22.33" data-d="0.26">수식에</span><span class="word-preview normal" data-s="22.59" data-d="0.35">문제가</span><span class="word-preview normal" data-s="22.94" data-d="0.64">있대요</span></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="step-panel-card">
              <p>[?] [:]를 기계적으로 전부 삭제한 결과입니다. 흐름이 부자연스럽죠?<br>다음 Step에서 <strong>클립별로 어떻게 다듬어야 하는지</strong> 함께 살펴보겠습니다.</p>
              <div class="video-wrap"><video src="assets/video/guide-s7-2.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview">
                <div class="vrew-sim-mini">
                  <div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">공식만 적용</span></div>
                  <div class="vrew-preview-clips">
                    <div class="vrew-preview-clip"><span class="vrew-clip-num">103</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="0.00" data-d="0.72">VIP</span><span class="word-preview normal" data-s="0.72" data-d="0.51">없으면?</span></div></div>
                    <div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="1.23" data-d="0.24">없으면</span><span class="word-preview normal" data-s="1.47" data-d="0.22">그냥</span><span class="word-preview normal" data-s="1.69" data-d="0.07">뭐</span><span class="word-preview normal" data-s="1.76" data-d="0.18">이렇게</span><span class="word-preview normal" data-s="1.94" data-d="0.31">표시해도</span><span class="word-preview normal" data-s="2.25" data-d="0.17">되지</span><span class="word-preview normal" data-s="2.42" data-d="0.51">않을까요?</span><span class="word-preview normal" data-s="2.93" data-d="1.25">아닌가?</span><span class="word-preview normal" data-s="4.18" data-d="0.26">어?</span></div></div>
                    <div class="vrew-preview-clip"><span class="vrew-clip-num">105</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="4.44" data-d="0.20">이</span><span class="word-preview normal" data-s="4.64" data-d="0.26">수식에</span><span class="word-preview normal" data-s="4.90" data-d="0.35">문제가</span><span class="word-preview normal" data-s="5.25" data-d="0.64">있대요</span></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`
    },
    {
      title: '클립 103 편집하기',
      badge: 'Step 8',
      emotion: 'basic',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 편집 전</div>
          <div class="step-tab" data-tab="1">2. 편집 후</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="step-panel-card">
              <p>클립 103을 편집해 봅시다. 먼저, 편집 전 상태를 함께 볼까요?<br>첫 워드 "VIP" 외에는 대부분 무음이지만, 영상을 보면 타이핑이 진행 중입니다.</p>
              <div class="video-wrap"><video src="assets/video/guide-s8-1.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview">
                <div class="vrew-sim-mini">
                  <div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">클립 103 — 편집 전</span></div>
                  <div class="vrew-preview-clips">
                    <div class="vrew-preview-clip"><span class="vrew-clip-num">103</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="0.00" data-d="0.72">VIP</span><span class="word-preview silence" data-s="0.72" data-d="0.39">[:]</span><span class="word-preview unknown" data-s="1.11" data-d="0.44">[?]</span><span class="word-preview silence" data-s="2.35" data-d="0.39">[:]</span><span class="word-preview unknown" data-s="2.74" data-d="0.16">[?]</span><span class="word-preview silence" data-s="2.90" data-d="0.16">[:]</span><span class="word-preview normal" data-s="3.06" data-d="0.51">없으면?</span><span class="word-preview unknown" data-s="3.57" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="4.98" data-d="0.00">[?]</span></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="step-panel-card">
              <p>타이핑 구간은 유지하되, <strong>아무것도 안 하는 구간</strong>이나 <strong>오타 직전 구간</strong>은 삭제해서 속도감 있게 편집해 주세요.<br>편집 완료된 영상을 함께 살펴봅시다!</p>
              <div class="video-wrap"><video src="assets/video/guide-s8-2.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview">
                <div class="vrew-sim-mini">
                  <div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">클립 103 — 편집 후</span></div>
                  <div class="vrew-preview-clips">
                    <div class="vrew-preview-clip"><span class="vrew-clip-num">103</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="0.00" data-d="0.72">VIP</span><span class="word-preview silence" data-s="0.72" data-d="0.39">[:]</span><span class="word-preview unknown" data-s="1.11" data-d="0.16">[??]</span><span class="word-preview silence" data-s="1.27" data-d="0.16">[:]</span><span class="word-preview normal" data-s="1.43" data-d="0.51">없으면?</span><span class="word-preview unknown" data-s="1.94" data-d="0.00">[?]</span></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="emotion-bubble">
          <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
          <div class="do-dont-bubble"><strong>핵심은 타이핑 중이면 유지, 멈추면 삭제하는 것!</strong> 영상과 워드를 함께 보며 판단하세요.</div>
        </div>`
    },
    {
      title: '클립 104 편집하기',
      badge: 'Step 9',
      emotion: 'basic',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 원본</div>
          <div class="step-tab" data-tab="1">2. 워드 1~6</div>
          <div class="step-tab" data-tab="2">3. 워드 7</div>
          <div class="step-tab" data-tab="3">4. 나누기</div>
          <div class="step-tab" data-tab="4">5. 합치기</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="step-panel-card">
              <p>클립 104 전체를 함께 확인해봅시다.</p>
              <div class="video-wrap"><video src="assets/video/guide-s9-1.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">클립 104 — 원본</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="0.00" data-d="0.24">없으면</span><span class="word-preview unknown" data-s="0.24" data-d="0.40">[??]</span><span class="word-preview silence" data-s="0.64" data-d="0.16">[:]</span><span class="word-preview unknown" data-s="0.80" data-d="0.29">[??]</span><span class="word-preview normal" data-s="1.09" data-d="0.22">그냥</span><span class="word-preview unknown" data-s="1.31" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="2.31" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="3.31" data-d="0.21">[??]</span><span class="word-preview unknown" data-s="3.52" data-d="0.45">[??]</span><span class="word-preview silence" data-s="3.97" data-d="0.32">[:]</span><span class="word-preview unknown" data-s="4.29" data-d="0.16">[??]</span><span class="word-preview silence" data-s="4.45" data-d="0.19">[:]</span><span class="word-preview normal" data-s="4.64" data-d="0.07">뭐</span><span class="word-preview unknown" data-s="4.71" data-d="0.76">[??]</span><span class="word-preview normal" data-s="5.47" data-d="0.18">이렇게</span><span class="word-preview normal" data-s="5.65" data-d="0.31">표시해도</span><span class="word-preview unknown" data-s="5.96" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="6.96" data-d="0.59">[??]</span><span class="word-preview silence" data-s="7.55" data-d="0.83">[:]</span><span class="word-preview normal" data-s="8.38" data-d="0.17">되지</span><span class="word-preview unknown" data-s="8.55" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="9.55" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="10.55" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="11.55" data-d="0.56">[??]</span><span class="word-preview normal" data-s="12.11" data-d="0.51">않을까요?</span><span class="word-preview normal" data-s="12.62" data-d="1.25">아닌가?</span><span class="word-preview unknown" data-s="13.87" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="14.87" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="15.87" data-d="0.54">[??]</span><span class="word-preview normal" data-s="16.41" data-d="0.26">어?</span><span class="word-preview unknown" data-s="16.67" data-d="0.48">[??]</span><span class="word-preview unknown" data-s="17.15" data-d="0.00">[?]</span></div></div></div></div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="step-panel-card">
              <p>1~6번째 워드는 "없으면", "그냥" 등 워드가 있지만 <strong>모두 무음</strong>입니다.<br>그 중 1~4번째는 <strong>아무 동작도 없어 삭제</strong>하지만, 5~6번째는 <strong>타이핑이 진행 중</strong>이므로 남겨야 합니다.</p>
              <div class="video-wrap"><video src="assets/video/guide-s9-2.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">워드 1~6 — 1~4 삭제, 5~6 유지</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal del" data-s="0.00" data-d="0.24">없으면</span><span class="word-preview unknown del" data-s="0.24" data-d="0.40">[??]</span><span class="word-preview silence del" data-s="0.64" data-d="0.16">[:]</span><span class="word-preview unknown del" data-s="0.80" data-d="0.29">[??]</span><span class="word-preview normal keep" data-s="1.09" data-d="0.22">그냥<em>타이핑</em></span><span class="word-preview unknown keep" data-s="1.31" data-d="1.00">[??]<em>타이핑</em></span></div></div></div></div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="2">
            <div class="step-panel-card">
              <p>7번째 워드는 <strong>[??]</strong>로 표시되어 있지만, 실제로는 <strong>"없으면"이라는 오디오</strong>가 들립니다.<br>이처럼 워드와 실제 오디오가 다른 경우가 있으니, <strong>무조건 워드만 보고 판단하지 말고 반드시 들어보세요.</strong></p>
              <div class="video-wrap"><video src="assets/video/guide-s9-3.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">워드 7 — 오디오 불일치!</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview unknown" style="border-color:#ff9800;background:#fff8e1" data-s="0.00" data-d="1.00">[??]<em>실제: "없으면"</em></span></div></div></div></div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="3">
            <div class="step-panel-card">
              <p>7번째 워드를 기준으로 <strong>클립을 나눕니다.</strong> 오디오가 시작되는 지점에서 분리합니다.</p>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">나누기 전</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="6.07" data-d="0.22">그냥</span><span class="word-preview unknown" data-s="6.29" data-d="1.00">[??]</span><span style="color:var(--sparta);font-weight:700;padding:0 4px">✂</span><span class="word-preview unknown" data-s="7.29" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="8.29" data-d="0.21">[??]</span><span class="word-preview silence" data-s="8.95" data-d="0.32">[:]</span><span class="word-preview unknown" data-s="9.27" data-d="0.16">[??]</span><span class="word-preview silence" data-s="9.43" data-d="0.19">[:]</span><span class="word-preview normal" data-s="9.62" data-d="0.07">뭐</span><span class="word-preview unknown" data-s="9.69" data-d="0.76">[??]</span><span class="word-preview normal" data-s="10.45" data-d="0.18">이렇게</span><span class="word-preview normal" data-s="10.63" data-d="0.31">표시해도</span><span class="word-preview normal">...</span></div></div></div></div></div>
              <div class="vrew-preview" style="margin-top:8px"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">나누기 후</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="6.07" data-d="0.22">그냥</span><span class="word-preview unknown" data-s="6.29" data-d="1.00">[??]</span></div></div><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview unknown" data-s="7.29" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="8.29" data-d="0.21">[??]</span><span class="word-preview silence" data-s="8.95" data-d="0.32">[:]</span><span class="word-preview unknown" data-s="9.27" data-d="0.16">[??]</span><span class="word-preview silence" data-s="9.43" data-d="0.19">[:]</span><span class="word-preview normal" data-s="9.62" data-d="0.07">뭐</span><span class="word-preview unknown" data-s="9.69" data-d="0.76">[??]</span><span class="word-preview normal" data-s="10.45" data-d="0.18">이렇게</span><span class="word-preview normal" data-s="10.63" data-d="0.31">표시해도</span><span class="word-preview normal">...</span></div></div></div></div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="4">
            <div class="step-panel-card">
              <p>나눈 앞부분(타이핑 구간)을 <strong>103번 클립과 합칩니다.</strong> 오디오가 나오기 전 타이핑 구간을 한 클립으로 묶어주세요.</p>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">합치기 전</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">103</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="0.00" data-d="0.72">VIP</span><span class="word-preview silence" data-s="0.72" data-d="0.39">[:]</span><span class="word-preview unknown" data-s="1.11" data-d="0.44">[?]</span><span class="word-preview silence" data-s="2.35" data-d="0.39">[:]</span><span class="word-preview normal" data-s="3.06" data-d="0.51">없으면?</span></div></div><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="6.07" data-d="0.22">그냥</span><span class="word-preview unknown" data-s="6.29" data-d="1.00">[??]</span></div></div></div></div></div>
              <div class="vrew-preview" style="margin-top:8px"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">합치기 후</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">103</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="0.00" data-d="0.72">VIP</span><span class="word-preview silence" data-s="0.72" data-d="0.39">[:]</span><span class="word-preview unknown" data-s="1.11" data-d="0.44">[?]</span><span class="word-preview silence" data-s="2.35" data-d="0.39">[:]</span><span class="word-preview normal" data-s="3.06" data-d="0.51">없으면?</span><span class="word-preview normal" data-s="6.07" data-d="0.22">그냥</span><span class="word-preview unknown" data-s="6.29" data-d="1.00">[??]</span></div></div></div></div></div>
            </div>
          </div>
        </div>
        <div class="emotion-bubble">
          <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
          <div class="do-dont-bubble"><strong>[?] 워드 안에 중요한 오디오가 있을 수 있습니다!</strong> 반드시 들어보고 확인하세요.</div>
        </div>`
    },
    {
      title: '나머지 클립 편집하기',
      badge: 'Step 10',
      emotion: 'basic',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 전체</div>
          <div class="step-tab" data-tab="1">2. 워드 2~19</div>
          <div class="step-tab" data-tab="2">3. 워드 20</div>
          <div class="step-tab" data-tab="3">4. 워드 21</div>
          <div class="step-tab" data-tab="4">5. 워드 21~23</div>
          <div class="step-tab" data-tab="5">6. 나누기</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="step-panel-card">
              <p>클립 104에서 편집이 필요한 나머지 부분입니다. 본격적으로 편집하기 전에, 먼저 원본을 함께 살펴봅시다.</p>
              <div class="video-wrap"><video src="assets/video/guide-s10-1.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">클립 104 — 전체 (26워드)</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview unknown" data-s="0.00" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="1.00" data-d="0.21">[??]</span><span class="word-preview unknown" data-s="1.21" data-d="0.45">[??]</span><span class="word-preview silence" data-s="1.66" data-d="0.32">[:]</span><span class="word-preview unknown" data-s="1.98" data-d="0.16">[??]</span><span class="word-preview silence" data-s="2.14" data-d="0.19">[:]</span><span class="word-preview normal" data-s="2.33" data-d="0.07">뭐</span><span class="word-preview unknown" data-s="2.40" data-d="0.76">[??]</span><span class="word-preview normal" data-s="3.16" data-d="0.18">이렇게</span><span class="word-preview normal" data-s="3.34" data-d="0.31">표시해도</span><span class="word-preview unknown" data-s="3.65" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="4.65" data-d="0.59">[??]</span><span class="word-preview silence" data-s="5.24" data-d="0.83">[:]</span><span class="word-preview normal" data-s="6.07" data-d="0.17">되지</span><span class="word-preview unknown" data-s="6.24" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="7.24" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="8.24" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="9.24" data-d="0.56">[??]</span><span class="word-preview normal" data-s="9.80" data-d="0.51">않을까요?</span><span class="word-preview normal" data-s="10.31" data-d="1.25">아닌가?</span><span class="word-preview unknown" data-s="11.56" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="12.56" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="13.56" data-d="0.54">[??]</span><span class="word-preview normal" data-s="14.10" data-d="0.26">어?</span><span class="word-preview unknown" data-s="14.36" data-d="0.48">[??]</span><span class="word-preview unknown" data-s="14.84" data-d="0.00">[?]</span></div></div></div></div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="step-panel-card">
              <p>2~14번째 워드는 <strong>무음이고 키보드도 안 치므로 삭제</strong>합니다.<br>반면 15~19번째 구간은 <strong>오디오가 있고 타이핑도 진행</strong> 중이므로 유지합니다.</p>
              <div class="video-wrap"><video src="assets/video/guide-s10-2.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">워드 2~19 — 삭제 + 유지</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview unknown del" data-s="0.00" data-d="0.21">[??]<em>2</em></span><span class="word-preview unknown del" data-s="0.21" data-d="0.45">[??]<em>3</em></span><span class="word-preview silence del" data-s="0.66" data-d="0.32">[:]<em>4</em></span><span class="word-preview unknown del" data-s="0.98" data-d="0.16">[??]<em>5</em></span><span class="word-preview silence del" data-s="1.14" data-d="0.19">[:]<em>6</em></span><span class="word-preview normal del" data-s="1.33" data-d="0.07">뭐<em>7</em></span><span class="word-preview unknown del" data-s="1.40" data-d="0.76">[??]<em>8</em></span><span class="word-preview normal del" data-s="2.16" data-d="0.18">이렇게<em>9</em></span><span class="word-preview normal del" data-s="2.34" data-d="0.31">표시해도<em>10</em></span><span class="word-preview unknown del" data-s="2.65" data-d="1.00">[??]<em>11</em></span><span class="word-preview unknown del" data-s="3.65" data-d="0.59">[??]<em>12</em></span><span class="word-preview silence del" data-s="4.24" data-d="0.83">[:]<em>13</em></span><span class="word-preview normal keep" data-s="5.07" data-d="0.17">되지<em>14</em></span><span class="word-preview unknown keep" data-s="5.24" data-d="1.00">[??]<em>15</em></span><span class="word-preview unknown keep" data-s="6.24" data-d="1.00">[??]<em>16</em></span><span class="word-preview unknown keep" data-s="7.24" data-d="1.00">[??]<em>17</em></span><span class="word-preview unknown keep" data-s="8.24" data-d="0.56">[??]<em>18</em></span><span class="word-preview normal keep" data-s="8.80" data-d="0.51">않을까요?<em>19</em></span></div></div></div></div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="2">
            <div class="step-panel-card">
              <p>20번째 워드는 "아닌가?"인데 <strong>실제로는 무음</strong>입니다. 하지만 화면에서 <strong>팝업창이 뜨므로 유지</strong>합니다.<br>20번째 끝 오디오와 21번째 시작 오디오가 겹치므로, <strong>범위를 조정</strong>합니다.</p>
              <div class="before-after">
                <div class="before-after-box"><div class="before-after-label">Before</div><img src="assets/img/guide-s10-4-105-word20.png" alt="20워드 확인"></div>
                <div class="before-after-box"><div class="before-after-label">After</div><img src="assets/img/guide-s10-5-105-word20-edit.png" alt="20워드 편집"></div>
              </div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="3">
            <div class="step-panel-card">
              <p>21번째 워드의 시작 부분에 20번째 끝 오디오가 포함되도록 <strong>범위를 정리</strong>합니다.</p>
              <div class="before-after">
                <div class="before-after-box"><div class="before-after-label">Before</div><img src="assets/img/guide-s10-6-105-word21.png" alt="21워드 확인"></div>
                <div class="before-after-box"><div class="before-after-label">After</div><img src="assets/img/guide-s10-7-105-word21-cut.png" alt="21워드 자르기"></div>
              </div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="4">
            <div class="step-panel-card">
              <p>21번째 뒷부분~23번째 워드는 <strong>무음</strong>이므로 삭제합니다.</p>
              <div class="video-wrap"><video src="assets/video/guide-s10-5.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">워드 21~23 — 삭제</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview unknown del" data-s="0.00" data-d="1.00">[??]</span><span class="word-preview unknown del" data-s="1.00" data-d="1.00">[??]</span><span class="word-preview unknown del" data-s="2.00" data-d="0.54">[??]</span></div></div></div></div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="5">
            <div class="step-panel-card">
              <p>24~25번째 워드는 다음 클립(106)과 이어집니다. <strong>24번째 앞에서 클립을 나누고</strong>, 나눠진 부분을 106번과 합칩니다.</p>
              <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">나누기 전</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal">...</span><span class="word-preview normal">않을까요?</span><span class="word-preview normal">아닌가</span><span class="word-preview normal">?</span><span style="color:var(--sparta);font-weight:700;padding:0 4px">✂</span><span class="word-preview normal">어?</span><span class="word-preview unknown">[?]</span></div></div></div></div></div>
              <div class="vrew-preview" style="margin-top:8px"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">나누기 + 합치기 후</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview normal">...</span><span class="word-preview normal">않을까요?</span><span class="word-preview normal">아닌가</span><span class="word-preview normal">?</span></div></div><div class="vrew-preview-clip"><span class="vrew-clip-num">105</span><div class="vrew-preview-words"><span class="word-preview normal">어?</span><span class="word-preview unknown">[?]</span><span class="word-preview normal">이</span><span class="word-preview normal">수식에</span><span class="word-preview normal">문제가</span><span class="word-preview normal">있대요</span></div></div></div></div></div>
            </div>
          </div>
        </div>
        <div class="emotion-bubble">
          <img src="assets/img/emotion-basic.png" class="keyword-bubble-img">
          <div class="do-dont-bubble">복잡하지만 핵심은 같아요. <strong>영상을 보며 구간별로 판단</strong>하고, 오디오 겹침은 범위 조정으로 해결하세요.</div>
        </div>`
    },
    {
      title: '최종 결과 확인',
      badge: 'Step 11',
      emotion: 'thanks',
      content: `
        <div class="step-panel-card">
          <p>전체 편집이 완료되었습니다. 최종 결과를 확인해보세요!</p>
          <div class="video-wrap"><video src="assets/video/guide-s11-1.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
          <div class="vrew-preview"><div class="vrew-sim-mini"><div class="vrew-titlebar"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span><span class="t-text">최종 편집 결과</span></div><div class="vrew-preview-clips"><div class="vrew-preview-clip"><span class="vrew-clip-num">103</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="0.00" data-d="0.72">VIP</span><span class="word-preview silence" data-s="0.72" data-d="0.39">[:]</span><span class="word-preview unknown" data-s="1.11" data-d="0.16">[??]</span><span class="word-preview silence" data-s="1.27" data-d="0.16">[:]</span><span class="word-preview normal" data-s="1.43" data-d="0.51">없으면?</span><span class="word-preview normal" data-s="1.94" data-d="0.22">그냥</span><span class="word-preview unknown" data-s="2.16" data-d="1.00">[??]</span></div></div><div class="vrew-preview-clip"><span class="vrew-clip-num">104</span><div class="vrew-preview-words"><span class="word-preview unknown" data-s="3.16" data-d="1.00">[??]</span><span class="word-preview normal" data-s="4.16" data-d="0.17">되지</span><span class="word-preview unknown" data-s="4.33" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="5.33" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="6.33" data-d="1.00">[??]</span><span class="word-preview unknown" data-s="7.33" data-d="0.56">[??]</span><span class="word-preview normal" data-s="7.89" data-d="0.51">않을까요?</span><span class="word-preview normal" data-s="8.40" data-d="1.03">아닌가?</span><span class="word-preview unknown" data-s="9.43" data-d="0.52">[??]</span></div></div><div class="vrew-preview-clip"><span class="vrew-clip-num">105</span><div class="vrew-preview-words"><span class="word-preview normal" data-s="9.95" data-d="0.26">어?</span><span class="word-preview unknown" data-s="10.21" data-d="0.48">[??]</span><span class="word-preview normal" data-s="10.69" data-d="0.20">이</span><span class="word-preview normal" data-s="10.89" data-d="0.26">수식에</span><span class="word-preview normal" data-s="11.15" data-d="0.35">문제가</span><span class="word-preview normal" data-s="11.50" data-d="0.64">있대요</span></div></div></div></div></div>
        </div>
        <div class="emotion-bubble">
          <img src="assets/img/emotion-thanks.png" class="keyword-bubble-img">
          <div class="do-dont-bubble">수고하셨습니다! 이제 실전 연습으로 넘어가 직접 편집해봅시다.</div>
        </div>`
    }
  ],
  subtitle: [
    {
      title: '자막의 목표',
      badge: 'Step 1',
      emotion: 'basic',
      content: `
        <div class="highlight">자막은 수강 흐름을 도와주는 도구로, 영상과 <strong>자연스럽게 하나로 어우러져야</strong> 합니다.</div>
        <div class="do-dont">
          <div class="do-box"><div class="do-dont-icon good-icon"></div><div class="do-dont-bubble"><strong>Good</strong><br>맞춤법이 정확하고, 화면과 싱크가 맞는 자막</div></div>
          <div class="dont-box"><div class="do-dont-icon bad-icon"></div><div class="do-dont-bubble"><strong>Bad</strong><br>오탈자나 어색한 표현으로 집중이 깨지는 자막</div></div>
        </div>`
    },
    {
      title: 'Vrew 자막 화면 이해하기',
      badge: 'Step 2',
      emotion: 'basic',
      content: `
        <div class="highlight">Vrew에서 자막을 편집하는 화면입니다. 위에는 <strong>워드</strong>가, 아래에는 <strong>자막 텍스트</strong>가 표시됩니다.</div>
        <div class="step-panel-card">
          <img src="assets/img/guide-sub-s2-vrew-screen.png" alt="Vrew 자막 화면" style="width:100%;border-radius:8px;border:1px solid #e8e8e8">
        </div>`
    },
    {
      title: '자막 길이 기준',
      badge: 'Step 3',
      emotion: 'basic',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 규칙</div>
          <div class="step-tab" data-tab="1">2. 실제 화면</div>
          <div class="step-tab" data-tab="2">3. 수정 방법</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="keyword-list">
              <div class="keyword-card">
                <span class="keyword-badge">1</span>
                <div class="keyword-text"><strong>격자 켜기</strong><br>오른쪽 패널의 격자 버튼을 눌러 켜줍니다.</div>
              </div>
              <div class="keyword-card">
                <span class="keyword-badge">2</span>
                <div class="keyword-text"><strong>폰트 설정</strong><br>자막 폰트와 크기는 <strong>기본값</strong>으로 설정해주세요. (Pretendard, 100)</div>
              </div>
              <div class="keyword-card">
                <span class="keyword-badge">3</span>
                <div class="keyword-text"><strong>길이 확인</strong><br>자막이 격자의 <strong>첫 번째 구간(가운데 6칸)을 넘어가는지</strong> 확인합니다.</div>
              </div>
              <div class="keyword-card">
                <span class="keyword-badge">4</span>
                <div class="keyword-text"><strong>의미 단위로 나누기</strong><br>일부러 격자 길이에 맞출 필요는 없습니다. 넘어가는 것만 <strong>의미 기준으로 나눠</strong>주시면 됩니다.</div>
              </div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="step-panel-card">
              <p>오른쪽 하단의 <strong>격자 버튼</strong>을 눌러 격자를 켜주세요. <br>격자가 켜지면 아래 이미지에 빨간색으로 표시한 <strong>가운데 6칸 구간</strong>을 기준으로, 자막이 이 구간을 넘어가는지 확인합니다.</p>
              <img src="assets/img/guide-sub-s3-length-before.png" alt="격자 기준 실제 화면">
            </div>
          </div>
          <div class="step-tab-panel" data-panel="2">
            <div class="sub-example">
              <div class="sub-example-label">자막 수정</div>
              <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle">한번 바꿔보는 재사용 템플릿 예시를 한번 보도록 해보겠습니다</div></div>
              <div class="sub-vrew-clip sub-vrew-after" style="margin-top:8px"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle">한번 바꿔보는 재사용 템플릿 예시를<div style="border-top:1px dashed #ddd;margin:8px 0"></div>한번 보도록 해보겠습니다</div></div>
            </div>
          </div>
        </div>`
    },
    {
      title: '추임새 제거 + 맞춤법 교정',
      badge: 'Step 4',
      emotion: 'basic',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 추임새</div>
          <div class="step-tab" data-tab="1">2. 맞춤법</div>
          <div class="step-tab" data-tab="2">3. TIP</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="emotion-bubble">
              <img src="assets/img/emotion-basic.png" class="keyword-bubble-img">
              <div class="do-dont-bubble"><strong>"자", "어", "음", "네", "그"</strong> 등 습관적 추임새는 자막에서 삭제합니다.</div>
            </div>
            <div class="sub-example" style="margin-top:12px">
              <div class="sub-example-label">들어보세요</div>
              <div class="audio-player"><button class="audio-play-btn" data-src="assets/video/guide-sub-s5-spelling.mp3">&#9654;</button><div class="audio-progress"><div class="audio-progress-fill"></div></div><span class="audio-time">0:00</span></div>
            </div>
            <div class="sub-example" style="margin-top:10px">
              <div class="sub-example-label">자막 수정</div>
              <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle"><del>자</del> 근데 여기에서 재활용을 할 때 있어서</div></div>
              <div class="sub-vrew-clip sub-vrew-after"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle">근데 여기에서 재활용을 할 때 있어서</div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="emotion-bubble">
              <img src="assets/img/emotion-basic.png" class="keyword-bubble-img">
              <div class="do-dont-bubble">Vrew 자동 인식 자막에는 맞춤법 오류가 자주 있습니다. <strong>꼼꼼하게 확인</strong>해주세요.</div>
            </div>
            <div class="sub-example" style="margin-top:12px">
              <div class="sub-example-label">들어보세요</div>
              <div class="audio-player"><button class="audio-play-btn" data-src="assets/video/guide-sub-s5-spelling.mp3">&#9654;</button><div class="audio-progress"><div class="audio-progress-fill"></div></div><span class="audio-time">0:00</span></div>
            </div>
            <div class="sub-example" style="margin-top:10px">
              <div class="sub-example-label">자막 수정</div>
              <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle"><del>근데</del> 여기에서 재활용을 할 때 있어서</div></div>
              <div class="sub-vrew-clip sub-vrew-after"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle"><ins>그런데</ins> 여기에서 재활용을 할 때 있어서</div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="2">
            <div class="step-panel-card">
              <p><strong>Ctrl+F</strong>(찾아서 편집하기)를 활용하면 반복되는 오류를 빠르게 수정할 수 있습니다.</p>
              <div style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">
                <div>
                  <p style="font-size:.82rem;font-weight:600;color:var(--text-sub);margin-bottom:6px">① 검색 창 열기</p>
                  <img src="assets/img/guide-sub-s4-tip-2.png" alt="Ctrl+F 열기" style="width:100%;border-radius:8px;border:1px solid #e8e8e8">
                </div>
                <div>
                  <p style="font-size:.82rem;font-weight:600;color:var(--text-sub);margin-bottom:6px">② 바꿀 단어 검색</p>
                  <img src="assets/img/guide-sub-s4-tip-3.png" alt="단어 검색" style="width:100%;border-radius:8px;border:1px solid #e8e8e8">
                </div>
                <div>
                  <p style="font-size:.82rem;font-weight:600;color:var(--text-sub);margin-bottom:6px">③ 바꾸기 클릭</p>
                  <img src="assets/img/guide-sub-s4-tip-1.png" alt="바꾸기 클릭" style="width:100%;border-radius:8px;border:1px solid #e8e8e8">
                </div>
              </div>
            </div>
            <div class="emotion-bubble" style="margin-top:12px">
              <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
              <div class="do-dont-bubble">일괄 변경 후에는 <strong>전체적으로 한번 검토</strong>해주세요. 의도적으로 사용한 표현이 함께 바뀌었을 수 있습니다.</div>
            </div>
          </div>
        </div>`
    },
    {
      title: '용어 통일',
      badge: 'Step 5',
      emotion: 'fighting',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 화면 표기</div>
          <div class="step-tab" data-tab="1">2. 한영 혼용</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="emotion-bubble">
              <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
              <div class="do-dont-bubble">화면에 표시된 용어를 확인하고, <strong>그대로</strong> 자막에 적습니다.</div>
            </div>
            <div class="sub-example" style="margin-top:12px">
              <div class="sub-example-label">영상을 확인하세요</div>
              <div class="video-wrap"><video src="assets/video/guide-sub-s5-letter.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
            </div>
            <div class="sub-example" style="margin-top:10px">
              <div class="sub-example-label">자막 수정</div>
              <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle"><del>밋미 레터,</del> 세상이 내 뜻대로 안 될 때 어떻게 하나요?</div></div>
              <div class="sub-vrew-clip sub-vrew-after"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle"><ins>[밑미레터]</ins> 세상이 내 뜻대로 안 될 때 어떻게 하나요?</div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="emotion-bubble">
              <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
              <div class="do-dont-bubble">같은 용어를 한글과 영어로 섞어 쓰면 안 됩니다. <strong>화면 표기 기준으로 하나로 통일</strong>하세요.</div>
            </div>
            <div class="sub-example" style="margin-top:12px">
              <div class="sub-example-label">영상을 확인하세요</div>
              <div class="video-wrap"><video src="assets/video/guide-sub-s5-nike-wide.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
            </div>
            <div class="sub-example" style="margin-top:10px">
              <div class="sub-example-label">자막 수정</div>
              <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle-lines"><div class="sub-vrew-line"><del>나이키</del>의 <del>저스트 두잇</del>은 사실 너무 유명하죠</div><div class="sub-vrew-line"><del>저스트 두잇</del>을 들으면</div><div class="sub-vrew-line sub-vrew-omit">(중략)</div><div class="sub-vrew-line"><del>나이키</del>의 정체성을 만든 슬로건이기도 하죠</div></div></div>
              <div class="sub-vrew-clip sub-vrew-after"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle-lines"><div class="sub-vrew-line"><ins>Nike</ins>의 <ins>"Just Do It"</ins>은 사실 너무 유명하죠</div><div class="sub-vrew-line"><ins>Just Do It</ins>을 들으면</div><div class="sub-vrew-line sub-vrew-omit">(중략)</div><div class="sub-vrew-line"><ins>Nike</ins>의 정체성을 만든 슬로건이기도 하죠</div></div></div>
            </div>
          </div>
        </div>`
    },
    {
      title: '자막 오류 수정',
      badge: 'Step 6',
      emotion: 'fighting',
      content: `
        <div class="step-tabs">
          <div class="step-tab active" data-tab="0">1. 오타</div>
          <div class="step-tab" data-tab="1">2. 인식 오류</div>
          <div class="step-tab" data-tab="2">3. 외부 영상</div>
        </div>
        <div class="step-tab-panels">
          <div class="step-tab-panel active" data-panel="0">
            <div class="emotion-bubble">
              <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
              <div class="do-dont-bubble">Vrew가 음성을 잘못 인식해 <strong>비슷한 발음의 다른 단어</strong>로 자막을 생성하는 경우가 있습니다.</div>
            </div>
            <div class="sub-example" style="margin-top:12px">
              <div class="sub-example-label">들어보세요</div>
              <div class="audio-player"><button class="audio-play-btn" data-src="assets/video/guide-sub-s6-typo.mp3">&#9654;</button><div class="audio-progress"><div class="audio-progress-fill"></div></div><span class="audio-time">0:00</span></div>
            </div>
            <div class="sub-example" style="margin-top:10px">
              <div class="sub-example-label">자막 수정</div>
              <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle-lines"><div class="sub-vrew-line">소비자 경험을 즉각적으로 자극하는 <del>송매제</del>가 되기도 하고</div><div class="sub-vrew-line">흔하디 흔한 <del>박미담</del>의 판매 제품인데</div></div></div>
              <div class="sub-vrew-clip sub-vrew-after"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle-lines"><div class="sub-vrew-line">소비자 경험을 즉각적으로 자극하는 <ins>촉매제</ins>가 되기도 하고</div><div class="sub-vrew-line">흔하디 흔한 <ins>박리다매</ins>의 판매 제품인데</div></div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="1">
            <div class="emotion-bubble">
              <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
              <div class="do-dont-bubble">Vrew가 <strong>하지 않은 말을 자막으로 생성</strong>하는 경우가 있습니다. 반드시 들어보고 확인하세요.</div>
            </div>
            <div class="sub-example" style="margin-top:12px">
              <div class="sub-example-label">들어보세요</div>
              <div class="audio-player"><button class="audio-play-btn" data-src="assets/video/guide-sub-s6-recognition.mp3">&#9654;</button><div class="audio-progress"><div class="audio-progress-fill"></div></div><span class="audio-time">0:00</span></div>
            </div>
            <div class="sub-example" style="margin-top:10px">
              <div class="sub-example-label">자막 수정</div>
              <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle"><del>감사합니다</del> 어떠신가요? 문장 하나로 많은 이야기가 보이지 않나요?</div></div>
              <div class="sub-vrew-clip sub-vrew-after"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle">어떠신가요? 문장 하나로 많은 이야기가 보이지 않나요?</div></div>
            </div>
          </div>
          <div class="step-tab-panel" data-panel="2">
            <div class="emotion-bubble">
              <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
              <div class="do-dont-bubble">외부 영상이 삽입된 구간은 <strong>자막을 작성하지 않고, 하나의 클립으로</strong> 만드세요.</div>
            </div>
            <div class="sub-example" style="margin-top:12px">
              <div class="sub-example-label">영상을 확인하세요</div>
              <div class="video-wrap"><video src="assets/video/guide-sub-s6-lotteria.mp4" preload="metadata"></video><div class="play-overlay"><span>&#9654;</span></div></div>
            </div>
            <div class="sub-example" style="margin-top:10px">
              <div class="sub-example-label"></div>
              <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle-lines"><div class="sub-vrew-line">한번 봐보겠습니다</div><div class="sub-vrew-line">(외부 영상 클립 1)</div><div class="sub-vrew-line">(외부 영상 클립 2)</div><div class="sub-vrew-line">화질에서 세월이 느껴지는 듯하는데요</div></div></div>
              <div class="sub-vrew-clip sub-vrew-after"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle-lines"><div class="sub-vrew-line">한번 봐보겠습니다</div><div class="sub-vrew-line"><ins>(외부 영상 클립 — 하나의 클립, 자막 없음)</ins></div><div class="sub-vrew-line">화질에서 세월이 느껴지는 듯하는데요</div></div></div>
            </div>
          </div>
        </div>`
    },
    {
      title: '싱크 확인',
      badge: 'Step 7',
      emotion: 'basic',
      content: `
        <div class="emotion-bubble">
          <img src="assets/img/emotion-fighting.png" class="keyword-bubble-img">
          <div class="do-dont-bubble">클립이 잘못 나뉘어 <strong>다음 문장의 시작이 앞 클립에 붙는 경우</strong>가 있습니다. 들어보고 분할 위치를 조정하세요.</div>
        </div>
        <div class="sub-example" style="margin-top:12px">
          <div class="sub-example-label">들어보세요</div>
          <div class="audio-player"><button class="audio-play-btn" data-src="assets/video/guide-sub-s7-split.mp3">&#9654;</button><div class="audio-progress"><div class="audio-progress-fill"></div></div><span class="audio-time">0:00</span></div>
        </div>
        <div class="sub-example" style="margin-top:10px">
          <div class="sub-example-label">자막 수정</div>
          <div class="sub-vrew-clip sub-vrew-before"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 전</div><div class="sub-vrew-subtitle-lines"><div class="sub-vrew-line">또는 들어가 볼까 하는 행동을 만들어내기 <del>이처럼</del></div><div class="sub-vrew-line">우리의 일상 속에서도 카피가 갖는 힘은 강력합니다</div></div></div>
          <div class="sub-vrew-clip sub-vrew-after"><div class="sub-vrew-clip-header"><span class="dot"></span> 수정 후</div><div class="sub-vrew-subtitle-lines"><div class="sub-vrew-line">또는 들어가 볼까 하는 행동을 만들어내기</div><div class="sub-vrew-line"><ins>이처럼</ins> 우리의 일상 속에서도 카피가 갖는 힘은 강력합니다</div></div></div>
        </div>`
    }
  ]
};
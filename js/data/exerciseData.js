export const exerciseData = {
  editor: [
    {
      title:'오프닝 정리 — 추임새 + 침묵 제거',
      instruction:'강의 시작 부분입니다. 영상을 보면서 불필요한 추임새와 침묵을 삭제하세요. (워드를 클릭하면 삭제 표시, 더블클릭으로 범위 조정)',
      hint:'"자," 같은 습관성 추임새와 의미 없는 침묵은 삭제. "써"처럼 답변에 없는 워드도 삭제 대상입니다.',
      videoFile:'assets/video/exercise-1.mp4',
      clips:[
        {num:1,tag:'음성편집',words:[
          {t:'자',del:true,s:0.00,d:0.44},
          {t:'[:]',type:'silence',del:true,note:'0.29초',s:0.44,d:0.29},
          {t:'[??]',type:'unknown',del:true,note:'0.45초',s:0.73,d:0.45},
          {t:'어',del:true,s:1.18,d:0.64},
          {t:'[:]',type:'silence',del:true,note:'0.16초',s:1.82,d:0.16},
          {t:'[??]',type:'unknown',del:true,note:'0.13초',s:1.98,d:0.13},
          {t:'[:]',type:'silence',del:true,note:'0.38초',s:2.11,d:0.38},
          {t:'우리가',del:false,s:2.49,d:0.55},
          {t:'한번',del:false,s:3.04,d:0.57},
          {t:'AI',del:false,s:3.61,d:0.47},
          {t:'없이',del:false,s:4.08,d:0.63},
          {t:'써',del:true,s:4.71,d:0.35},
          {t:'해보고',del:false,s:5.06,d:0.78},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:5.84,d:0.00}
        ],subText:'우리가 한번 AI 없이 해보고'},
        {num:2,tag:'음성편집',words:[
          {t:'AI',del:false,s:5.84,d:0.52},
          {t:'와',del:false,s:6.36,d:0.06},
          {t:'함께',del:false,s:6.42,d:0.51},
          {t:'작업을',del:false,s:6.93,d:0.53},
          {t:'진행을',del:false,s:7.46,d:0.55},
          {t:'해',del:false,s:8.01,d:0.04},
          {t:'보겠습니다',del:false,s:8.05,d:0.66},
          {t:'[??]',type:'unknown',del:false,note:'0.53초',s:8.71,d:0.53},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:9.24,d:0.00}
        ],subText:'AI 와 함께 작업을 진행을 해 보겠습니다'},
        {num:3,tag:'음성편집',words:[
          {t:'자',del:true,s:9.24,d:0.29},
          {t:'[??]',type:'unknown',del:true,note:'0.50초',s:9.53,d:0.50},
          {t:'어',del:true,s:10.03,d:0.76},
          {t:'2회차',del:false,s:10.79,d:0.43},
          {t:'시스파일',del:false,s:11.22,d:0.50},
          {t:'한번',del:true,s:11.72,d:0.24},
          {t:'다시',del:false,s:11.96,d:0.26},
          {t:'한번',del:false,s:12.22,d:0.31},
          {t:'켜',del:false,s:12.53,d:0.07},
          {t:'볼까요',del:false,s:12.60,d:0.62},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:13.22,d:0.00}
        ],subText:'2회차 시스파일 다시 한번 켜 볼까요'},
        {num:4,tag:'음성편집',words:[
          {t:'켜',del:false,s:13.22,d:0.15},
          {t:'보시면',del:false,s:13.37,d:0.44},
          {t:'[??]',type:'unknown',del:false,note:'0.36초',s:13.81,d:0.36},
          {t:'[:]',type:'silence',del:true,note:'1.28초',s:14.17,d:1.28},
          {t:'[??]',type:'unknown',del:true,note:'0.16초',s:15.45,d:0.16},
          {t:'[:]',type:'silence',del:true,note:'0.45초',s:15.61,d:0.45},
          {t:'[??]',type:'unknown',del:true,note:'1.00초',s:16.06,d:1.00},
          {t:'[??]',type:'unknown',del:true,note:'0.50초',s:17.06,d:0.50},
          {t:'[??]',type:'unknown',del:true,note:'0.23초',s:17.56,d:0.23},
          {t:'[??]',type:'unknown',del:true,note:'0.22초',s:17.79,d:0.22},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:18.01,d:0.00}
        ],subText:'켜 보시면'}
      ],
      feedback:'"자", "어" 추임새와 문장 끝의 불필요한 침묵/필러를 삭제합니다. "써"는 답변에 없으므로 삭제. 클립4 뒷부분의 긴 침묵+필러는 전부 삭제.'
    },
    {
      title:'중반부 — 추임새 + 긴 침묵 대량 제거',
      instruction:'AI 활용 업무 설명 구간입니다. 영상을 보면서 "자" 추임새와 과도한 침묵을 정리하세요.',
      hint:'긴 침묵과 "자" 추임새는 삭제. "AI와"처럼 말이 끊긴 미완성 워드도 삭제 대상입니다. 자연스러운 호흡은 유지.',
      videoFile:'assets/video/exercise-2.mp4',
      clips:[
        {num:1,tag:'음성편집',words:[
          {t:'자',del:true,s:0.00,d:0.10},
          {t:'[??]',type:'unknown',del:true,note:'0.91초',s:0.10,d:0.91},
          {t:'그래서',del:false,s:1.01,d:0.49},
          {t:'[??]',type:'unknown',del:true,note:'1.00초',s:1.50,d:1.00},
          {t:'[??]',type:'unknown',del:true,note:'0.03초',s:2.50,d:0.03},
          {t:'우리가',del:false,s:2.53,d:0.82},
          {t:'[:]',type:'silence',del:true,note:'0.33초',s:3.35,d:0.33},
          {t:'이제',del:false,s:3.68,d:0.35},
          {t:'앞으로',del:false,s:4.03,d:0.67},
          {t:'[:]',type:'silence',del:true,note:'0.29초',s:4.70,d:0.29},
          {t:'AI와',del:true,note:'미완성 워드 0.03초',s:4.99,d:0.03},
          {t:'[??]',type:'unknown',del:true,note:'1.00초',s:5.02,d:1.00},
          {t:'[??]',type:'unknown',del:true,note:'0.34초',s:6.02,d:0.34},
          {t:'[??]',type:'unknown',del:false,note:'1.00초',s:6.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,note:'0.25초',s:7.36,d:0.25},
          {t:'관련해서',del:false,s:7.61,d:1.57},
          {t:'[:]',type:'silence',del:true,note:'0.58초',s:9.18,d:0.58},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:9.76,d:0.00}
        ],subText:'그래서 우리가 이제 앞으로 관련해서'},
        {num:2,tag:'음성편집',words:[
          {t:'뭔가',del:false,s:9.76,d:0.89},
          {t:'[:]',type:'silence',del:false,note:'호흡',s:10.65,d:0.23},
          {t:'작업',del:false,s:10.88,d:0.44},
          {t:'효율성을',del:false,s:11.32,d:0.39},
          {t:'높이고',del:false,s:11.71,d:0.36},
          {t:'싶을',del:false,s:12.07,d:0.31},
          {t:'때는',del:false,s:12.38,d:0.34},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:12.72,d:0.00}
        ],subText:'뭔가 작업 효율성을 높이고 싶을 때는'},
        {num:3,tag:'음성편집',words:[
          {t:'한쪽에는',del:false,s:12.72,d:0.81},
          {t:'파일을',del:false,s:13.53,d:0.33},
          {t:'켜두고',del:false,s:13.86,d:0.48},
          {t:'[??]',type:'unknown',del:true,note:'0.67초',s:14.34,d:0.67},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:15.01,d:0.00}
        ],subText:'한쪽에는 파일을 켜두고'},
        {num:4,tag:'음성편집',words:[
          {t:'한쪽에는',del:false,s:15.01,d:1.13},
          {t:'[??]',type:'unknown',del:true,note:'0.97초',s:16.14,d:0.97},
          {t:'[??]',type:'unknown',del:true,note:'0.42초',s:17.11,d:0.42},
          {t:'[:]',type:'silence',del:true,note:'0.32초',s:17.53,d:0.32},
          {t:'AI를',del:false,s:17.85,d:0.59},
          {t:'켜두라는',del:false,s:18.44,d:0.46},
          {t:'겁니다',del:false,s:18.90,d:0.35},
          {t:'[??]',type:'unknown',del:true,note:'0.39초',s:19.25,d:0.39},
          {t:'[??]',type:'unknown',del:true,note:'0.65초',s:19.64,d:0.65},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:20.29,d:0.00}
        ],subText:'한쪽에는 AI를 켜두라는 겁니다'}
      ],
      feedback:'"자" 추임새, "AI와" 미완성 워드, 긴 필러/침묵 삭제. 자연스러운 호흡은 유지.'
    },
    {
      title:'듀얼 모니터 설명 — 침묵 + 필러 정리',
      instruction:'듀얼 모니터가 없을 때 대처법을 설명하는 구간입니다. 불필요한 침묵과 필러를 삭제하세요.',
      hint:'문장 사이 침묵과 필러 삭제. "간단하죠" 뒤의 짧은 호흡은 유지.',
      videoFile:'assets/video/exercise-3.mp4',
      clips:[
        {num:1,tag:'음성편집',words:[
          {t:'여러분들',del:false,s:0.00,d:0.47},
          {t:'모니터가',del:false,s:0.47,d:0.47},
          {t:'듀얼이',del:false,s:0.94,d:0.38},
          {t:'아니에요',del:false,s:1.32,d:0.71},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:2.03,d:0.00}
        ],subText:'여러분들 모니터가 듀얼이 아니에요'},
        {num:2,tag:'음성편집',words:[
          {t:'듀얼이',del:false,s:2.03,d:0.31},
          {t:'아니면',del:false,s:2.34,d:0.74},
          {t:'어떻게',del:false,s:3.08,d:0.38},
          {t:'해주시면',del:false,s:3.46,d:0.49},
          {t:'되냐',del:false,s:3.95,d:0.56},
          {t:'[:]',type:'silence',del:true,note:'0.38초',s:4.51,d:0.38},
          {t:'[??]',type:'unknown',del:true,note:'0.58초',s:4.89,d:0.58},
          {t:'[:]',type:'silence',del:true,note:'0.65초',s:5.47,d:0.65},
          {t:'간단하죠',del:false,s:6.12,d:0.50},
          {t:'[:]',type:'silence',del:true,note:'0.30초',s:6.62,d:0.30},
          {t:'[??]',type:'unknown',del:false,note:'0.40초',s:6.92,d:0.40},
          {t:'[:]',type:'silence',del:false,note:'0.30초',s:7.32,d:0.30},
          {t:'[??]',type:'unknown',del:false,note:'0.35초',s:7.62,d:0.35},
          {t:'[:]',type:'silence',del:true,note:'0.25초',s:7.97,d:0.25},
          {t:'[??]',type:'unknown',del:true,note:'0.30초',s:8.22,d:0.30},
          {t:'[:]',type:'silence',del:true,note:'0.20초',s:8.52,d:0.20},
          {t:'[??]',type:'unknown',del:true,note:'0.25초',s:8.72,d:0.25},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:8.97,d:0.00}
        ],subText:'듀얼이 아니면 어떻게 해주시면 되냐 간단하죠'},
        {num:3,tag:'음성편집',words:[
          {t:'이렇게',del:false,s:8.97,d:0.34},
          {t:'해주시면',del:false,s:9.31,d:0.49},
          {t:'되잖아요',del:false,s:9.80,d:0.62},
          {t:'[??]',type:'unknown',del:true,note:'0.40초',s:10.42,d:0.40},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:10.82,d:0.00}
        ],subText:'이렇게 해주시면 되잖아요'}
      ],
      feedback:'문장 사이 침묵과 필러 삭제. "간단하죠" 뒤의 짧은 호흡은 유지.'
    },
    {
      title:'마무리 구간 — 필러 + 침묵 정리',
      instruction:'강의 마무리 구간입니다. 불필요한 필러와 침묵을 삭제하세요.',
      hint:'"훨씬"은 답변에서 삭제 대상. 문장 끝 필러/침묵은 삭제.',
      videoFile:'assets/video/exercise-4.mp4',
      clips:[
        {num:1,tag:'음성편집',words:[
          {t:'훨씬',del:true,s:0.00,d:0.40},
          {t:'더',del:false,s:0.40,d:0.25},
          {t:'의미',del:false,s:0.65,d:0.30},
          {t:'있고',del:false,s:0.95,d:0.35},
          {t:'[:]',type:'silence',del:true,note:'0.30초',s:1.30,d:0.30},
          {t:'[??]',type:'unknown',del:true,note:'0.40초',s:1.60,d:0.40},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:2.00,d:0.00}
        ],subText:'더 의미 있고'},
        {num:2,tag:'음성편집',words:[
          {t:'확실한',del:false,s:2.00,d:0.45},
          {t:'[??]',type:'unknown',del:true,note:'0.35초',s:2.45,d:0.35},
          {t:'결과를',del:false,s:2.80,d:0.40},
          {t:'얻어낼',del:false,s:3.20,d:0.45},
          {t:'수',del:false,s:3.65,d:0.20},
          {t:'있는',del:false,s:3.85,d:0.30},
          {t:'데',del:false,s:4.15,d:0.25},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:4.40,d:0.00}
        ],subText:'확실한 결과를 얻어낼 수 있는 데'},
        {num:3,tag:'음성편집',words:[
          {t:'도움이',del:false,s:4.40,d:0.40},
          {t:'될',del:false,s:4.80,d:0.20},
          {t:'수',del:false,s:5.00,d:0.20},
          {t:'있다',del:false,s:5.20,d:0.35},
          {t:'[:]',type:'silence',del:true,note:'0.30초',s:5.55,d:0.30},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:5.85,d:0.00}
        ],subText:'도움이 될 수 있다'},
        {num:4,tag:'음성편집',words:[
          {t:'라는',del:false,s:5.85,d:0.30},
          {t:'[??]',type:'unknown',del:true,note:'0.35초',s:6.15,d:0.35},
          {t:'[??]',type:'unknown',del:true,note:'0.30초',s:6.50,d:0.30},
          {t:'내용이었습니다',del:false,s:6.80,d:0.80},
          {t:'[:]',type:'silence',del:true,note:'0.25초',s:7.60,d:0.25},
          {t:'[??]',type:'unknown',del:true,note:'0.30초',s:7.85,d:0.30},
          {t:'[:]',type:'silence',del:true,note:'0.20초',s:8.15,d:0.20},
          {t:'[??]',type:'unknown',del:true,note:'0.25초',s:8.35,d:0.25},
          {t:'[:]',type:'silence',del:true,note:'0.20초',s:8.60,d:0.20},
          {t:'[??]',type:'unknown',del:true,note:'0.30초',s:8.80,d:0.30},
          {t:'[:]',type:'silence',del:true,note:'0.15초',s:9.10,d:0.15},
          {t:'[?]',type:'unknown',del:true,note:'0초',s:9.25,d:0.00}
        ],subText:'라는 내용이었습니다'}
      ],
      feedback:'문장 끝 필러/침묵 삭제. "훨씬"은 답변에서 "씬"으로 시작하므로 삭제 대상.'
    },
    {
      title:'에러 반복 구간 — 판단이 어려운 케이스',
      instruction:'튜터가 당황하며 에러가 반복되는 구간입니다. 삭제할 워드를 선택하거나, 판단이 어려우면 PM에게 문의하세요.',
      hint:'편집자가 임의로 판단하기 어려운 상황이라면, "PM에게 문의" 버튼을 눌러야 합니다.',
      videoFile:'assets/video/exercise-5.mp4',
      answerType:'ask-pm',
      clips:[
        {num:1,tag:'음성편집',words:[
          {t:'다음',del:false,s:0.00,d:0.12},
          {t:'[??]',type:'unknown',del:false,s:0.12,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:1.12,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:2.12,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:3.12,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:4.12,d:0.48},
          {t:'[??]',type:'unknown',del:false,s:4.60,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:5.60,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:6.60,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:7.60,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:8.60,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:9.60,d:0.33},
          {t:'영상에서',del:false,s:9.93,d:1.78},
          {t:'만나요!',del:false,s:11.71,d:0.65},
          {t:'[??]',type:'unknown',del:false,s:12.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:13.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:14.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:15.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:16.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:17.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:18.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:19.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:20.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:21.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:22.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:23.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:24.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:25.36,d:0.46},
          {t:'[?]',type:'unknown',del:false,s:25.82,d:0.00}
        ],subText:'다음 영상에서 만나요!'},
        {num:2,tag:'음성편집',words:[
          {t:'뭔가',del:false,s:25.82,d:0.29},
          {t:'[??]',type:'unknown',del:false,s:26.11,d:0.89},
          {t:'자꾸',del:false,s:27.00,d:0.13},
          {t:'[??]',type:'unknown',del:false,s:27.13,d:0.79},
          {t:'에러가',del:false,s:27.92,d:0.17},
          {t:'[??]',type:'unknown',del:false,s:28.09,d:0.41},
          {t:'나네요?',del:false,s:28.50,d:0.30},
          {t:'[??]',type:'unknown',del:false,s:28.80,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:29.80,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:30.80,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:31.80,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:32.80,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:33.80,d:0.55},
          {t:'어?',del:false,s:34.35,d:0.29},
          {t:'[??]',type:'unknown',del:false,s:34.64,d:0.30},
          {t:'[?]',type:'unknown',del:false,s:34.94,d:0.00}
        ],subText:'뭔가 자꾸 에러가 나네요? 어?'},
        {num:3,tag:'음성편집',words:[
          {t:'왜',del:false,s:34.94,d:0.19},
          {t:'[??]',type:'unknown',del:false,s:35.13,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:36.13,d:0.12},
          {t:'[:]',type:'silence',del:false,s:36.25,d:0.16},
          {t:'에러가',del:false,s:36.41,d:0.31},
          {t:'[??]',type:'unknown',del:false,s:36.72,d:0.84},
          {t:'[:]',type:'silence',del:false,s:37.56,d:0.80},
          {t:'나지?',del:false,s:38.36,d:0.26},
          {t:'[:]',type:'silence',del:false,s:38.62,d:0.76},
          {t:'[?]',type:'unknown',del:false,s:39.38,d:0.00}
        ],subText:'왜 에러가 나지?'},
        {num:4,tag:'음성편집',words:[
          {t:'에러가',del:false,s:39.38,d:0.49},
          {t:'[??]',type:'unknown',del:false,s:39.87,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:40.87,d:0.98},
          {t:'[:]',type:'silence',del:false,s:41.85,d:0.73},
          {t:'왜',del:false,s:42.58,d:0.36},
          {t:'[:]',type:'silence',del:false,s:42.94,d:0.25},
          {t:'나지?',del:false,s:43.19,d:0.13},
          {t:'[??]',type:'unknown',del:false,s:43.32,d:0.35},
          {t:'[?]',type:'unknown',del:false,s:43.67,d:0.00}
        ],subText:'에러가 왜 나지?'},
        {num:5,tag:'음성편집',words:[
          {t:'에러가',del:false,s:43.67,d:0.22},
          {t:'날',del:false,s:43.89,d:0.20},
          {t:'이유가',del:false,s:44.09,d:0.16},
          {t:'없는데?',del:false,s:44.25,d:0.49},
          {t:'[??]',type:'unknown',del:false,s:44.74,d:0.52},
          {t:'그쵸?',del:false,s:45.26,d:0.21},
          {t:'[??]',type:'unknown',del:false,s:45.47,d:0.64},
          {t:'[?]',type:'unknown',del:false,s:46.11,d:0.00}
        ],subText:'에러가 날 이유가 없는데? 그쵸?'},
        {num:6,tag:'음성편집',words:[
          {t:'',del:false,s:46.11,d:0.46},
          {t:'에러가',del:false,s:46.57,d:0.33},
          {t:'날',del:false,s:46.90,d:0.11},
          {t:'[??]',type:'unknown',del:false,s:47.01,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:48.01,d:0.34},
          {t:'이유가',del:false,s:48.35,d:0.15},
          {t:'[??]',type:'unknown',del:false,s:48.50,d:0.71},
          {t:'[:]',type:'silence',del:false,s:49.21,d:0.54},
          {t:'없지',del:false,s:49.75,d:0.85},
          {t:'않나요',del:false,s:50.60,d:0.56},
          {t:'[?]',type:'unknown',del:false,s:51.16,d:0.00}
        ],subText:'에러가 날 이유가 없지 않나요'},
        {num:7,tag:'음성편집',words:[
          {t:'',del:false,s:51.16,d:0.21},
          {t:'[??]',type:'unknown',del:false,s:51.37,d:0.59},
          {t:'[:]',type:'silence',del:false,s:51.96,d:0.32},
          {t:'다운피로',del:false,s:52.28,d:0.26},
          {t:'[??]',type:'unknown',del:false,s:52.54,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:53.54,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:54.54,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:55.54,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:56.54,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:57.54,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:58.54,d:1.00},
          {t:'[:]',type:'silence',del:false,s:59.54,d:1.12},
          {t:'[??]',type:'unknown',del:false,s:60.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:61.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:62.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:63.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:64.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:65.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:66.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:67.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:68.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:69.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:70.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:71.66,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:72.66,d:0.14},
          {t:'해볼까?',del:false,s:72.80,d:1.81},
          {t:'[??]',type:'unknown',del:false,s:74.61,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:75.61,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:76.61,d:0.39},
          {t:'그쵸?',del:false,s:77.00,d:0.17},
          {t:'[?]',type:'unknown',del:false,s:77.17,d:0.00}
        ],subText:'다운피로 해볼까? 그쵸?'},
        {num:8,tag:'음성편집',words:[
          {t:'제가',del:false,s:77.17,d:0.19},
          {t:'[??]',type:'unknown',del:false,s:77.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:78.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:79.36,d:1.00},
          {t:'[??]',type:'unknown',del:false,s:80.36,d:0.04},
          {t:'작업이',del:false,s:80.40,d:0.39},
          {t:'서툴러서,',del:false,s:80.79,d:0.72},
          {t:'[?]',type:'unknown',del:false,s:81.51,d:0.00}
        ],subText:'제가 작업이 서툴러서,'},
        {num:9,tag:'음성편집',words:[
          {t:'오래',del:false,s:81.51,d:0.26},
          {t:'걸리고',del:false,s:81.77,d:0.31},
          {t:'말았어요',del:false,s:82.08,d:0.71},
          {t:'[??]',type:'unknown',del:false,s:82.79,d:0.82},
          {t:'[:]',type:'silence',del:false,s:83.61,d:0.57},
          {t:'[??]',type:'unknown',del:false,s:84.18,d:0.20},
          {t:'[:]',type:'silence',del:false,s:84.38,d:0.70},
          {t:'[??]',type:'unknown',del:false,s:85.08,d:0.19},
          {t:'[:]',type:'silence',del:false,s:85.27,d:0.45},
          {t:'[?]',type:'unknown',del:false,s:85.72,d:0.00}
        ],subText:'오래 걸리고 말았어요'}
      ],
      feedback:'이 구간은 튜터가 에러를 반복적으로 겪으며 당황하는 장면입니다. 편집자가 임의로 판단하지 말고, 이런 경우에는 반드시 PM에게 문의해야 합니다.'
    }
  ],
  subtitle: [
    {
      title:'한영 혼용 통일',
      instruction:'영상을 보면서 자막을 수정하세요. 화면에 표시된 영문 브랜드명과 슬로건을 확인하고 표기를 통일하세요.',
      videoFile:'assets/video/exercise-sub-1.mp4',
      hint:'영문 브랜드명은 원래 영문 표기 그대로, 슬로건은 큰따옴표로 감싸고 영문 대소문자 규칙(Title Case)을 지켜 주세요.',
      clips:[
        {num:1, original:'그 다음에 애플의 Think Different 혁신을 이끈 애플의 한마디였죠', answer:'그 다음에 Apple의 "Think Different"\n혁신을 이끈 Apple의 한마디였죠'},
        {num:2, original:'그 다음에 우버의 경우', answer:'그 다음에 Uber의 경우'},
        {num:3, original:'Move the way you want', answer:'"Move the Way You Want"'},
        {num:4, original:'그 다음에 맥도날드는 I\'M loving IT 데플릭스', answer:'그 다음에 McDonald는 "I\'m Lovin\' It"'},
        {num:5, original:'see what\'S next', answer:'Netflix "See What\'s Next"'}
      ],
      feedback:'수정 포인트: (1) 한글 브랜드명→영문 원표기(애플→Apple, 우버→Uber, 맥도날드→McDonald, 데플릭스→Netflix) (2) 슬로건은 큰따옴표로 감싸기 (3) Title Case 적용 (4) 클립1은 엔터로 두 줄 분할'
    },
    {
      title:'인식 오류 + 자막 길이',
      instruction:'영상을 보면서 자막을 수정하세요. 인식 오류를 교정하고, 자막 길이(22자 이내)를 지켜 주세요.',
      videoFile:'assets/video/exercise-sub-2.mp4',
      hint:'인식 오류(오타·탈자·반복)를 찾아 교정하세요. 격자 바가 빨간색이면 자막이 너무 깁니다. 자막이 없는 클립은 채점에서 제외됩니다.',
      clips:[
        {num:1, original:'20년 전 광고와 요즘 광고', answer:'20년 전 광고와 요즘 광고'},
        {num:2, original:'이런 아마 보신 분도 있지 않을까 싶은데', answer:'이런 아마 보신 분도 있지 않을까 싶은데'},
        {num:3, original:'이게 미모로 돌고 있긴 하거든요', answer:'이게 밈으로 돌고 있긴 하거든요'},
        {num:4, original:'근데 제가 대학교 다닐 시절까지만 해도', answer:'그런데 제가 대학교 다닐 시절까지만 해도'},
        {num:5, original:'무도라는 전국민적 공감대가 있었죠', answer:'무도라는 전국민적 공감대가 있었죠'},
        {num:6, original:'그리고 조금 더 거슬러 올라가자면', answer:'그리고 조금 더 거슬러 올라가자면'},
        {num:7, original:'어린 시절에는 어린 시절에는 뇌리에 박힌 광고들이 있었고', answer:'어린 시절에는 뇌리에 박힌 광고들이 있었고'}
      ],
      feedback:'수정 포인트: (1) 클립 3: "미모"→"밈" 인식 오류 교정 (2) 클립 4: "근데"→"그런데" (3) 클립 7: "어린 시절에는" 중복 제거 + 자막 길이 31자→23자로 단축'
    },
    {
      title:'자막 길이 + 표기',
      instruction:'영상을 보면서 자막의 길이와 표기를 교정하세요. 격자 바가 빨간색(22자 초과)이면 자막을 줄여야 합니다.',
      videoFile:'assets/video/exercise-sub-3.mp4',
      hint:'불필요한 단어("이제" 등)를 제거하여 길이를 줄이세요. 숫자 표기는 한글로(3분의 1→삼분의일), 인용구는 큰따옴표로 감싸세요.',
      clips:[
        {num:1, original:'배달의 민족은 이제 배달 플랫폼이라는 새로운 시장을 개척하면서', answer:'배달의 민족은 배달 플랫폼이라는\n새로운 시장을 개척하면서'},
        {num:2, original:'우리가 어떤 민족이니까라는 의문을 던지면서', answer:'"우리가 어떤 민족입니까?"\n라는 의문을 던지면서'},
        {num:3, original:'이제 민족의 정체성까지는 아니지만 어쨌든 좀 강력한 훅을 던진 셈이죠', answer:'민족의 정체성까지는 아니지만\n어쨌든 좀 강력한 훅을 던진 셈이죠'},
        {num:4, original:'그리고 3분의 1이라는 매트리스 브랜드가 있는데', answer:'그리고 삼분의일 이라는\n매트리스 브랜드가 있는데'},
        {num:5, original:'하루 3분의 1 완벽한 수면의 시간이라는', answer:'"하루 삼분의일, 완벽한 수면의 시간"\n이라는 그 정체성을 나타낸 슬로건이 있고'},
        {num:6, original:'그 정체성을 나타낸 슬로건이 있고', answer:''}
      ],
      feedback:'수정 포인트: (1) 클립 1: "이제" 제거 (2) 클립 2: "민족이니까"→"민족입니까?" + 큰따옴표 (3) 클립 3: "이제" 제거 (4) 클립 4·5: "3분의 1"→"삼분의일" (5) 클립 5: 큰따옴표+쉼표 추가'
    }
  ]
};

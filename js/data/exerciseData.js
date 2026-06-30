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
      title:'용어 통일 + 추임새 제거 (실제 데이터)',
      instruction:'영상을 보면서 아래 자막을 직접 수정하세요. 화면에 표시된 용어를 확인하세요.',
      videoFile:'assets/video/팀스파르타_2026_편집과제.mp4',
      videoStart:300, videoEnd:420,
      hint:'화면 기준으로 용어 통일, 습관성 추임새("자", "어") 제거. 의미가 달라지는 수정은 금지!',
      screenInfo:'화면 표시: Claude / Claude Project / VIP / Ctrl+C, Ctrl+V',
      clips:[
        {num:84,original:'자 어 우리가 한번 AI 없이도 해보고',answer:'우리가 한번 AI 없이 해보고'},
        {num:85,original:'자 어 2회차 실습파일 한번 다시 한번 켜 볼까요',answer:'2회차 실습 파일 한번'},
        {num:100,original:'vip 등급이 누적 매출이',answer:'VIP 등급이 누적 매출이'},
        {num:122,original:'따옴표로 해볼까? 그쵸?',answer:'큰따옴표로 해볼까?'},
        {num:132,original:'그냥 컨트롤 C 컨트롤 V를 해가지고',answer:'그냥 Ctrl+C, Ctrl+V 를 해가지고'}
      ],
      feedback:'수정 포인트: (1) "자 어" 추임새 제거 (2) "실습파일"→"실습 파일" 띄어쓰기 (3) "vip"→"VIP" 대소문자 (4) "따옴표"→"큰따옴표" 정확한 표현, "그쵸?" 제거 (5) "컨트롤 C 컨트롤 V"→"Ctrl+C, Ctrl+V" 화면 기준 표기'
    },
    {
      title:'화면 기준 용어 통일 — Claude Project',
      instruction:'영상에서 화면에 표시된 용어를 확인하면서 자막을 수정하세요.',
      videoFile:'assets/video/팀스파르타_2026_편집과제.mp4',
      videoStart:470, videoEnd:560,
      hint:'화면에 "Claude Project"로 표시되어 있으면 그대로 "Claude Project"로 적어야 합니다. "Claude"도 마찬가지.',
      screenInfo:'화면 표시: Claude / Claude Project / TOP 10',
      clips:[
        {num:84,original:'Claude Project라고 하는 애를',answer:'Claude Project라고 하는 애를'},
        {num:89,original:'클로드 프로젝트를 모르겠다',answer:'Claude Project를 모르겠다'},
        {num:90,original:'그래서 클로드 프로젝트 관련해 가지고',answer:'그래서 Claude Project 관련해 가지고'},
        {num:145,original:'그리고 아까 클로드 프로젝트라고',answer:'그리고 아까 Claude Project라고'},
        {num:182,original:'출근 직후에 클로드 탭 하나 열어두시고',answer:'출근 직후에 Claude 탭 하나 열어두시고'},
        {num:189,original:'단축키 탑 10을',answer:'단축키 TOP 10을'}
      ],
      feedback:'수정 포인트: (1) "클로드 프로젝트"→"Claude Project" (화면 기준, 4건) (2) "클로드"→"Claude" (3) "탑 10"→"TOP 10" (화면 기준). 클립 84는 이미 올바르게 표기되어 있으므로 수정 불필요. 모든 용어는 화면에 나온 그대로 표기해야 합니다.'
    },
    {
      title:'자막 추가/삭제 판단 + 내용 교정',
      instruction:'영상을 보면서 자막을 확인하세요. 불필요한 자막은 빈칸으로, 오류가 있는 자막은 수정하세요.',
      videoFile:'assets/video/팀스파르타_2026_편집과제.mp4',
      videoStart:380, videoEnd:500,
      hint:'화면 기준 용어 통일, 불필요한 반복/확인("그쵸?") 제거, 내용 오류 교정.',
      screenInfo:'화면 표시: Claude Project / 엑셀 수식',
      clips:[
        {num:118,original:'문자가 빼기일 경우',answer:''},
        {num:134,original:'어 이것과 관련된 엑셀 수식이 필요해 써보겠습니다',answer:'이것과 관련된'},
        {num:147,original:'클로드 프로젝트라고 하는 것은',answer:'Claude Project라고 하는 것은'},
        {num:160,original:'업무별로 이렇게 프로젝트 단위로 나눠가지고',answer:'업무 별로 이렇게 프로젝트 단위로'},
        {num:167,original:'어쨌든간 수십 분 걸렸던 것들이',answer:'어쨌든간 수분 걸렸던 것들이'}
      ],
      feedback:'수정 포인트: (1) 클립 118: 문맥상 불필요한 자막 → 삭제(빈칸) (2) 클립 134: "어" 추임새 제거 + 자막 길이 조정 (3) "클로드 프로젝트"→"Claude Project" (4) "업무별로"→"업무 별로" 띄어쓰기 + 뒷부분 조정 (5) "수십 분"→"수분" 실제 시연 시간에 맞는 교정'
    }
  ]
};

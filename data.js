/* 홈페이지 내용 데이터. 항목을 더하거나 고칠 때는 이 파일만 수정한다.
   - 한/영 문자열은 {en:'...', ko:'...'} 형태. 한쪽만 있으면 두 언어에 같은 값을 쓴다.
   - 저자는 국문 이름 배열로 적고, 영문 표기는 NAMES에서 바꾼다.
   - 날짜는 'YYYY.MM'. 목록은 화면에서 날짜 내림차순으로 정렬된다.
   - 비어 있는 목록([])은 화면과 왼쪽 메뉴에서 자동으로 숨겨진다. 항목을 넣으면 다시 나타난다. */

const NAMES = {
  '백선범': 'SeonBeom Paek'
};
const ME = '백선범';

const PROFILE = {
  name: 'SeonBeom Paek', kname: '백선범',
  role: {en: '<b>Undergraduate Researcher</b><br>Data Intelligent PHM Lab.<br>Department of Industrial Engineering<br>Ajou University',
         ko: '<b>학부 연구생</b><br>Data Intelligent PHM 연구실<br>아주대학교 산업공학과'},
  status: 'Agentic PHM · Compound Fault · RUL',
  email: 'ktigers0709@ajou.ac.kr',
  address: {en: 'Paldal Hall 330, Ajou University<br>206 World cup-ro, Yeongtong-gu, Suwon-si,<br>Gyeonggi-do 16499, Republic of Korea',
            ko: '(16499) 경기도 수원시 영통구 월드컵로 206<br>팔달관 330호'},
  intro: {en: 'I study prognostics and health management (PHM) for diagnosing faults and predicting the lifetime of industrial equipment.<br>My work covers agentic AI for PHM of rotating machinery, compound fault diagnosis of planetary gearboxes with health data maps, and lifetime prediction of aerospace components.',
          ko: '산업 설비의 고장을 진단하고 수명을 예측하는 PHM을 연구합니다.<br>회전기계를 위한 Agentic PHM, 건전성 데이터 맵을 활용한 유성기어박스 복합 고장 진단, 항공우주 부품의 수명 예측을 다룹니다.'},
  updated: 'Dec 2026'
};

const RESEARCH = [
  {t: 'Agentic PHM for Rotating Machinery',
   en: ['In conventional PHM, experts must choose the signal-processing steps, diagnosis models and maintenance actions for each machine and operating condition.',
        'This work develops agentic AI for rotating machinery, in which large language model (LLM) agents plan and carry out the diagnosis workflow on their own, from analyzing vibration signals to explaining the results and recommending maintenance.'],
   ko: ['기존 PHM은 설비와 운전 조건마다 전문가가 신호처리 방법, 진단 모델, 정비 조치를 직접 골라야 함.',
        '대규모 언어모델(LLM) 에이전트가 진동 신호 분석부터 진단 결과 해석, 정비 권고까지 진단 과정을 스스로 계획하고 수행하는 회전기계용 Agentic PHM을 연구함.']},
  {t: 'AI-Driven Compound Fault Diagnosis of Planetary Gearboxes with Health Data Maps',
   en: ['Planetary gearboxes produce complex vibration signals, and when several faults occur at once, their signatures overlap and are hard to tell apart.',
        'This work converts vibration signals into a health data map (HDMap) and trains deep learning models on it to identify each fault that makes up a compound fault.'],
   ko: ['유성기어박스는 진동 신호가 복잡하고, 여러 고장이 함께 생기면 고장 신호가 겹쳐 서로 구분하기 어려움.',
        '진동 신호를 건전성 데이터 맵(Health Data Map, HDMap)으로 바꾸고 딥러닝으로 학습해, 복합 고장을 이루는 개별 고장을 진단하는 방법을 연구함.']},
  {t: 'Lifetime Prediction of Aerospace Components',
   en: ['Aerospace components must meet strict reliability requirements, yet failures are rare and run-to-failure data are scarce.',
        'This work predicts the remaining useful life (RUL) of aerospace components from degradation data and estimates the uncertainty of each prediction, so that maintenance can be planned before failure.'],
   ko: ['항공우주 부품은 높은 신뢰성이 요구되지만 고장이 드물어 고장 시점까지의 데이터가 부족함.',
        '열화 데이터로 항공우주 부품의 잔여수명(RUL)을 예측하고 예측 불확실성을 함께 추정해, 고장 전에 정비를 계획할 수 있게 하는 것을 목표로 함.']}
];

const EXPERIENCE = [
  {d: '2026.07 – Present', t: {en: 'Undergraduate Researcher', ko: '학부 연구생'}, s: {en: 'Data Intelligent PHM Lab., Ajou University', ko: '아주대학교 Data Intelligent PHM 연구실'}},
  {d: '2021.03 – 2027.08', t: {en: 'B.S. in Industrial Engineering (Expected), Minor in Mechanical Engineering', ko: '산업공학 학사 (졸업 예정), 기계공학 부전공'}, s: {en: 'Department of Industrial Engineering, Ajou University', ko: '아주대학교 산업공학과'}}
];

/* Publications. status: 'published' | 'review'. m: [색인, IF, 상위%] */
const PUBS = [];

/* Conferences. k: 'International' | 'Domestic'. ti, ve는 {en, ko} 또는 문자열. */
const CONFS = [];

/* Projects. o: 진행 중이면 true */
const PROJECTS = [
  {o: true, d: '2024.09 – 2027.12', t: {ko: '이차전지 양극재 소재 품질 연계 자율제어 시스템 및 공정 분석 장비 개발', en: 'Autonomous Control System and Process Analysis Equipment Linked to Cathode Material Quality for Secondary Batteries'}, s: {ko: '산업통상자원부', en: 'Ministry of Trade, Industry and Energy (MOTIE)'}}
];

const ACTIVITIES = [
  {d: '2026.08', t: {ko: '제16회 PHM 리더 양성을 위한 전문기술 강좌 수강 (2026.08.18 – 08.20)', en: '16th Professional Technical Course for Training PHM Leaders (Aug. 18 – 20, 2026)'}},
  {d: '2026', t: 'PHM North America 2026 Conference Data Challenge'}
];

/* Honors. img는 images/awards/ 아래 파일 */
const AWARDS = [];

const NEWS = [];

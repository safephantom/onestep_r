/* 단원 exam: 기말 대비 — 논문 글·그림에서 공식 역산하기, RQ와 답 해석하기 */
RS.units.push({
  id: 'exam',
  title: '기말 대비: 논문에서 공식 거꾸로 만들기',
  short: '방법 절을 읽고 `lmer(...)` 한 줄을 복원하는 절차, 논문 네 편으로 연습, 결과표·그림에서 RQ의 답 읽기',
  desc: '기말고사는 **코딩이 없어요.** 논문의 글과 그림을 주고 ① 거기서 쓰인 모형의 **공식(고정효과·랜덤효과)을 거꾸로 만들어 낼 수 있는가**, ② 그 결과를 **해석할 수 있는가**, ③ **연구 질문이 무엇이고 그 답이 무엇인지** 넓게 말할 수 있는가를 봅니다. 이 단원은 그 세 가지만 연습해요.',
  lessons: [
    {
      id: 'x-how',
      title: '방법 절에서 공식을 복원하는 다섯 단계',
      src: '수업에서 다룬 논문 네 편의 방법 절',
      key: '**① 종속변수 → ② 고정효과와 그 결합 방식(`+`인가 `*`인가) → ③ 각 범주 변수의 코딩과 기준 수준 → ④ 그룹 변수 → ⑤ 그 그룹마다 무엇이 달라지는가(절편만? 기울기도?).** 이 다섯 가지를 차례로 찾으면 공식 한 줄이 나온다.',
      body: [
        '논문의 방법 절은 공식을 코드로 적지 않아요. **글로 풀어서** 적습니다. 그 글을 다시 코드로 되돌리는 일이 이 단원의 전부예요.',
        '**① 종속변수를 찾는다**',
        { table: { head: ['논문에서 이렇게 쓴다', '공식에서'], rows: [
          ['"the dependent variable was X"', '`X ~ ...`'],
          ['"X was the dependent variable"', '`X ~ ...`'],
          ['"a model predicting X"', '`X ~ ...`'],
          ['"with the independent variable X against the predictors ..."', '**주의**: 이렇게 쓰고도 X가 종속변수인 경우가 있다 ([[i-setup|wk12 데이터]]에서 본 혼동). `~`의 왼쪽은 **설명되는 쪽**이다'],
          ['"scale(X)", "log(X)", "z-scored"', '변환이 공식 안에 들어간다: `scale(X) ~ ...`'],
        ] } },
        '**② 고정효과와 결합 방식을 찾는다**',
        { table: { head: ['논문의 표현', '공식'], rows: [
          ['"A and B were included as fixed effects"', '`~ A + B`'],
          ['"A, B, **and their interaction**"', '`~ A * B`'],
          ['"a two-way interaction between A and B **was also included**"', '`~ A * B` (주효과가 이미 있다면)'],
          ['"a **three-way** interaction among A, B, and C"', '`~ A * B * C`'],
          ['"controlling for D"', '`+ D` (상호작용 없이)'],
          ['`A * B * C + A * B * D`처럼 두 덩어리', '`~ A*B*C + A*B*D` — 같은 변수가 겹쳐도 그대로 쓴다'],
        ] } },
        { note: '`+`인가 `*`인가가 가장 많이 틀리는 곳', kind: 'warn', t: '"and their interaction effects"라는 말이 어딘가에 있는지 **반드시 찾아보세요.** 그 한 구절이 `+`를 `*`로 바꿔 놓고, 계수의 수를 두 배로 늘리고, 해석을 통째로 바꿔요 ([[s-formula|공식 문법]]).\n\n거꾸로, 상호작용을 쓰지 않았다면 그 논문은 "효과가 집단마다 다른가"를 **아예 묻지 않은** 것이에요. 그것도 읽어 낼 거리입니다.' },
        '**③ 각 범주 변수의 코딩과 기준 수준을 찾는다**',
        { table: { head: ['논문의 표현', '뜻', '계수를 읽는 법'], rows: [
          ['"treatment coded", "X was set as the baseline"', '[[c-treat|처치 코딩]]', '각 수준 − 기준 수준'],
          ['"sum coded", "contr.sum"', '[[c-sum|합 코딩]]', '각 수준 − 전체 평균. **주효과가 모든 집단을 가리킨다**'],
          ['"contrast-coded as −1 versus 1" / "0.5 and −0.5"', '중심화된 두 수준 코딩', '두 수준의 차이. 절편은 두 수준의 평균'],
          ['"Helmert coding", "Reverse Helmert"', '[[c-helm|헬머트 코딩]]', '묶어 가며 차례로 비교'],
          ['"z-scored", "centered", "scale()"', '[[i-slide2|중심화·표준화]]', '절편이 평균 지점으로 옮겨진다'],
        ] } },
        '**④ 그룹 변수를 찾는다**',
        '"random effects", "by-participant", "by-item", "random intercepts for subject and item" 같은 말 뒤에 오는 이름들이에요. 언어 실험에서는 거의 늘 **참가자**와 **항목(자극)** 둘이고, 가끔 **반복 회차**나 **단어**가 더해져요.',
        '**⑤ 그 그룹마다 무엇이 달라지는가**',
        { table: { head: ['논문의 표현', '공식'], rows: [
          ['"random intercepts for subject and item"', '`+ (1|subject) + (1|item)`'],
          ['"by-participant random slopes for A"', '`+ (1 + A|participant)`'],
          ['"maximal random effects structure justified by the design"', '`+ (1 + 고정효과 전부 | 참가자) + (... | 항목)`'],
          ['"no random slopes ... due to lack of convergence"', '절편만: `+ (1|...)`'],
          ['"uncorrelated random effects"', '`||`를 쓴다'],
        ] } },
        { note: '다섯 단계를 한 문장으로', kind: 'tip', t: '**"무엇을(①) 무엇으로(②·③) 설명하되, 누구마다(④) 무엇이 다를 수 있게(⑤) 두었는가."**\n\n시험지에 글이 주어지면 이 다섯 자리를 하나씩 채우세요. 빈칸이 생기면 그것은 논문이 밝히지 않은 것이고, 그 자체가 지적할 거리예요.' },
        '**그림에서도 읽을 수 있다**',
        { table: { head: ['그림에서 보이는 것', '공식에 있어야 하는 것'], rows: [
          ['x축이 연속 변수이고 선이 그려져 있다', '그 변수가 숫자 예측변수'],
          ['선이 **여러 개**이고 색/선 모양이 다르다', '그 구분 변수가 범주형 예측변수'],
          ['선들이 **평행하지 않다**', '**상호작용**이 들어 있어야 한다 (`*`)'],
          ['패널(facet)이 나뉘어 있다', '또 하나의 범주형 예측변수 (흔히 3원 상호작용)'],
          ['참가자별 패널이 있다', '그 변수가 **그룹 변수**'],
          ['오차막대가 있다', '신뢰구간 또는 표준오차 — 모형에서 나온 값인지 원자료인지 캡션 확인'],
        ] } },
      ],
      quiz: [
        { type: 'order', q: '방법 절에서 공식을 복원하는 순서로 놓으세요.', lines: [
          '종속변수를 찾는다 (물결표 왼쪽)',
          '고정효과와 결합 방식을 찾는다 (+ 인가 * 인가)',
          '각 범주 변수의 코딩과 기준 수준을 확인한다',
          '그룹 변수를 찾는다 (참가자·항목 …)',
          '그룹마다 무엇이 달라지는지 본다 (절편만? 기울기도?)',
        ], why: '"무엇을 무엇으로 설명하되, 누구마다 무엇이 다를 수 있게 두었는가."' },
        { type: 'mcq', q: '논문에 "A, B, and their interaction effects were included"라고 쓰여 있다. 공식은?', opts: [
          { t: '`y ~ A * B`', ok: true, why: '`*`가 주효과 둘과 상호작용을 한꺼번에 넣어요.' },
          { t: '`y ~ A + B`', why: '상호작용이 빠졌어요.' },
          { t: '`y ~ A : B`', why: '주효과 없이 상호작용만 넣는 꼴이라 해석이 안 돼요.' },
        ] },
        { type: 'mcq', q: '그림에서 두 집단의 회귀선이 **교차**한다. 공식에 반드시 있어야 하는 것은?', opts: [
          { t: '두 변수의 상호작용 항', ok: true, why: '평행하지 않다 = 효과가 집단마다 다르다 = 상호작용.' },
          { t: '랜덤 기울기', why: '그건 참가자별 선이 다를 때의 이야기예요. 집단 두 개는 고정효과.' },
          { t: '중심화', why: '중심화는 선의 기울기를 바꾸지 않아요.' },
        ] },
        { type: 'mcq', q: '"random intercepts for subject and item are included. No random slopes are included due to lack of convergence."를 공식으로 옮기면?', opts: [
          { t: '`+ (1|subject) + (1|item)`', ok: true, why: '절편만 두 그룹에 대해.' },
          { t: '`+ (1 + x|subject) + (1 + x|item)`', why: '기울기는 수렴하지 않아 뺐다고 했어요.' },
          { t: '`+ (1|subject/item)`', why: '내포 구조예요. 참가자와 항목은 교차 관계라 `+`로 나란히 씁니다.' },
        ] },
      ],
    },
    {
      id: 'x-leekim1',
      title: '연습 1: Lee-Kim & Chou (2022) 실험 1 — `lm`, 답이 논문에 적혀 있다',
      src: 'Lee-Kim & Chou (2022), 『Laboratory Phonology』, 실험 1 (wk8 수업 자료)',
      key: '가장 단순한 경우부터. 숫자 반응변수, 범주 둘, 상호작용 하나, 랜덤효과 없음. 이 논문은 표 아래에 **공식을 직접 적어 두어서** 자기 답을 맞춰 볼 수 있다.',
      body: [
        { note: '논문의 방법 (원문)', kind: 'src', t: '"Next, we examined the effects of the social and linguistic factors, gender and TSM-fluency, on spectral distance (∆M). **A linear regression model** was performed in R v.4.0.3 with the independent variable **spec.distance (Hz)** against the predictors including **gender** (2 levels contrast-coded: female = –1 versus male = 1), **TSM** (2 levels contrast-coded: TSM-weak = –1 versus TSM-fluent = 1), **and their interaction**."' },
        '**다섯 단계로 뜯어 보기**',
        { table: { head: ['', '찾은 것', '근거가 된 구절'], rows: [
          ['① 종속변수', '`spec.distance`', '"on spectral distance (∆M)" — "independent variable"이라고 적혀 있지만 **설명되는 쪽**이다'],
          ['② 고정효과', 'gender, TSM **그리고 상호작용**', '"and their interaction"'],
          ['③ 코딩', '둘 다 **−1 / +1로 대조 코딩**', '"contrast-coded: female = –1 versus male = 1"'],
          ['④ 그룹 변수', '**없음**', '"linear regression model" — `lm`이지 `lmer`가 아니다'],
          ['⑤ 랜덤효과', '없음', '같음'],
        ] } },
        { note: '정답 (논문이 표 캡션에 직접 적어 두었다)', kind: 'src', t: '"Table 3: Summary of the linear regression model predicting spectral distance (Hz). **Formula:** `spec.distance ~ gender*tsm`."\n\n이렇게 공식을 적어 두는 논문은 드물어요. 이 편이 고맙지만, 대부분은 글만 보고 복원해야 합니다.' },
        '**결과표 읽기**',
        { code: `             β       SE       T       P
(Intercept)  1813.9   123.5   14.687   <.0001
GENDER       -471.4   123.5   -3.817    .0002
TSM          -135.7   123.5   -1.098    .2746
GENDER*TSM   -133.8   123.5   -1.083    .2810`, out: '# Lee-Kim & Chou (2022) Table 3' },
        { table: { head: ['행', '값', '이 코딩(−1/+1)에서 무슨 뜻인가'], rows: [
          ['(Intercept)', '1813.9', '**전체 평균** — 코딩이 −1/+1로 중심화되어 있으므로 기준 수준의 평균이 아니다'],
          ['GENDER', '−471.4 (p = .0002)', '코딩 값이 1 늘 때의 변화. 여성(−1) → 남성(+1)은 **2만큼** 늘어나므로 두 집단의 차이는 **−942.8 Hz**'],
          ['TSM', '−135.7 (p = .27)', 'TSM 유창도의 효과는 0과 구별되지 않는다'],
          ['GENDER*TSM', '−133.8 (p = .28)', '성별 효과가 TSM 집단에 따라 다르다는 근거가 없다'],
        ] } },
        { note: '−1/+1 코딩에서 계수를 두 배 해야 하는 이유', kind: 'warn', t: '처치 코딩(0/1)이면 계수가 곧 두 수준의 차이예요. 그런데 **−1/+1 코딩은 두 수준이 2만큼 떨어져 있어서**, 계수는 "차이의 절반"이 돼요.\n\n논문이 보고한 실제 평균을 보면 확인됩니다. 여성 2,285 Hz, 남성 1,381 Hz → 차이 904 Hz. 계수 −471.4의 두 배인 −942.8과 가깝죠 (표본 수가 달라 정확히 같지는 않아요).\n\n**±0.5로 코딩하면** 두 수준이 1만큼 떨어져서 계수가 바로 차이가 됩니다. Jang 외(2025)가 그렇게 했어요 ([[x-jang|연습 3]]).' },
      ],
      quiz: [
        { type: 'fill', q: '위 방법 절에서 공식을 복원하세요. (상호작용까지)', code: 'lm(spec.distance ~ gender ▢ tsm, data = d)', ans: [['*']], why: '"and their interaction"이 있으니 `*`. 논문 표 캡션의 `spec.distance ~ gender*tsm`과 같아요.' },
        { type: 'mcq', q: '이 모형에 랜덤효과가 없는 이유로 가장 알맞은 것은?', opts: [
          { t: '분석 단위가 **화자 한 명당 한 값**(화자별 스펙트럼 거리)이라 같은 화자가 여러 행에 걸치지 않기 때문', ok: true, why: '반복 측정이 없으면 오차의 독립성 문제가 생기지 않아요 ([[l-indep|오차의 독립성]]).' },
          { t: '표본이 작아서', why: '표본 크기와 랜덤효과는 다른 문제예요.' },
          { t: '`lm`이 `lmer`보다 정확해서', why: '정확도의 문제가 아니라 자료 구조의 문제예요.' },
        ] },
        { type: 'mcq', q: '절편 1813.9가 "여성 집단의 평균"이 **아닌** 이유는?', opts: [
          { t: '성별이 −1/+1로 코딩되어 두 수준의 가운데가 0이므로, 절편은 두 집단의 (가중치 없는) 평균이다', ok: true, why: '열의 합이 0인 코딩에서 절편은 grand mean이에요 ([[c-sum|합 코딩]]).' },
          { t: '여성이 기준 수준이 아니라서', why: '−1/+1 코딩에는 "기준 수준"이라는 개념이 들어맞지 않아요.' },
          { t: '상호작용이 있어서', why: '상호작용과 무관하게 코딩이 정합니다.' },
        ] },
        { type: 'mcq', q: '"남성이 여성보다 스펙트럼 거리가 942 Hz 작다"를 계수에서 얻는 과정은?', opts: [
          { t: '−471.4 × 2 = −942.8 (코딩 값이 −1에서 +1로 2만큼 바뀌므로)', ok: true, why: '±1 코딩의 계수는 차이의 절반이에요.' },
          { t: '−471.4 그대로', why: '처치 코딩(0/1)일 때의 이야기예요.' },
          { t: '1813.9 − 471.4', why: '그건 남성 쪽 예측값에 가까운 값이지 차이가 아니에요.' },
        ] },
      ],
    },
    {
      id: 'x-leekim2',
      title: '연습 2: Lee-Kim & Chou (2022) 실험 2 — `lmer`, 랜덤 절편 하나',
      src: 'Lee-Kim & Chou (2022), 실험 2',
      key: '같은 논문의 두 번째 실험은 **한 참가자가 여러 번 발화**한다. 그래서 `lmer`로 바뀌고 `(1|subject)`가 붙는다. 기준 수준도 논문이 명시했다.',
      body: [
        { note: '논문의 방법 (원문)', kind: 'src', t: '"To examine the effect of phonological neighbors on the production of the target sibilants, **a mixed-effects regression model was fitted using the lmer function** in the lme4 package. The **dependent variable was spec.mean (Hz)**. **Fixed effects included group** (2 levels: distinct versus merged) **and condition** (4 levels: Control versus Context versus No Context versus No Competitor). **Group(merged) and condition(NoCont) were set as the baseline** for analyses to directly compare these conditions with the other conditions for the target items. Apart from the main effects, **a two-way interaction between condition and group was also included** in the model to examine whether the two groups performed differently for the experimental conditions. In addition, **the model included subject as a random intercept**."' },
        { table: { head: ['', '찾은 것', '근거가 된 구절'], rows: [
          ['① 종속변수', '`spec.mean`', '"The dependent variable was spec.mean (Hz)"'],
          ['② 고정효과', 'condition, group **+ 상호작용**', '"a two-way interaction between condition and group was also included"'],
          ['③ 코딩', '처치 코딩, 기준은 **merged**와 **NoCont**', '"were set as the baseline"'],
          ['④ 그룹 변수', '**subject**', '"included subject as a random intercept"'],
          ['⑤ 랜덤효과', '**절편만**', '"as a random intercept" — 기울기 이야기가 없다'],
        ] } },
        '**계수가 몇 개 나올까**: condition이 4수준이므로 3개, group이 2수준이므로 1개, 상호작용은 3 × 1 = 3개. 절편까지 **모두 8행**이에요.',
        { note: '"조건을 직접 비교하기 위해 기준으로 삼았다"', kind: 'tip', t: '논문이 기준 수준을 **왜** 그렇게 골랐는지까지 적었어요. "to **directly compare** these conditions with the other conditions" — 즉 NoCont 조건과 다른 조건들의 차이를 계수로 바로 읽기 위해서예요.\n\n이것이 [[c-relevel|relevel]]의 교과서적인 사용이에요. 기준을 바꾸면 보이는 비교가 달라지니, 보고 싶은 비교가 나오도록 기준을 고른 것이죠.' },
        { note: '실험 1과 무엇이 달라졌나', kind: 'warn', t: '같은 논문인데 실험 1은 `lm`, 실험 2는 `lmer`예요. 통계 실력이 늘어서가 아니라 **자료의 구조가 달라서**입니다.\n\n- 실험 1: 화자 한 명 = 한 줄 (스펙트럼 거리 하나). 반복 없음 → `lm`\n- 실험 2: 화자 한 명이 여러 단어를 여러 조건에서 발화 (2,816토큰) → 반복 측정 → `lmer`\n\n**"논문이 왜 이 모형을 썼는가"를 물으면 자료 구조부터 보세요.** 토큰 수와 참가자 수가 크게 차이 나면 거의 언제나 혼합효과 모형이에요.' },
      ],
      quiz: [
        { type: 'fill', q: '방법 절에서 공식을 복원하세요.', code: 'lmer(spec.mean ~ condition ▢ group + (1 ▢ subject), data = d)', ans: [['*'], ['|']], why: '상호작용이 있으니 `*`, 참가자별 절편이니 `(1 | subject)`.' },
        { type: 'mcq', q: '이 모형의 계수(절편 포함)는 몇 행인가?', opts: [
          { t: '8행 — 절편 1 + condition 3 + group 1 + 상호작용 3', ok: true, why: '4수준이면 계수 3개, 2수준이면 1개, 상호작용은 3×1 = 3개.' },
          { t: '4행', why: '수준 수를 세지 않았어요. 4수준 변수는 계수 3개예요.' },
          { t: '6행', why: '상호작용이 3개임을 빠뜨렸어요.' },
        ] },
        { type: 'mcq', q: '절편이 가리키는 조건은?', opts: [
          { t: 'group = merged, condition = NoCont인 칸', ok: true, why: '논문이 둘 다 baseline으로 지정했어요.' },
          { t: '전체 평균', why: '처치 코딩이라 기준 칸의 값이에요.' },
          { t: 'Control 조건의 평균', why: 'NoCont가 기준이에요.' },
        ] },
        { type: 'mcq', q: '같은 논문의 실험 1은 `lm`, 실험 2는 `lmer`를 쓴 까닭은?', opts: [
          { t: '실험 2는 한 화자가 여러 토큰을 발화해 반복 측정이므로 오차의 독립성이 깨진다', ok: true, why: '2,816토큰을 소수의 화자가 나눠 가졌어요 ([[l-indep|오차의 독립성]]).' },
          { t: '실험 2의 표본이 더 커서', why: '크기가 아니라 구조의 문제예요.' },
          { t: '실험 2에 상호작용이 있어서', why: '상호작용은 `lm`에도 넣을 수 있어요 (실험 1도 있었죠).' },
        ] },
      ],
    },
    {
      id: 'x-jang',
      title: '연습 3: Jang 외 (2025) — 3원 상호작용과 최대 랜덤 구조',
      src: 'Jang, Lee, Lee & Cho (2025), 『Language and Speech』 (wk14 슬라이드에 인용된 논문)',
      key: '세 변수의 상호작용, 변수마다 다른 코딩, "설계가 허락하는 최대 구조". 수업에서 배운 것이 거의 전부 한 문단에 들어 있다.',
      body: [
        { note: '논문의 방법 — 고정효과 (원문)', kind: 'src', t: '"For the first model examining the effect of phrase boundaries on vowel nasalization across genders (model 1), **the dependent variable was vowel nasality, as measured by A1–P0**, and the independent variables were **Boundary** (IP-initial, AP-initial, and AP-medial), **Gender** (Female, Male), **and their interaction effects**. To examine how Boundary and Gender effects might vary across different points within the vowel, an additional independent variable, **Timepoint** (25%, 50%, 75%), was included."\n\n"For coding, **Boundary was handled with Reverse Helmert Coding**: the first contrast compared IP- versus AP-initial positions, and the second compared phrase-initial (IP-initial, AP-initial) to phrase-medial (AP-medial) positions. **Gender was contrast coded (as 0.5 and −0.5)**. For Timepoint, the first comparison examined 25% versus 50%, while the second compared 50% versus 75%."' },
        { note: '논문의 방법 — 랜덤효과 (원문)', kind: 'src', t: '"Regarding the random effects structure for both models, we implemented a **maximal random effects structure justified by the design** (Barr et al., 2013), which included **by-speaker and by-repetition intercepts and slopes for the fixed effects**, as long as the models converged. If a model failed to converge, we **simplified the random slopes by removing those with the least variance**. When significant interactions were detected among the factors, **pairwise comparisons were conducted with Tukey adjustment using the emmeans package**."' },
        { table: { head: ['', '찾은 것', '근거가 된 구절'], rows: [
          ['① 종속변수', '`A1P0` (모음 비음도)', '"the dependent variable was vowel nasality, as measured by A1–P0"'],
          ['② 고정효과', 'Boundary, Gender, Timepoint **셋의 상호작용**', '"their interaction effects" + "Timepoint ... was included" + "whether Timepoint interacts with the other factors ... is of interest"'],
          ['③ 코딩', 'Boundary = **역헬머트**, Gender = **±0.5**, Timepoint = 이웃끼리 비교', '방법 절에 변수마다 명시'],
          ['④ 그룹 변수', '**speaker**와 **repetition**', '"by-speaker and by-repetition"'],
          ['⑤ 랜덤효과', '**절편 + 고정효과 전부의 기울기** (수렴하는 한)', '"intercepts and slopes for the fixed effects, as long as the models converged"'],
        ] } },
        '**복원한 공식**',
        { code: `lmer(A1P0 ~ Boundary * Gender * Timepoint +
       (1 + Boundary * Gender * Timepoint | speaker) +
       (1 + Boundary * Gender * Timepoint | repetition),
     data = d)
# 수렴하지 않으면 분산이 가장 작은 랜덤 기울기부터 제거`, run: false },
        { note: '"설계가 허락하는"이 왜 붙어 있나', kind: 'warn', t: 'Gender는 **화자 한 명당 하나**예요. 그러니 "화자마다 Gender의 효과가 다르다"는 말은 성립하지 않고, `(1 + Gender | speaker)`도 넣을 수 없어요.\n\n반대로 Boundary와 Timepoint는 한 화자가 모든 조건을 다 겪으므로 화자별 기울기를 넣을 수 있어요. **"maximal"은 "전부"가 아니라 "설계가 허락하는 한 전부"**입니다 ([[r-maximal|최대 구조 논쟁]]).' },
        '**결과 읽기** (논문이 보고한 model 1의 숫자)',
        { code: `main effect of Boundary        β = -4.237,  df = 1769.5,  t = -14.987,  p < .001
Boundary × Timepoint (25-50%)  β = -1.821,  df = 1753.6,  t = -2.504,   p < .05
Boundary × Timepoint (50-75%)  β = -1.785,  df = 1753.2,  t = -2.439,   p < .05
main effect of Gender          β = -3.403,  df =   33.2,  t = -2.224,   p < .05
Gender × Timepoint (25-50%)    β =  2.226,  df = 1753.2,  t =  3.407,   p < .001`, out: '# Jang et al. (2025), model 1 결과 일부' },
        { note: '자유도가 알려 주는 것', kind: 'tip', t: 'Boundary와 Timepoint 관련 행은 **df ≈ 1750**인데 Gender는 **df = 33.2**예요.\n\n- Boundary·Timepoint: 화자 **안에서** 조작된 변수 → 관측 수준의 정보를 쓸 수 있다\n- Gender: 화자 **사이에서만** 달라지는 변수 → 쓸 수 있는 정보가 사실상 **화자 35명**뿐 (35 − 2 ≈ 33)\n\n그래서 Gender 효과는 p < .05로 간신히 유의해요. **"유의하지 않다"가 아니라 "검정력이 낮다"**는 것을 자유도가 알려 줍니다 ([[f-output|출력 해부]]).' },
      ],
      quiz: [
        { type: 'fill', q: '고정효과 부분을 복원하세요. (세 변수가 모두 서로 상호작용)', code: 'A1P0 ~ Boundary ▢ Gender ▢ Timepoint', ans: [['*'], ['*']], why: '세 변수의 상호작용까지 보려면 `*`로 묶어요. 주효과 3 + 2원 상호작용 3 + 3원 상호작용 1이 모두 들어갑니다.' },
        { type: 'mcq', q: '`(1 + Gender | speaker)`를 넣을 수 **없는** 이유는?', opts: [
          { t: '한 화자의 성별은 하나뿐이라 "화자마다 성별의 효과가 다르다"가 성립하지 않는다', ok: true, why: '"justified by the design"이 뜻하는 바예요.' },
          { t: '성별이 범주형이라서', why: '범주형도 랜덤 기울기를 가질 수 있어요 (Boundary가 그렇죠).' },
          { t: '수렴하지 않아서', why: '수렴 이전에 구조적으로 불가능해요.' },
        ] },
        { type: 'mcq', q: 'Gender의 자유도가 33.2인 것이 말해 주는 것은?', opts: [
          { t: '화자 사이에서만 달라지는 변수라, 쓸 수 있는 정보가 화자 35명 수준뿐이다', ok: true, why: '참가자 간 변수는 검정력이 낮아요.' },
          { t: '결측이 많아서', why: '자유도는 결측 수가 아니에요.' },
          { t: '모형이 잘못 적합됐다', why: 'Satterthwaite 근사의 정상적인 결과예요.' },
        ] },
        { type: 'mcq', q: 'Gender가 ±0.5로 코딩되어 있다. 계수 −3.403의 뜻은?', opts: [
          { t: '두 성별의 차이 그 자체 (0.5 − (−0.5) = 1이므로 계수가 바로 차이)', ok: true, why: '±1 코딩이면 두 배 해야 하지만, ±0.5면 그대로예요 ([[x-leekim1|연습 1]]과 비교).' },
          { t: '차이의 절반', why: '그건 ±1 코딩일 때예요.' },
          { t: '여성 집단의 평균', why: '중심화된 코딩에서 계수는 차이예요.' },
        ] },
        { type: 'mcq', q: '"모형이 수렴하지 않으면 분산이 가장 작은 랜덤 기울기부터 제거했다"는 절차가 뜻하는 것은?', opts: [
          { t: '`VarCorr()`를 보고 자료가 뒷받침하지 못하는 항부터 덜어 냈다', ok: true, why: '[[r-singular|mod3b → mod3c]]에서 우리가 한 일과 같아요.' },
          { t: 'AIC가 가장 낮은 모형을 골랐다', why: '수렴 여부와 분산 크기가 기준이었어요.' },
          { t: '랜덤효과를 모두 뺐다', why: '절편은 남기고 기울기만 줄였어요.' },
        ] },
      ],
    },
    {
      id: 'x-wade',
      title: '연습 4: Wade (2022) — 가장 복잡한 경우',
      src: 'Wade (2022), 『Language』 98(1) (wk14 슬라이드)',
      key: '3원 상호작용이 **둘**, 변수마다 코딩이 다르고, 랜덤 기울기가 그룹마다 다르다. 여기까지 복원할 수 있으면 충분하다.',
      body: [
        { note: '논문의 방법 — 고정효과 (원문 요약)', kind: 'src', t: '"**Front diagonal** (`F2 - 2*F1`) **at the glide (80%) was the dependent variable.**"\n\n- **Phase**: 실험 단계. baseline(기준), exposure, post. **treatment coded**\n- **Voice**: 모델 화자의 방언. southern(기준), midland. **treatment coded**\n- **Baseline**: 참가자의 기저 측정값. 연속, **z-scored**\n- **Dialect**: 참가자의 방언 배경. southern(기준), non-southern. **sum coded**\n- **Duration**, **Frequency**: 연속, **z-scored**\n- `Phase * Voice * Dialect`: 3원 상호작용\n- `Phase * Voice * Baseline`: 3원 상호작용' },
        { note: '논문의 방법 — 랜덤효과 (원문)', kind: 'src', t: '"For experiment 2, **random intercepts for subject and item** are again included. **All fixed predictors and interactions were tested as random slopes where appropriate, and those that significantly improved the model based on likelihood-ratio test significance are included.** This includes **by-participant random slopes for Phase, Duration, and Frequency** and **by-item random slopes for Duration and Baseline.**"' },
        { note: '원문의 오기 한 군데', kind: 'warn', t: '마지막 구절이 원문에는 *"by-item random **intercepts** for Duration and Baseline"*으로 되어 있지만, **올바른 말은 random slopes**예요 (수업에서 바로잡아 준 부분).\n\n모형 코드를 보면 금방 확인돼요: `(scale(baseline.diag) + scale(duration) | word)` — `|` 왼쪽에 두 변수가 있으니 **항목마다 그 둘의 기울기가 다르다**는 뜻이죠. "X에 대한 절편"이라는 말은 애초에 성립하지 않아요. **절편은 변수에 딸린 것이 아니라 그 그룹의 기본 높이** 하나니까요.' },
        '**논문이 실은 실제 코드**',
        { code: `fit1 <- lmer(scale(diag) ~
        phase * relevel(voice, "Southern") * scale(baseline.diag) +
        phase * relevel(voice, "Southern") * Dialect +
        scale(freq) +
        scale(duration) +
        (scale(baseline.diag) + scale(duration) | word) +
        (phase + scale(duration) + scale(freq) | participant),
      data = exp1.ay,
      contrasts = list(Dialect = contr.sum),
      control = lmerControl(optimizer = "bobyqa",
                            optCtrl = list(maxfun = 2e5)))`, run: false },
        { table: { head: ['코드 조각', '글에서 어느 구절이 되었나'], rows: [
          ['`scale(diag)`', '"Front diagonal ... was the dependent variable" (+ z-scored)'],
          ['`relevel(voice, "Southern")`', '"southern (reference level)"'],
          ['`contrasts = list(Dialect = contr.sum)`', '"Dialect ... **sum coded**" — `contrasts()<-` 대신 `lmer()` 인자로 지정하는 방법'],
          ['`phase * ... * Dialect` 와 `phase * ... * baseline.diag`', '3원 상호작용 **두 덩어리**. phase와 voice가 양쪽에 겹쳐 나온다'],
          ['`+ scale(freq) + scale(duration)`', '상호작용 없이 통제변수로만'],
          ['`(... | word)`, `(... | participant)`', '두 그룹의 **상관 있는**(`|`) 랜덤 기울기'],
          ['`lmerControl(optimizer = "bobyqa", maxfun = 2e5)`', '(글에는 없음) **수렴을 돕는 설정**'],
        ] } },
        { note: '왜 Dialect만 sum coded인가 — 저자가 직접 밝혔다', kind: 'src', t: '"Note that **Dialect is sum coded so that the main effects of Phase (and Voice) refer to both dialect groups.**"\n\n그리고 바로 이어서: "Note that because **Phase is treatment coded** with baseline as the reference level, and **Voice is treatment coded** with Southern as the reference level, **the main effect of Phase is restricted to only the Southern voice condition**, and the main effect of Voice is restricted to only the baseline phase."\n\n→ 코딩을 섞어 쓴 이유와, 그 결과 각 주효과를 **어디까지로 한정해 읽어야 하는지**를 독자에게 알려 주는 모범적인 문단이에요. [[c-sum|합 코딩]]과 [[c-treat|처치 코딩]]의 차이를 실제로 써먹은 자리죠.' },
        { note: '실험 1은 왜 랜덤 기울기가 없었나', kind: 'src', t: '"For experiment 1, random intercepts are included for subject and item. **No random slopes are included due to lack of convergence** for any random-slopes models, **which partially motivated the methodological changes in experiment 2 designed to increase token count and therefore statistical power.**"\n\n수렴하지 않아 기울기를 뺐고, **그래서 실험 2를 토큰 수가 늘도록 다시 설계했다**는 이야기예요. 통계적 한계를 통계로 때우지 않고 **설계로 해결한** 좋은 예입니다.' },
      ],
      quiz: [
        { type: 'mcq', q: 'Wade (2022)가 Phase와 Voice는 처치 코딩, Dialect는 합 코딩으로 **섞어 쓴** 이유는?', opts: [
          { t: 'Phase·Voice의 주효과가 두 방언 집단 모두를 가리키게 하려고 (Dialect만 중심화하면 그 축에서 평균이 된다)', ok: true, why: '저자가 직접 밝힌 이유예요.' },
          { t: 'Dialect가 연속 변수라서', why: '범주형이에요.' },
          { t: '우연', why: '명시적인 설계예요.' },
        ] },
        { type: 'mcq', q: '"the main effect of Phase is restricted to only the Southern voice condition"이 뜻하는 것은?', opts: [
          { t: 'Voice가 처치 코딩이고 기준이 Southern이므로, Phase 단독 행은 Southern 조건에서의 효과다', ok: true, why: '상호작용이 있는 모형의 단독 행은 "상대 변수가 기준일 때"예요 ([[i-slide1|슬라이드 1]]).' },
          { t: 'Midland 조건은 분석에서 빠졌다', why: '빠진 게 아니라 다른 행이 담당해요.' },
          { t: 'Phase 효과가 Southern에서만 유의하다', why: '유의성이 아니라 그 행이 **가리키는 범위**의 이야기예요.' },
        ] },
        { type: 'fill', q: '"by-participant random slopes for Phase, Duration, and Frequency"를 공식으로 옮기세요.', code: '(1 + phase + duration + freq ▢ participant)', ans: [['|']], why: '상관까지 추정하는 단일 파이프. 무상관으로 두려면 `||`를 써요.' },
        { type: 'mcq', q: '"by-item random intercepts for Duration and Baseline"이라는 원문 표현의 문제는?', opts: [
          { t: '절편은 특정 변수에 딸리는 것이 아니므로 말이 되지 않는다 — 코드를 보면 random **slopes**다', ok: true, why: '`(scale(baseline.diag) + scale(duration) | word)`는 항목별 기울기예요.' },
          { t: '항목에는 랜덤효과를 넣을 수 없다', why: '넣을 수 있고, 실제로 넣었어요.' },
          { t: '아무 문제 없다', why: '"X에 대한 절편"은 성립하지 않는 표현이에요.' },
        ] },
        { type: 'mcq', q: '실험 1에서 랜덤 기울기를 넣지 못한 뒤 저자가 한 일은?', opts: [
          { t: '토큰 수를 늘리도록 실험 2를 다시 설계해 검정력을 높였다', ok: true, why: '통계적 한계를 설계로 해결한 예예요.' },
          { t: '기준을 완화해 유의하다고 보고했다', why: '그런 일은 하지 않았어요.' },
          { t: '랜덤효과를 모두 뺐다', why: '절편은 남겼어요.' },
        ] },
      ],
    },
    {
      id: 'x-rq',
      title: '해석: 연구 질문이 무엇이고, 답은 무엇인가',
      src: 'Jang 외 (2025), Wade (2022), Lee-Kim & Chou (2022)',
      key: '계수 하나하나를 옳게 읽는 것과, **그래서 이 연구가 무엇을 알아냈는가**를 한 문단으로 말하는 것은 다른 일이다. 시험은 둘 다 묻는다.',
      body: [
        '**① 연구 질문은 어디에 있나**',
        { table: { head: ['어디를 보나', '무엇이 있나'], rows: [
          ['초록(Abstract)의 첫 두 문장', '"This study examines ..." — 질문이 가장 짧게 적혀 있다'],
          ['서론 마지막 문단', '"we explore how ...", "Specifically, we investigate ..." — 질문이 가장 구체적으로 적혀 있다'],
          ['**방법 절의 모형**', '**질문이 코드로 번역된 모습.** 어떤 변수를 넣었는가가 곧 무엇을 묻는가이다'],
          ['결과 절의 소제목', '질문별로 나뉘어 있는 경우가 많다'],
        ] } },
        { note: '모형이 곧 질문이다', kind: 'tip', t: '`A1P0 ~ Boundary * Gender * Timepoint`라는 공식 한 줄에 이미 질문 세 개가 들어 있어요.\n\n1. 운율 경계에 따라 비음도가 다른가? (Boundary 주효과)\n2. 성별에 따라 다른가? (Gender 주효과)\n3. **경계의 효과가 성별에 따라 다른가?** (상호작용) ← 대개 이것이 진짜 질문\n4. 그리고 그 모든 것이 모음 안의 시점에 따라 달라지는가? (Timepoint와의 상호작용)\n\n**상호작용 항이 있다는 것 자체가 "이 연구의 핵심 질문은 조건부 효과다"라는 신호**예요.' },
        '**② 답을 찾는 순서**',
        '1. **상호작용부터 본다.** 유의하면 주효과만으로 요약하면 안 된다.\n2. **유의한 행을 추려 부호와 크기를 읽는다.** 단위를 붙여서.\n3. **그림에서 확인한다.** 숫자로 읽은 방향이 그림과 맞는가.\n4. **연구 질문의 말로 바꿔 쓴다.** 변수 이름이 아니라 현상의 말로.',
        { note: '연습: Jang 외(2025)의 답 한 문단', kind: 'src', t: '논문의 초록이 쓴 답이에요.\n\n*"Results show that **phrase-initial vowels exhibit reduced nasality** as part of domain-initial articulatory strengthening, suggesting that denasalization of word-initial nasal consonants extends to the following vowel... **Significant gender differences were found: male speakers consistently adhere to this change throughout the vowel**, exhibiting greater reductions in coarticulatory vowel nasalization in phrase-initial contexts. **In contrast, female speakers retain higher nasality levels** in both phrase-initial and phrase-medial positions."*\n\n숫자와 맞춰 보세요. Boundary 주효과 −4.237(p < .001)이 첫 문장이고, Gender 주효과 −3.403(p < .05)과 Gender × Timepoint 상호작용 2.226(p < .001)이 두세 번째 문장이에요. **상호작용이 "throughout the vowel"과 "in contrast"라는 말로 번역된 것**을 보세요.' },
        '**③ broad하게 해석한다는 것**',
        { table: { head: ['좁은 해석 (계수만)', '넓은 해석 (연구가 말하는 것)'], rows: [
          ['"Boundary 계수가 −4.237로 유의하다"', '"구 첫머리에서 모음의 비음성이 줄어든다 — 비음 자음의 비음성 약화가 뒤따르는 모음까지 번지고 있다"'],
          ['"Gender × Timepoint가 유의하다"', '"남성은 모음 전 구간에서 이 변화를 따르지만, 여성은 비음성을 유지한다 — 변화의 진행 속도가 성별에 따라 다르다"'],
          ['"상호작용이 유의하지 않다"', '"효과가 집단마다 다르다는 근거는 없었다 (없다는 증명은 아니다)"'],
          ['"p = .0681"', '"차이가 있을 가능성은 보이지만 이 자료로는 확정할 수 없다"'],
        ] } },
        { note: '넓게 말할 때 넘지 말아야 할 선', kind: 'warn', t: '- **인과를 단정하지 않기**: 관찰 자료라면 "~때문에"가 아니라 "~와 함께 나타난다"\n- **표본을 넘지 않기**: 20대 서울말 화자 35명의 결과를 "한국어는"으로 일반화하지 않기\n- **유의하지 않음을 없음으로 바꾸지 않기**\n- **효과의 크기를 말하기**: "유의하다"만으로는 이 발견이 중요한지 알 수 없다' },
        '**④ 그림에서 답 읽기**',
        { table: { head: ['그림에서 보이는 것', '어떻게 말하나'], rows: [
          ['두 집단의 선이 **평행**하다', '"효과가 두 집단에서 비슷하다" → 상호작용이 유의하지 않을 것'],
          ['선이 **벌어지거나 교차**한다', '"효과가 집단에 따라 다르다" → 상호작용을 확인'],
          ['오차막대가 **많이 겹친다**', '"두 조건을 구별할 근거가 약하다"'],
          ['한 조건만 다른 쪽과 떨어져 있다', '그 조건이 기준일 때의 계수를 찾아본다'],
          ['패널마다 패턴이 다르다', '그 패널 변수와의 상호작용 (흔히 3원)'],
        ] } },
      ],
      quiz: [
        { type: 'order', q: '결과에서 답을 읽는 순서로 놓으세요.', lines: [
          '상호작용 항의 p값부터 본다',
          '유의한 행의 부호와 크기를 단위를 붙여 읽는다',
          '그림에서 방향이 맞는지 확인한다',
          '변수 이름이 아니라 현상의 말로 바꿔 쓴다',
        ], why: '상호작용 → 숫자 → 그림 → 말. 주효과부터 읽으면 조건부 효과를 뭉개게 돼요.' },
        { type: 'mcq', q: '`y ~ A * B` 모형에서 "이 연구의 핵심 질문"으로 가장 유력한 것은?', opts: [
          { t: 'A의 효과가 B에 따라 달라지는가 (상호작용)', ok: true, why: '상호작용 항을 일부러 넣었다는 것은 그 질문을 묻겠다는 뜻이에요.' },
          { t: 'A의 효과가 있는가', why: '그것만이라면 `y ~ A`로 충분했을 거예요.' },
          { t: 'y의 평균이 얼마인가', why: '그건 모형 없이도 알 수 있어요.' },
        ] },
        { type: 'mcq', q: '20대 서울말 화자 35명을 분석한 연구의 결론으로 **지나친** 것은?', opts: [
          { t: '"한국어 화자는 구 첫머리에서 비음성을 줄인다"', ok: true, why: '표본을 넘어선 일반화예요. "20대 서울말 화자에게서"가 필요해요.' },
          { t: '"서울말 20대 화자에게서 구 첫머리 비음성 감소가 관찰되었다"', why: '표본 범위 안의 서술이에요.' },
          { t: '"이 결과는 비음성 약화가 진행 중인 변화일 가능성을 시사한다"', why: '"시사한다"로 적절히 한정했어요.' },
        ] },
        { type: 'mcq', q: '"main effect of group(distinct) (p = .0681)"을 어떻게 쓰는 것이 가장 정확한가?', opts: [
          { t: '"차이가 있을 가능성은 보이지만 이 자료로는 확정할 수 없다" (신뢰구간을 함께 제시)', ok: true, why: '논문도 "the difference was marginal"이라고 썼어요.' },
          { t: '"두 집단에 차이가 없다"', why: '유의하지 않음은 없음의 증명이 아니에요.' },
          { t: '"유의한 경향을 보였다"', why: '".05보다 크지만 유의하다"는 식의 표현은 피하는 것이 좋아요.' },
        ] },
        { type: 'mcq', q: '그림에서 두 집단의 선이 거의 평행했다. 결과표에서 확인할 것은?', opts: [
          { t: '상호작용 항의 p값이 크게 나왔는지', ok: true, why: '평행 = 효과가 집단에 따라 다르지 않다.' },
          { t: '절편이 큰지', why: '절편은 높이이지 기울기가 아니에요.' },
          { t: 'R²가 높은지', why: '설명력과 평행 여부는 다른 이야기예요.' },
        ] },
        { type: 'tf', q: '방법 절의 모형 공식만 보아도 그 연구가 무엇을 묻는지 상당 부분 알 수 있다.', ans: true, why: '어떤 변수를 넣었는지, 무엇을 `*`로 묶었는지, 누구를 그룹으로 두었는지가 곧 질문이에요.' },
      ],
    },
  ],
});

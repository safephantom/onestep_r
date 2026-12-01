/* 단원 rev: wk7–8 종합 — 회귀 표 해석 정리와 연습 */
(function () {

RS.units.push({
  id: 'rev',
  title: '종합: 회귀 표 해석 (중간고사 대비)',
  short: '핵심 개념 다섯(기준 조건·p값·계수와 p·상호작용·주효과), Intercept 총정리, summary() 한 장 요약, 보고 문장, wk7–8 모델을 섞은 해석 문제',
  desc: 'wk7–8 회귀 단원 세 개에서 본 모델 9개를 한자리에 모아 "이 숫자는 무엇의 값인가"를 정리하고, 섞어서 풀어 봐요.',
  lessons: [
    {
      id: 'rev-concepts',
      title: '핵심 개념 다섯: 기준 조건 · p값 · 계수와 p · 상호작용 계수 · 주효과와 함께 읽기',
      src: 'wk7·wk8 모델, wk8 슬라이드, RMLD 7장',
      key: '**Estimate는 "얼마나, 어느 방향", p는 "0과 구별되나".** 모든 행은 **기준 조건**에서 출발한 차이이고, 상호작용이 있는 모델에서 단독 행은 **상대 변수가 기준일 때의 효과**다.',
      body: [
        '표를 읽을 때 헷갈리기 쉬운 다섯 가지를 한 레슨에 모았어요. 숫자는 모두 wk7(`english`)·wk8(`neutralization`)의 실제 출력이에요.',
        '**① 기준 조건 (baseline condition)**',
        { table: { head: ['', '뜻', '예: wk8 `mlr_mod_3`'], rows: [
          ['기준 수준', '범주형 변수마다 R이 정하는 출발점. factor 수준의 **첫 번째**(기본은 알파벳 순), `relevel(변수, "수준")`으로 바꾼다', 'voicing → voiceless (relevel), prosodic_boundary → no (알파벳 순)'],
          ['기준 조건', '**모든** 범주형 변수가 기준 수준이고 숫자 변수는 0인 조건', 'voiceless & 경계 없음'],
          ['Intercept', '기준 조건의 예측값 (범주형만 있으면 그 칸의 평균)', '144.566 ms'],
          ['범주 행', '기준 수준 → 그 수준으로 바꿨을 때의 **차이** (그 수준 − 기준)', '`voicingvoiced` 5.686 = voiced − voiceless'],
        ] } },
        { note: '기준 찾는 요령', kind: 'tip', t: '계수 이름에 **붙은** 수준이 기준이 **아닌** 쪽이에요. `voicingvoiced`가 보이면 기준은 voiceless. wk8 슬라이드의 "baselines: Group = merged, Condition = No Context"(Lee-Kim & Chou 2022)도 같은 말이에요. 이 모델의 Intercept는 merged 집단의 No Context 조건이에요.' },
        '**② p값: 각 행이 묻는 질문**',
        '계수 표의 모든 행은 같은 질문을 해요. "**이 계수의 진짜 값이 0이라면, 이만큼 큰 추정값(|t|)이 우연히 나올 확률은?**" 그 확률이 `Pr(>|t|)`, 곧 p예요.',
        '- p < .05 → 0이라고 보기 어렵다 → **유의하다** (`*`; `**`는 < .01, `***`는 < .001)\n- p ≥ .05 → 0과 **구별하지 못했다**. "효과가 0이다"를 증명한 것이 아니에요\n- t = Estimate ÷ Std. Error. 대략 |t| > 2면 p < .05\n- Intercept 행의 p는 "기준 조건의 값이 0인가?"를 묻는다 → 보통 관심 밖 (모음 길이가 0 ms일 리 없으니까)',
        '**③ 계수(Estimate)와 p는 다른 질문**',
        { table: { head: ['', 'Estimate (계수)', 'p값'], rows: [
          ['묻는 것', '**얼마나**, **어느 방향**으로 다른가', '그 값이 **0과 구별되나** (우연일까)'],
          ['단위', 'y의 단위 (ms, log RT …)', '단위 없음 (0 ~ 1의 확률)'],
          ['읽는 법', '부호 = 방향, 크기 = 효과의 양', '작을수록 "우연은 아니다"에 확신'],
          ['무엇에 달렸나', '데이터 속 실제 차이', '차이의 크기 **와** 흔들림(SE: 데이터 양·흩어짐)'],
        ] } },
        '둘은 따로 움직여요. 수업 출력 세 개를 보세요.',
        '- `voicingvoiced` **+5.686 ms, p = .12** (`mlr_mod_3`): 추정값은 +5.7 ms지만 0과 구별하지 못함 → "경계가 없을 때 voicing 차이는 유의하지 않다"\n- `voicingvoiced` **+9.032 ms, p = .004, R² = 0.011** (`slr_mod_2`): 차이도 작고 설명력도 1%뿐이지만, 우연이라고 보기는 어렵다\n- `WrittenFrequency` **−0.037, p < 2e-16** (young): 숫자가 작아 보이는 건 log 단위라서예요. SE(0.0009)가 훨씬 작아 t = −40 → 매우 유의',
        { note: 'p로 크기를 말하지 않기', kind: 'warn', t: 'p가 더 작다고 효과가 더 큰 게 아니에요. **크기는 Estimate(단위 포함)로, 확실성은 p로** 말해요. 보고할 때는 둘 다 적어요. 예: "경계 앞에서 voiced 앞 모음이 18.7 ms 길었다 (p < .001)."' },
        '**④ 상호작용 계수 (a:b)**',
        '`a:b` 행 = **a의 효과가 b 수준에 따라 달라지는 양** = "차이의 차이". 숫자 × 범주 모델이면 **기울기의 차이**예요.',
        { table: { head: ['wk8 `mlr_mod_3`', 'voiceless (기준)', 'voiced', 'voicing 효과 (voiced − voiceless)'], rows: [
          ['**경계 없음 (no, 기준)**', '144.566', '150.252', '**5.686**'],
          ['**경계 있음 (yes)**', '164.656', '183.314', '**18.658**'],
          ['경계 효과 (yes − no)', '**20.090**', '**33.062**', ''],
        ] } },
        '상호작용 **12.972** = 18.658 − 5.686 (voicing 효과가 경계 앞에서 13.0 ms 더 크다) = 33.062 − 20.090 (경계 효과가 voiced에서 13.0 ms 더 크다). **어느 쪽으로 읽어도 같은 숫자**예요.',
        '- 칸 평균 = Intercept + 그 칸에 해당하는 행들. 상호작용 행은 **두 변수 모두 기준이 아닌 칸**에만 더한다: 183.314 = 144.566 + 20.090 + 5.686 + 12.972\n- 숫자 × 범주 (wk7 `mlr_mod_3`): `WrittenFrequency:AgeSubjectyoung` −0.0002 = young 기울기 − old 기울기. p = .891 → 기울기가 다르다는 근거 없음 (두 직선이 거의 평행)\n- 상호작용 행의 p는 "효과의 크기가 조건마다 **다른가**"를 검정한다. 기준을 바꿔도 |t|와 p는 그대로 (.047)',
        '**⑤ 주효과와 상호작용을 함께 읽기**',
        '상호작용이 있는 모델의 단독 행(`voicingvoiced`, `prosodic_boundaryyes`)을 흔히 "주효과(main effect)"라고 불러요. 하지만 수업 스크립트처럼 기준 수준을 0으로 두는 코딩에서는 **상대 변수가 기준일 때의 효과**예요. 전체 평균 효과가 아니에요. (RMLD 7장은 예측변수를 중심화해야 단독 행을 평균 효과로 읽을 수 있다고 설명해요. 수업 스크립트는 중심화하지 않아요.)',
        { table: { head: ['행', '상호작용 **없는** 모델 `y ~ a + b`', '상호작용 **있는** 모델 `y ~ a * b`'], rows: [
          ['단독 행 a', 'b를 고정했을 때 a의 효과 (모든 b 수준에서 같음)', '**b가 기준일 때** a의 효과'],
          ['단독 행 b', 'a를 고정했을 때 b의 효과', '**a가 기준일 때** b의 효과'],
          ['a:b', '(없음)', 'a의 효과가 b에 따라 달라지는 양'],
        ] } },
        '**해석 순서**',
        '1. **상호작용 행의 p부터** 본다.\n2. **유의하지 않으면** (wk7 빈도 × 나이, p = .891): 효과가 집단마다 다르다는 근거가 없다. 두 직선이 거의 평행하므로 빈도 효과와 나이 차이를 두 집단 공통으로 읽는다. 그 숫자는 상호작용 없는 `mlr_mod_1`로 읽어도 된다 (빈도 −0.037, young − old −0.222, 둘 다 p < 2e-16). R²는 같고(0.6883) 수정 R²는 오히려 내려간다.\n3. **유의하면** (wk8 voicing × 경계, p = .047): "voicing 효과는 경계 조건에 따라 다르다". 이때는 단독 행 하나로 voicing을 요약하지 말고 **조건별로** 말한다. 경계 없음 +5.7 ms (p = .12, 유의하지 않음), 경계 있음 +18.7 ms (p < .001). 각 조건의 p는 `relevel()`로 기준을 바꾼 모델(`mlr_mod_5`)에서 읽는다.\n4. "한쪽은 유의, 한쪽은 유의하지 않음"만으로 "효과가 다르다"고 하지 않는다. 그 주장의 근거는 **상호작용 행의 p**다.',
        { note: '흔한 오답', kind: 'warn', t: '`mlr_mod_3`의 `voicingvoiced` p = .12를 보고 "voicing은 모음 길이에 영향이 없다"고 쓰면 틀려요. **경계가 없을 때**만의 이야기예요. wk7 상호작용 모델의 `WrittenFrequency` p < 2e-16을 "모든 집단에서 유의"라고 쓰는 것도 같은 실수예요. 그 행은 **old의 기울기**에 대한 검정이에요.' },
        { note: '모범 보고 예: wk8 슬라이드 (Offrede et al. 2021)', kind: 'src', t: '"The model showed a significant linear negative effect of BAC on the L1 (p < 0.01), whereas the somewhat positive (linear) effect of BAC on the L2 was not significant (p > 0.69). The difference between the slopes of the two lines was significant (p < 0.03)."\n\n→ 조건별 효과 두 개(L1에서 유의, L2에서 비유의)를 말한 다음, **차이 자체는 상호작용(기울기 차이)의 p로** 확인하는 순서예요.' },
      ],
      quiz: [
        { type: 'mcq', q: '계수 A: Estimate +5.686 ms, p = .12. 계수 B: Estimate +9.032 ms, p = .004. 맞는 것은?', opts: [
          { t: 'A도 추정값은 +5.7 ms지만, 0과 구별할 근거가 부족하다', ok: true, why: 'Estimate는 크기, p는 확실성. 둘은 다른 질문이에요.' },
          { t: 'A는 효과가 0임이 증명되었다', why: 'p ≥ .05는 "0과 구별하지 못했다"이지 "0이다"가 아니에요.' },
          { t: 'B의 p가 훨씬 작으니 B의 효과가 A보다 몇십 배 크다', why: 'p는 크기를 말하지 않아요. 크기는 Estimate(9.0 vs 5.7 ms)로 비교해요.' },
        ] },
        { type: 'mcq', q: '계수 표에 `(Intercept)` 160.241과 `voicingvoiceless` −9.032가 있다. 기준 조건과 voiceless 평균은?', opts: [
          { t: '기준은 voiced (평균 160.241), voiceless 평균은 151.209', ok: true, why: '이름에 붙은 voiceless는 기준이 아닌 쪽. 160.241 − 9.032 = 151.209.' },
          { t: '기준은 voiceless (평균 160.241), voiced 평균은 151.209', why: '계수 이름에 붙은 수준은 기준이 아니에요.' },
          { t: '기준은 voiced, voiceless 평균은 −9.032', why: '범주 행은 평균이 아니라 기준과의 **차이**예요. Intercept에 더해야 해요.' },
        ] },
        { type: 'fill', q: '`mlr_mod_3`에서 경계 효과(yes − no)는 voiceless에서 20.090, voiced에서 33.062다. 상호작용 계수를 경계 효과의 차이로 구하세요.', code: '33.062 - 20.090 = ▢', ans: [['12.972']], why: 'voicing 효과의 차이(18.658 − 5.686)와 같은 숫자예요. 차이의 차이는 어느 방향으로 읽어도 같아요.' },
        { type: 'mcq', q: '`lm(vowel_dur ~ prosodic_boundary * voicing)` (기준 no·voiceless)에서 `prosodic_boundaryyes` = 20.090 (p < .001). 맞는 해석은?', opts: [
          { t: 'voiceless 앞 모음에서, 경계가 있으면 20.1 ms 길다', ok: true, why: '상호작용 모델의 단독 행 = 상대 변수(voicing)가 기준(voiceless)일 때의 효과.' },
          { t: 'voicing과 상관없이 경계가 있으면 20.1 ms 길다', why: 'voiced에서는 20.090 + 12.972 = 33.1 ms예요. 상호작용이 있으면 조건마다 달라요.' },
          { t: '경계 있는 칸의 평균이 20.1 ms다', why: '평균이 아니라 차이예요. voiceless·yes 칸의 평균은 164.656.' },
        ] },
        { type: 'mcq', q: '상호작용이 유의할 때(p = .047), voicing 효과를 보고하는 가장 좋은 방법은?', opts: [
          { t: '경계 조건별로 voicing 효과를 따로 보고하고(5.7 ms, p = .12 / 18.7 ms, p < .001), 그 차이가 유의하다는 것은 상호작용 p로 밝힌다', ok: true, why: '조건별 효과 + 상호작용으로 차이 확인. wk8 슬라이드의 보고 순서와 같아요.' },
          { t: '`voicingvoiced` 행(5.686, p = .12)만 보고 "voicing 효과는 없다"고 쓴다', why: '그 행은 경계가 없을 때만의 효과예요.' },
          { t: '한 조건은 유의하고 다른 조건은 아니므로, 그것만으로 효과가 다르다고 쓴다', why: '"다르다"의 근거는 상호작용 행의 p예요 (RMLD 7.4).' },
        ] },
      ],
    },
    {
      id: 'rev-intercept',
      title: 'Intercept 총정리: 모델마다 무엇의 값인가',
      src: 'wk7·wk8 모델 전체',
      key: '**Intercept = 모든 숫자 예측변수가 0이고, 모든 범주형 예측변수가 기준 수준일 때의 예측값.** 모델이 바뀌면 "0"과 "기준"이 가리키는 대상이 바뀐다.',
      body: [
        { table: { head: ['모델', 'Intercept', '무엇의 예측값인가'], rows: [
          ['`RTlexdec ~ WrittenFrequency` (young)', '6.6256', '빈도 0(= 1번)인 단어'],
          ['`RTlexdec ~ WrittenFrequency2` (빈도 − 3)', '6.5142', '원래 빈도 3인 단어'],
          ['`RTlexdec ~ AgeSubject`', '6.6610', '**old**(기준) 집단의 평균'],
          ['`RTlexdec ~ WrittenFrequency + AgeSubject`', '6.8468', 'old 집단 + 빈도 0인 단어'],
          ['`RTlexdec ~ WrittenFrequency * AgeSubject`', '6.8463', 'old 집단 + 빈도 0 (= old 직선의 절편)'],
          ['`vowel_dur ~ voicing` (기본)', '160.241', '**voiced**(알파벳 순 기준) 평균'],
          ['`vowel_dur ~ voicing` (relevel voiceless)', '151.209', 'voiceless 평균'],
          ['`vowel_dur ~ boundary * voicing` (no, voiceless)', '144.566', 'voiceless + 경계 없음 칸의 평균'],
          ['`vowel_dur ~ boundary * voicing` (yes, voiceless)', '164.656', 'voiceless + 경계 있음 칸의 평균'],
        ] } },
        '**읽는 순서**: ① 숫자 예측변수는 0이 어디인가(중심화했나?) ② 범주형 예측변수의 기준 수준은 무엇인가(계수 이름에 **안 보이는** 수준이 기준) ③ 그 조건에서의 예측값 = Intercept.',
        { note: '기준 수준 찾는 요령', kind: 'tip', t: '계수 이름 `voicingvoiced`가 보이면 기준은 그 반대인 **voiceless**, `AgeSubjectyoung`이 보이면 기준은 **old**. 이름에 붙은 쪽이 "기준이 아닌 쪽"이에요.' },
      ],
      quiz: [
        { type: 'mcq', q: '계수 표에 `(Intercept)`, `prosodic_boundaryno`, `voicingvoiced`, `prosodic_boundaryno:voicingvoiced`가 있다. Intercept는 어느 칸의 평균?', opts: [
          { t: '경계 있음(yes) + voiceless', ok: true, why: '이름에 no와 voiced가 붙어 있으니 기준은 yes와 voiceless.' },
          { t: '경계 없음(no) + voiced', why: '이름에 붙은 쪽은 기준이 아닌 쪽이에요.' },
          { t: '전체 평균', why: '절편은 기준 칸의 값이에요.' },
        ] },
        { type: 'mcq', q: '`lm(RTlexdec ~ WrittenFrequency + AgeSubject)`의 Intercept는?', opts: [
          { t: 'old 집단에서 빈도 0인 단어의 예측 log RT', ok: true, why: '숫자 = 0, 범주 = 기준.' },
          { t: 'old 집단의 평균 log RT', why: '빈도가 들어가 있어서 "빈도 0일 때"가 돼요.' },
          { t: 'young 집단에서 빈도 0인 단어', why: 'young은 기준이 아니에요.' },
        ] },
        { type: 'tf', q: '예측변수에서 상수를 빼서(중심화) 다시 회귀하면 Intercept의 p값도 바뀔 수 있다.', ans: true, why: '절편이 가리키는 지점이 바뀌니 그 값·SE·t·p가 모두 바뀌어요. 기울기의 검정은 그대로.' },
      ],
    },
    {
      id: 'rev-sheet',
      title: 'summary() 한 장 요약과 보고 문장',
      src: 'wk7–8 회귀 단원 정리',
      key: '표를 읽는 순서: **Call(무엇을 예측?) → 기준 수준 → Estimate(방향·크기) → p(유의?) → R²(얼마나 설명?)**.',
      body: [
        { table: { head: ['출력', '뜻', '이렇게 읽는다'], rows: [
          ['Call', '공식과 데이터', '반응변수와 그 **단위**(로그인가?) 확인'],
          ['Residuals', '실제 − 예측의 분포', 'Median ≈ 0, 1Q·3Q가 대칭이면 양호'],
          ['Estimate (Intercept)', '숫자 = 0, 범주 = 기준일 때의 예측값', '[[rev-intercept|Intercept 총정리]]'],
          ['Estimate (기울기 / 범주 행)', 'x가 1 늘 때(또는 기준 → 그 수준일 때) y의 변화', '부호 = 방향, 크기 = 효과 (단위 붙여서)'],
          ['Estimate (상호작용 a:b)', 'a의 효과가 b 수준에 따라 달라지는 양', '"차이의 차이" / 기울기의 차이'],
          ['Std. Error', '추정값의 흔들림', '작을수록 정밀'],
          ['t value', 'Estimate ÷ SE', '|t| > 약 2면 대략 p < .05'],
          ['Pr(>|t|)', '진짜 값이 0이라면 이런 t가 나올 확률', '< .05 → 유의 (`*`)'],
          ['Residual standard error', '예측이 보통 빗나가는 정도 (y 단위)', '같은 y끼리 비교'],
          ['Multiple R²', '설명된 변동의 비율', '0.41 = 41% 설명'],
          ['Adjusted R²', '예측변수 개수 벌점', '쓸모없는 항을 넣으면 내려감'],
          ['F-statistic, p', '예측변수 없는 모델보다 나은가', '예측변수 하나면 F = t²'],
          ['confint()', '계수의 95% 신뢰구간', '0을 포함하지 않으면 p < .05'],
        ] } },
        { note: '보고 문장 틀', kind: 'src', t: '"[예측변수]가 [반응변수]에 유의한 [방향] 효과를 보였다 (β = [Estimate], SE = [SE], t = [t], p [< .001 / = .004])."\n\n- wk7: 단어 빈도가 높을수록 반응시간이 유의하게 짧았다 (β = −0.037, SE = 0.0009, t = −40.15, p < .001). 모델은 반응시간 변동의 41%를 설명했다 (R² = .41).\n- wk8: voicing과 운율 경계의 상호작용이 유의했다 (β = 12.97, SE = 6.53, t = 1.99, p = .047). 경계 앞에서는 voiced 앞 모음이 18.7 ms 길었지만(p < .001), 경계가 없을 때는 차이가 5.7 ms로 유의하지 않았다(p = .12).' },
      ],
      quiz: [
        { type: 'order', q: '처음 보는 회귀 표를 읽는 순서로 놓으세요.', lines: [
          'Call에서 반응변수와 단위 확인',
          '범주형 예측변수의 기준 수준 확인',
          'Estimate의 부호와 크기 읽기',
          'Pr(>|t|)로 유의성 확인',
          'R²로 모델 전체 설명력 확인',
        ], why: '무엇을, 어디를 기준으로 → 얼마나 → 확실한가 → 전체적으로 얼마나.' },
        { type: 'mcq', q: '보고 문장 "β = −0.037, SE = 0.0009, t = −40.15"에서 t를 검산하면?', opts: [
          { t: '−0.037 ÷ 0.0009 ≈ −41 (반올림 차이로 −40.15와 비슷)', ok: true, why: 't = Estimate ÷ SE.' },
          { t: '−0.037 × 0.0009', why: '곱이 아니라 나눗셈이에요.' },
          { t: '0.0009 ÷ −0.037', why: '분자·분모가 바뀌었어요.' },
        ] },
      ],
    },
    {
      id: 'rev-drill',
      title: '해석 연습: wk7–8 모델 섞어 풀기',
      src: 'wk7–8 회귀 단원 모델',
      key: '숫자를 보면 "**어느 조건에서**, **무엇과 무엇의 차이**인가"부터 말해 보기.',
      body: [
        '아래 문제는 앞에서 본 실제 출력의 숫자를 그대로 써요. 헷갈리면 해당 레슨 링크로 돌아가 표를 다시 보세요: [[reg-map|단순 회귀]], [[mlr-mlr|다중 회귀]], [[mlr-interaction|빈도 × 나이]], [[neut-inter|voicing × 경계]], [[neut-relevel2|기준 바꾸기]].',
      ],
      quiz: [
        { type: 'mcq', q: '`mlr_mod_1` (빈도 + 나이): `AgeSubjectyoung` = −0.2217. 올바른 해석은?', opts: [
          { t: '빈도가 같은 단어끼리 비교하면 young이 old보다 log RT가 0.222 짧다', ok: true, why: '다중 회귀 = 다른 변수 고정.' },
          { t: 'young의 평균 log RT가 −0.222다', why: '차이지 평균이 아니에요.' },
          { t: '빈도가 0일 때만 young이 0.222 빠르다', why: '상호작용이 없는 모델이라 모든 빈도에서 같은 차이예요.' },
        ] },
        { type: 'mcq', q: '빈도 × 나이 상호작용 모델에서 `WrittenFrequency` 행이 p < 2e-16이다. 맞는 결론은?', opts: [
          { t: 'old 집단에서 빈도 효과(기울기)가 유의하다', ok: true, why: '상호작용 모델의 단독 행 = 기준 수준(old)에서의 효과.' },
          { t: '빈도 효과는 모든 집단에서 유의하다', why: '이 행만으로는 young의 기울기를 검정하지 않아요.' },
          { t: '빈도와 나이의 상호작용이 유의하다', why: '상호작용은 `WrittenFrequency:AgeSubjectyoung` 행(p = .891).' },
        ] },
        { type: 'fill', q: '`mlr_mod_3` (voicing × 경계, 기준 voiceless·no): voiced + 경계 없음 칸의 평균', code: '144.566 + ▢ = 150.252', ans: [['5.686']], why: 'voicing 행만 더해요. 경계는 기준(no)이라 경계 행·상호작용 행은 0.' },
        { type: 'mcq', q: '상호작용 항을 넣었더니 Multiple R²는 그대로(0.6883)이고 Adjusted R²는 0.6882 → 0.6881로 내려갔다. 이것이 뜻하는 것은?', opts: [
          { t: '상호작용 항이 설명을 거의 보태지 못했다', ok: true, why: 'R²는 항을 넣으면 줄지 않고, 수정 R²는 쓸모없는 항에 벌점을 줘요.' },
          { t: '계산 오류', why: '정상이에요.' },
          { t: '상호작용이 유의하다', why: '유의성은 그 행의 p(.891)로 봐요.' },
        ] },
        { type: 'mcq', q: '`vowel_dur ~ voicing` 모델: p = .004, R² = 0.011. 가장 적절한 요약은?', opts: [
          { t: 'voicing에 따른 모음 길이 차이는 작지만(9 ms) 우연이라 보기 어렵다', ok: true, why: '유의성(p)과 설명력(R²)은 다른 질문.' },
          { t: 'R²가 작으므로 voicing 효과는 없다', why: '효과는 있고 유의해요. 설명하는 비율이 작을 뿐.' },
          { t: 'p가 작으므로 voicing이 모음 길이를 대부분 설명한다', why: '1%만 설명해요.' },
        ] },
        { type: 'mcq', q: 'relevel로 기준 수준을 바꿨을 때 **반드시 그대로인** 것은?', opts: [
          { t: '모델의 예측값, RSE, R², F', ok: true, why: '같은 모델을 다른 기준에서 표현할 뿐.' },
          { t: 'Intercept', why: '기준 칸이 바뀌면 바뀌어요.' },
          { t: '모든 행의 p값', why: '상호작용 모델에선 단독 행의 p가 바뀌어요 (.12 → .0006).' },
        ] },
        { type: 'mcq', q: 'confint() 결과 어떤 계수의 구간이 [−0.0389, −0.0353]이다. 맞는 것은?', opts: [
          { t: '0을 포함하지 않으므로 p < .05이고, 효과는 음(−)의 방향', ok: true, why: '구간 전체가 음수.' },
          { t: '구간이 좁으므로 효과가 작다', why: '좁다는 건 정밀하다는 뜻이에요.' },
          { t: '95% 확률로 p가 이 구간에 있다', why: '구간은 계수의 범위지 p의 범위가 아니에요.' },
        ] },
        { type: 'mcq', q: '`-0.6434^2`의 결과가 −0.414인 이유는?', opts: [
          { t: '`^`가 부호 `-`보다 먼저 계산되어 −(0.6434²)가 되기 때문', ok: true, why: '`(-0.6434)^2`라고 써야 0.414.' },
          { t: '상관계수의 제곱은 음수일 수 있어서', why: '제곱은 음수가 될 수 없어요.' },
          { t: 'R²가 음수라서', why: 'R²는 0 이상이에요.' },
        ] },
        { type: 'tf', q: '두 집단 비교에서 `lm(y ~ 집단)`의 집단 계수 p값은 `t.test(y ~ 집단, var.equal = TRUE)`의 p값과 같다.', ans: true, why: '같은 검정이에요 (t의 부호만 반대일 수 있음).' },
        { type: 'mcq', q: '`plot_model(mlr_mod_3, type = "pred", terms = "voicing")`의 두 점이 표의 어떤 값과 같나? (기준 voiceless·no)', opts: [
          { t: 'Intercept(144.6)와 Intercept + voicingvoiced(150.3)', ok: true, why: '경계는 기준(no)에 고정.' },
          { t: 'voicing별 전체 평균(151.2, 160.2)', why: '전체 평균이 아니라 기준 조건의 예측이에요.' },
          { t: 'Intercept + 경계 행(164.7)과 네 줄 합(183.3)', why: '그건 경계 있음(yes) 조건.' },
        ] },
      ],
    },
  ],
});

RS.goals.push(
  { lesson: 'rev-drill', src: 'wk7–8 종합', title: '회귀 표 해석 연습 10문제' },
);

})();

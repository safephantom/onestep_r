/* 단원 sel: wk14 모형 선택 — 더할까 뺄까, 그리고 하면 안 되는 방법 */
RS.units.push({
  id: 'sel',
  title: '모형 선택: 무엇을 넣고 무엇을 뺄 것인가',
  short: '내포 비교(anova), AIC·BIC, stepwise의 위험, Harrell·Gelman의 권고, 다중공선성(상호작용과 다름), 논문 방법 문단 읽기',
  desc: '`wk14_model selection.pdf`. 여기부터는 R 기술이 아니라 **판단의 문제**예요. "AIC가 낮으니 이 모형"처럼 기계적으로 고르면 안 되는 이유와, 논문이 실제로 어떻게 쓰는지를 봅니다.',
  lessons: [
    {
      id: 'sel-nested',
      title: '내포 모형 비교: `anova()`로 "넣을 값어치가 있나" 묻기',
      src: 'wk14 슬라이드 "Nested model comparison"',
      key: '**한 모형이 다른 모형의 특수한 경우일 때(nested)** `anova(작은모형, 큰모형)`으로 비교한다. 적합도가 좋아지는 만큼 보상하고 모수가 느는 만큼 벌점을 준다. **p < .05면 복잡한 쪽**을 택한다.',
      body: [
        { note: '슬라이드 원문', kind: 'src', t: '*"Likelihood Ratio Test (LRT), specifically F test*\n*• mod1 <- lm(y ~ x1+x2)*\n*• mod2 <- lm(y ~ x1)*  ⟵ **Must be nested**\n*• anova(mod1, mod2)*\n*• Rewards goodness of fit, penalizes extra parameters*\n*• If p < 0.05, keep more complex model."*' },
        '**① "내포(nested)"의 뜻**',
        '큰 모형에서 **항 몇 개를 0으로 묶으면** 작은 모형이 되는 관계예요.',
        { table: { head: ['큰 모형', '작은 모형', '내포인가'], rows: [
          ['`y ~ x1 + x2`', '`y ~ x1`', '**예** (x2 계수를 0으로)'],
          ['`y ~ x1 * x2`', '`y ~ x1 + x2`', '**예** (상호작용을 0으로)'],
          ['`y ~ x + (1+x|p)`', '`y ~ x + (1|p)`', '**예** (기울기 분산을 0으로)'],
          ['`y ~ x1`', '`y ~ x2`', '**아니오** — 서로 다른 변수. AIC/BIC로만 비교'],
          ['`y ~ log(x)`', '`y ~ x`', '**아니오** — 변환이 다름'],
        ] } },
        '**② `lm`에서: F 검정**',
        { code: `# wk12 데이터: Task만 vs Task × 중심화 호감도
anova(f_mod3, f_mod2)`, out: `Analysis of Variance Table

Model 1: COGm ~ Task
Model 2: COGm ~ TalkerLikability_c * Task
  Res.Df       RSS Df Sum of Sq     F    Pr(>F)
1    219 249099813
2    216 221056389  3  28043424 9.134 1.022e-05 ***` },
        '모수를 3개 더 쓴 대가로 잔차제곱합이 2억 4,910만 → 2억 2,106만으로 줄었어요. **F = 9.13, p = 1.0e-05** → 그만한 값어치가 있다 → **복잡한 쪽(상호작용 모형)을 택한다.**',
        '**③ `lmer`에서: χ² 검정 (LRT)**',
        { code: `# wk13: 항목 랜덤효과를 넣는 것이 값어치가 있나?
anova(mod1b, mod2a)`, out: `refitting model(s) with ML (instead of REML)
Data: givenness
Models:
mod1b: acoustics ~ conditionLabel + (1 | participant)
mod2a: acoustics ~ conditionLabel + (1 | participant) + (1 | item)
      npar    AIC    BIC  logLik -2*log(L) Chisq Df Pr(>Chisq)
mod1b    4 899.07 914.86 -445.54    891.07
mod2a    5 890.58 910.31 -440.29    880.58 10.49  1     0.0012 **` },
        { table: { head: ['열', '뜻'], rows: [
          ['`npar`', '추정한 모수의 수 (4 → 5: 항목 분산 하나 추가)'],
          ['`logLik`', '로그 가능도. **클수록**(0에 가까울수록) 잘 맞음'],
          ['`Chisq`', '가능도 차이의 2배 = 2 × (−440.29 − (−445.54)) = 10.49'],
          ['`Df`', '모수가 몇 개 늘었나'],
          ['`Pr(>Chisq)`', '그만큼 늘린 것이 우연으로 설명될 확률'],
        ] } },
        '**p = .0012** → 항목 랜덤효과를 **넣는다.** [[l-two|앞 단원]]에서 "항목 변이가 6%쯤 있다"고 본 것이 통계적으로도 확인된 거예요.',
        '**④ 반대 사례: 넣지 말라고 나오는 경우**',
        { code: `# wk13: halfrhyme의 랜덤 기울기를 넣는 것이 값어치가 있나?
anova(mod1c0, mod1c)`, out: `Models:
mod1c0: rhymeRating ~ relDuration + (1 | participant)
mod1c: rhymeRating ~ relDuration + (1 + relDuration || participant)
       npar    AIC    BIC  logLik -2*log(L)  Chisq Df Pr(>Chisq)
mod1c0    4 2587.7 2606.2 -1289.8    2579.7
mod1c     5 2588.7 2611.8 -1289.3    2578.7 1.0065  1     0.3157` },
        { note: '여기서 판단이 갈린다', kind: 'warn', t: '**p = .32, AIC는 오히려 올라감(2587.7 → 2588.7).** 검정만 보면 "랜덤 기울기를 넣지 말라"예요.\n\n그런데 [[l-slope|앞에서]] 본 것처럼, 랜덤 기울기를 빼면 `relDuration`의 **자유도가 25 → 728로 뛰고 p가 .0018 → .00008로 작아져요.** 그리고 참가자별 그림에서는 기울기가 분명히 달랐죠.\n\n**Barr et al. (2013)의 입장**: 기울기 분산이 "유의하지 않아도" 넣어라. 빼면 고정효과의 1종 오류가 늘어난다. **검정은 랜덤효과 항의 유의성을 묻는 것이지, 고정효과 검정의 타당성을 묻는 게 아니다.**\n\n**Bates et al. (2015)의 입장**: 데이터가 뒷받침하지 않는 항은 빼라.\n\n→ **"anova가 p > .05니까 뺀다"로 기계적으로 처리하면 안 되는 자리**예요 ([[r-maximal|논쟁]]).' },
        { note: 'REML vs ML', kind: 'tip', t: '`anova()`가 자동으로 `refitting with ML`을 해요. **고정효과가 다른** 모형끼리는 REML 적합값을 비교할 수 없거든요 (REML은 고정효과를 제거한 뒤의 가능도를 쓰니까요).\n\n**랜덤효과만 다르다면** REML끼리 비교해도 되지만, lme4는 안전하게 늘 ML로 다시 맞춰요. 그래서 `anova()` 출력의 AIC는 `summary()`의 REML criterion과 숫자가 달라요 — 섞어 보지 마세요.' },
      ],
      quiz: [
        { type: 'mcq', q: '`anova()`로 비교할 수 있는 두 모형의 조건은?', opts: [
          { t: '한 모형이 다른 모형에서 항 몇 개를 0으로 둔 특수한 경우여야 한다 (내포)', ok: true, why: '`y ~ x1`과 `y ~ x2`는 내포가 아니라 비교할 수 없어요.' },
          { t: '같은 개수의 모수를 가져야 한다', why: '모수가 달라야 비교할 의미가 있어요.' },
          { t: '같은 패키지로 적합해야 한다', why: '같은 데이터면 돼요 (물론 lm과 lmer를 직접 비교하지는 않아요).' },
        ] },
        { type: 'mcq', q: '`Chisq = 10.49, Df = 1, p = .0012`를 본 뒤 할 일은?', opts: [
          { t: '모수 하나를 더 쓴 복잡한 모형을 택한다', ok: true, why: 'p < .05 → 복잡한 쪽.' },
          { t: '단순한 모형을 택한다', why: 'p가 작으면 개선이 유의하다는 뜻이에요.' },
          { t: '두 모형 모두 보고한다', why: '선택의 근거를 밝히고 하나를 택해요.' },
        ] },
        { type: 'mcq', q: '`anova(mod1c0, mod1c)`가 p = .32인데도 랜덤 기울기를 남길 수 있는 이유는?', opts: [
          { t: '이 검정은 "기울기 분산이 0인가"를 묻는 것이고, 기울기를 빼면 **고정효과** 검정이 과도하게 낙관적이 되기 때문', ok: true, why: 'df 25 → 728, p .0018 → .00008. Barr et al.의 논거예요.' },
          { t: 'AIC가 낮아져서', why: 'AIC는 오히려 올라갔어요 (2587.7 → 2588.7).' },
          { t: 'p = .32는 유의하다는 뜻이라서', why: '.05보다 크면 유의하지 않아요.' },
        ] },
        { type: 'mcq', q: '`refitting model(s) with ML` 메시지가 뜨는 이유는?', opts: [
          { t: 'REML 적합값은 고정효과가 다른 모형끼리 비교할 수 없어서', ok: true, why: 'lme4가 자동으로 ML로 다시 맞춰 줘요.' },
          { t: '모형이 수렴하지 않아서', why: '수렴 문제가 아니에요.' },
          { t: '랜덤효과가 없어서', why: '랜덤효과가 있어서 생기는 절차예요.' },
        ] },
      ],
    },
    {
      id: 'sel-aic',
      title: '내포가 아닐 때: AIC · BIC (검정이 아니다)',
      src: 'wk14 슬라이드 "Non-nested model comparison"',
      key: '`AIC = 2k − 2log(L)`, `BIC = k·log(n) − 2log(L)`. **적합도와 복잡도의 균형** 점수이고 **낮을수록 좋다**. BIC는 모수에 더 센 벌점을 준다. **p값이 없다** — 검정이 아니라 비교일 뿐이다.',
      body: [
        { note: '슬라이드 원문', kind: 'src', t: '*"Relative likelihood tests instead of LRT*\n*• 모델의 적합도(model fit)와 복잡도(model complexity) 사이의 균형을 평가*\n*• Akaike Information Criterion (**AIC**) = 2k − 2log(L)*  ← Model complexity − Model fit\n*• model likelihood (L: higher is better) and number of predictors (k: lower is better); n is the number of observations*\n*• Bayesian Information Criterion (**BIC**) = k·log(n) − 2log(L)*\n*• **Lower AIC/BIC values are preferred***\n*• **BIC penalizes additional parameters more strongly than AIC does***\n*• **No statistical test for model selection using AIC/BIC**"*' },
        '**① 공식을 말로 풀면**',
        { table: { head: ['', '뜻'], rows: [
          ['`−2 log(L)`', '**못 맞춘 정도**. 잘 맞을수록 작아진다'],
          ['`2k` (AIC) / `k·log(n)` (BIC)', '**벌점**. 모수 k가 많을수록 커진다'],
          ['합이 작다', '**적게 쓰고 잘 맞췄다**'],
        ] } },
        'n > 7이면 `log(n) > 2`이므로 **BIC의 벌점이 AIC보다 세요.** 그래서 BIC는 더 단순한 모형을 고르는 경향이 있어요.',
        { code: `# wk12 모형 세 개 (같은 데이터, 내포 관계이긴 하지만 비교용)
AIC(m_null, f_mod3, f_mod2)
BIC(m_null, f_mod3, f_mod2)`, out: `       df      AIC
m_null  2 3747.656     # COGm ~ 1
f_mod3  4 3730.621     # COGm ~ Task
f_mod2  7 3710.106     # COGm ~ TalkerLikability_c * Task   <- 가장 낮다

       df      BIC
m_null  2 3754.461
f_mod3  4 3744.232
f_mod2  7 3733.925     # BIC로도 가장 낮다` },
        '여기서는 AIC와 BIC가 같은 답을 줘요. **엇갈리면** AIC는 복잡한 쪽, BIC는 단순한 쪽을 가리키는 게 보통이고, 그때는 **연구 목적**으로 정해야 해요 (예측이 목적이면 AIC 쪽, 참 모형 찾기가 목적이면 BIC 쪽이라는 게 흔한 설명).',
        '**② 슬라이드의 예: 세 지표가 다른 답을 줄 때**',
        { code: `AIC(ou_mod_1, ou_mod_2, ou_mod_3)
##          df AIC
## ou_mod_1  3  95
## ou_mod_2  8  93   <- AIC로는 2번
## ou_mod_3 22 104

AICc(ou_mod_1, ou_mod_2, ou_mod_3)
##          df AICc
## ou_mod_1  3   95   <- AICc로는 1번(공동)
## ou_mod_2  8   95
## ou_mod_3 22  125

BIC(ou_mod_1, ou_mod_2, ou_mod_3)
##          df BIC
## ou_mod_1  3 102   <- BIC로는 1번
## ou_mod_2  8 111
## ou_mod_3 22 153`, run: false },
        { note: '**AICc**는 무엇인가', kind: 'tip', t: '슬라이드의 설명: *"AIC에 표본 크기가 작을 때 발생할 수 있는 편향을 보정한 기준"*.\n\n관측 수 n에 비해 모수 k가 많을 때 AIC는 복잡한 모형을 너무 후하게 봐요. AICc는 거기에 보정항을 더해요. 대략 **n/k < 40**이면 AICc를 쓰라는 게 흔한 권고예요.\n\n위 예에서 모수 22개짜리 모형의 점수가 104 → **125**로 뛰는 것을 보세요. 표본이 작으면 AIC가 과적합을 못 막는다는 걸 잘 보여 줘요.' },
        '**③ 가장 중요한 한 줄: "No statistical test"**',
        { note: 'AIC 차이에는 p값이 없다', kind: 'warn', t: 'AIC가 93과 95면 어느 쪽이 "유의하게" 나은 걸까요? **그런 질문에 답할 수 없어요.** AIC는 검정 통계량이 아니라 **순위를 매기는 점수**예요.\n\n슬라이드가 *"Possible rules of thumb? Hilbe 2011 suggests:"*라며 링크를 건 것도 그래서예요 — 엄밀한 기준이 아니라 **경험칙**뿐이에요. 흔히 쓰이는 어림짐작은 "차이가 2 미만이면 사실상 같다, 10 넘으면 분명한 차이"예요.\n\n**그러므로 내포 관계라면 `anova()`(p값이 나오는 쪽)를 쓰는 게 낫고, AIC/BIC는 내포가 아닐 때의 수단이에요.**' },
      ],
      quiz: [
        { type: 'mcq', q: 'AIC가 낮은 모형이 더 좋은 이유를 공식으로 설명하면?', opts: [
          { t: '`2k − 2log(L)`에서 앞은 복잡도 벌점, 뒤는 못 맞춘 정도 — 합이 작다는 건 적게 쓰고 잘 맞췄다는 뜻', ok: true, why: '두 항의 균형이에요.' },
          { t: '가능도가 낮다는 뜻이라서', why: '가능도는 높을수록 좋고, 식에서 음수로 들어가요.' },
          { t: '모수가 적다는 뜻이라서', why: '모수만 적다고 AIC가 낮아지지 않아요.' },
        ] },
        { type: 'mcq', q: 'BIC가 AIC보다 단순한 모형을 고르는 경향이 있는 이유는?', opts: [
          { t: '벌점이 `k·log(n)`이라, n > 7이면 AIC의 `2k`보다 크기 때문', ok: true, why: '관측이 많을수록 BIC의 벌점이 커져요.' },
          { t: '베이지안이라서', why: '이름의 유래일 뿐 직접적 이유는 벌점 크기예요.' },
          { t: '가능도를 다르게 계산해서', why: '가능도 항은 같아요.' },
        ] },
        { type: 'mcq', q: '"No statistical test for model selection using AIC/BIC"의 뜻은?', opts: [
          { t: 'AIC 차이에 p값을 매길 수 없다 — 순위를 매기는 점수일 뿐 검정이 아니다', ok: true, why: '그래서 경험칙(rule of thumb)에 기대게 돼요.' },
          { t: 'AIC는 통계량이 아니다', why: '통계량이긴 하지만 검정 통계량은 아니에요.' },
          { t: 'AIC를 쓰면 안 된다', why: '내포가 아닐 때는 유용해요.' },
        ] },
        { type: 'mcq', q: 'AICc를 쓰는 상황은?', opts: [
          { t: '관측 수에 비해 모수가 많을 때 — AIC가 복잡한 모형을 너무 후하게 보는 것을 보정', ok: true, why: '슬라이드 예에서 모수 22개 모형이 104 → 125로 올라갔어요.' },
          { t: '모형이 내포 관계일 때', why: '그때는 anova()를 써요.' },
          { t: '혼합효과 모형일 때', why: '모형 종류가 아니라 표본/모수 비율의 문제예요.' },
        ] },
      ],
    },
    {
      id: 'sel-advice',
      title: 'Stepwise는 왜 위험한가, 그리고 전문가들의 권고',
      src: 'wk14 슬라이드 "Stepwise model comparison" · Harrell 2011 · Gelman & Hill 2007:69',
      key: '**변수를 자동으로 넣고 빼는 탐색은 같은 데이터로 수십 번 검정하는 일**이라 p값과 신뢰구간이 망가진다. 권고는 한결같다 — **모형을 돌리기 전에 이론으로 정하라.**',
      body: [
        '**① stepwise란**',
        { table: { head: ['방법', '하는 일'], rows: [
          ['**Forward selection** ("stepping up")', '아무 예측변수 없이 시작해 하나씩 **더한다**'],
          ['**Backward selection** ("stepping down")', '다 넣고 시작해 하나씩 **뺀다** — 슬라이드 曰 *"Super common!"*'],
        ] } },
        { note: '슬라이드의 경고', kind: 'src', t: '*"However, stepwise model comparison carries serious risks."* 그리고 Daniel Ezra Johnson의 NWAV 39 발표 **"Why stepwise isn\'t so wise"**를 링크해 뒀어요 (사회언어학에서 Rbrul/Varbrul의 stepwise가 표준처럼 쓰여 온 역사가 있어서, 그 분야를 향한 발표예요).' },
        '**② 무엇이 망가지나**',
        { table: { head: ['문제', '왜'], rows: [
          ['**p값이 의미를 잃는다**', '변수 10개를 넣고 빼며 수십 번 검정한 뒤 최종 모형의 p를 "한 번 검정한 p"처럼 보고하게 된다 ([[e-why|다중비교]])'],
          ['**신뢰구간이 너무 좁아진다**', '"선택했다"는 불확실성이 구간에 반영되지 않는다'],
          ['**표본에 따라 답이 바뀐다**', '상관된 예측변수 중 하나가 간발의 차로 선택되면 다음 표본에서는 다른 쪽이 뽑힌다'],
          ['**이론이 사라진다**', '왜 그 변수가 들어갔는지 설명할 수 없고, 빠진 변수는 "효과가 없다"가 아니라 "선택되지 않았다"일 뿐'],
        ] } },
        '**③ Frank Harrell (2011)의 권고**',
        { note: '슬라이드 원문', kind: 'src', t: '*• **full model fit**: use a prespecified model without simplification; p-values (confidence intervals) more accurate*\n*• **data reduction**: combine collinear variables into one variable*\n*• only remove variables with α > 0.5*\n*• only remove if sign (+/−) is not sensible*\n*• only remove if a coefficient of zero is plausible*\n*• **step-up: forget about it***\n*• step-down: Lawless & Singhal\'s `fastbw()`*' },
        '가장 중요한 첫 줄: **"미리 정한 모형을 단순화하지 말고 그대로 쓰라. 그래야 p값과 신뢰구간이 정확하다."** 그리고 굳이 뺀다면 **α > 0.5** — 흔히 쓰는 .05가 아니라 **0.5**예요. "거의 확실히 쓸모없을 때만 빼라"는 뜻이죠.',
        '**④ Gelman & Hill (2007:69)의 전체적 접근**',
        { note: '슬라이드 원문 (요약)', kind: 'src', t: '1. **이론적으로 중요할 법한 입력 변수는 모두 넣어라.**\n2. 꼭 **따로따로** 넣을 필요는 없다 — 여러 입력을 평균하거나 더해 **하나의 "총점"**으로 만들어도 된다.\n3. **효과가 큰 입력들은 상호작용도 고려하라.**\n4. 변수를 뺄지 말지는 **예상한 부호**와 유의성을 함께 보고 정하라:\n   - 유의하지 않고 **부호가 예상대로** → 그냥 둬도 된다\n   - 유의하지 않고 **부호가 예상과 다름** → 빼는 것을 고려\n   - **유의한데 부호가 예상과 다름** → **깊이 생각하라.** 숨은 변수(lurking variable)를 찾아 넣어 보라\n   - 유의하고 부호도 예상대로 → 당연히 남긴다' },
        { table: { head: ['', '부호가 예상대로', '부호가 예상과 다름'], rows: [
          ['**유의함**', '남긴다', '**깊이 생각한다** — 숨은 변수? [[sel-collin|다중공선성]]?'],
          ['**유의하지 않음**', '남겨도 된다', '빼는 것을 고려'],
        ] } },
        { note: '이 표의 핵심은 "예상한 부호"다', kind: 'warn', t: '네 칸 모두 **"무엇을 예상했는가"**를 축으로 쓰고 있어요. 그러려면 **모형을 돌리기 전에 예상을 적어 두어야** 하죠.\n\n슬라이드의 마지막 문장: *"They are predicated on having thought hard about these relationships **before** fitting the model. It\'s always easier to justify a coefficient\'s sign after the fact than to think hard ahead of time about what we expect."*\n\n→ 결과를 보고 나서 이유를 붙이는 건 누구나 할 수 있어요. 그래서 **미리 적어 두는 것**이 전부입니다.\n\n다만 바로 이어지는 문장도 함께 보세요: *"On the other hand, an explanation that is determined after running the model can still be valid. We should be able to adjust our theories in light of new information."* — 사후 설명이 **무가치**하다는 게 아니라, **사전 예측과 구별해서 보고해야** 한다는 뜻이에요.' },
      ],
      quiz: [
        { type: 'mcq', q: 'stepwise selection의 가장 큰 통계적 문제는?', opts: [
          { t: '같은 데이터로 수십 번 검정한 뒤 최종 모형의 p값을 "한 번 검정한 것"처럼 보고하게 된다', ok: true, why: '다중비교 문제가 선택 과정 전체에 숨어 있어요.' },
          { t: '계산이 오래 걸린다', why: '계산 비용이 문제가 아니에요.' },
          { t: '변수를 너무 적게 고른다', why: '많이 고를 수도 적게 고를 수도 있어요. 문제는 추론의 타당성.' },
        ] },
        { type: 'mcq', q: 'Harrell이 "변수를 뺄 때는 α > 0.5일 때만"이라고 한 뜻은?', opts: [
          { t: 'p가 0.5를 넘을 만큼 확실히 쓸모없어 보일 때만 빼라 — 흔히 쓰는 .05 기준으로 가지치기하지 말라', ok: true, why: '.05로 빼면 사실상 stepwise가 돼요.' },
          { t: 'p < 0.5인 변수를 모두 빼라', why: '반대예요.' },
          { t: '유의수준을 0.5로 바꾸라', why: '검정 기준이 아니라 제거 기준이에요.' },
        ] },
        { type: 'mcq', q: 'Gelman & Hill의 표에서 "깊이 생각하라"에 해당하는 칸은?', opts: [
          { t: '유의한데 부호가 예상과 반대인 경우', ok: true, why: '숨은 변수나 다중공선성을 의심해야 해요.' },
          { t: '유의하지 않고 부호도 예상과 반대인 경우', why: '그건 "빼는 것을 고려"예요.' },
          { t: '유의하고 부호도 예상대로인 경우', why: '그냥 남겨요.' },
        ] },
        { type: 'tf', q: '모형을 돌린 뒤에 찾아낸 설명은 언제나 무가치하다.', ans: false, why: '슬라이드가 분명히 밝혀요 — "새 정보에 비추어 이론을 수정할 수 있어야 한다". 다만 **사전 예측과 구별해서** 보고해야 해요.' },
      ],
    },
    {
      id: 'sel-collin',
      title: '다중공선성: 상호작용과 헷갈리지 않기',
      src: 'wk14 슬라이드 "Multicollinearity" · Tomaschek, Hendrix & Baayen 2018',
      key: '**다중공선성 = 예측변수들끼리 너무 상관된 것.** 상호작용(예측변수들이 **y에 함께** 미치는 영향)과는 전혀 다른 이야기다. 신호는 **상관된 변수들에 크고 부호가 반대인 계수**. 진단은 상관행렬 → VIF → 조건수 순.',
      body: [
        '**① 슬라이드가 가장 먼저 못박는 것**',
        { note: '슬라이드 원문', kind: 'src', t: '*"High correlation between independent predictors in regression*\n*Important note about a common point of confusion: **interactions are not the same as multicollinearity!***\n*• Multicollinearity is about a relationship **between predictors***\n*• Interaction terms are about the **joint influence of predictors on a dependent variable***\n*• **No dependent variable information needed** to detect multicollinearity"*' },
        { table: { head: ['', '다중공선성', '상호작용'], rows: [
          ['무엇에 관한 이야기', '예측변수 **x1과 x2 사이**의 관계', 'x1과 x2가 **y에 함께** 미치는 영향'],
          ['y가 필요한가', '**필요 없다** (x들만 보면 안다)', '**필요하다**'],
          ['모형에 쓰는 법', '진단하고 **대처**해야 할 문제', '일부러 넣는 **항** (`x1*x2`)'],
          ['진단 방법', '`cor()`, `vif()`, 조건수', '상호작용 항의 p값'],
        ] } },
        { note: '왜 헷갈리는가', kind: 'tip', t: '`x1 * x2`를 넣으면 **상호작용 항 `x1:x2`는 당연히 x1·x2와 상관돼요** (곱이니까). 그래서 `vif()`를 돌리면 상호작용 항의 VIF가 높게 나오고, 사람들이 "다중공선성이 있다!"고 놀라죠.\n\n하지만 그건 **구조적인 상관**이라 문제가 아니에요. 중심화하면 대부분 사라지기도 해요. `car::vif()`도 상호작용이 있는 모형에 대해 *"there are higher-order terms (interactions) in this model; consider setting type = \'predictor\'"*라고 경고해요.\n\n**진짜 문제는 "서로 다른 두 예측변수가 사실상 같은 것을 재고 있을 때"**예요.' },
        '**② 증상: 무슨 "이상한 일"이 벌어지나**',
        { note: 'Tomaschek, Hendrix & Baayen (2018), 슬라이드 요약', kind: 'src', t: '*"If all predictors are perfectly orthogonal, their effects in a multiple regression will be the same as their effects in a univariate regression. **The whole point of multiple regression is to tease apart partially-correlated predictors.** But when the correlations are too high—i.e., when the predictors are collinear—weird things happen."*\n\n**어떤 이상한 일?**\n- 계수가 **예상 밖이거나 이론적으로 해석 불가능한 값**을 갖는다\n- 모형이 **불안정**해진다 — 데이터 몇 개만 빼도 계수가 크게 달라진다\n- **개별 예측변수는 아무것도 유의하지 않은데, 전체로는 변동을 상당히 설명**한다' },
        { note: '언어학 사례 (슬라이드)', kind: 'src', t: '*"Large effects with **opposite signs** for correlated predictors are a hallmark of collinearity. A linguistics example: if you try to predict auditory lexical decision RTs from **both American English lexical frequency and British English lexical frequency** simultaneously, one will have a large negative effect (expected) and one will have a large positive effect (unexpected!)."*\n\n→ 두 빈도는 거의 같은 것을 재고 있어요 (r ≈ 0.95). 모형은 "둘의 차이"에 억지로 의미를 부여하려다 **한쪽을 +, 한쪽을 −로 크게** 잡아 버려요. **빈도가 높을수록 반응이 느리다**는 말도 안 되는 계수가 나오죠.\n\n**기억할 신호: "상관된 두 변수에 크고 반대 부호의 계수"**' },
        '**③ 진단 세 단계**',
        { table: { head: ['단계', '도구', '기준', '한계'], rows: [
          ['1', '`cor()` + **corrplot** 패키지', '예측변수끼리 상관을 눈으로', '*"High correlations are a problem, but lack of correlations doesn\'t mean everything is ok"* — **두 변수씩만** 보니까'],
          ['2', '**VIF** (`car::vif()`)', '*"Avoid VIF > 5? 10? (Safer to go with 5)"*', '*"VIF still won\'t check for overall collinearity between the predictors **as a whole**"*'],
          ['3', '**조건수 κ** (`languageR::collin.fnc()`)', '예측변수 행렬 **전체**의 공선성', 'Tomaschek et al. 2018 §4.3 참고'],
        ] } },
        { code: `library(car)
vif(f_mod2)   # COGm ~ TalkerLikability_c * Task`, out: `there are higher-order terms (interactions) in this model
consider setting type = 'predictor'; see ?vif

                            GVIF Df GVIF^(1/(2*Df))
TalkerLikability_c      2.803872  1        1.674477
Task                    1.001183  2        1.000296
TalkerLikability_c:Task 2.805593  2        1.294214` },
        '마지막 열(`GVIF^(1/(2·Df))`)이 비교 가능한 값이에요. 모두 2 미만 → **문제 없음**. 상호작용 항의 GVIF가 2.8인 것은 위에서 말한 구조적 상관이고, 경고 메시지도 그래서 뜬 거예요.',
        { note: '논문에서 보는 문장 (슬라이드)', kind: 'src', t: '*"A Variance Inflation Factor (VIF) test was performed on the model, and all VIF scores were below 4, which suggests that there is no multicollinearity in the model."* (Hashimoto 2019:21)\n\n→ 이 한 문장이면 돼요. **기준값과 실제 최댓값**을 적는 것이 요령이에요.' },
        '**④ 대처**',
        { table: { head: ['전략', '내용', '성격'], rows: [
          ['**이론으로 하나 고르기**', '상관된 변수 묶음에서 이론적으로 중요한 하나만 넣는다', '슬라이드가 첫째로 꼽은 상식적 방법'],
          ['**PCA로 합치기**', '"Naïve PCA"로 여러 변수에서 하나의 성분을 뽑는다', 'Gelman & Hill의 "총점 만들기"와 같은 생각'],
          ['**비(ratio) 쓰기**', 'A와 B 대신 A와 A/B를 넣어 상관을 깬다', '*"works sometimes, but needs to be checked"*'],
          ['*(사람 손을 덜 타는 방법)*', 'Random forests, Supervised component GLR, Elastic net', '이 수업 범위 밖 — **이름만 알아 두면 됨**'],
        ] } },
      ],
      quiz: [
        { type: 'mcq', q: '다중공선성과 상호작용의 가장 큰 차이는?', opts: [
          { t: '다중공선성은 예측변수들 **사이**의 관계라 y가 없어도 알 수 있고, 상호작용은 예측변수들이 y에 **함께** 미치는 영향이다', ok: true, why: '슬라이드가 "common point of confusion"으로 짚은 대목이에요.' },
          { t: '다중공선성은 범주형, 상호작용은 연속형에서 생긴다', why: '변수 유형과 무관해요.' },
          { t: '같은 현상을 다르게 부르는 말이다', why: '전혀 다른 이야기예요.' },
        ] },
        { type: 'mcq', q: '다중공선성의 전형적인 신호는?', opts: [
          { t: '서로 상관된 두 예측변수에 크고 **부호가 반대인** 계수가 나오는 것', ok: true, why: '미국/영국 빈도 예가 바로 그것이에요.' },
          { t: 'R²가 낮은 것', why: '다중공선성이 있어도 전체 R²는 높을 수 있어요.' },
          { t: '잔차가 정규분포가 아닌 것', why: '다른 가정 이야기예요.' },
        ] },
        { type: 'mcq', q: '"개별 예측변수는 아무것도 유의하지 않은데 모형 전체의 F는 유의하다"면?', opts: [
          { t: '다중공선성을 의심한다 — 변수들이 서로의 효과를 나눠 가져 각자는 희미해졌을 수 있다', ok: true, why: '슬라이드의 "weird things" 세 번째가 바로 이것이에요.' },
          { t: '데이터가 부족하다는 뜻이다', why: '그럴 수도 있지만, 이 조합은 공선성의 전형적 신호예요.' },
          { t: '모형이 잘못 적합된 것이다', why: '적합은 정상이에요.' },
        ] },
        { type: 'mcq', q: 'VIF만으로 부족하다고 슬라이드가 말한 이유는?', opts: [
          { t: '예측변수 **전체로서의** 공선성은 잡지 못하기 때문 — 그래서 조건수 κ를 본다', ok: true, why: '`collin.fnc()` (languageR)가 그 도구예요.' },
          { t: 'VIF는 범주형에 쓸 수 없어서', why: 'GVIF로 다룰 수 있어요.' },
          { t: 'VIF 기준값이 정해져 있지 않아서', why: '기준이 느슨한 건 맞지만, 슬라이드가 든 이유는 "전체"를 못 본다는 것이에요.' },
        ] },
        { type: 'mcq', q: '상관된 예측변수들에 대처하는 방법으로 슬라이드가 **첫째**로 든 것은?', opts: [
          { t: '이론적 지식으로 그중 하나만 모형에 넣기', ok: true, why: '"obvious/common-sense strategies"의 첫 줄이에요.' },
          { t: 'Random forest로 바꾸기', why: '"사람 손을 덜 타는" 대안 쪽이에요.' },
          { t: '표본을 늘리기', why: '언급되지 않았어요 (도움은 되지만 근본 해결이 아니에요).' },
        ] },
      ],
    },
    {
      id: 'sel-paper',
      title: '논문은 이렇게 쓴다: Jang et al. 2025와 Wade 2022의 방법 문단',
      src: 'wk14 슬라이드 (Jang et al. 2025:8, Wade 2022 Language)',
      key: '지금까지 배운 것이 논문에서는 **방법 절의 두 문단**으로 압축된다. **고정효과(와 각각의 코딩 방식)**와 **랜덤효과 구조(와 그것을 정한 절차)**를 적는 것이 규범이다.',
      body: [
        '**① 랜덤효과 구조를 밝히는 문장 — Jang et al. (2025:8)**',
        { note: '원문', kind: 'src', t: '*"Regarding the random effects structure for both models, we implemented **a maximal random effects structure justified by the design** (Barr et al., 2013), which included **by-speaker and by-repetition intercepts and slopes for the fixed effects**, **as long as the models converged**. If a model failed to converge, we **simplified the random slopes by removing those with the least variance**."*' },
        { table: { head: ['문장의 조각', '우리가 배운 것'], rows: [
          ['"maximal ... justified by the design"', '[[r-maximal|Barr et al. 2013]] + "설계가 허락하는 범위"'],
          ['"by-speaker and by-repetition intercepts and slopes"', '`(1 + 고정효과들 | speaker) + (1 + ... | repetition)`'],
          ['"as long as the models converged"', '[[r-singular|수렴/singular 경고]]를 기준으로 삼았다'],
          ['"removing those with the least variance"', '`VarCorr()`를 보고 **분산이 작은 항부터** 가지치기 = 우리가 `mod3b → mod3c`에서 한 일'],
        ] } },
        '**② 고정효과와 코딩을 밝히는 문단 — Wade (2022)**',
        { note: '원문 (Fixed effects)', kind: 'src', t: '*"... a linear mixed-effects regression model was fit to the data using the **lmerTest** (Kuznetsova et al. 2017) package in R, which provides p-values for lmer model fits using **Satterthwaite\'s degrees of freedom method**. Front diagonal (F2 − 2*F1) at the glide (80%) was the dependent variable. All fixed effects available and of interest to the research questions of the study were included, and are listed below."*\n\n*• **Phase**: Categorical predictor ... levels include baseline (reference level), exposure, and post, **treatment coded.***\n*• **Voice**: Categorical ... southern (reference level) and midland, **treatment coded.***\n*• **Baseline**: Continuous ... **z-scored.***\n*• **Dialect**: Categorical ... southern (reference) and non-southern, **sum coded.***\n*• **Duration / Frequency**: Continuous ... **z-scored.***\n*• `Phase * Voice * Dialect`: Three-way interaction. **Note that Dialect is sum coded so that the main effects of Phase (and Voice) refer to both dialect groups.***\n*• `Phase * Voice * Baseline`: ... **Note that because Phase is treatment coded with baseline as the reference level, and Voice is treatment coded with Southern as the reference level, the main effect of Phase is restricted to only the Southern voice condition, and the main effect of Voice is restricted to only the baseline phase.***"*' },
        { note: '마지막 두 줄이 이 수업 전체의 정답이다', kind: 'warn', t: '**"Dialect는 sum coded이므로 Phase와 Voice의 주효과가 두 방언 집단 **모두**를 가리킨다"** ← [[c-sum|sum coding]]과 [[i-slide6|중심화]]에서 배운 그것.\n\n**"Phase는 treatment coded이므로 Phase의 주효과는 Southern voice 조건에만 한정된다"** ← [[c-treat|treatment coding]]과 [[i-slide1|슬라이드 1]]에서 배운 그것.\n\n즉 저자가 **변수마다 코딩을 다르게 고르고, 그 선택이 계수 해석에 무엇을 뜻하는지를 독자에게 직접 설명**하고 있어요. wk11–12의 모든 내용이 이 두 문장을 쓰기 위한 것이었던 셈이에요.' },
        '**③ 실제 모형 코드 (Wade 2022, 슬라이드)**',
        { code: `#### FINAL MODEL #####
fit1 <- lmer(scale(diag) ~
        phase*relevel(voice, "Southern")*scale(baseline.diag) +
        phase*relevel(voice, "Southern")*Dialect +
        scale(freq) +
        scale(duration) +
        (scale(baseline.diag) + scale(duration) | word) +
        (phase + scale(duration) + scale(freq) | participant),
      data = exp1.ay,
      contrasts = list(Dialect = contr.sum),
      control = lmerControl(optimizer = "bobyqa",
                            optCtrl = list(maxfun = 2e5)))`, run: false },
        { table: { head: ['코드 조각', '뜻'], rows: [
          ['`scale(diag)`, `scale(freq)`', '공식 안에서 바로 z점수화 — 따로 열을 만들지 않아도 된다'],
          ['`relevel(voice, "Southern")`', '공식 안에서 기준 수준 지정 ([[c-relevel|relevel]])'],
          ['`contrasts = list(Dialect = contr.sum)`', '**`lmer()`의 인자로** 코딩 지정 — `contrasts(df$x) <-`를 쓰지 않는 또 하나의 방법. `contr.sum`은 R 내장 sum coding'],
          ['`(... | word)`, `(... | participant)`', '두 그룹의 **상관 있는**(`|`) 랜덤 기울기'],
          ['`control = lmerControl(optimizer = "bobyqa", maxfun = 2e5)`', '**수렴을 돕는 설정** — 다른 최적화 알고리즘과 더 많은 반복 허용'],
        ] } },
        { note: '`lmerControl`은 언제 쓰나', kind: 'tip', t: '`Model failed to converge with max|grad| ...` 같은 경고가 뜰 때, 구조를 줄이기 **전에** 먼저 시도해 볼 수 있는 것이에요. 최적화 알고리즘을 `bobyqa`로 바꾸고 반복 횟수를 늘리면 **같은 모형이 그냥 수렴하는 경우**가 꽤 있어요.\n\n순서: ① `lmerControl`로 재시도 → ② 그래도 안 되면 상관 항 제거(`||`) → ③ 그래도 안 되면 분산 작은 기울기 제거. ([[r-maximal|실천 절차]])' },
        '**④ 랜덤효과를 밝히는 문단 — Wade (2022)**',
        { note: '원문', kind: 'src', t: '*"For experiment 1, **random intercepts** are included for subject and item. **No random slopes** are included **due to lack of convergence** for any random-slopes models, which partially motivated the methodological changes in experiment 2 **designed to increase token count and therefore statistical power**.*\n\n*For experiment 2, random intercepts for subject and item are again included. **All fixed predictors and interactions were tested as random slopes where appropriate, and those that significantly improved the model based on likelihood-ratio test significance are included.** This includes by-participant random slopes for Phase, Duration, and Frequency and by-item random slopes for Duration and Baseline."*' },
        { note: '원문의 오기 한 군데', kind: 'warn', t: '슬라이드에 인용된 문장은 마지막을 *"by-item random **intercepts** for Duration and Baseline"*라고 적었지만, **이건 원문의 오기고, 올바른 말은 random slopes예요** (수업에서 바로잡아 준 부분).\n\n모형 코드를 보면 금방 확인돼요. `(scale(baseline.diag) + scale(duration) | word)` — `|` 왼쪽에 `baseline.diag`와 `duration`이 있죠. 이건 **항목(word)마다 그 두 변수의 기울기가 다르다**는 뜻이에요. 절편은 `1`이 생략된 채 따로 들어가 있고요 ([[s-formula|공식 문법]]).\n\n"intercepts for Duration"은 애초에 말이 안 돼요 — **절편은 어떤 변수에 딸린 것이 아니라 그 그룹의 기본 높이 하나**니까요. "X에 대한 절편"이라는 말을 보면 **기울기를 잘못 쓴 것**으로 의심하세요.' },
        { table: { head: ['저자가 한 일', '우리가 배운 것'], rows: [
          ['실험 1: 수렴 실패로 랜덤 기울기 없음', '[[r-singular|singular/수렴 실패]]'],
          ['"그래서 실험 2를 토큰 수를 늘리도록 설계했다"', '**검정력이 모자라면 설계를 고친다** — 통계로 메울 수 없는 것은 데이터로'],
          ['"LRT로 유의하게 개선한 기울기만 포함"', '[[sel-nested|anova() 내포 비교]]'],
          ['최종 구조를 변수 이름까지 적음', '재현 가능성'],
        ] } },
        { note: '시험에 나온다면', kind: 'tip', t: '이런 방법 문단을 주고 **"이 저자는 왜 Dialect를 sum coding 했는가?"**, **"왜 실험 1에는 랜덤 기울기가 없는가?"**, **"\'maximal random effects structure\'란 무엇이고 누가 주장했는가?"**를 묻기 좋아요. 답은 전부 이 단원과 [[ran|랜덤효과 구조]] 단원에 있어요.' },
      ],
      quiz: [
        { type: 'mcq', q: 'Wade (2022)가 `Dialect`만 sum coding 한 이유는?', opts: [
          { t: 'Phase와 Voice의 주효과가 **두 방언 집단 모두**를 가리키게 하려고', ok: true, why: '저자가 직접 밝힌 이유예요. treatment coding이면 "기준 방언에서만"이 돼요.' },
          { t: 'Dialect가 연속 변수라서', why: '범주 변수예요.' },
          { t: 'sum coding이 p값을 작게 만들어서', why: '그런 목적으로 코딩을 고르면 안 돼요.' },
        ] },
        { type: 'mcq', q: 'Wade (2022) 실험 1에 랜덤 기울기가 없는 이유는?', opts: [
          { t: '어떤 랜덤 기울기 모형도 수렴하지 않아서 — 그래서 실험 2를 토큰 수가 늘도록 다시 설계했다', ok: true, why: '통계적 문제를 설계 개선으로 해결한 좋은 예예요.' },
          { t: '랜덤 기울기가 유의하지 않아서', why: '수렴 실패가 이유였어요.' },
          { t: '실험 1이 참가자 간 설계라서', why: '그런 설명은 없어요.' },
        ] },
        { type: 'mcq', q: '`control = lmerControl(optimizer = "bobyqa", optCtrl = list(maxfun = 2e5))`의 목적은?', opts: [
          { t: '최적화 알고리즘과 반복 횟수를 바꿔 **수렴을 돕는 것** — 구조를 줄이기 전에 먼저 시도해 볼 수단', ok: true, why: '같은 모형이 그냥 수렴하는 경우가 꽤 있어요.' },
          { t: '모형을 더 복잡하게 만드는 것', why: '모형 구조는 그대로예요.' },
          { t: 'p값을 계산하는 것', why: '그건 lmerTest의 일이에요.' },
        ] },
        { type: 'mcq', q: 'Jang et al. (2025)이 수렴 실패 시 택한 방법은?', opts: [
          { t: '분산이 가장 작은 랜덤 기울기부터 제거', ok: true, why: '우리가 `VarCorr()`를 보고 한 가지치기와 같아요.' },
          { t: '랜덤효과를 전부 제거', why: '절편은 남겨요.' },
          { t: 'AIC가 가장 낮은 구조 선택', why: '수렴 여부와 분산 크기를 기준으로 삼았어요.' },
        ] },
      ],
    },
  ],
});

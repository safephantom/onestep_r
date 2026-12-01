/* 단원 lmer: wk13 전반 — 왜 lmer인가, 랜덤 절편과 랜덤 기울기 */
RS.units.push({
  id: 'lmer',
  title: '혼합효과 모형 1: 왜 `lm()`으로는 안 되는가',
  short: '오차의 독립성 가정, 랜덤 절편 `(1|participant)`, 참가자별 예측 그림, 랜덤 기울기 `(1 + x || participant)`, 두 개의 그룹 변수',
  desc: '`wk13_lmer_revised.R`의 앞부분. 스크립트 맨 위의 긴 영어 주석이 이 단원의 핵심 논증이에요 — **"언어 자료는 거의 언제나 한 사람에게서 여러 번, 한 항목에 대해 여러 번 잰다. 그러면 회귀의 기본 가정이 깨진다."**',
  lessons: [
    {
      id: 'l-indep',
      title: '오차의 독립성: 스크립트 맨 위 주석이 말하는 것',
      src: 'wk13_lmer_revised.R 10–22행 (주석)',
      key: '회귀는 **각 관측의 오차가 서로 무관하다**고 가정한다. 그런데 언어 실험은 "한 사람에게 여러 문항", "한 문항을 여러 사람에게"를 **일부러** 한다. 같은 사람의 오차끼리는 닮아 있으므로 가정이 깨지고, 그대로 두면 **p값이 너무 쉽게 유의해진다.**',
      body: [
        { note: '스크립트 주석 전문 (번역)', kind: 'src', t: '*"When we fit a regression model of Y as a function of some predictors, it is assumed that the \'errors\' for each observation—how off the model\'s prediction is, after taking predictor values into account—are independent. That is, knowing how off the model is for observation 1 doesn\'t tell us anything about how off it is for observation 10, and so on."*\n\n→ 회귀를 적합할 때는 **각 관측의 오차**(예측이 빗나간 정도)가 **서로 독립**이라고 가정해요. 1번 관측에서 얼마나 빗나갔는지를 알아도 10번 관측이 얼마나 빗나갈지는 전혀 알 수 없어야 한다는 뜻이에요.\n\n*"However, at least for linguistic data, usually the unit over which we want to generalize is not observations; it is some higher-level grouping, such as participants, \'items\', sentences, and so on. We usually take more than one observation per unit level (Baayen, Davidson, & Bates, 2008): Multiple observations per participant (since we\'ve already paid them to do the experiment), multiple observations per item (because designing items is time-consuming) and so on."*\n\n→ 그런데 언어 자료에서 **일반화하고 싶은 단위는 "관측"이 아니라 참가자·항목·문장** 같은 더 높은 단위예요. 그리고 우리는 **한 단위에서 여러 번** 측정해요 — 참가자를 이미 모집해 돈을 줬으니 문항을 여러 개 시키고, 자극 문장 만들기가 힘드니 그 문장을 여러 참가자에게 쓰죠.' },
        '**① 왜 오차가 닮게 되는가**',
        '참가자 540번이 원래 목소리가 높은 사람이라고 해 봐요. 그 사람의 **모든** 관측이 모형 예측보다 위에 있을 거예요. 그럼 "540번의 1번 관측이 위로 빗나갔다"를 알면 "540번의 10번 관측도 위로 빗나갔겠구나"를 짐작할 수 있죠. **그게 바로 독립성이 깨진 상태**예요.',
        { table: { head: ['', '독립성이 지켜지는 상황', '언어 실험의 현실'], rows: [
          ['설계', '참가자 382명이 한 번씩', '**참가자 27명이 14번씩**'],
          ['오차', '서로 무관', '같은 사람 안에서 닮아 있음'],
          ['실질 표본 크기', '382', '382보다 **훨씬 작다** (27에 가까운 쪽)'],
          ['`lm()`의 p값', '적절', '**너무 작게 나온다** (= 너무 쉽게 유의)'],
        ] } },
        { note: '왜 p값이 작아지는가 — 직관', kind: 'tip', t: 'p값은 "자료가 얼마나 많은가"에 민감해요. `lm()`은 382개의 **독립적인** 증거가 있다고 믿지만, 실제로는 27명에게서 나온 것이라 증거가 그만큼 많지 않아요. **없는 증거를 있다고 세는 셈**이라 p가 과하게 작아져요.\n\n극단적인 예: 한 사람에게 같은 질문을 1,000번 물어 보고 "n = 1000"이라고 하면 안 되겠죠. 정도가 약할 뿐 같은 문제예요.' },
        '**② 전통적 해법과 그 한계**',
        { table: { head: ['방법', '하는 일', '한계'], rows: [
          ['참가자별로 먼저 평균 → 그 평균으로 분석', '한 사람당 한 줄로 줄인다 ([[c-setup|wk11에서 그림 그릴 때]] 한 일)', '문항 수준의 정보와 변이를 버린다'],
          ['RM-ANOVA (반복측정 분산분석)', '참가자 모형(F1)과 항목 모형(F2)을 **따로** 돌린다', '**두 번 돌려야 하고**, 검정력이 떨어지며, 연속 예측변수나 불균형 설계를 다루기 어렵다'],
          ['**혼합효과 모형**', '참가자 변이와 항목 변이를 **한 모형 안에서 동시에**', '(수렴 문제 — [[ran|다음 단원]])'],
        ] } },
        { note: 'wk13 스크립트의 같은 이야기', kind: 'src', t: '*"Most experiments have clear by-participant and by-item variability. In RM-ANOVA analyses, this is dealt with by fitting two separate \'by-participant\' and \'by-item\' models, an awkward solution that can lower statistical power. In mixed-effects models, it is possible to account for both kinds of variability simultaneously."*\n\n→ 이것이 1990–2000년대에 언어학이 ANOVA에서 혼합효과 모형으로 넘어온 이유예요. 인용된 Baayen, Davidson & Bates (2008)가 그 전환점의 논문이에요.' },
      ],
      quiz: [
        { type: 'mcq', q: '"오차의 독립성"이 깨졌다는 말의 뜻은?', opts: [
          { t: '한 관측이 얼마나 빗나갔는지를 알면 다른 관측이 얼마나 빗나갈지 짐작할 수 있다', ok: true, why: '같은 사람의 관측끼리 닮아 있을 때 그렇게 돼요.' },
          { t: '예측변수들이 서로 상관되어 있다', why: '그건 다중공선성이에요 ([[sel-collin|wk14]]).' },
          { t: '잔차의 분산이 일정하지 않다', why: '그건 등분산 가정이에요. 다른 가정.' },
        ] },
        { type: 'mcq', q: '반복 측정을 무시하고 `lm()`을 돌리면 생기는 주된 문제는?', opts: [
          { t: '실질 표본 크기를 과대평가해 p값이 너무 작게 나온다 (1종 오류 증가)', ok: true, why: '382개의 독립 증거가 있다고 믿지만 실제로는 27명에게서 나왔어요.' },
          { t: '계수 추정값이 늘 틀려진다', why: '추정값 자체는 크게 어긋나지 않는 경우가 많아요. 문제는 불확실성 평가예요.' },
          { t: 'R²가 음수가 된다', why: 'R²는 음수가 되지 않아요.' },
        ] },
        { type: 'mcq', q: 'RM-ANOVA 대신 혼합효과 모형을 쓰는 이유로 스크립트가 든 것은?', opts: [
          { t: '참가자 변이와 항목 변이를 **한 모형에서 동시에** 다룰 수 있고, 모형을 두 번 돌리는 어색함과 검정력 손실을 피할 수 있다', ok: true, why: '스크립트의 "awkward solution that can lower statistical power" 대목이에요.' },
          { t: '계산이 더 빠르기 때문', why: '오히려 느려요.' },
          { t: 'p값이 더 작게 나오기 때문', why: '보통은 더 보수적이 돼요.' },
        ] },
        { type: 'tf', q: '참가자별로 평균을 내서 분석하면 독립성 문제가 해결되므로 혼합효과 모형이 필요 없다.', ans: false, why: '독립성은 해결되지만 항목 수준의 변이와 문항별 정보를 통째로 버리게 돼요. 그리고 항목 쪽 반복은 여전히 남아요.' },
      ],
    },
    {
      id: 'l-mod1a',
      title: '`givenness` 데이터와 출발점 모형 (`lm`)',
      src: 'wk13 25–45행',
      key: '참가자 27명 × 항목 16개 = 382행. 먼저 **일부러 `lm()`으로** 적합해 둔다 — 다음 단계에서 "무엇이 달라지는지" 비교하기 위한 출발점이다.',
      body: [
        { code: `## loads givennessMcGillLing620.csv from OSF project for Wagner (2012) data
givenness <- read.csv(url("https://osf.io/q9e3a/download"))

str(givenness)`, out: `'data.frame':	382 obs. of  10 variables:
 $ condition     : int  1 1 1 1 1 1 1 1 1 1 ...
 $ item          : int  1 1 1 1 1 1 10 10 10 10 ...
 $ text          : chr  "John hit Mary, and then John was hit by Mary." ...
 $ participant   : int  540 544 549 554 558 561 530 548 553 557 ...
 $ conditionLabel: chr  "Williams" "Williams" "Williams" "Williams" ...
 $ npType        : chr  "full" "full" "full" "full" ...
 $ voice         : chr  "passive" "passive" "passive" "passive" ...
 $ order         : int  2 3 4 2 1 2 11 10 12 10 ...
 $ acoustics     : num  -0.834 0.302 -1.016 -0.648 -0.249 ...
 $ stressshift   : chr  "noshift" "shift" "noshift" "noshift" ...

# 참가자 27명, 항목 16개
# conditionLabel: Contrast 198행, Williams 184행` },
        { table: { head: ['열', '무엇', '이 단원에서의 역할'], rows: [
          ['`acoustics`', '음향 측정값 (정규화된 수치)', '**반응변수**'],
          ['`conditionLabel`', 'Contrast / Williams — 두 가지 담화 조건', '**주 고정효과**'],
          ['`participant`', '참가자 번호 27명', '**랜덤효과 그룹**'],
          ['`item`', '자극 문장 16개', '**또 하나의 랜덤효과 그룹**'],
          ['`npType`, `voice`, `order`', '명사구 유형 / 태 / 제시 순서', '[[r-rescale|뒤에서]] 고정효과로 추가'],
        ] } },
        { note: '왜 이 데이터인가', kind: 'src', t: 'Wagner (2012)의 담화 주어짐(givenness) 실험이에요. "Williams 효과"라 불리는 현상과 대조(contrast) 조건에서 운율이 어떻게 달라지는지를 봐요. 음운론적 내용보다 **설계**가 중요해요: **참가자 27명이 각자 여러 항목을, 항목 16개가 여러 참가자에게** 쓰였다는 것 — 전형적인 교차(crossed) 설계예요.' },
        { code: `givenness <- givenness %>%
  mutate(conditionLabel = as_factor(conditionLabel),
         conditionLabel = fct_relevel(conditionLabel, "Contrast"))

contrasts(givenness$conditionLabel)`, out: '         Williams\nContrast        0\nWilliams        1' },
        '`fct_relevel(conditionLabel, "Contrast")`로 **Contrast를 기준**으로 삼았어요. 그래서 계수 `conditionLabelWilliams`는 "Williams − Contrast"가 돼요 ([[c-treat|treatment coding]]).',
        { code: `mod1a <- lm(acoustics ~ conditionLabel, data = givenness)
summary(mod1a)`, out: `Coefficients:
                       Estimate Std. Error t value Pr(>|t|)
(Intercept)            -0.87510    0.05708 -15.331  < 2e-16 ***
conditionLabelWilliams  0.31774    0.08224   3.863 0.000131 ***

Residual standard error: 0.8032 on 380 degrees of freedom
Multiple R-squared:  0.03779,	Adjusted R-squared:  0.03526
F-statistic: 14.93 on 1 and 380 DF,  p-value: 0.0001315` },
        { note: '스크립트의 지적', kind: 'src', t: '*"Since the data is grouped by participant (and item), this model violates the independent errors assumption of linear regression. Participants might differ in: 1. The mean value of acoustics. 2. The effect of condition."*\n\n→ 참가자가 다를 수 있는 **두 가지**를 미리 말해 두었어요.\n1. **acoustics의 평균값** → 이게 **랜덤 절편**이 다룰 문제\n2. **조건의 효과** → 이게 **랜덤 기울기**가 다룰 문제\n\n다음 두 레슨이 정확히 이 순서로 갑니다.' },
        '`380 degrees of freedom`을 기억해 두세요. 혼합효과 모형에서는 이 숫자가 **42.9, 356.8** 같은 소수로 바뀌어요.',
      ],
      quiz: [
        { type: 'mcq', q: '이 데이터가 혼합효과 모형을 필요로 하는 이유는?', opts: [
          { t: '참가자 27명과 항목 16개가 **교차**되어 있어 한 참가자가 여러 항목을, 한 항목이 여러 참가자에게 쓰였기 때문', ok: true, why: '382행 ÷ 27명 ≈ 14, ÷ 16항목 ≈ 24.' },
          { t: '예측변수가 두 개 이상이라서', why: '예측변수 수와 무관해요.' },
          { t: '결측치가 많아서', why: '결측 문제가 아니에요.' },
        ] },
        { type: 'mcq', q: '`fct_relevel(conditionLabel, "Contrast")`를 하는 이유는?', opts: [
          { t: 'Contrast를 기준 수준으로 삼아 계수를 "Williams − Contrast"로 읽히게 하려고', ok: true, why: '알파벳 순이면 Contrast가 먼저지만, 명시적으로 지정하는 게 안전해요.' },
          { t: 'Williams 조건을 분석에서 빼려고', why: '빼는 게 아니라 기준을 정하는 거예요.' },
          { t: '수준 수를 줄이려고', why: '수준은 그대로 둘이에요.' },
        ] },
        { type: 'mcq', q: '스크립트가 말한 "참가자가 다를 수 있는 두 가지"는 각각 무엇으로 모형에 넣나?', opts: [
          { t: '평균값의 차이 → 랜덤 **절편**, 조건 효과의 차이 → 랜덤 **기울기**', ok: true, why: '절편은 높이, 기울기는 효과의 크기예요.' },
          { t: '둘 다 고정효과로', why: '참가자는 표본이라 고정효과로 넣으면 모수가 폭발해요.' },
          { t: '평균 차이는 랜덤 기울기, 효과 차이는 랜덤 절편', why: '반대예요.' },
        ] },
      ],
    },
    {
      id: 'l-mod1b',
      title: '`(1 | participant)`: 랜덤 절편 넣고 출력 읽기',
      src: 'wk13 48–56행',
      key: '`(1|participant)` = "**사람마다 기본 높이가 다를 수 있다**". 출력에 `Random effects` 블록이 생기고, 고정효과의 SE·df·p가 바뀐다. 여기서는 효과가 **더 분명해졌다**(p 1.3e-4 → 2.7e-5).',
      body: [
        { code: `library(lme4)
library(lmerTest)

mod1b <- lmer(acoustics ~ conditionLabel + (1|participant), data = givenness)
summary(mod1b)`, out: `Linear mixed model fit by REML. t-tests use Satterthwaite's method [lmerModLmerTest]
Formula: acoustics ~ conditionLabel + (1 | participant)
   Data: givenness

REML criterion at convergence: 897.9

Scaled residuals:
    Min      1Q  Median      3Q     Max
-3.0538 -0.7129  0.0083  0.6540  3.3136

Random effects:
 Groups      Name        Variance Std.Dev.
 participant (Intercept) 0.08937  0.299
 Residual                0.55800  0.747
Number of obs: 382, groups:  participant, 27

Fixed effects:
                        Estimate Std. Error        df t value Pr(>|t|)
(Intercept)             -0.87571    0.07837  42.94522  -11.17 2.72e-14 ***
conditionLabelWilliams   0.32626    0.07677 356.75848    4.25 2.73e-05 ***

Correlation of Fixed Effects:
            (Intr)
cndtnLblWll -0.470` },
        '**① 위에서부터 한 줄씩**',
        { table: { head: ['줄', '뜻'], rows: [
          ['`fit by REML`', '추정 방법. 랜덤효과의 분산을 덜 치우치게 추정하는 기본 방식. **모형 비교를 할 때는 ML로 다시 적합**해야 한다 ([[sel-nested|wk14]]에서 `anova()`가 자동으로 해 줌)'],
          ['`t-tests use Satterthwaite\'s method`', 'lmerTest 패키지가 **p값을 붙여 준다**. `lme4`만 쓰면 p값이 아예 안 나온다 (자유도를 정하기 어려워서)'],
          ['`REML criterion at convergence: 897.9`', '적합도 지표. 작을수록 좋지만 **단독으로는 의미 없고 모형끼리 비교할 때만** 쓴다'],
          ['`Scaled residuals`', '표준화 잔차의 분포. −3 ~ 3 안에 대부분 들어오면 양호'],
        ] } },
        '**② `Random effects` 블록 — 이 단원의 새로운 부분**',
        { table: { head: ['Groups', 'Name', 'Variance', 'Std.Dev.', '읽기'], rows: [
          ['participant', '(Intercept)', '0.08937', '**0.299**', '참가자들의 기본 높이가 표준편차 0.30만큼 흩어져 있다'],
          ['Residual', '', '0.55800', '**0.747**', '참가자 차이를 걷어 내고도 남은 흩어짐'],
        ] } },
        '**비율로 보면**: 0.08937 ÷ (0.08937 + 0.55800) = **0.138**. 전체 변이의 약 **14%가 "누가 말했는가"**로 설명돼요. 이 값을 급내상관(ICC)이라고 부르는데, **0이 아니라는 사실 자체가 "랜덤 절편이 필요했다"**는 증거예요.',
        { note: 'Random effects에는 왜 p값이 없나', kind: 'warn', t: '분산은 **0 이상**인 값이라, "0인가?"를 묻는 보통의 t검정을 쓸 수 없어요 (0이 범위의 경계라서). 그래서 lme4는 분산에 p값을 주지 않아요.\n\n랜덤효과 항이 필요한지 보려면 **그 항이 있는 모형과 없는 모형을 `anova()`로 비교**해요 ([[r-corr|상관 항]]과 [[sel-nested|모형 선택]]에서 실제로 해 봅니다).' },
        '**③ 고정효과: `lm`과 무엇이 달라졌나**',
        { table: { head: ['', 'mod1a (`lm`)', 'mod1b (`lmer`)'], rows: [
          ['Estimate (Williams)', '0.31774', '0.32626'],
          ['Std. Error', '0.08224', '**0.07677** (작아짐)'],
          ['df', '380', '**356.76** (조금 줄음)'],
          ['t', '3.863', '**4.25**'],
          ['p', '1.31e-04', '**2.73e-05** (더 작아짐)'],
          ['절편의 df', '380', '**42.95** (크게 줄음)'],
        ] } },
        { note: '왜 여기서는 오히려 p가 작아졌나', kind: 'tip', t: '혼합효과가 **항상** 보수적인 건 아니에요. `conditionLabel`은 **참가자 안에서** 조작된 변수예요(한 사람이 두 조건을 다 함). 그런 변수는 참가자의 기본 높이 차이가 **잡음으로만** 작용하는데, 랜덤 절편이 그 잡음을 걷어 내 주니 **신호가 더 선명해져요** (SE 0.0822 → 0.0768).\n\n반대로 **참가자 간**에만 달라지는 변수(예: 참가자의 모국어, 성별)라면 랜덤 절편을 넣을 때 SE가 **커지고** p가 커져요. 그런 변수는 실질 표본이 "참가자 수"뿐이니까요.\n\n`(Intercept)`의 df가 380 → **42.95**로 급감한 것이 그 신호예요. 절편은 "참가자 전체의 평균 높이"라서 **참가자 수(27)에 가까운** 자유도만 쓸 수 있어요.' },
      ],
      quiz: [
        { type: 'mcq', q: '`participant (Intercept) Std.Dev. = 0.299`의 뜻은?', opts: [
          { t: '참가자들의 기본 높이(절편)가 전체 평균을 중심으로 표준편차 0.30만큼 흩어져 있다', ok: true, why: '개별 참가자 값이 아니라 흩어짐의 크기예요.' },
          { t: '참가자 효과의 p값', why: 'Random effects에는 p값이 없어요.' },
          { t: '참가자 한 명의 절편', why: '그건 `ranef()`로 꺼내 봐요.' },
        ] },
        { type: 'mcq', q: '절편의 자유도가 380 → 42.95로 크게 줄어든 이유는?', opts: [
          { t: '절편은 "참가자 전체의 평균 높이"라서, 실질적으로는 관측 382개가 아니라 참가자 27명이 주는 정보에 가깝기 때문', ok: true, why: '혼합효과 모형이 하는 교정이 바로 이것이에요.' },
          { t: '결측치가 생겨서', why: '관측 수는 382 그대로예요.' },
          { t: 'Satterthwaite 방법의 계산 오류', why: '근사이긴 하지만 오류가 아니라 올바른 교정이에요.' },
        ] },
        { type: 'mcq', q: '`lme4`만 불러 쓰면 p값이 나오지 않는 이유는?', opts: [
          { t: '혼합효과 모형에서 자유도를 정하는 표준적인 방법이 없어서. `lmerTest`가 Satterthwaite 근사를 써서 붙여 준다', ok: true, why: '그래서 스크립트가 두 패키지를 함께 불러요.' },
          { t: 'lme4가 오래된 패키지라서', why: '설계 철학의 문제예요.' },
          { t: 'REML로 적합해서', why: '추정 방법과는 다른 문제예요.' },
        ] },
        { type: 'fill', q: '전체 변이 중 참가자가 설명하는 비율(ICC)을 구하세요.', code: '0.08937 / (0.08937 + 0.55800) = ▢', ans: [['0.138']], why: '약 14%. 0이 아니므로 랜덤 절편이 필요했어요.' },
      ],
    },
    {
      id: 'l-pred',
      title: '참가자별 예측 그림: 랜덤 절편이 실제로 무엇을 한 것인가',
      src: 'wk13 59–92행',
      key: '`expand.grid()`로 "참가자 × 조건"의 모든 조합을 만들고 `predict()`로 예측값을 얻어 그린다. 결과는 **기울기가 모두 같고 높이만 다른 평행선 27개** — 그게 랜덤 절편의 정의 그대로다.',
      body: [
        { code: `## set up a dataframe to predict values for: one row per participant/cond label pair
newdata <- data.frame(expand.grid(conditionLabel = unique(givenness$conditionLabel),
                                  participant = unique(givenness$participant)))

## get the predicted value for each case
newdata$pred <- predict(mod1b, newdata = newdata)

ggplot(aes(x = conditionLabel, y = pred), data = newdata) +
  geom_line(aes(x = conditionLabel, y = pred, group = participant)) +
  xlab("Condition") +
  ylab("Model prediction")`, img: 'wk13_mod1b_pred.png' },
        '**① `expand.grid()`가 하는 일**',
        '두 벡터(조건 2개, 참가자 27명)의 **모든 조합** 54행을 만들어요. "각 참가자가 각 조건에서 어떤 값을 낼 것으로 모형이 보는가"를 묻기 위한 가상의 데이터예요. 실제 데이터에 그 조합이 없어도 모형은 예측할 수 있어요.',
        { note: '`group = participant`가 핵심', kind: 'tip', t: '`geom_line`에 `group`을 주지 않으면 모든 점이 한 선으로 이어져 엉망이 돼요. `group = participant`는 **"참가자별로 선을 따로 그려라"**예요. Ⅰ의 미적 매핑 단원에서 본 그 `group`이에요.' },
        '**② 그림에서 읽어야 할 것**',
        '선 27개가 **모두 같은 각도로 올라가고, 높이만 다릅니다.** 이게 `(1|participant)`의 그림이에요.',
        { table: { head: ['그림의 특징', '모형의 어느 부분'], rows: [
          ['선들이 **평행**하다', '조건 효과 0.326은 **모두에게 같다**고 가정 (고정효과)'],
          ['선들의 **높이가 다르다**', '참가자별 절편 (랜덤효과, SD 0.299)'],
          ['높이가 **고르게 퍼져 있다**', '랜덤 절편이 정규분포에서 나왔다는 가정'],
        ] } },
        '**③ `lm`과 겹쳐 보기 — 스크립트의 두 번째 그림**',
        { code: `mod1a <- lm(acoustics ~ conditionLabel, data = givenness)
newdata$pred.mod1a <- predict(mod1a, newdata = newdata)

ggplot(aes(x = conditionLabel, y = acoustics), data = givenness) +
  geom_jitter(alpha = 0.1) +
  geom_line(aes(x = conditionLabel, y = pred, group = participant), color = 'red', data = newdata) +
  geom_line(aes(x = conditionLabel, y = pred.mod1a, group = participant), lty = 2, data = newdata) +
  xlab("Condition") + ylab("Model prediction") +
  facet_wrap(~participant)`, img: 'wk13_mod1ab_facet.png' },
        { note: '스크립트의 한 줄 요약', kind: 'src', t: '*"Model 1A always makes the same prediction—the black line—which moves vertically for different participants (red lines)."*\n\n→ **검은 점선**(`lm`)은 패널마다 **똑같은 자리**에 있어요. `lm`은 모든 참가자에게 같은 예측을 하니까요. **빨간 실선**(`lmer`)은 패널마다 **위아래로 옮겨 가** 그 사람의 점구름에 맞춰 갑니다.\n\n참가자 패널을 몇 개 훑어 보세요. 점들이 전체적으로 위쪽에 있는 사람은 빨간 선도 위로, 아래쪽인 사람은 빨간 선도 아래로 가 있어요. **그 "위아래 이동량"이 바로 `ranef()`로 꺼낼 수 있는 참가자별 절편**이에요.' },
        { code: `head(ranef(mod1b)$participant, 8)`, out: `    (Intercept)
24   0.08533350
297  0.03682047
432 -0.41183993
524  0.11665962
529 -0.48539510
530 -0.07742456
540  0.24453634
541  0.19339207` },
        '참가자 432번은 전체 평균보다 **0.41 낮고**, 540번은 **0.24 높아요.** 이 27개 값의 표준편차가 바로 `Random effects`의 0.299예요.',
        { note: '왜 "수축(shrinkage)"이 일어나는가', kind: 'tip', t: '참가자별 절편은 "그 사람의 평균 − 전체 평균"과 정확히 같지는 않아요. 모형은 **"이 값들이 평균 0의 정규분포에서 나왔다"**고 가정하므로, 관측이 적거나 극단적인 참가자의 값을 **전체 평균 쪽으로 조금 끌어당겨요**. 이것을 수축(shrinkage) 또는 부분 풀링(partial pooling)이라고 해요.\n\n덕분에 "관측 두 개뿐인 참가자 때문에 모형이 흔들리는" 일이 줄어요. 참가자를 고정효과(더미 26개)로 넣는 것과 구별되는 가장 큰 장점이에요.' },
      ],
      quiz: [
        { type: 'mcq', q: '랜덤 절편 모형의 참가자별 예측선이 모두 평행한 이유는?', opts: [
          { t: '조건의 효과(기울기)는 고정효과 하나로 모두에게 같게 두었기 때문', ok: true, why: '사람마다 기울기도 다르게 하려면 랜덤 기울기가 필요해요.' },
          { t: '참가자 수가 적어서', why: '수와 무관한 구조적 결과예요.' },
          { t: '그림을 그릴 때 group을 줘서', why: 'group은 선을 나눠 그릴 뿐이에요.' },
        ] },
        { type: 'mcq', q: '`facet_wrap(~participant)` 그림에서 검은 점선이 모든 패널에서 같은 자리인 이유는?', opts: [
          { t: '`lm`은 참가자를 모르므로 모두에게 같은 예측을 하기 때문', ok: true, why: '빨간 선(lmer)만 사람마다 위아래로 움직여요.' },
          { t: '점선이 데이터의 평균이라서', why: '모형의 예측이고, 그 모형이 참가자를 구분하지 않아서예요.' },
          { t: '그림이 잘못 그려져서', why: '정확히 의도한 그림이에요.' },
        ] },
        { type: 'mcq', q: '`ranef(mod1b)$participant`의 값이 "그 사람의 평균 − 전체 평균"과 정확히 같지 않은 이유는?', opts: [
          { t: '모형이 그 값들을 정규분포 가정 아래 추정하면서 전체 평균 쪽으로 조금 끌어당기기 때문(수축/부분 풀링)', ok: true, why: '관측이 적은 참가자일수록 더 많이 끌려와요.' },
          { t: '반올림 때문', why: '구조적인 차이예요.' },
          { t: '결측치 때문', why: '결측과 무관해요.' },
        ] },
        { type: 'mcq', q: '`expand.grid(conditionLabel = ..., participant = ...)`을 쓰는 이유는?', opts: [
          { t: '"각 참가자 × 각 조건"의 모든 조합을 만들어 모형의 예측을 그려 보기 위해', ok: true, why: '실제 데이터에 그 조합이 없어도 예측값은 구할 수 있어요.' },
          { t: '데이터를 늘리려고', why: '분석용이 아니라 그림용 가상 데이터예요.' },
          { t: '결측을 채우려고', why: '결측 보간이 아니에요.' },
        ] },
      ],
    },
    {
      id: 'l-slope',
      title: '랜덤 기울기: 효과의 크기가 사람마다 다를 때',
      src: 'wk13 95–130행 (halfrhyme 데이터)',
      key: '`(1 + relDuration || participant)` = "기본 점수도, **relDuration의 효과도** 사람마다 다를 수 있다". 그림에서 사람마다 기울기가 눈에 띄게 다르면 넣어야 한다. 넣으면 고정효과의 SE가 **커지고 df가 급감**한다 — 그게 올바른 보수성이다.',
      body: [
        { code: `## loads halfrhymeMcGillLing620.csv (Harder 2013)
halfrhyme <- read.csv(url("https://osf.io/37uqt/download"))

## need to do this because the relDuration variable is only defined when conditionLabel is 'voice'
## and 'participant' as a factor
halfrhyme <- halfrhyme %>%
  filter(conditionLabel == "voice") %>%
  mutate(participant = as_factor(participant))`, out: '# 원본 1207행 x 19열 -> filter 후 758행, 참가자 31명' },
        { note: '`filter()`가 꼭 필요한 이유 — 주석 그대로', kind: 'src', t: '*"need to do this because the relDuration variable is only defined when conditionLabel is \'voice\'"*\n\n→ `relDuration`은 **voice 조건에서만 값이 있는 변수**예요. 다른 조건 행에는 `NA`가 들어 있어서, 거르지 않으면 모형이 그 행들을 조용히 버리거나 이상한 비교를 하게 돼요. **"이 변수가 정의되는 범위로 데이터를 좁힌다"**는 건 분석 전에 늘 확인해야 하는 종류의 일이에요.\n\n`as_factor(participant)`도 필요해요 — 참가자 번호가 `int`로 읽혀 있어서 그대로 두면 **숫자 변수로 취급**될 수 있거든요 (그룹이 아니라 "참가자 번호가 1 늘면…"이 돼 버려요).' },
        { code: `ggplot(aes(x = relDuration, y = rhymeRating), data = halfrhyme) +
  geom_point(size = 0.1) +
  geom_smooth(method = 'lm', se = F, size = 0.75) +
  facet_wrap(~participant) +
  theme(legend.position = 'none') +
  xlab("relDuration")`, img: 'wk13_halfrhyme_emp.png' },
        '**① 이 그림이 랜덤 기울기의 근거다**',
        '참가자 패널을 훑어 보세요. **어떤 사람은 선이 가파르게 올라가고, 어떤 사람은 거의 평평하고, 어떤 사람은 내려갑니다.** 랜덤 절편만으로는 이걸 표현할 수 없어요 — 절편만 다르면 모든 선이 평행해야 하니까요.',
        { note: '모형을 짜기 전에 그려 보기', kind: 'tip', t: '**"랜덤 기울기가 필요한가?"는 `facet_wrap(~participant)` + `geom_smooth(method="lm")` 그림 한 장으로 거의 답이 나와요.** 선들의 기울기가 눈에 띄게 다르면 넣고, 다 비슷하면 안 넣어도 돼요. 수업 스크립트가 모형보다 **그림을 먼저** 그린 이유예요.' },
        { code: `mod1c <- lmer(rhymeRating ~ relDuration + (1 + relDuration || participant), data = halfrhyme)
summary(mod1c)`, out: `Random effects:
 Groups        Name        Variance Std.Dev.
 participant   (Intercept) 1.267    1.126
 participant.1 relDuration 4.482    2.117
 Residual                  1.552    1.246
Number of obs: 756, groups:  participant, 31

Fixed effects:
            Estimate Std. Error      df t value Pr(>|t|)
(Intercept)   3.3003     0.2125 32.0723  15.533   <2e-16 ***
relDuration   2.7249     0.7816 25.3156   3.486   0.0018 ** ` },
        { note: '758행인데 `Number of obs: 756`인 이유', kind: 'tip', t: '`rhymeRating`이 비어 있는 행이 **두 개** 있어요. `lmer()`는 그 행들을 조용히 빼고 적합해요(기본 `na.action = na.omit`). 그래서 그림을 그릴 때 `Removed 2 rows containing non-finite values` 경고가 뜨는 거예요. **모형 출력의 `Number of obs`가 예상보다 작으면 결측이 있다는 신호**이니, 전처리가 의도대로 됐는지 확인하는 지점으로 써요.' },
        '**② Random effects 블록이 세 줄이 되었다**',
        { table: { head: ['Groups', 'Name', 'Std.Dev.', '읽기'], rows: [
          ['participant', '(Intercept)', '1.126', '사람마다 기본 운(rhyme) 점수가 ±1.13쯤 다르다 (7점 척도에서 꽤 크다)'],
          ['participant.1', 'relDuration', '**2.117**', '**relDuration의 효과(기울기)가 사람마다 ±2.12쯤 다르다**'],
          ['Residual', '', '1.246', '남은 흩어짐'],
        ] } },
        { note: '`participant`와 `participant.1`로 나뉘는 이유', kind: 'tip', t: '`||`(이중 파이프)는 **절편과 기울기를 상관 없는 별개의 항으로** 취급하라는 뜻이에요. 그래서 lme4가 내부적으로 두 개의 그룹 항으로 쪼개고, 출력에 `participant`와 `participant.1`로 찍혀요.\n\n`|`(단일 파이프)를 쓰면 한 덩어리로 묶이고 **`Corr` 열이 추가로 나와요** ([[r-corr|상관 항]]에서 봅니다).' },
        '**③ 고정효과 `relDuration` = 2.72의 뜻**',
        '"**평균적인** 참가자에게서, relDuration이 1 늘면 운 점수가 2.72 올라간다". 사람마다 그 기울기가 표준편차 2.12로 흩어져 있으니, 어떤 참가자는 거의 0이고 어떤 참가자는 5 가까이예요 — 아까 그림 그대로예요.',
        '**④ 랜덤 기울기를 넣을 때 치르는 대가**',
        { code: `mod1c0 <- lmer(rhymeRating ~ relDuration + (1 | participant), data = halfrhyme)
summary(mod1c0)`, out: `Random effects:
 Groups      Name        Variance Std.Dev.
 participant (Intercept) 1.222    1.106
 Residual                1.575    1.255
Number of obs: 756, groups:  participant, 31

Fixed effects:
            Estimate Std. Error       df t value Pr(>|t|)
(Intercept)   3.2918     0.2088  33.0815  15.765  < 2e-16 ***
relDuration   2.6600     0.6703 728.5548   3.968 7.96e-05 ***` },
        { table: { head: ['', 'mod1c0 (절편만)', 'mod1c (절편 + 기울기)'], rows: [
          ['relDuration Estimate', '2.6600', '2.7249'],
          ['Std. Error', '0.6703', '**0.7816** (커짐)'],
          ['**df**', '**728.55**', '**25.32** (급감!)'],
          ['t', '3.968', '3.486'],
          ['p', '7.96e-05', '**0.0018** (커짐)'],
        ] } },
        { note: '자유도 728 → 25가 말해 주는 것', kind: 'warn', t: '절편만 넣은 모형은 "relDuration의 효과는 **모두에게 똑같다**"고 믿기 때문에, 그 효과를 추정할 때 **관측 756개를 전부** 독립적인 증거로 씁니다 (df 728).\n\n랜덤 기울기를 넣으면 "효과가 사람마다 다르다"고 인정하게 되고, 그러면 **"평균 효과"에 대한 증거는 결국 참가자 31명이 각자 보여 준 기울기 31개**뿐이에요 (df 25).\n\n**이것이 Barr et al. (2013)이 "keep it maximal"을 주장한 이유예요.** 랜덤 기울기를 빼면 p가 작게 나오는데, 그 작음은 **없는 증거를 센 결과**예요. 다음 단원 [[r-maximal|최대 구조 논쟁]]에서 이어집니다.' },
      ],
      quiz: [
        { type: 'mcq', q: '`facet_wrap(~participant)` 그림에서 랜덤 기울기가 필요한지 판단하는 기준은?', opts: [
          { t: '참가자별 회귀선의 **기울기**가 눈에 띄게 다른가 (평행하지 않은가)', ok: true, why: '높이만 다르면 랜덤 절편으로 충분해요.' },
          { t: '점이 얼마나 흩어져 있는가', why: '흩어짐은 잔차 이야기예요.' },
          { t: '참가자 수가 많은가', why: '수의 문제가 아니에요.' },
        ] },
        { type: 'mcq', q: '랜덤 기울기를 넣었을 때 `relDuration`의 자유도가 728 → 25로 떨어진 이유는?', opts: [
          { t: '"평균 효과"에 대한 증거가 관측 756개가 아니라 참가자 31명의 기울기라는 것을 모형이 인정했기 때문', ok: true, why: '올바른 교정이에요. 빼면 p가 과하게 작아져요.' },
          { t: '관측치가 줄어서', why: '둘 다 756 관측이에요.' },
          { t: '모형이 수렴하지 못해서', why: '수렴은 잘 했어요.' },
        ] },
        { type: 'mcq', q: '`participant.1 relDuration Std.Dev. = 2.117`의 뜻은?', opts: [
          { t: 'relDuration의 기울기가 참가자마다 표준편차 2.12만큼 다르다 — 평균 기울기 2.72에 견주면 매우 큰 변이', ok: true, why: '어떤 참가자는 0 근처, 어떤 참가자는 5 가까이예요.' },
          { t: '평균 기울기가 2.117이다', why: '평균 기울기는 고정효과 2.7249예요.' },
          { t: 'relDuration 변수의 표준편차', why: '예측변수가 아니라 기울기의 흩어짐이에요.' },
        ] },
        { type: 'mcq', q: '`filter(conditionLabel == "voice")`가 필요한 이유는?', opts: [
          { t: '`relDuration`이 voice 조건에서만 정의되는 변수라서, 다른 조건 행에는 값이 없다', ok: true, why: '스크립트 주석이 직접 밝힌 이유예요.' },
          { t: 'voice 조건이 가장 관측이 많아서', why: '관측 수 때문이 아니에요.' },
          { t: '다른 조건이 실패한 시행이라서', why: '실패가 아니라 변수가 정의되지 않는 조건이에요.' },
        ] },
      ],
    },
    {
      id: 'l-slope-plot',
      title: '그림으로 다시: 평행선 vs 부채꼴',
      src: 'wk13 133–163행',
      key: '같은 데이터·같은 고정효과인데, 랜덤 절편만 넣으면 **평행선 31개**, 랜덤 기울기까지 넣으면 **각도가 제각각인 선 31개**가 그려진다. 모형이 "무엇이 사람마다 다르다고 믿는가"가 그대로 그림이 된다.',
      body: [
        { code: `newdata <- data.frame(
  expand.grid(
    relDuration = seq(min(halfrhyme$relDuration), max(halfrhyme$relDuration), by = 0.01),
    participant = unique(halfrhyme$participant)))

newdata$pred <- predict(mod1c, newdata = newdata)

ggplot(aes(x = relDuration, y = pred), data = newdata) +
  geom_line(aes(x = relDuration, y = pred, group = participant)) +
  xlab("relDuration") + ylab("Predicted rhymeRating")`, img: 'wk13_mod1c_pred.png' },
        '**① `seq(min, max, by = 0.01)`을 쓰는 이유**',
        '숫자 예측변수라서 "조건 2개"처럼 몇 개의 점이 아니라, **x의 범위를 촘촘히 훑는 격자**가 필요해요. 그 위에서 예측값을 구해 이으면 매끈한 직선이 돼요. (직선이라 두 점만 있어도 되지만, 이렇게 하면 곡선 모형에도 그대로 쓸 수 있어요.)',
        '**② 랜덤 절편만 넣은 모형과 비교**',
        { img: 'wk13_mod1c0_pred.png', cap: '`mod1c0` (랜덤 절편만): 선들이 **완전히 평행**하다', t: '기울기는 모두 2.66으로 같고 높이만 다릅니다.' },
        { img: 'wk13_mod1c_pred.png', cap: '`mod1c` (절편 + 기울기): 선들이 **부채꼴로 벌어진다**', t: '어떤 선은 가파르고 어떤 선은 거의 평평해요. 심지어 내려가는 선도 있습니다.' },
        '**③ 예측과 실제 데이터를 겹쳐 보기**',
        { code: `ggplot(aes(x = relDuration, y = pred), data = newdata) +
  geom_line(aes(x = relDuration, y = pred, group = participant), color = 'red') +
  geom_point(aes(x = relDuration, y = rhymeRating), data = halfrhyme, alpha = 0.5, size = 1) +
  geom_smooth(aes(x = relDuration, y = rhymeRating), data = halfrhyme, method = 'lm', color = 'blue', se = F, size = 0.75) +
  ylim(1, 7) + xlab("relDuration") + ylab("Predicted rhymeRating") +
  facet_wrap(~participant)`, img: 'wk13_mod1c_facet.png' },
        { table: { head: ['그림의 선', '무엇', '읽기'], rows: [
          ['**빨강**', '`mod1c`의 그 참가자 예측선', '모형이 그 사람에 대해 내놓는 답 — 전체 경향 쪽으로 **조금 당겨져 있다**'],
          ['**파랑**', '그 참가자의 데이터만으로 그린 `lm` 직선', '그 사람의 점에만 맞춘 선 — 점이 적으면 극단적으로 기울어진다'],
          ['**검은 점**', '실제 평가값', '7점 척도라 가로줄 모양으로 찍힌다'],
        ] } },
        { note: '빨강과 파랑이 어긋나는 곳이 바로 수축이다', kind: 'tip', t: '관측이 적거나 기울기가 극단적인 참가자일수록 **파란 선은 가파른데 빨간 선은 완만해요.** 모형이 "이 사람만 유별나게 가파를 리는 없다"고 보고 전체 쪽으로 당긴 것이죠 ([[l-pred|부분 풀링]]).\n\n반대로 관측이 많고 경향이 뚜렷한 참가자에서는 두 선이 거의 겹쳐요. **"데이터가 많으면 네 말을 듣고, 적으면 전체를 믿는다"**가 혼합효과 모형의 태도예요.' },
        { note: '`ylim(1, 7)`이 지우는 것', kind: 'warn', t: '평가 척도가 1–7이라 그 범위로 잘랐어요. 그러면 **범위 밖의 예측값이 그림에서 빠지고 경고가 떠요** (`Removed 18 rows containing missing values`). 선형 모형은 척도 밖도 예측하니까요. 그림에서는 괜찮지만, "모형이 1–7 밖을 예측한다"는 것 자체는 **순서형(ordinal) 자료에 선형 모형을 쓴 한계**예요 — 이 수업의 범위를 넘지만 알아 둘 만해요.' },
      ],
      quiz: [
        { type: 'mcq', q: '랜덤 절편만 넣은 모형의 예측선이 평행한 반면, 기울기까지 넣으면 부채꼴이 되는 이유는?', opts: [
          { t: '전자는 "효과의 크기는 모두에게 같다"고 가정하고, 후자는 사람마다 다를 수 있게 허용하기 때문', ok: true, why: '모형의 가정이 그대로 그림이 돼요.' },
          { t: '후자가 데이터를 더 많이 쓰기 때문', why: '같은 756 관측이에요.' },
          { t: '예측 격자를 더 촘촘히 만들어서', why: '격자는 두 그림 모두 같아요.' },
        ] },
        { type: 'mcq', q: '빨간 선(모형 예측)이 파란 선(그 참가자만의 lm)보다 완만한 참가자에게서 일어난 일은?', opts: [
          { t: '수축(shrinkage) — 그 사람의 관측이 적거나 극단적이라 모형이 전체 경향 쪽으로 당겼다', ok: true, why: '부분 풀링의 가시적 결과예요.' },
          { t: '모형이 그 참가자를 제외했다', why: '제외하지 않아요.' },
          { t: '계산 오류', why: '설계대로의 동작이에요.' },
        ] },
        { type: 'mcq', q: '예측 격자를 `seq(min, max, by = 0.01)`로 만드는 이유는?', opts: [
          { t: '`relDuration`이 연속 변수라, x 범위를 촘촘히 훑어야 선으로 이을 수 있기 때문', ok: true, why: '범주라면 `unique()`로 충분해요.' },
          { t: '0.01이 측정 단위라서', why: '단위와는 무관한 그림용 간격이에요.' },
          { t: '결측을 메우려고', why: '가상의 x값이에요.' },
        ] },
      ],
    },
    {
      id: 'l-two',
      title: '그룹이 둘: `(1|participant) + (1|item)`',
      src: 'wk13 166–182행 — "Is there more variability among participants or items? Why?"',
      key: '참가자와 항목을 **동시에** 랜덤효과로 넣을 수 있다 — 이것이 RM-ANOVA로는 못 하던 일. 두 분산을 비교하면 "사람 차이가 큰가, 문장 차이가 큰가"를 바로 읽을 수 있다.',
      body: [
        { code: `mod2a <- lmer(acoustics ~ conditionLabel + (1|participant) + (1|item), data = givenness)
summary(mod2a)`, out: `Random effects:
 Groups      Name        Variance Std.Dev.
 participant (Intercept) 0.09266  0.3044
 item        (Intercept) 0.04108  0.2027
 Residual                0.51732  0.7192
Number of obs: 382, groups:  participant, 27; item, 16

Fixed effects:
                        Estimate Std. Error        df t value Pr(>|t|)
(Intercept)             -0.87922    0.09293  38.36187  -9.461 1.41e-11 ***
conditionLabelWilliams   0.33771    0.07406 342.45831   4.560 7.14e-06 ***` },
        '**① 스크립트의 질문 하나: "Is there more variability among participants or items?"**',
        { table: { head: ['', 'Variance', 'Std.Dev.', '전체 중 비율'], rows: [
          ['participant', '0.09266', '0.3044', '**14.2%**'],
          ['item', '0.04108', '0.2027', '**6.3%**'],
          ['Residual', '0.51732', '0.7192', '79.5%'],
        ] } },
        '**참가자 쪽 변이가 항목 쪽의 약 2배**예요 (분산 기준으로는 2.3배). 즉 **"누가 말했는가"가 "어떤 문장이었는가"보다 음향값을 더 많이 좌우한다.**',
        '**② 스크립트의 질문 둘: "This pattern is common in laboratory experiments. Why?"**',
        { note: '답: 항목은 통제하고 만들지만, 사람은 통제할 수 없다', kind: 'src', t: '**① 자극은 의도적으로 균질하게 설계된다.** 연구자가 문장 16개를 만들 때 길이·구조·어휘를 비슷하게 맞춰요. 설계 단계에서 **일부러 차이를 줄인** 셈이죠.\n\n**② 참가자는 고를 수 없다.** 성도 길이, 기본 주파수, 말속도, 방언, 그날의 컨디션 — 연구자가 손댈 수 없는 차이가 잔뜩이에요. 특히 **음향 측정값**은 개인의 신체 차이를 바로 반영하니 사람 간 변이가 클 수밖에 없어요.\n\n**③ 그래서 "정규화"를 한다.** Ⅰ의 중간고사 데이터가 `F1.n`처럼 **z점수로 정규화**되어 있었던 것, HW1에서 참가자별 `scale(rt.raw)`을 했던 것이 모두 이 참가자 간 변이를 줄이려는 작업이었어요. 이 데이터의 `acoustics`도 이미 정규화된 값인데도 여전히 14%가 남아 있는 거예요.' },
        '**③ 항목 랜덤효과를 넣으면 무엇이 달라지나**',
        { table: { head: ['', 'mod1b (participant만)', 'mod2a (+ item)'], rows: [
          ['Williams Estimate', '0.32626', '0.33771'],
          ['Std. Error', '0.07677', '**0.07406** (조금 작아짐)'],
          ['p', '2.73e-05', '**7.14e-06**'],
          ['절편의 df', '42.95', '**38.36** (더 줄음)'],
          ['Residual Var', '0.55800', '**0.51732** (줄음)'],
        ] } },
        '항목 분산 0.041이 잔차에서 **빠져나가** Residual이 0.558 → 0.517로 줄었어요. 잡음이 줄었으니 조건 효과가 더 선명해졌죠 (p가 또 작아짐). 다만 절편의 자유도는 "참가자 27명 **그리고** 항목 16개"에 묶여 더 줄었어요.',
        { note: '"교차(crossed)" 랜덤효과', kind: 'tip', t: '`(1|participant) + (1|item)`처럼 **두 그룹이 서로 포개지지 않고 교차**하는 구조를 교차 랜덤효과라고 해요. 각 참가자가 여러 항목을, 각 항목이 여러 참가자를 만나죠.\n\n반대로 "학교 안의 학급 안의 학생"처럼 **포함 관계**이면 내포(nested) 구조이고 `(1|school/class)`처럼 써요. 언어 실험은 거의 언제나 **교차**예요. lme4는 둘 다 같은 문법으로 자연스럽게 다뤄요 — 이게 RM-ANOVA 시절과 가장 크게 달라진 점이에요.' },
        { note: '모형 비교로 확인해 보면', kind: 'tip', t: '`anova(mod1b, mod2a)`를 돌리면 **χ² = 10.49, df = 1, p = .0012**, AIC가 899.07 → 890.58로 내려가요. **항목 랜덤효과를 넣은 것이 통계적으로 정당했다**는 뜻이에요. 이 방법이 [[sel-nested|wk14 모형 선택]]의 주제예요.' },
      ],
      quiz: [
        { type: 'mcq', q: '참가자 분산(0.093)이 항목 분산(0.041)보다 큰 것이 실험실 연구에서 흔한 이유는?', opts: [
          { t: '자극 항목은 연구자가 균질하게 설계하지만, 참가자의 신체적·개인적 차이는 통제할 수 없기 때문', ok: true, why: '특히 음향 측정값은 성도 길이 등 개인차를 직접 반영해요.' },
          { t: '참가자 수(27)가 항목 수(16)보다 많아서', why: '분산은 개수가 아니라 흩어짐의 크기예요.' },
          { t: '참가자를 먼저 모형에 썼기 때문', why: '순서는 상관없어요.' },
        ] },
        { type: 'mcq', q: '항목 랜덤효과를 넣자 Residual 분산이 0.558 → 0.517로 줄어든 이유는?', opts: [
          { t: '전에는 잔차에 섞여 있던 "항목에 따른 차이"가 별도 항으로 떨어져 나갔기 때문', ok: true, why: '잡음이 줄어 고정효과가 더 선명해져요.' },
          { t: '데이터를 줄였기 때문', why: '382행 그대로예요.' },
          { t: '모형이 과적합되어서', why: '분산 분해가 정상적으로 일어난 거예요.' },
        ] },
        { type: 'mcq', q: '`(1|participant) + (1|item)`이 RM-ANOVA보다 나은 점으로 스크립트가 든 것은?', opts: [
          { t: '참가자 변이와 항목 변이를 한 모형에서 동시에 다룰 수 있어, 모형을 두 번 돌리지 않아도 되고 검정력 손실이 없다', ok: true, why: 'F1/F2 분석의 어색함을 피해요.' },
          { t: '계산이 간단해서', why: '계산은 더 복잡해요.' },
          { t: '항상 p값이 작아져서', why: '작아질 수도 커질 수도 있어요.' },
        ] },
        { type: 'tf', q: '언어 실험의 참가자와 항목은 보통 교차(crossed) 구조이다.', ans: true, why: '각 참가자가 여러 항목을 보고, 각 항목이 여러 참가자에게 쓰여요. 내포(nested)가 아니에요.' },
      ],
    },
  ],
});

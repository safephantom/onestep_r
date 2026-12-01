/* 단원 ran: wk13 후반 — 랜덤효과 구조를 어디까지 넣을 것인가 */
RS.units.push({
  id: 'ran',
  title: '혼합효과 모형 2: 랜덤효과 구조를 어디까지 넣나',
  short: '`rescale()`로 예측변수 맞추기, 최대 구조와 singular fit, VarCorr 보고 가지치기, `||`와 `|`의 상관 항, "keep it maximal" 논쟁',
  desc: '`wk13_lmer_revised.R` 뒷부분 (7.6–7.8). 예측변수가 여럿이 되면 **"어떤 랜덤 기울기를 넣을 것인가"**가 진짜 문제가 돼요. 스크립트가 일부러 **터지는 모형**을 보여 주고, 그 출력을 읽어 가지치기하는 과정을 따라갑니다.',
  lessons: [
    {
      id: 'r-rescale',
      title: '`rescale()`: 예측변수들의 눈금을 맞춰 두기',
      src: 'wk13 185–196행',
      key: '`arm::rescale()`은 **이진 변수는 중심화만**(차이가 1로 유지), **연속 변수는 중심화 후 2×표준편차로 나눈다.** 눈금을 맞춰 두면 계수끼리 크기를 비교할 수 있고, 중심화 덕분에 상호작용 모형의 단독 행이 **평균 효과**로 읽힌다.',
      body: [
        { code: `library(arm)

givenness <- mutate(givenness,
                    conditionLabel.williams = rescale(conditionLabel),
                    npType.pron = rescale(npType),
                    voice.passive = rescale(voice),
                    order.std = rescale(order),
                    stressshift.num = (as.numeric(stressshift) - 1))`, out: `# conditionLabel -> conditionLabel.williams
#   Contrast: -0.4817 (198행)   Williams: 0.5183 (184행)
# npType -> npType.pron
#   full: -0.5079 (188행)       pronoun: 0.4921 (194행)
# order (1~16) -> order.std
#   Min -0.8148, Median -0.0503, Mean 0.0000, Max 0.8233` },
        '**① 이진 변수에 무슨 일이 일어났나**',
        { table: { head: ['', '원래', 'rescale 후', ''], rows: [
          ['Contrast', '(기준, 0)', '**−0.4817**', ''],
          ['Williams', '(1)', '**+0.5183**', ''],
          ['**두 값의 차이**', '1', '**1**', '그대로'],
          ['**가중 평균**', '0.48 (Williams 비율)', '**0**', '중심화됨'],
        ] } },
        '즉 0/1을 **평균이 0이 되도록 평행이동**한 것이에요. 차이가 1로 유지되니 **계수의 크기와 뜻은 그대로**이고, 중심화되었으니 **상호작용 모형에서 단독 행이 "평균 효과"**가 돼요 — [[i-slide6|wk12 슬라이드 6]]에서 Helmert + 중심화로 얻었던 바로 그 성질이에요.',
        { note: '왜 숫자로 바꾸나 — 스크립트의 주석', kind: 'src', t: '*"define numeric versions of factors, for convenience"*\n\n**① 중심화**: 상호작용이 있는 모형에서 단독 행을 평균 효과로 읽을 수 있게 됨\n**② 이름이 짧아짐**: `conditionLabelWilliams` 대신 `conditionLabel.williams` — 어느 수준이 양수인지 이름에 박아 둘 수 있음\n**③ 랜덤 기울기에 넣기 쉬움**: `(1 + conditionLabel.williams | participant)`처럼 쓸 때, 범주형이면 수준마다 항이 생겨 복잡해짐' },
        '**② 연속 변수는 2SD로 나눈다**',
        '`order`(1–16번째 제시 순서)는 중심화한 뒤 **2×표준편차**로 나눠 −0.81 ~ 0.82가 됐어요. 왜 1SD가 아니라 2SD일까요?',
        { note: 'Gelman (2008)의 제안', kind: 'tip', t: '**이진 변수의 두 값은 1만큼 떨어져 있어요.** 연속 변수를 1SD로 나누면(= 보통의 z점수) "1 단위 = 1SD"가 되어, 같은 1 단위라도 이진 변수와 **크기 감각이 달라져요.**\n\n2SD로 나누면 "1 단위 = 2SD"가 되는데, 이게 **50:50으로 나뉜 이진 변수의 변동 폭과 대략 맞아떨어져요.** 그래서 **연속 예측변수의 계수와 이진 예측변수의 계수를 직접 견주어 볼 수 있게** 돼요.\n\n(`scale()`은 1SD, `arm::rescale()`은 2SD — 이름이 비슷하니 헷갈리지 마세요. [[i-slide2|wk12 중심화]]의 표 참고.)' },
        { note: '`stressshift.num`은 여기서 쓰이지 않는다', kind: 'warn', t: '`(as.numeric(stressshift) - 1)`은 문자형 "shift"/"noshift"를 0/1로 바꾸려 한 것인데, 뒤의 모형들에 등장하지 않아요. 준비만 해 두고 쓰지 않은 줄이에요.\n\n참고로 **문자형에 바로 `as.numeric()`을 쓰면 `NA`가 나와요.** factor여야 1, 2로 바뀌죠. 이 데이터는 `read.csv`로 읽었고 R 4.x부터는 `stringsAsFactors = FALSE`가 기본이라 `stressshift`가 문자형이에요. 쓰려 했다면 `as.numeric(as.factor(stressshift)) - 1`이 필요했을 거예요.' },
      ],
      quiz: [
        { type: 'mcq', q: '`rescale()`이 이진 변수에 하는 일은?', opts: [
          { t: '두 값의 차이는 1로 유지한 채 평균이 0이 되도록 옮긴다 (중심화)', ok: true, why: '−0.4817과 +0.5183, 차이는 정확히 1이에요.' },
          { t: '0과 1로 바꾼다', why: '그건 더미 코딩이고, rescale은 그걸 중심화한 거예요.' },
          { t: '표준편차 1이 되게 나눈다', why: '이진 변수는 나누지 않아요.' },
        ] },
        { type: 'mcq', q: '연속 변수를 1SD가 아니라 2SD로 나누는 이유는?', opts: [
          { t: '이진 예측변수의 변동 폭과 크기를 맞춰, 계수끼리 직접 비교할 수 있게 하려고', ok: true, why: 'Gelman (2008)의 제안이에요.' },
          { t: '계산이 간단해져서', why: '계산 편의가 아니에요.' },
          { t: '2SD가 95% 구간이라서', why: '구간 이야기와는 다른 동기예요.' },
        ] },
        { type: 'mcq', q: '중심화된 예측변수를 쓰면 상호작용 모형에서 달라지는 점은?', opts: [
          { t: '단독 행이 "상대 변수가 기준일 때"가 아니라 "평균적인 효과"로 읽힌다', ok: true, why: '[[i-slide6|wk12 슬라이드 6]]에서 확인한 그 성질이에요.' },
          { t: '상호작용 계수가 바뀐다', why: '상호작용은 중심화에 영향받지 않아요.' },
          { t: 'R²가 올라간다', why: '적합 자체는 그대로예요.' },
        ] },
      ],
    },
    {
      id: 'r-mod3a',
      title: '예측변수를 늘린 첫 모형 (`mod3a`): 절편만 랜덤',
      src: 'wk13 199–203행',
      key: '고정효과는 `A*B + C + D`, 랜덤효과는 절편 두 개뿐. 먼저 **가장 단순한 랜덤 구조**로 적합해 고정효과를 읽어 두고, 그다음 구조를 늘려 가며 결과가 얼마나 흔들리는지 본다.',
      body: [
        { code: `mod3a <- lmer(acoustics ~
                conditionLabel.williams * npType.pron + voice.passive + order.std +
                (1|participant) + (1|item), data = givenness)
summary(mod3a)`, out: `Random effects:
 Groups      Name        Variance Std.Dev.
 participant (Intercept) 0.11624  0.3409
 item        (Intercept) 0.03825  0.1956
 Residual                0.34715  0.5892
Number of obs: 382, groups:  participant, 27; item, 16

Fixed effects:
                                     Estimate Std. Error        df t value Pr(>|t|)
(Intercept)                          -0.71517    0.08728  29.38426  -8.194 4.45e-09 ***
conditionLabel.williams               0.32769    0.06074 338.37015   5.395 1.29e-07 ***
npType.pron                           0.77529    0.06072 338.22717  12.768  < 2e-16 ***
voice.passive                         0.05087    0.11572  12.11108   0.440  0.66795
order.std                            -0.12730    0.10819  17.79187  -1.177  0.25483
conditionLabel.williams:npType.pron   0.31916    0.12126 337.32837   2.632  0.00888 ** ` },
        '**① 공식 한 줄 읽기**',
        { table: { head: ['부분', '뜻'], rows: [
          ['`conditionLabel.williams * npType.pron`', '두 주효과 **그리고** 그 상호작용 — 계수 3개'],
          ['`+ voice.passive + order.std`', '상호작용 없이 따로 — 계수 2개'],
          ['`(1|participant) + (1|item)`', '참가자·항목의 기본 높이만 다르게'],
        ] } },
        '`*`와 `+`를 섞어 쓴 이유가 보이시나요? 연구 질문이 "담화 조건의 효과가 명사구 유형에 따라 달라지는가"라서 **그 둘만** 상호작용으로 묶었어요. `voice`와 `order`는 **통제 변수**라서 주효과로만 넣은 거예요. 네 변수를 모두 `*`로 묶으면 계수가 16개가 되고, 해석할 수도 없을 상호작용들이 쏟아져요.',
        { note: '왜 통제 변수를 넣나', kind: 'tip', t: '`order`(몇 번째로 제시되었는가)와 `voice`(능동/수동)는 연구 질문이 아니지만, **그 효과가 있는데 넣지 않으면 잔차로 들어가** 잡음이 커지고 관심 효과가 흐려져요. 그래서 "있을 법한 영향은 넣되 상호작용까지는 만들지 않는" 선택을 한 거예요 — [[sel-advice|Gelman & Hill의 조언]] 1번과 같은 생각이에요.' },
        '**② 고정효과 읽기**',
        { table: { head: ['행', 'Estimate', 'p', '읽기'], rows: [
          ['conditionLabel.williams', '0.328', '1.3e-07', 'Williams 조건에서 acoustics가 0.33 높다 (중심화했으므로 **평균적으로**)'],
          ['npType.pron', '**0.775**', '< 2e-16', '대명사일 때 0.78 높다 — **이 모형에서 가장 큰 효과**'],
          ['voice.passive', '0.051', '.668', '태의 효과는 0과 구별되지 않음'],
          ['order.std', '−0.127', '.255', '제시 순서의 효과도 확인되지 않음'],
          ['**조건 × 명사구 유형**', '**0.319**', '**.00888**', '**조건의 효과가 명사구 유형에 따라 다르다**'],
        ] } },
        '상호작용이 유의하므로, 조건 효과를 단독 행(0.328) 하나로 요약하면 안 돼요. 중심화 덕분에 0.328은 "두 명사구 유형을 평균한 조건 효과"이고, 실제로는 **full 조건에서 0.328 − 0.319/2 = 0.17, pronoun 조건에서 0.328 + 0.319/2 = 0.49**쯤으로 갈려요.',
        { note: '자유도 세 종류를 보세요', kind: 'tip', t: '- `conditionLabel.williams`, `npType.pron`, 상호작용: **df ≈ 338** → 참가자 **안에서** 조작된 변수들. 관측 수준의 정보를 쓸 수 있다\n- `voice.passive`: **df ≈ 12**, `order.std`: **df ≈ 18** → 항목이나 참가자 수준에 가까운 변수들. 쓸 수 있는 정보가 적다\n\n**자유도를 보면 그 효과가 "어느 수준에서" 검정되는지 알 수 있어요.** `voice`의 p = .67은 효과가 없어서라기보다 **검정력이 낮아서**일 수도 있다는 뜻이죠.' },
      ],
      quiz: [
        { type: 'mcq', q: '`conditionLabel.williams * npType.pron + voice.passive + order.std`에서 추정되는 고정효과 계수는 절편 빼고 몇 개?', opts: [
          { t: '5개 (주효과 2 + 상호작용 1 + 통제 2)', ok: true, why: '`*`가 셋을, `+`가 둘을 만들어요.' },
          { t: '4개', why: '상호작용을 빠뜨렸어요.' },
          { t: '16개', why: '네 변수를 모두 `*`로 묶었을 때의 이야기예요.' },
        ] },
        { type: 'mcq', q: '`voice`와 `order`를 상호작용 없이 `+`로만 넣은 이유는?', opts: [
          { t: '연구 질문이 아닌 통제 변수이고, 모두 `*`로 묶으면 해석 불가능한 상호작용이 쏟아지기 때문', ok: true, why: '통제하되 복잡도는 늘리지 않는 선택이에요.' },
          { t: '유의하지 않아서', why: '유의성은 적합한 뒤에야 알 수 있어요.' },
          { t: '연속 변수라서', why: '`voice`는 이진 변수예요.' },
        ] },
        { type: 'mcq', q: '`voice.passive`의 자유도가 12밖에 안 되는 것이 말해 주는 것은?', opts: [
          { t: '그 변수가 항목/참가자 수준에 가까워 실질적인 증거가 적다 — p = .67을 "효과 없음"으로 단정하기 어렵다', ok: true, why: '자유도는 그 효과가 어느 수준에서 검정되는지 알려 줘요.' },
          { t: '데이터에 결측이 12개 있다', why: '결측 수가 아니에요.' },
          { t: '계산 오류', why: 'Satterthwaite 근사의 정상적인 결과예요.' },
        ] },
        { type: 'fill', q: '중심화된 상호작용 모형에서 pronoun 쪽의 조건 효과를 구하세요 (단독 0.328, 상호작용 0.319).', code: '0.328 + 0.319/2 = ▢', ans: [['0.49']], why: '중심화된 이진 변수는 ±0.5이므로 상호작용의 절반씩 갈라져요.' },
      ],
    },
    {
      id: 'r-singular',
      title: '최대 구조를 밀어붙이면 (`mod3b`): singular fit과 VarCorr 가지치기',
      src: 'wk13 206–228행 (삼중따옴표로 붙여 둔 VarCorr 출력)',
      key: '모든 고정효과에 랜덤 기울기를 달면 모형이 **추정할 분산이 너무 많아져** 일부가 0으로 내려앉는다(singular fit). `VarCorr()`를 보고 **0에 가까운 항을 빼는 것**이 수업이 보여 주는 가지치기 방법이다.',
      body: [
        { code: `mod3b <- lmer(acoustics ~ conditionLabel.williams * npType.pron + voice.passive + order.std +
                (1 + conditionLabel.williams*npType.pron + voice.passive || participant)  +
                (1 + conditionLabel.williams*npType.pron + voice.passive || item), data = givenness)
## isSingular(mod3b)
VarCorr(mod3b)`, out: `boundary (singular) fit: see help('isSingular')

 Groups        Name                                Std.Dev.
 participant   (Intercept)                         3.4045e-01
 participant.1 conditionLabel.williams             1.1308e-01
 participant.2 npType.pron                         1.1356e-01
 participant.3 voice.passive                       2.8782e-01
 participant.4 conditionLabel.williams:npType.pron 1.7771e-01
 item          (Intercept)                         1.7861e-05   <- 거의 0 --> 뺀다
 item.1        conditionLabel.williams             0.0000e+00   <- 0
 item.2        npType.pron                         4.5647e-01
 item.3        voice.passive                       4.0232e-01
 item.4        conditionLabel.williams:npType.pron 0.0000e+00   <- 0 --> 뺀다
 Residual                                          5.1728e-01` },
        '**① 이 모형이 요구한 것**',
        '`(1 + A*B + C || participant)`에서 `A*B`가 `A + B + A:B`로 풀리므로, 그룹마다 **절편 1 + 기울기 4 = 항 5개**예요. 그룹이 둘이니 **랜덤 분산 10개 + 잔차 1개**를 382개의 관측에서 추정하라는 요구예요.',
        '**② `boundary (singular) fit` 경고의 뜻**',
        { note: 'singular fit이란', kind: 'warn', t: '**추정된 랜덤효과 분산 중 하나 이상이 0(또는 상관이 ±1)에 "붙어 버린" 상태**예요. 분산은 음수가 될 수 없으니 0이 **경계(boundary)**이고, 모형이 그 경계에 닿았다는 뜻이에요.\n\n이건 에러가 아니라 **경고**예요. 모형은 결과를 내놓지만, "데이터가 뒷받침하지 못하는 구조를 요구했다"는 신호예요. 이대로 보고하면 **p값을 믿기 어렵고**, 같은 데이터에 다시 돌려도 값이 조금씩 달라질 수 있어요.\n\n`isSingular(mod3b)`로 `TRUE`/`FALSE`를 직접 확인할 수 있어요.' },
        '**③ `VarCorr()`로 범인 찾기**',
        { table: { head: ['항', 'Std.Dev.', '판정'], rows: [
          ['participant (절편과 기울기 4개)', '0.11 ~ 0.34', '**다 살아 있다** — 사람마다 효과가 실제로 다르다'],
          ['**item (Intercept)**', '**0.0000179**', '**사실상 0** → 뺀다'],
          ['**item conditionLabel.williams**', '**0**', '**정확히 0** → 뺀다'],
          ['item npType.pron', '**0.456**', '살아 있다 — 항목마다 명사구 유형 효과가 다르다'],
          ['item voice.passive', '**0.402**', '살아 있다'],
          ['**item 상호작용**', '**0**', '**정확히 0** → 뺀다'],
        ] } },
        { note: '항목 절편이 0인데 기울기는 살아 있다?', kind: 'tip', t: '얼핏 이상해 보이지만 말이 돼요. **"문장마다 기본 높이는 거의 같은데, 명사구 유형의 효과는 문장마다 다르다"**는 뜻이에요.\n\n왜 [[l-two|mod2a]]에서는 항목 절편 분산이 0.0411로 멀쩡했을까요? 그 모형에는 `npType`이 **아예 없었어요.** 이제 `npType`의 항목별 기울기를 따로 추정하니, 전에 "항목 절편 차이"로 보이던 것의 상당 부분이 **그쪽으로 옮겨 간** 거예요. 랜덤효과 항들은 서로 변이를 나눠 가집니다.' },
        { note: '다시 돌리면 숫자가 조금 다를 수 있다', kind: 'warn', t: '스크립트에 붙여 둔 VarCorr 출력과 지금 다시 돌린 결과가 **소수점 아래에서 다를 수 있어요** (예: `item (Intercept)`가 1.79e-05 대신 1.60e-04). singular fit은 **최적화가 경계에서 헤매는 상태**라 출발점이나 패키지 버전에 따라 미세하게 달라지거든요.\n\n**"어느 항이 0에 붙었는가"라는 결론은 같아요.** 오히려 "다시 돌리면 값이 달라진다"는 것 자체가 그 모형을 보고해서는 안 되는 이유예요.' },
        { note: '스크립트가 삼중따옴표를 쓴 이유', kind: 'tip', t: `스크립트에서 VarCorr 출력을 ''' ... ''' 로 감싸 놓았어요. R에서 따옴표로 감싼 덩어리는 **그냥 문자열**이라 실행해도 아무 일이 없어요 (파이썬의 블록 주석처럼 쓴 것). 정석은 줄마다 #을 붙이는 것이지만, 출력을 통째로 붙여 넣고 **옆에 "nearly 0 --> remove" 같은 메모**를 달기엔 이 방법이 편하죠.` },
      ],
      quiz: [
        { type: 'mcq', q: '`boundary (singular) fit` 경고의 뜻은?', opts: [
          { t: '추정된 랜덤효과 분산 중 하나 이상이 0에 붙어 버렸다 — 데이터가 뒷받침하지 못하는 복잡한 구조를 요구했다는 신호', ok: true, why: '분산은 0 이상이므로 0이 경계예요.' },
          { t: '모형이 수렴하지 못해 결과가 없다', why: '결과는 나와요. 다만 믿기 어려워요.' },
          { t: '데이터에 결측이 있다', why: '결측과 무관해요.' },
        ] },
        { type: 'mcq', q: '`(1 + A*B + C || participant)`가 요구하는 랜덤 항은 참가자 쪽에서 몇 개?', opts: [
          { t: '5개 (절편 + A + B + A:B + C)', ok: true, why: '`A*B`가 세 항으로 풀려요.' },
          { t: '3개', why: '상호작용과 C를 빠뜨렸어요.' },
          { t: '2개', why: '`||`는 상관만 빼는 것이지 항을 줄이지 않아요.' },
        ] },
        { type: 'mcq', q: 'VarCorr에서 `item (Intercept)`가 거의 0인데 `item npType.pron`은 0.456으로 살아 있는 것은 무슨 뜻인가?', opts: [
          { t: '문장마다 기본 높이는 비슷하지만, 명사구 유형의 효과는 문장마다 다르다', ok: true, why: '절편과 기울기는 서로 다른 이야기예요.' },
          { t: '계산이 잘못됐다', why: '충분히 있을 수 있는 패턴이에요.' },
          { t: '항목 랜덤효과를 통째로 빼야 한다', why: '살아 있는 기울기 항은 남겨야 해요.' },
        ] },
        { type: 'mcq', q: 'singular fit이 난 모형을 그대로 보고하면 안 되는 이유는?', opts: [
          { t: '분산이 경계에 붙어 추정이 불안정하고, 다시 돌리면 값이 달라질 수 있어 p값을 신뢰하기 어렵기 때문', ok: true, why: '그래서 구조를 줄여 다시 적합해요.' },
          { t: '경고가 뜨면 결과가 모두 틀리기 때문', why: '모두 틀린 건 아니에요 — 신뢰할 수 없을 뿐.' },
          { t: '논문 심사에서 금지하기 때문', why: '규정이 아니라 통계적 이유예요.' },
        ] },
      ],
    },
    {
      id: 'r-mod3c',
      title: '가지치기한 모형 (`mod3c`): `(0 + ... || item)`',
      src: 'wk13 230–234행',
      key: '0에 붙었던 **항목 절편과 두 항**을 빼고, 살아 있던 두 기울기만 남긴다. `(0 + npType.pron + voice.passive || item)`의 `0`이 "항목 절편은 넣지 말라"는 뜻이다. 결과: 경고가 사라지고, 고정효과의 SE는 **커진다**.',
      body: [
        { code: `mod3c <- lmer(acoustics ~ conditionLabel.williams * npType.pron + voice.passive + order.std +
                (1 + conditionLabel.williams * npType.pron + voice.passive || participant) +
                (0 + npType.pron + voice.passive || item), data = givenness)
summary(mod3c)`, out: `Random effects:
 Groups        Name                                Variance Std.Dev.
 participant   (Intercept)                         0.11590  0.3404
 participant.1 conditionLabel.williams             0.01277  0.1130
 participant.2 npType.pron                         0.01288  0.1135
 participant.3 voice.passive                       0.08284  0.2878
 participant.4 conditionLabel.williams:npType.pron 0.03167  0.1780
 item          npType.pron                         0.20841  0.4565
 item.1        voice.passive                       0.16183  0.4023
 Residual                                          0.26758  0.5173
Number of obs: 382, groups:  participant, 27; item, 16

Fixed effects:
                                    Estimate Std. Error       df t value Pr(>|t|)
(Intercept)                         -0.71909    0.08685 29.84514  -8.280 3.18e-09 ***
conditionLabel.williams              0.30902    0.05893 19.87004   5.244 4.01e-05 ***
npType.pron                          0.78381    0.12826 15.26059   6.111 1.85e-05 ***
voice.passive                        0.06035    0.12761 16.67471   0.473    0.642
order.std                           -0.12378    0.10556 18.40983  -1.173    0.256
conditionLabel.williams:npType.pron  0.31506    0.11346 21.94260   2.777    0.011 *  ` },
        '**① 무엇을 뺐나**',
        { table: { head: ['항', 'mod3b', 'mod3c'], rows: [
          ['item (Intercept)', '≈ 0', '**뺌** (`0 +`)'],
          ['item conditionLabel.williams', '0', '**뺌**'],
          ['item npType.pron', '0.456', '남김 (0.457)'],
          ['item voice.passive', '0.402', '남김 (0.402)'],
          ['item 상호작용', '0', '**뺌**'],
          ['participant 다섯 항', '다 살아 있음', '그대로'],
        ] } },
        '그리고 **`boundary (singular) fit` 경고가 사라졌어요.** 요구를 데이터가 감당할 수 있는 만큼으로 줄였다는 뜻이에요.',
        '**② mod3a와 견주면: 이것이 랜덤 기울기의 대가이자 값어치**',
        { table: { head: ['고정효과', 'mod3a (절편만)', 'mod3c (기울기 포함)', ''], rows: [
          ['conditionLabel.williams', '0.328 (SE .061, df 338)', '0.309 (SE **.059**, df **20**)', 'p 1.3e-07 → 4.0e-05'],
          ['npType.pron', '0.775 (SE **.061**, df 338)', '0.784 (SE **.128**, df **15**)', 'p < 2e-16 → **1.9e-05** (SE가 2배)'],
          ['voice.passive', '0.051 (SE .116, df 12)', '0.060 (SE .128, df 17)', 'p .67 → .64'],
          ['상호작용', '0.319 (SE .121, df 337)', '0.315 (SE .113, df 22)', 'p .0089 → **.011**'],
        ] } },
        { note: '`npType.pron`의 SE가 두 배가 된 것이 핵심', kind: 'warn', t: 'mod3a는 "명사구 유형의 효과는 **모든 항목에서 똑같다**"고 믿었기 때문에 관측 382개를 전부 독립 증거로 세어 df 338, SE 0.061을 줬어요.\n\n그런데 VarCorr가 보여 줬듯 **그 효과는 항목마다 SD 0.46만큼 다릅니다** — 평균 효과 0.78에 견주면 아주 큰 변이예요. mod3c는 그 사실을 인정하므로 "평균 효과"에 대한 증거를 **항목 16개 수준**에서 세고, df 15, SE 0.128이 됩니다.\n\n**추정값(0.775 → 0.784)은 거의 안 바뀌었는데 불확실성은 2배가 됐어요.** 이것이 Barr et al.이 말한 "random slopes를 빼면 1종 오류가 폭증한다"의 실제 모습이에요. 다행히 이 효과는 워낙 커서 SE가 두 배가 되어도 여전히 p < .001이에요.' },
        '**③ 결론은 바뀌었나**',
        '안 바뀌었어요. 유의하던 것(조건, 명사구 유형, 상호작용)은 여전히 유의하고, 유의하지 않던 것(태, 순서)은 여전히 유의하지 않아요. **랜덤 구조를 제대로 잡았더니 결론이 그대로였다** — 이것이 가장 든든한 상황이에요. 결론이 뒤집혔다면 "어느 쪽을 보고할 것인가"가 훨씬 어려운 문제가 됐겠죠.',
      ],
      quiz: [
        { type: 'mcq', q: '`(0 + npType.pron + voice.passive || item)`에서 `0`의 역할은?', opts: [
          { t: '항목별 절편은 넣지 말고 기울기 두 개만 넣으라는 뜻', ok: true, why: 'VarCorr에서 항목 절편이 0이었으니 뺀 거예요.' },
          { t: '기울기를 0으로 고정하라는 뜻', why: '그러면 랜덤효과를 쓸 이유가 없죠.' },
          { t: '항목 랜덤효과를 모두 빼라는 뜻', why: '기울기 두 개는 남아요.' },
        ] },
        { type: 'mcq', q: 'mod3a → mod3c에서 `npType.pron`의 SE가 0.061 → 0.128로 커진 이유는?', opts: [
          { t: '그 효과가 항목마다 다르다는 사실(SD 0.46)을 모형이 인정하면서, 평균 효과의 증거를 항목 16개 수준에서 세게 되었기 때문', ok: true, why: '추정값은 거의 그대로인데 불확실성만 커졌어요.' },
          { t: '데이터가 줄어서', why: '382행 그대로예요.' },
          { t: '모형이 나빠져서', why: '오히려 더 정직해진 거예요.' },
        ] },
        { type: 'mcq', q: '가지치기 후 `boundary (singular) fit` 경고가 사라진 것이 뜻하는 것은?', opts: [
          { t: '남은 모든 랜덤 분산이 0보다 분명히 크게 추정되었다 — 데이터가 감당할 수 있는 구조로 줄었다', ok: true, why: '경계에 붙은 항이 없어졌어요.' },
          { t: '모형이 데이터를 더 잘 설명한다', why: '적합도는 오히려 조금 나빠질 수 있어요. 안정성이 좋아진 거예요.' },
          { t: '랜덤효과가 모두 유의하다', why: '랜덤효과에는 p값이 없어요.' },
        ] },
        { type: 'tf', q: 'mod3a와 mod3c는 어느 고정효과가 유의한지에 대한 결론이 같다.', ans: true, why: '조건·명사구 유형·상호작용은 여전히 유의, 태·순서는 여전히 비유의. 결론이 랜덤 구조에 흔들리지 않았다는 건 든든한 신호예요.' },
      ],
    },
    {
      id: 'r-corr',
      title: '`||`와 `|`: 절편과 기울기의 상관을 추정할 것인가',
      src: 'wk13 243–295행 (7.8 Random effect correlations)',
      key: '`||`는 "절편과 기울기는 무관하다"고 **가정**한다. `|`는 그 상관까지 추정한다. 여기서는 상관을 넣자 **0.82**가 추정되고 `anova()`가 **p = .008**로 "넣는 편이 낫다"고 말한다 — 즉 무상관 가정이 틀렸던 것이다.',
      body: [
        '**① 무상관 모형의 랜덤효과를 꺼내 그려 보기**',
        { code: `mod1c <- lmer(rhymeRating ~ relDuration + (1 + relDuration || participant), data = halfrhyme)

mod1c.ranefs <- ranef(mod1c)$participant
pairscor.fnc(mod1c.ranefs)`, out: `    (Intercept) relDuration
336  -0.1358140   1.3333568
602   0.1011990  -0.6577895
776   0.6668215  -1.7232191
870  -1.7021252  -1.3140715
924   0.9164413   0.6784167
930  -0.6272198   0.4303720
...

# 두 열의 상관: r = 0.279, p = 0.128` },
        { img: 'wk13_ranef_mod1c.png', cap: '`mod1c` (`||`, 무상관 가정): 참가자별 절편 vs 기울기', t: '`pairscor.fnc()`는 languageR 패키지의 산점도 행렬 함수예요. 여기서는 같은 내용을 ggplot으로 그렸어요.' },
        { note: '스크립트의 관찰', kind: 'src', t: '*"A relationship between the height of a line (= random intercept) and its slope (= random slope) doesn\'t jump out, but we can check this more carefully... This plot suggests there may be a weak positive correlation (r = 0.28, p = 0.13): participants who rate half-rhymes better (higher rhymeRating) may also have a larger effect of the acoustic cue (relDuration) on their rating."*\n\n→ **약한 양의 상관(0.28)이 보이지만 유의하지는 않아요.** "운을 후하게 평가하는 사람이 음향 단서에도 더 민감할지 모른다"는 가설이죠.' },
        '**② 상관을 추정하게 해 보기 (`|`)**',
        { code: `mod1e <- lmer(rhymeRating ~ relDuration +
                (1 + relDuration | participant),   # 단일 파이프!
              data = halfrhyme)
summary(mod1e)`, out: `Random effects:
 Groups      Name        Variance Std.Dev. Corr
 participant (Intercept) 1.496    1.223
             relDuration 5.728    2.393    0.82
 Residual                1.548    1.244
Number of obs: 756, groups:  participant, 31

Fixed effects:
            Estimate Std. Error      df t value Pr(>|t|)
(Intercept)   3.3068     0.2291 30.4811  14.433 3.62e-15 ***
relDuration   2.8161     0.8017 24.8571   3.513  0.00172 ** ` },
        { table: { head: ['', 'mod1c (`||`)', 'mod1e (`|`)'], rows: [
          ['출력 모양', '`participant`와 `participant.1`로 **분리**', '**한 덩어리** + `Corr` 열'],
          ['절편 분산', '1.267', '1.496'],
          ['기울기 분산', '4.482', '**5.728**'],
          ['**상관**', '(0으로 **고정**)', '**0.82**'],
          ['고정효과 relDuration', '2.7249 (SE .782)', '2.8161 (SE .802)'],
        ] } },
        { img: 'wk13_ranef_mod1e.png', cap: '`mod1e` (`|`, 상관 추정): 같은 그림', t: '점들이 거의 직선 위에 올라앉았어요 (r = 0.96). 모형이 상관을 추정하도록 허용하자 **훨씬 강한 관계가 드러났어요.**' },
        { note: '왜 0.28이 0.82(혹은 0.96)가 되는가', kind: 'tip', t: '`||` 모형의 랜덤효과는 **"상관이 0"이라는 가정 아래 추정된 값**이에요. 모형이 믿는 구조대로 당겨지니 실제 관계가 흐려져요.\n\n`|` 모형은 상관을 **모수로** 추정하므로(0.82), 참가자별 값들도 그 구조를 반영해 추정돼요 (그 결과 ranef 산점도의 r이 0.96까지). 즉 **"약한 양의 상관처럼 보이던 것이, 제대로 모형에 넣으니 강한 관계였다"**는 스크립트의 말 그대로예요.' },
        '**③ 넣는 게 나은지 판정하기**',
        { code: `anova(mod1c, mod1e)`, out: `refitting model(s) with ML (instead of REML)
Data: halfrhyme
Models:
mod1c: rhymeRating ~ relDuration + (1 + relDuration || participant)
mod1e: rhymeRating ~ relDuration + (1 + relDuration | participant)
      npar    AIC    BIC  logLik -2*log(L)  Chisq Df Pr(>Chisq)
mod1c    5 2588.7 2611.8 -1289.3    2578.7
mod1e    6 2583.7 2611.5 -1285.8    2571.7 6.9728  1   0.008276 **` },
        { table: { head: ['읽을 것', '값', '뜻'], rows: [
          ['`refitting with ML`', '—', 'REML 적합끼리는 **고정효과가 다르면** 비교할 수 없어서 ML로 다시 맞춘다 (`anova()`가 자동으로)'],
          ['npar', '5 → 6', '상관 모수 하나가 늘었다'],
          ['**Chisq, Df, Pr**', '**6.97, 1, .0083**', '늘린 값어치가 있다 → **상관 항을 넣는다**'],
          ['AIC', '2588.7 → **2583.7**', '내려갔다 (좋아짐)'],
          ['BIC', '2611.8 → 2611.5', '거의 그대로 (BIC는 벌점이 세다)'],
        ] } },
        '**스크립트의 결론**: *"There is a significant improvement in model likelihood (p = 0.0083), meaning there is a significant positive correlation between participants\' random intercepts and (relDuration) slopes. Despite the correlation term, the fixed effects for the two models are very similar."*',
        '즉 **상관은 분명히 있지만, 그걸 넣든 말든 고정효과의 결론은 거의 같아요** (2.72 vs 2.82, 둘 다 p < .01). 랜덤 구조는 대개 이런 식이에요 — 제대로 잡는 것이 중요하되, 잘 설계된 데이터에서는 고정효과 결론이 크게 흔들리지 않아요.',
      ],
      quiz: [
        { type: 'mcq', q: '`(1 + x | participant)`와 `(1 + x || participant)`의 차이는?', opts: [
          { t: '전자는 절편과 기울기의 상관을 모수로 추정하고, 후자는 상관이 0이라고 가정한다', ok: true, why: '출력에서 `Corr` 열의 유무로 바로 구별돼요.' },
          { t: '전자는 기울기를, 후자는 절편을 넣는다', why: '둘 다 절편과 기울기를 넣어요.' },
          { t: '후자가 더 복잡한 모형이다', why: '모수가 하나 적으니 더 단순해요.' },
        ] },
        { type: 'mcq', q: '`Corr = 0.82`의 뜻은?', opts: [
          { t: '기본 점수가 높은 참가자일수록 relDuration의 기울기도 큰 경향이 있다', ok: true, why: '절편과 기울기 사이의 상관이에요.' },
          { t: '모형의 설명력이 82%다', why: '상관이지 R²가 아니에요.' },
          { t: '두 예측변수가 상관되어 있다', why: '예측변수가 아니라 랜덤효과끼리의 상관이에요.' },
        ] },
        { type: 'mcq', q: '`anova(mod1c, mod1e)`가 "refitting model(s) with ML"이라고 알리는 이유는?', opts: [
          { t: 'REML 적합값은 서로 다른 모형끼리 바로 비교할 수 없어서, 비교 가능한 ML로 다시 맞추기 때문', ok: true, why: '`anova()`가 알아서 해 주지만 메시지로 알려 줘요.' },
          { t: '모형이 수렴하지 못해서', why: '수렴 문제가 아니에요.' },
          { t: '랜덤효과가 없어서', why: '랜덤효과는 있어요.' },
        ] },
        { type: 'mcq', q: '`Chisq = 6.97, Df = 1, p = .0083`을 보고 내릴 결론은?', opts: [
          { t: '상관 모수 하나를 추가한 것이 모형을 유의하게 개선했으므로 상관 항을 넣는다', ok: true, why: 'p < .05면 복잡한 쪽을 택해요.' },
          { t: '두 모형이 같다', why: 'p가 작으니 다르다는 뜻이에요.' },
          { t: '고정효과가 달라졌다', why: '고정효과는 거의 같아요 (2.72 vs 2.82).' },
        ] },
      ],
    },
    {
      id: 'r-maximal',
      title: '"Keep it maximal" vs "데이터가 감당할 만큼": 수업이 소개한 논쟁',
      src: 'wk13 237–240행, 297–315행 (7.7.2 · 7.8.2 Discussion)',
      key: 'Barr et al. (2013)은 **설계가 허락하는 모든 랜덤 기울기를 넣으라**고 한다(1종 오류 방지). Bates et al. (2015)은 **데이터가 뒷받침하지 못하는 구조는 해롭다**고 한다. 스크립트의 실용적 절충: **상관 없이(`||`) 기울기부터 넣고, 필요하면 상관을 더한다.**',
      body: [
        '**① 두 입장**',
        { table: { head: ['', 'Barr, Levy, Scheepers & Tily (2013)', 'Bates, Kliegl, Vasishth & Baayen (2015)'], rows: [
          ['제목', '*"Random effects structure for confirmatory hypothesis testing: **Keep it maximal**"*', '*"Parsimonious mixed models"*'],
          ['주장', '설계가 허락하는 **모든** 랜덤 기울기를 넣어라', '데이터가 뒷받침하는 만큼만 넣어라'],
          ['걱정하는 것', '**1종 오류** — 기울기를 빼면 없는 효과를 있다고 하게 된다', '**수렴 실패와 과적합** — 추정 못 하는 모수를 요구하면 불안정'],
          ['근거', '[[r-mod3c|SE가 2배로 커지는]] 그 현상', '[[r-singular|singular fit]]이 나는 그 현상'],
        ] } },
        { note: 'wk14 슬라이드에도 나온다', kind: 'src', t: '[[sel-paper|Jang et al. (2025)]]은 이렇게 썼어요: *"we implemented **a maximal random effects structure justified by the design** (Barr et al., 2013), which included by-speaker and by-repetition intercepts and slopes for the fixed effects, **as long as the models converged**. If a model failed to converge, we **simplified the random slopes by removing those with the least variance**."*\n\n→ **"Barr를 따르되, 수렴하지 않으면 분산이 가장 작은 기울기부터 뺀다."** 두 입장을 실무에서 타협한 전형적인 문장이고, 우리가 [[r-singular|mod3b → mod3c]]에서 한 일과 **정확히 같은 절차**예요.' },
        '**② 스크립트가 권하는 순서 (7.8.2)**',
        { note: '주석 전문 (번역)', kind: 'src', t: '*"\'maximal random effect structure\' (Barr et al., 2013)—meaning all possible random slopes, and all possible correlations between random effect terms—often leads to a model that will not converge (or does so very slowly), because **the number of terms to be estimated grows quadratically** with the number of fixed-effect predictors included."*\n\n→ 상관까지 모두 넣으면 추정할 항이 예측변수 수의 **제곱**으로 늘어요. 랜덤 항이 k개면 상관은 k(k−1)/2개 — k = 5면 상관만 10개죠.\n\n*"Researchers following the advice to construct \'maximal\' models typically use correlated random-effect structure, as this is R\'s default... They often find that in practice these models do not converge, or have unrealistic correlation parameter estimates (near 1 or -1), and assume that the problem has to do with adding random slopes. **In our experience, this is usually not the case: the model is probably too complex to support the many correlations between random-effect terms, which are less important than random slopes.**"*\n\n→ **범인은 보통 기울기가 아니라 상관이에요.** 그런데 `|`가 R의 기본값이라 사람들이 모르고 상관을 잔뜩 요구하게 되죠.\n\n*"To deal with these issues, it is often useful to **first try models with uncorrelated random effects—including slopes, but no correlations.** You can then **add in correlations as needed** (e.g. significantly increases model likelihood), or fit a final \'full\' model with all random slopes if your data supports it."*' },
        '**③ 실천 절차로 정리하면**',
        { table: { head: ['단계', '할 일', '이 수업의 예'], rows: [
          ['1', '설계가 허락하는 **기울기**를 `||`로 모두 넣는다 (상관은 빼고)', '`mod3b`'],
          ['2', '수렴 경고(`singular`)가 뜨면 `VarCorr()`로 **0에 가까운 항을 뺀다**', '`item` 절편과 두 항을 제거'],
          ['3', '경고가 사라질 때까지 반복', '`mod3c`'],
          ['4', '필요하면 **상관 항을 더해** `anova()`로 값어치를 확인한다', '`mod1c` → `mod1e` (p = .008)'],
          ['5', '최종 모형의 랜덤 구조를 **논문에 그대로 적는다**', '[[sel-paper|Wade 2022의 방법 문단]]'],
        ] } },
        { note: '"설계가 허락하는"이 무슨 뜻인가', kind: 'tip', t: '**참가자 안에서 변하지 않는 변수는 참가자 랜덤 기울기를 가질 수 없어요.** 예를 들어 참가자의 모국어는 한 사람에게 하나뿐이니, "사람마다 모국어의 효과가 다르다"는 말 자체가 성립하지 않아요.\n\n- `conditionLabel`: 한 참가자가 두 조건을 다 함 → **참가자 기울기 가능** ✔\n- `npType`: 한 항목이 두 유형으로 쓰였나? 쓰였다면 **항목 기울기 가능** ✔ (실제로 0.46으로 살아 있었죠)\n- 참가자의 성별 → 참가자 기울기 **불가능** ✘\n\n`mod3b`가 요구한 항들은 모두 설계상 가능한 것들이었고, 그중 몇 개를 **데이터가 뒷받침하지 못한** 거예요.' },
        { note: '스크립트의 마지막 한 줄', kind: 'src', t: '*"Note that this is all the personal opinion of one author (Morgan). Although these issues sound esoteric, **modeling issues (non-convergence or degenerate random effects: correlation terms near 1 or -1) due to complex random-effects structure is one of the most frequent issues that researchers have with using mixed models in practice** for linguistic data."*\n\n→ 교재 저자조차 "내 개인 의견"이라고 단서를 달아요. **정답이 정해져 있지 않은 영역**이라는 뜻이고, 그래서 시험에서는 "어느 쪽이 맞나"가 아니라 **"왜 이런 논쟁이 생기는가"**를 물을 가능성이 높아요.' },
      ],
      quiz: [
        { type: 'mcq', q: 'Barr et al. (2013)이 "keep it maximal"을 주장하는 핵심 근거는?', opts: [
          { t: '랜덤 기울기를 빼면 효과의 SE가 과소평가되어 1종 오류(거짓 양성)가 늘기 때문', ok: true, why: '[[r-mod3c|mod3a → mod3c]]에서 SE가 2배가 된 그 현상이에요.' },
          { t: '복잡한 모형이 항상 더 잘 맞기 때문', why: '적합도 이야기가 아니에요.' },
          { t: 'AIC가 낮아지기 때문', why: 'AIC는 오히려 올라갈 수 있어요.' },
        ] },
        { type: 'mcq', q: '스크립트가 "모형이 수렴하지 않을 때 진짜 범인"으로 지목한 것은?', opts: [
          { t: '랜덤 기울기가 아니라 **랜덤효과 항들 사이의 상관**', ok: true, why: '상관은 항 수의 제곱으로 늘어나고, 기울기보다 덜 중요하다고 봐요.' },
          { t: '랜덤 기울기 자체', why: '"usually not the case"라고 분명히 밝혔어요.' },
          { t: '고정효과가 너무 많은 것', why: '고정효과를 지목하지는 않았어요.' },
        ] },
        { type: 'mcq', q: 'Jang et al. (2025)이 쓴 절차는?', opts: [
          { t: '설계가 허락하는 최대 구조로 시작하되, 수렴하지 않으면 분산이 가장 작은 랜덤 기울기부터 제거', ok: true, why: '우리가 mod3b → mod3c에서 한 일과 같아요.' },
          { t: '처음부터 랜덤 절편만 넣음', why: '"maximal ... justified by the design"으로 시작했어요.' },
          { t: 'AIC가 가장 낮은 구조를 자동 탐색', why: '자동 탐색이 아니라 수렴 여부로 판단했어요.' },
        ] },
        { type: 'mcq', q: '참가자의 성별에 대해 "참가자별 랜덤 기울기"를 넣을 수 없는 이유는?', opts: [
          { t: '한 참가자 안에서 성별이 변하지 않으므로 "사람마다 성별의 효과가 다르다"는 말 자체가 성립하지 않기 때문', ok: true, why: '"설계가 허락하는"의 뜻이 이것이에요.' },
          { t: '성별이 범주형이라서', why: '범주형도 랜덤 기울기를 가질 수 있어요 (조건처럼).' },
          { t: '수준이 둘뿐이라서', why: '수준 수의 문제가 아니에요.' },
        ] },
        { type: 'order', q: '랜덤효과 구조를 정하는 실천 순서로 놓으세요.', lines: [
          '설계가 허락하는 랜덤 기울기를 || 로 모두 넣는다 (상관은 빼고)',
          'singular / 수렴 경고가 뜨면 VarCorr()로 분산이 0에 가까운 항을 찾는다',
          '그 항을 빼고 다시 적합한다 (경고가 사라질 때까지)',
          '필요하면 상관 항을 더하고 anova()로 값어치를 확인한다',
          '최종 모형의 랜덤 구조를 논문 방법에 그대로 적는다',
        ], why: 'Barr(최대)로 시작해 Bates(간결)로 다듬고, 무엇을 했는지 밝히는 순서예요.' },
      ],
    },
  ],
});

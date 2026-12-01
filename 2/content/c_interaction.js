/* 단원 int: wk12 연습 — 슬라이드의 라벨을 계수로 만들어 내기 */
RS.units.push({
  id: 'int',
  title: '상호작용 × 대조 × 중심화: 슬라이드의 라벨을 계수로 만들기',
  short: '슬라이드 여섯 장의 "intercept = 6652", "slope = 432", "diff btw slopes = -800" 같은 라벨이 각각 어느 계수인지, 그걸 얻으려면 무엇을 바꿔야 하는지',
  desc: '`wk12_contrastinteraction_practice.R`과 슬라이드. 교수가 **그림 위에 값을 적어 놓고 "이 값들이 계수로 나오게 모형을 짜 보라"**고 시킵니다. 즉 **"내가 보고 싶은 숫자 → 그것을 주는 모형"**을 거꾸로 설계하는 연습이에요.',
  lessons: [
    {
      id: 'i-setup',
      title: '데이터: 설문 점수를 붙이고, 여성·병합·권설음만',
      src: 'wk12_contrastinteraction_practice.R 1–35행',
      key: '`sib_fa_score.csv`에서 **화자 한 명당 한 줄짜리 설문 점수**(`TalkerLikability`)를 가져와 발화 데이터에 붙인다. 이 숫자 변수가 들어오면서 "범주 × 숫자" 상호작용이 가능해진다.',
      body: [
        { code: `sibimit <- read_csv("QuantAnalysis_data/sib_imit_data.csv")
sib_survey <- read_csv("QuantAnalysis_data/sib_fa_score.csv")

sib_survey <- sib_survey %>%
  select(Subject, TalkerLikability)

sib_data <- left_join(sibimit, sib_survey)

sibimit_female <- sib_data %>%
  filter(Gender == "F",
         MergerStatus == "MERGED",
         Place == "retro",
         !Task == "model")

sibimit_female$Task <- as_factor(sibimit_female$Task)`, out: '# sibimit_female: 222행\n# levels(Task): "baseline" "imit1" "imit2"\n# TalkerLikability: -2.2562 ~ 1.0494 (평균 -0.8655)' },
        { table: { head: ['', '무엇', '왜 중요한가'], rows: [
          ['`TalkerLikability`', '참가자가 모델 화자를 얼마나 호감 있게 느꼈는지 — **요인분석(factor analysis) 점수**', '**숫자 예측변수**. 이게 있어야 "기울기"라는 말이 성립한다'],
          ['한 화자당 값 하나', '`select(Subject, TalkerLikability)`로 두 열만 가져온 이유', 'join할 때 다른 열과 이름이 겹치거나 행이 불어나지 않게'],
          ['`Gender == "F"`', 'wk11은 남성, wk12는 **여성**', '같은 실험의 다른 절반 — 숫자가 wk11과 다른 이유'],
          ['`!Task == "model"`', '모델 발화 제외', '`Task`를 3수준으로'],
        ] } },
        { note: '요인 점수라서 음수가 많다', kind: 'tip', t: '`TalkerLikability`는 −2.26 ~ 1.05 범위이고 평균이 **−0.87**이에요. 설문 원점수가 아니라 요인분석으로 뽑은 점수라 평균이 0 근처로 맞춰져 있죠 — 다만 이 부분집합(여성·병합·권설음)만 떼어 내면 평균이 정확히 0은 아니에요. **이 "0이 아닌 평균"이 [[i-slide2|슬라이드 2]]의 핵심**이 됩니다.' },
        { note: 'wk11과 다른 점', kind: 'warn', t: 'wk11의 key는 `droplevels()`를 썼지만 여기서는 `as_factor(Task)`를 **filter 이후에** 불러요. 원본 `sibimit`을 아직 factor로 바꾸지 않은 상태라서 이것으로 충분해요. 하지만 만약 앞에서 이미 `as_factor()`를 했다면 `model` 수준이 남아 **대조 행렬을 넣을 때 에러**가 납니다 ([[c-setup|wk11 준비]] 참고). `contrasts()` 직전에 `levels()`를 찍어 보는 습관이 안전해요.' },
      ],
      quiz: [
        { type: 'mcq', q: '`sib_survey`에서 `select(Subject, TalkerLikability)`로 두 열만 남기는 이유는?', opts: [
          { t: '필요 없는 열이 join 뒤에 딸려 오지 않도록 — 특히 이름이 같은 열이 있으면 `.x`/`.y`가 붙어 지저분해진다', ok: true, why: 'join 전에 필요한 열만 남기는 건 좋은 습관이에요.' },
          { t: '행 수를 줄이려고', why: 'select는 열만 건드려요.' },
          { t: '`left_join`이 두 열만 받기 때문', why: '열 수 제한은 없어요.' },
        ] },
        { type: 'mcq', q: '`TalkerLikability`가 숫자 변수라는 점이 이 단원에서 중요한 이유는?', opts: [
          { t: '숫자 예측변수라야 "기울기"가 생기고, 범주와의 상호작용이 **기울기의 차이**로 해석된다', ok: true, why: '범주 × 범주였다면 "차이의 차이"가 칸 평균의 차이였을 거예요.' },
          { t: '숫자여야 lm을 쓸 수 있어서', why: '범주형도 lm에 들어가요 (그게 대조 코딩 이야기죠).' },
          { t: '요인분석 점수라서 특별해서', why: '출처와 무관하게 숫자이면 돼요.' },
        ] },
      ],
    },
    {
      id: 'i-slide1',
      title: '슬라이드 1: 라벨 다섯 개가 계수 다섯 개',
      src: 'wk12 슬라이드 1, 스크립트 44–70행',
      key: '`lm(COGm ~ TalkerLikability * Task)`. 그림의 **별표(★)가 절편**, **빨간 선의 기울기**가 숫자 변수 계수, **x = 0에서의 세로 간격 둘**이 범주 계수, **기울기 차이 둘**이 상호작용 계수다.',
      body: [
        { code: `sibimit_female$Task <- as_factor(sibimit_female$Task)
contrasts(sibimit_female$Task)

mod1 <- lm(COGm ~ TalkerLikability * Task, sibimit_female)
summary(mod1)`, out: `Coefficients:
                           Estimate Std. Error t value Pr(>|t|)
(Intercept)                  6652.3      156.3  42.573  < 2e-16 ***
TalkerLikability              431.7      123.4   3.498 0.000568 ***
Taskimit1                   -1285.1      223.0  -5.763 2.83e-08 ***
Taskimit2                   -1451.0      230.7  -6.288 1.75e-09 ***
TalkerLikability:Taskimit1   -800.0      176.5  -4.532 9.68e-06 ***
TalkerLikability:Taskimit2   -777.7      182.3  -4.266 2.97e-05 ***

Residual standard error: 1012 on 216 degrees of freedom
Multiple R-squared:  0.1928,	Adjusted R-squared:  0.1741
F-statistic: 10.32 on 5 and 216 DF,  p-value: 6.922e-09` },
        { code: `slide1 <- ggplot(sibimit_female, aes(x = TalkerLikability, y = COGm, color = Task)) +
  geom_point(size = 2, position = position_jitter(width = 0.2, height = 0.3), alpha = 0.5) +
  geom_smooth(aes(linetype = Task), method = 'lm', alpha = 0.2, se = FALSE) +
  labs(x = "Talker Likability", y = "Spectral Mean (COG)", title = "Slide 1") +
  theme_bw()
slide1`, img: 'wk12_slide1.png' },
        '**① 라벨 ↔ 계수 대응표** (스크립트에 직접 적어 둔 메모가 바로 이것이에요)',
        { table: { head: ['슬라이드 라벨', '계수', '값', '그림에서 어디'], rows: [
          ['`intercept = 6652`', '(Intercept)', '6652.3', '노란 세로선(**x = 0**)과 빨간 baseline 선이 만나는 **★**'],
          ['`slope = 432`', 'TalkerLikability', '431.7', '**빨간 baseline 선의 기울기**'],
          ['`-1285`', 'Taskimit1', '−1285.1', 'x = 0에서 baseline 선과 **초록 imit1 선의 세로 간격**'],
          ['`-1451`', 'Taskimit2', '−1451.0', 'x = 0에서 baseline 선과 **파란 imit2 선의 세로 간격**'],
          ['`diff btw slopes = -800`', 'TalkerLikability:Taskimit1', '−800.0', 'imit1 선의 기울기 − baseline 선의 기울기'],
          ['`diff btw slopes = -778`', 'TalkerLikability:Taskimit2', '−777.7', 'imit2 선의 기울기 − baseline 선의 기울기'],
        ] } },
        '**② 세 선의 실제 기울기를 복원해 보기**',
        { table: { head: ['선', '기울기', '계산'], rows: [
          ['baseline (빨강)', '**+431.7**', '단독 행 그대로'],
          ['imit1 (초록)', '**−368.3**', '431.7 + (−800.0)'],
          ['imit2 (파랑)', '**−346.0**', '431.7 + (−777.7)'],
        ] } },
        '즉 **baseline에서는 모델 화자를 좋아할수록 COG가 올라가지만, 모방 과제에서는 오히려 내려가요.** 부호가 뒤집힐 만큼 큰 차이이고, 두 상호작용 계수 모두 p < .001이에요. 이게 이 데이터의 가장 흥미로운 발견이에요.',
        { note: '`*`가 없었다면', kind: 'tip', t: '`COGm ~ TalkerLikability + Task`로 썼다면 선 세 개가 **평행**하게 그려지고, 상호작용 계수 두 개가 아예 없었을 거예요. 그러면 "baseline에서는 올라가고 모방에서는 내려간다"는 사실 자체를 모형이 표현할 수 없어요. **`+`와 `*`의 차이가 바로 결론의 차이**입니다 ([[s-formula|공식 문법]]).' },
        { note: '단독 행 `TalkerLikability` 431.7의 정확한 뜻', kind: 'warn', t: '"Likability의 효과"가 아니라 **"Task가 기준(baseline)일 때의 Likability 효과"**예요. 상호작용이 있는 모형에서 단독 행은 늘 "상대 변수가 기준일 때"를 뜻해요 (Ⅰ wk8에서 본 그대로). 이 모형에서 "평균적인 Likability 효과"를 보려면 [[i-slide6|슬라이드 6]]처럼 코딩을 바꿔야 해요 — 거기서는 같은 자리가 **−94**로 나와요. 부호까지 반대죠!' },
        '**③ `geom_smooth(aes(linetype = Task), se = FALSE)`**',
        '`se = FALSE`로 신뢰띠를 끄고 선만 그렸어요. 선 세 개가 겹치는 구간이 많아서 띠가 있으면 지저분하기 때문이에요. `linetype = Task`는 색맹 접근성과 흑백 인쇄를 위해 선 모양도 함께 다르게 한 거예요 (Ⅰ의 미적 매핑 단원).',
      ],
      quiz: [
        { type: 'mcq', q: '`(Intercept) = 6652.3`은 그림의 어느 점인가?', opts: [
          { t: 'TalkerLikability = 0에서 baseline(빨간) 선의 높이', ok: true, why: '숫자 변수는 0, 범주 변수는 기준 수준. 그림의 노란 세로선 위 ★.' },
          { t: 'baseline 조건의 평균 COG', why: '그건 Likability를 빼야 나와요 ([[i-slide4|슬라이드 4]]의 6280).' },
          { t: '전체 평균', why: '전체 평균은 5823이에요.' },
        ] },
        { type: 'fill', q: 'imit1 선의 실제 기울기를 구하세요.', code: '431.7 + (-800.0) = ▢', ans: [['-368.3']], why: '상호작용 계수는 "baseline 기울기와의 차이"예요. 더해야 그 선의 기울기가 돼요.' },
        { type: 'mcq', q: '`Taskimit1 = -1285.1`의 정확한 뜻은?', opts: [
          { t: 'TalkerLikability가 0일 때, imit1 선이 baseline 선보다 1285 낮다', ok: true, why: '범주 계수는 "x = 0에서의 세로 간격"이에요. x가 다르면 간격이 달라져요(상호작용 때문).' },
          { t: 'imit1의 평균이 baseline 평균보다 1285 낮다', why: '그건 [[i-slide4|슬라이드 4]]의 −603이에요. 여기는 "x = 0에서"라는 조건이 붙어 있어요.' },
          { t: 'imit1에서 Likability 효과가 1285만큼 작다', why: '그건 상호작용 계수(−800)예요.' },
        ] },
        { type: 'mcq', q: '`COGm ~ TalkerLikability + Task`로 바꾸면 그림이 어떻게 달라지나?', opts: [
          { t: '선 세 개가 평행해진다 — 조건마다 기울기가 다르다는 사실을 표현할 수 없다', ok: true, why: '상호작용 항이 없으면 기울기는 공유돼요.' },
          { t: '선이 하나만 그려진다', why: '범주 효과는 남아서 높이가 달라요.' },
          { t: '결과가 같다', why: '이 데이터에서는 상호작용이 매우 유의해서 전혀 달라요.' },
        ] },
      ],
    },
    {
      id: 'i-slide2',
      title: '슬라이드 2: 중심화(centering) — 절편만 옮기고 기울기는 그대로',
      src: 'wk12 슬라이드 2, 스크립트 73–103행',
      key: '`scale(x, scale = FALSE)`는 **평균을 빼기만** 한다(표준화가 아니다). 점들을 가로로 평행이동했을 뿐이므로 **기울기 관련 계수는 한 숫자도 안 바뀌고**, "x = 0에서 읽는" 계수(절편과 범주 계수)만 바뀐다.',
      body: [
        { code: `sibimit_female <- sibimit_female %>%
  mutate(TalkerLikability_c = as.numeric(scale(TalkerLikability, scale = FALSE)))

mod2 <- lm(COGm ~ TalkerLikability_c * Task, sibimit_female)
summary(mod2)`, out: `Coefficients:
                             Estimate Std. Error t value Pr(>|t|)
(Intercept)                    6278.6      114.5  54.812  < 2e-16 ***
TalkerLikability_c              431.7      123.4   3.498 0.000568 ***
Taskimit1                      -592.6      164.8  -3.597 0.000400 ***
Taskimit2                      -777.9      166.0  -4.687 4.92e-06 ***
TalkerLikability_c:Taskimit1   -800.0      176.5  -4.532 9.68e-06 ***
TalkerLikability_c:Taskimit2   -777.7      182.3  -4.266 2.97e-05 ***

Residual standard error: 1012 on 216 degrees of freedom
Multiple R-squared:  0.1928,	Adjusted R-squared:  0.1741` },
        { code: `slide2 <- ggplot(sibimit_female, aes(x = TalkerLikability_c, y = COGm, color = Task)) +
  geom_point(size = 2, position = position_jitter(width = 0.2, height = 0.3), alpha = 0.5) +
  geom_smooth(aes(linetype = Task), method = 'lm', alpha = 0.2, se = FALSE) +
  labs(x = "Talker Likability (centered)", y = "Spectral Mean (COG)", title = "Slide 2") +
  theme_bw()
slide2`, img: 'wk12_slide2.png' },
        '**① 바뀐 것과 안 바뀐 것**',
        { table: { head: ['계수', 'mod1 (원점수)', 'mod2 (중심화)', ''], rows: [
          ['(Intercept)', '6652.3', '**6278.6**', '바뀜'],
          ['Likability', '431.7', '431.7', '**그대로**'],
          ['Taskimit1', '−1285.1', '**−592.6**', '바뀜'],
          ['Taskimit2', '−1451.0', '**−777.9**', '바뀜'],
          ['Likability:imit1', '−800.0', '−800.0', '**그대로**'],
          ['Likability:imit2', '−777.7', '−777.7', '**그대로**'],
          ['R², RSE, F', '0.1928 / 1012 / 10.32', '0.1928 / 1012 / 10.32', '**그대로**'],
        ] } },
        { note: '왜 이렇게 갈리는가 — 한 문장', kind: 'tip', t: '**절편과 범주 계수는 "x = 0에서 읽는 값"이고, 기울기와 상호작용은 "선의 기울어진 정도"예요.**\n\n중심화는 x축의 눈금을 통째로 왼쪽/오른쪽으로 민 것(모든 x에서 0.8655를 뺀 것)이라, **선의 기울기는 조금도 변하지 않고** 다만 "0이라는 위치"가 데이터 한가운데로 옮겨 왔어요. 그래서 "0에서 읽는" 숫자들만 바뀐 거예요.' },
        '**② 왜 범주 계수의 p값까지 달라지나**',
        'mod1에서 `Taskimit1`은 **Likability가 0인 가상의 지점**에서의 간격이었어요. 그런데 데이터의 Likability는 −2.26 ~ 1.05라서, **0은 데이터의 오른쪽 끝 바깥쪽**이에요. 선을 거기까지 외삽(extrapolate)한 자리라 SE가 크고(223.0) 값도 과장돼요(−1285).',
        'mod2에서는 0이 **데이터 한가운데**예요. 그래서 SE가 164.8로 줄고, 값도 −592.6으로 더 현실적이에요. **같은 데이터인데 "어디서 재는가"에 따라 숫자가 달라진 것**이지, 어느 하나가 틀린 게 아니에요.',
        { note: '그림으로 확인', kind: 'tip', t: '슬라이드 1의 노란 세로선은 **점구름의 오른쪽 가장자리**에 있고, 슬라이드 2의 노란 세로선은 **점구름 한가운데**에 있어요. 두 그림의 점 모양은 완전히 같고 x축 눈금만 달라졌어요.' },
        '**③ `scale()`의 두 인자**',
        { table: { head: ['쓰기', '하는 일', '결과'], rows: [
          ['`scale(x, center = TRUE, scale = FALSE)`', '평균만 뺀다 (**중심화**)', '평균 0, 단위는 원래대로'],
          ['`scale(x)` (기본)', '평균 빼고 표준편차로 나눈다 (**표준화 = z점수**)', '평균 0, 표준편차 1'],
          ['`arm::rescale(x)`', '평균 빼고 **2×표준편차**로 나눈다', '이진 변수와 크기를 맞추기 위함 ([[r-rescale|wk13]])'],
        ] } },
        { note: '`as.numeric()`을 왜 씌우나', kind: 'warn', t: '`scale()`은 **행렬(matrix)**을 돌려줘요. 그대로 열에 넣으면 나중에 `ggplot`이나 `predict`에서 이상하게 굴 수 있어요. `as.numeric()`으로 감싸 벡터로 만들어 두는 게 안전해요. (wk12 key는 감싸지 않았는데, 이 스크립트는 감쌌어요 — 더 나은 쪽이에요.)' },
      ],
      quiz: [
        { type: 'mcq', q: '중심화를 해도 상호작용 계수가 한 숫자도 안 바뀌는 이유는?', opts: [
          { t: '상호작용은 **기울기의 차이**인데, x축을 평행이동해도 기울기는 변하지 않기 때문', ok: true, why: '선을 좌우로 민다고 기울어진 정도가 달라지지 않아요.' },
          { t: '상호작용은 범주 변수끼리의 효과라서', why: '여기 상호작용은 숫자 × 범주예요.' },
          { t: '우연히 같게 나왔다', why: '수학적으로 반드시 같아요.' },
        ] },
        { type: 'mcq', q: 'mod1의 `Taskimit1` SE(223.0)가 mod2(164.8)보다 큰 이유는?', opts: [
          { t: 'mod1의 x = 0은 데이터 범위 바깥이라 선을 외삽한 자리이고, 외삽 지점일수록 추정이 불확실하다', ok: true, why: 'Likability는 −2.26 ~ 1.05라서 0은 오른쪽 끄트머리예요.' },
          { t: 'mod1이 데이터를 적게 썼다', why: '둘 다 222행 전부를 써요.' },
          { t: '중심화가 분산을 줄였다', why: 'y의 분산은 그대로예요. RSE도 둘 다 1012.' },
        ] },
        { type: 'fill', q: 'mod2에서 x = 0(= 평균 호감도)일 때 imit2 선의 높이를 구하세요.', code: '6278.6 + (-777.9) = ▢', ans: [['5500.7']], why: '절편 + 그 범주의 계수.' },
        { type: 'mcq', q: '`scale(x, scale = FALSE)`와 `scale(x)`의 차이는?', opts: [
          { t: '앞은 평균만 빼고(단위 유지), 뒤는 표준편차로도 나눠 z점수를 만든다', ok: true, why: '`scale` 인자가 "표준편차로 나눌까?"예요.' },
          { t: '앞은 아무것도 안 한다', why: '`center`는 기본값이 TRUE라 평균은 빼요.' },
          { t: '같다', why: '단위가 달라져요.' },
        ] },
      ],
    },
    {
      id: 'i-slide3',
      title: '슬라이드 3: 이 모형이 **주지 않는** 네 가지',
      src: 'wk12 슬라이드 3, 스크립트 106–109행 — "It\'s just a reminder of some information you\'re not getting"',
      key: '슬라이드 3은 할 일이 없는 장이다. **왜 코딩을 바꿔야 하는지의 동기**를 보여 준다: treatment coding은 늘 "기준과의 비교"만 주므로, imit1·imit2를 서로 비교하거나 묶어서 보는 일은 못 한다.',
      body: [
        { img: 'wk12_slide1.png', cap: '슬라이드 3은 슬라이드 1·2와 같은 그림 위에, 지금 모형이 **답해 주지 않는** 네 가지를 노란 상자로 표시했어요.', t: '(아래 표의 네 가지가 그 상자들이에요.)' },
        { table: { head: ['슬라이드 3의 라벨', '왜 지금 모형에 없나', '어떻게 얻나'], rows: [
          ['**slope of imit1**', '표에 있는 건 "baseline과의 기울기 차이"(−800)뿐. imit1 자체의 기울기 −368.3은 **손으로 더해야** 나오고 p값이 없다', '`relevel`로 imit1을 기준으로, 또는 [[emm|emmeans]]의 `emtrends`'],
          ['**slope of imit2**', '같은 이유 (−346.0)', '같음'],
          ['**diff btw imits** (두 선의 세로 간격)', '둘 다 baseline과만 비교됨. −777.9 − (−592.6) = −185.3은 구할 수 있지만 SE·p가 없다', '[[i-slide5|Helmert 2열]] 또는 `relevel`'],
          ['**diff btw imit blocks** (baseline vs 모방 덩어리)', '"두 모방 조건을 묶는" 비교는 어떤 행에도 없다', '**[[i-slide5|Helmert 1열]]** — 이것만이 유일한 길'],
        ] } },
        { note: '이 장이 수업 전체의 축이다', kind: 'src', t: '*"Slide 3 doesn\'t ask you for anything. It\'s just a reminder of some information you\'re not getting from mod1 or mod2. Just make sure you understand it before you move on."*\n\n슬라이드 1–2는 "기본 코딩으로 얻는 것", 슬라이드 3은 "그래서 못 얻는 것", 슬라이드 4–6은 "코딩을 바꿔서 얻어 내기"예요. **wk11에서 배운 대조 코딩이 왜 필요했는지**에 대한 대답이 이 구조예요.' },
        '**왜 "손으로 빼면 되지" 가 안 되나 — 다시 한번**',
        '두 계수의 차이값 자체는 맞아요. 하지만 **그 차이의 표준오차**는 두 SE를 빼거나 더해서 얻을 수 없어요. 두 추정값이 서로 **상관**되어 있기 때문이에요(둘 다 같은 절편을 기준으로 재니까). 올바른 SE는 `Var(a − b) = Var(a) + Var(b) − 2·Cov(a, b)`로 공분산까지 넣어야 나오고, 그 일을 **대조 코딩**이나 **emmeans**가 대신 해 주는 거예요.',
      ],
      quiz: [
        { type: 'mcq', q: 'treatment coding 모형에서 "두 모방 조건을 묶어 baseline과 비교"가 불가능한 이유는?', opts: [
          { t: '모든 행이 "어떤 한 수준 − 기준 수준" 꼴이라, 여러 수준을 평균 낸 덩어리를 표현하는 행이 없다', ok: true, why: '묶음 비교는 가중치를 같게 주는 대조(Helmert 1열)로만 만들어져요.' },
          { t: '수준이 3개라서', why: '수준 수와 무관해요. 코딩이 문제예요.' },
          { t: '상호작용이 있어서', why: '상호작용이 없어도 마찬가지예요.' },
        ] },
        { type: 'mcq', q: '두 계수를 빼서 구한 차이값의 p값을 알 수 없는 이유는?', opts: [
          { t: '두 추정값이 서로 상관되어 있어 차이의 표준오차에 공분산이 들어가기 때문', ok: true, why: 'Var(a−b) = Var(a) + Var(b) − 2Cov(a,b).' },
          { t: '차이값이 틀렸기 때문', why: '값 자체는 정확해요.' },
          { t: 'R이 계산을 거부해서', why: '계산할 수는 있어요 — 다만 손으로 빼서는 안 나와요.' },
        ] },
      ],
    },
    {
      id: 'i-slide4',
      title: '슬라이드 4: 계수가 곧 관측 평균의 차이임을 확인하기',
      src: 'wk12 슬라이드 4, 스크립트 112–135행',
      key: 'Likability를 빼고 `COGm ~ Task`만 적합하면, 계수는 **회귀 없이 `group_by`로 구한 평균의 차이와 정확히 같다.** "회귀가 결국 평균을 비교하는 일"임을 눈으로 확인하는 장.',
      body: [
        { code: `mod3 <- lm(COGm ~ Task, sibimit_female)
summary(mod3)`, out: `Coefficients:
            Estimate Std. Error t value Pr(>|t|)
(Intercept)   6280.5      120.8  52.008  < 2e-16 ***
Taskimit1     -603.3      173.7  -3.474 0.000619 ***
Taskimit2     -769.6      174.9  -4.399 1.69e-05 ***

Residual standard error: 1067 on 219 degrees of freedom
Multiple R-squared:  0.0904,	Adjusted R-squared:  0.08209` },
        { code: `(task_means <- sibimit_female %>%
    group_by(Task) %>%
    summarize(mean_COG = mean(COGm),
              N = n()))`, out: `      Task mean_COG  N
1 baseline 6280.462 78
2    imit1 5677.164 73
3    imit2 5510.845 71` },
        { table: { head: ['계수', '값', '`group_by` 결과로 검산'], rows: [
          ['(Intercept)', '6280.5', '= baseline 평균 **6280.46** ✔'],
          ['Taskimit1', '−603.3', '= 5677.16 − 6280.46 = **−603.30** ✔'],
          ['Taskimit2', '−769.6', '= 5510.85 − 6280.46 = **−769.62** ✔'],
        ] } },
        { note: '이 장에서 배우는 것', kind: 'tip', t: '예측변수가 **범주 하나뿐**이면, 회귀는 각 칸의 평균을 다르게 표현한 것에 지나지 않아요. 즉 `lm()`이 하는 일은 신비롭지 않아요 — **달라지는 건 "어느 평균을 기준으로 삼아 차이를 적는가"**뿐이고, 그걸 정하는 게 대조 코딩이에요.\n\n숫자 예측변수가 들어가거나 상호작용이 생기면 계수가 더는 단순한 평균 차이가 아니게 돼요. 슬라이드 1의 −1285와 여기의 −603이 다른 이유가 그것이에요 (앞은 "x = 0에서", 뒤는 "전체 평균 차이").' },
        '**R²가 왜 이렇게 떨어졌나**',
        'mod1·mod2의 R²는 0.1928이었는데 mod3는 **0.0904**예요. Likability와 그 상호작용을 뺐으니 설명력이 반으로 줄었죠. 이건 **"Likability를 빼면 안 된다"**는 뜻이 아니라, 지금 이 장은 **다른 질문(조건별 평균 차이)**에 답하는 중이라는 뜻이에요.',
        { note: 'df를 보며 확인하기', kind: 'tip', t: 'mod1·mod2는 `216 degrees of freedom`, mod3는 `219`예요. 222행에서 추정한 계수 수만큼 빠진 것이죠 (222 − 6 = 216, 222 − 3 = 219). **계수를 늘리면 자유도가 줄고, 그게 [[sel-aic|AIC/BIC]]가 벌점을 매기는 바로 그 "복잡도"**예요.' },
      ],
      quiz: [
        { type: 'mcq', q: '슬라이드 1의 `Taskimit1 = -1285`와 슬라이드 4의 `Taskimit1 = -603`이 다른 이유는?', opts: [
          { t: '앞은 "Likability = 0인 지점에서의 간격", 뒤는 "Likability를 고려하지 않은 전체 평균 차이"로, 묻는 질문이 다르다', ok: true, why: '상호작용이 있으면 간격이 x에 따라 변해요. 그중 x=0인 한 지점을 본 게 −1285.' },
          { t: '한쪽이 계산 오류', why: '둘 다 맞아요.' },
          { t: '데이터가 달라서', why: '같은 222행이에요.' },
        ] },
        { type: 'fill', q: 'imit2의 관측 평균을 계수로부터 복원하세요.', code: '6280.46 + (-769.62) = ▢', ans: [['5510.84']], why: 'group_by로 구한 5510.845와 같아요 (반올림 차이).' },
        { type: 'tf', q: '예측변수가 범주형 하나뿐인 lm의 계수는 각 집단 평균의 차이와 정확히 같다.', ans: true, why: '그래서 손으로 검산할 수 있어요. 숫자 예측변수가 끼면 더는 그렇지 않아요.' },
        { type: 'mcq', q: 'mod3의 자유도가 219인 이유는?', opts: [
          { t: '222행에서 추정한 계수 3개를 뺐기 때문', ok: true, why: 'mod1은 계수 6개라 216이에요.' },
          { t: '결측치가 3개라서', why: '결측이 아니라 추정한 모수 수예요.' },
          { t: '집단이 3개라서', why: '우연히 숫자가 같을 뿐이에요.' },
        ] },
      ],
    },
    {
      id: 'i-slide5',
      title: '슬라이드 5: Helmert로 "묶음 비교"와 grand mean 얻기',
      src: 'wk12 슬라이드 5, 스크립트 138–164행',
      key: '슬라이드가 요구한 세 숫자(`grand mean = 5823`, `686`, `166`)를 보면 **절편이 전체 평균**이고 **두 비교가 "baseline vs 모방 덩어리"와 "imit1 vs imit2"**임을 알 수 있다 → 열의 합이 0인 **Helmert**가 필요하다.',
      body: [
        '**① 슬라이드의 숫자에서 코딩을 역산하기**',
        { table: { head: ['슬라이드가 요구한 값', '무엇을 뜻하나', '그러므로 필요한 것'], rows: [
          ['`grand mean = 5823`', '절편이 **기준 수준의 평균이 아니라 전체 평균**', '**열의 합이 0**인 코딩'],
          ['`686`', 'baseline과 **모방 두 조건을 묶은 덩어리**의 차이', '같은 부호를 두 수준에 몰아 주는 열'],
          ['`166`', 'imit1과 imit2의 직접 비교', 'baseline을 0으로 빼는 열'],
        ] } },
        { code: `sibimit_female$Task_helm <- sibimit_female$Task

contrasts(sibimit_female$Task_helm) <- cbind(
  "baseline.vs.imits" = c(2/3, -1/3, -1/3),
  "imit1.vs.imit2"    = c(0,    1/2,  -1/2))
contrasts(sibimit_female$Task_helm)`, out: '         baseline.vs.imits imit1.vs.imit2\nbaseline         0.6666667            0.0\nimit1           -0.3333333            0.5\nimit2           -0.3333333           -0.5' },
        { code: `mod4 <- lm(COGm ~ Task_helm, sibimit_female)
summary(mod4)`, out: `Coefficients:
                           Estimate Std. Error t value Pr(>|t|)
(Intercept)                 5822.82      71.64  81.284  < 2e-16 ***
Task_helmbaseline.vs.imits   686.46     149.94   4.578 7.86e-06 ***
Task_helmimit1.vs.imit2      166.32     177.77   0.936    0.351

Residual standard error: 1067 on 219 degrees of freedom
Multiple R-squared:  0.0904,	Adjusted R-squared:  0.08209` },
        '**② 검산**',
        { table: { head: ['계수', '값', '검산 (baseline 6280.46, imit1 5677.16, imit2 5510.85)'], rows: [
          ['(Intercept)', '5822.82', '(6280.46 + 5677.16 + 5510.85) ÷ 3 = **5822.82** ✔'],
          ['baseline.vs.imits', '686.46', '6280.46 − (5677.16 + 5510.85)/2 = **686.46** ✔'],
          ['imit1.vs.imit2', '166.32', '5677.16 − 5510.85 = **166.32** ✔'],
        ] } },
        '**③ 이 표가 말해 주는 결론**',
        '- **686.46, p < .001**: 모방 과제에서는 baseline보다 COG가 686 Hz 낮다. **모방이라는 행위 자체의 효과가 분명히 있다.**\n- **166.32, p = .351**: imit1과 imit2 사이에는 **차이를 확인할 수 없다.** 두 번째 모방이 더 심해지지는 않는다.\n\nmod3(treatment)에서는 이 두 문장을 모두 쓸 수 없었어요. −603.3과 −769.6 두 계수가 있었지만, "둘을 묶으면?"도 "둘의 차이는?"도 표에 없었거든요.',
        { note: 'grand mean은 또 unweighted', kind: 'tip', t: '`mean(sibimit_female$COGm)` = **5835.94**(관측치 222개의 평균, weighted)이지만 절편은 **5822.82**(세 칸 평균의 평균, unweighted)예요. n이 78/73/71로 다르기 때문이에요. [[c-simple|wk11 simple coding]]에서 본 그 구분이 그대로 반복돼요.' },
        { note: '교수 답안(key)과 부호가 반대인 곳', kind: 'warn', t: 'wk12 **key**는 2열을 `"imit1.vs.imit2." = c(0, -.5, .5)`로 썼어요. 즉 imit2에 양수를 줬으니 계수가 **−166.32**로 나와요.\n\n값의 크기와 p값(0.351)은 완전히 같고 **부호만** 달라요. 어느 쪽이 맞느냐가 아니라, **"내가 어느 쪽에서 어느 쪽을 뺐는지"를 알고 보고하면 된다**는 이야기예요. 슬라이드의 라벨은 `166`(부호 없이)이라 둘 다 그림과 맞아요.' },
      ],
      quiz: [
        { type: 'mcq', q: '슬라이드가 "grand mean = 5823"을 요구한 것만으로 알 수 있는 것은?', opts: [
          { t: '대조 행렬의 각 열의 합이 0이어야 한다 (treatment coding으로는 불가능)', ok: true, why: '절편이 전체 평균이 되는 조건이에요.' },
          { t: 'Helmert coding이어야만 한다', why: 'simple이나 sum도 절편은 grand mean이에요. Helmert가 필요한 건 686·166 때문이에요.' },
          { t: '중심화를 해야 한다', why: '중심화는 숫자 변수에 하는 일이에요. 여기는 범주만 있어요.' },
        ] },
        { type: 'fill', q: '1열 계수를 검산하세요.', code: '6280.46 - (5677.16 + 5510.85)/2 = ▢', ans: [['686.46']], why: 'baseline에서 모방 두 조건의 평균을 뺀 값.' },
        { type: 'mcq', q: '`imit1.vs.imit2 = 166.32, p = .351`로 쓸 수 있는 문장은?', opts: [
          { t: '두 모방 블록 사이의 차이는 0과 구별되지 않는다 — 두 번째 모방에서 더 심해진다는 근거가 없다', ok: true, why: 'p ≥ .05는 "차이가 없음의 증명"이 아니라 "구별하지 못함"이에요.' },
          { t: 'imit1과 imit2는 완전히 같다', why: '유의하지 않음 ≠ 같음.' },
          { t: '모방 효과 자체가 없다', why: '모방 효과(686.46)는 p < .001로 매우 유의해요.' },
        ] },
        { type: 'mcq', q: 'mod3와 mod4의 R²가 둘 다 0.0904인 이유는?', opts: [
          { t: '같은 예측변수(Task)로 같은 세 칸의 평균을 적합한, **같은 모형**이기 때문 — 계수의 표현만 다르다', ok: true, why: '대조 코딩은 모형의 설명력을 바꾸지 않아요.' },
          { t: '우연', why: '구조적으로 같아요.' },
          { t: 'Helmert가 설명력을 보존하도록 설계되어서', why: '어떤 대조 코딩이든 마찬가지예요.' },
        ] },
      ],
    },
    {
      id: 'i-slide6',
      title: '슬라이드 6: 중심화 × Helmert — 여섯 계수 전부 검산하기',
      src: 'wk12 슬라이드 6, 스크립트 167–193행',
      key: '"새로 만들 건 없다"는 힌트대로 **슬라이드 2의 중심화 변수 × 슬라이드 5의 Helmert 코딩**을 곱하면 끝. 그러면 단독 행이 **평균 기울기**가 되고, 상호작용 행이 **"기울기들의 묶음 비교"**가 된다.',
      body: [
        { code: `mod5 <- lm(COGm ~ TalkerLikability_c * Task_helm, sibimit_female)
summary(mod5)`, out: `Coefficients:
                                              Estimate Std. Error t value Pr(>|t|)
(Intercept)                                    5821.73      67.97  85.652  < 2e-16 ***
TalkerLikability_c                              -94.16      73.91  -1.274    0.204
Task_helmbaseline.vs.imits                      685.24     142.25   4.817 2.74e-06 ***
Task_helmimit1.vs.imit2                         185.28     168.70   1.098    0.273
TalkerLikability_c:Task_helmbaseline.vs.imits   788.85     153.99   5.123 6.66e-07 ***
TalkerLikability_c:Task_helmimit1.vs.imit2      -22.36     184.19  -0.121    0.903

Residual standard error: 1012 on 216 degrees of freedom
Multiple R-squared:  0.1928,	Adjusted R-squared:  0.1741` },
        '**① 세 선의 높이와 기울기부터 적어 두기** (mod2에서 복원)',
        { table: { head: ['선', 'x = 0(평균 호감도)에서의 높이', '기울기'], rows: [
          ['baseline', '6278.6', '+431.7'],
          ['imit1', '6278.6 − 592.6 = 5686.0', '431.7 − 800.0 = −368.3'],
          ['imit2', '6278.6 − 777.9 = 5500.7', '431.7 − 777.7 = −346.0'],
        ] } },
        '**② 여섯 계수 전부 검산**',
        { table: { head: ['슬라이드 라벨', '계수', '값', '검산'], rows: [
          ['`intercept = 5822`', '(Intercept)', '5821.73', '(6278.6 + 5686.0 + 5500.7) ÷ 3 = **5821.8** ✔ — x = 0에서 **세 선 높이의 평균**'],
          ['`mean slope = -94`', 'TalkerLikability_c', '−94.16', '(431.7 − 368.3 − 346.0) ÷ 3 = **−94.2** ✔ — **세 기울기의 평균**'],
          ['`685`', 'baseline.vs.imits', '685.24', '6278.6 − (5686.0 + 5500.7)/2 = **685.2** ✔ — x = 0에서 baseline과 모방 덩어리의 높이 차'],
          ['`185`', 'imit1.vs.imit2', '185.28', '5686.0 − 5500.7 = **185.3** ✔ — x = 0에서 두 모방 선의 높이 차'],
          ['`diff btw baseline & imit slopes = 789`', '상호작용 1', '788.85', '431.7 − (−368.3 − 346.0)/2 = **788.9** ✔ — baseline 기울기 − 모방 기울기들의 평균'],
          ['`diff btw imit slopes = 22`', '상호작용 2', '−22.36', '−368.3 − (−346.0) = **−22.3** ✔ — imit1 기울기 − imit2 기울기'],
        ] } },
        '**③ 이 표가 왜 가장 좋은 표인가**',
        { table: { head: ['질문', 'mod1/mod2 (treatment)', 'mod5 (중심화 + Helmert)'], rows: [
          ['Likability의 **평균적인** 효과는?', '없음 (431.7은 baseline만의 기울기)', '**−94.2, p = .204** → 전체적으로는 효과 없음'],
          ['모방이 COG를 낮추는가?', '두 계수로 흩어져 있음', '**685.2, p < .001** → 분명히 낮춘다'],
          ['모방하면 Likability 효과가 **달라지는가**?', '두 계수(−800, −778)로 흩어져 있음', '**788.9, p < .001** → 분명히 달라진다'],
          ['두 모방 블록이 서로 다른가?', '없음', '185.3 (p = .273), 기울기 −22.4 (p = .903) → **차이 없음**'],
        ] } },
        { note: '부호가 뒤집히는 자리를 꼭 보세요', kind: 'warn', t: '`TalkerLikability_c` 행이 mod2에서는 **+431.7 (p < .001)**, mod5에서는 **−94.2 (p = .204)**예요.\n\n틀린 게 아니라 **다른 질문에 대한 답**이에요.\n- mod2: "**baseline 조건에서** 호감도의 효과는?" → +431.7, 유의함\n- mod5: "**세 조건을 평균하면** 호감도의 효과는?" → −94.2, 유의하지 않음\n\n논문에서 "main effect of X"라고 쓰여 있을 때 **어느 쪽인지 반드시 확인해야 하는 이유**예요. Wade (2022)가 `Dialect`를 sum coded로 둔 것도 "주효과가 두 방언 집단 **모두**를 가리키게" 하려는 것이었죠 ([[sel-paper|논문 읽기]]).' },
        { note: '이 데이터의 이야기 한 문단', kind: 'tip', t: '"여성 병합 화자의 권설 치찰음에서, 모방 과제는 baseline보다 중심주파수를 평균 685 Hz 낮췄다 (p < .001). 호감도의 **평균적인** 효과는 유의하지 않았으나 (−94, p = .204), 호감도와 과제의 상호작용이 유의했다 (789, p < .001): baseline에서는 모델 화자를 호감 있게 평가한 참가자일수록 COG가 높았던 반면 (+432), 모방 과제에서는 반대 방향이었다 (−368, −346). 두 모방 블록 사이에는 높이에서도 기울기에서도 차이가 없었다 (p = .273, p = .903)."' },
      ],
      quiz: [
        { type: 'mcq', q: '`TalkerLikability_c = -94.16`의 정확한 뜻은?', opts: [
          { t: '세 조건의 기울기를 평균한 값 — "평균적인" 호감도 효과', ok: true, why: 'Helmert처럼 열 합이 0인 코딩에서는 단독 행이 평균 효과가 돼요.' },
          { t: 'baseline에서의 호감도 효과', why: '그건 +431.7 (treatment coding일 때).' },
          { t: '호감도가 1 늘 때 COG가 94 낮아진다는 유의한 효과', why: 'p = .204라 0과 구별되지 않아요.' },
        ] },
        { type: 'fill', q: '`mean slope`를 세 기울기로 검산하세요.', code: '(431.7 + (-368.3) + (-346.0)) / 3 = ▢', ans: [['-94.2']], why: '출력의 −94.16과 같아요.' },
        { type: 'mcq', q: '상호작용 계수 788.85의 뜻은?', opts: [
          { t: 'baseline 선의 기울기가, 두 모방 선 기울기의 평균보다 789만큼 크다', ok: true, why: '431.7 − (−357.15) = 788.85. "기울기의 묶음 비교"예요.' },
          { t: 'baseline 선이 모방 선보다 789 높다', why: '높이 차이는 685.24 (상호작용이 아닌 범주 행).' },
          { t: '호감도가 789만큼 COG를 올린다', why: '상호작용은 효과의 차이지 효과 자체가 아니에요.' },
        ] },
        { type: 'mcq', q: 'mod5의 R²가 mod1·mod2와 같은 0.1928인 이유는?', opts: [
          { t: '중심화도 대조 코딩도 모형의 적합 자체는 바꾸지 않기 때문 — 같은 여섯 모수, 같은 예측값', ok: true, why: '좌표만 바꿔 적은 같은 모형이에요.' },
          { t: 'Helmert가 설명력을 높여서', why: '설명력은 그대로예요.' },
          { t: '우연', why: '구조적으로 같아요.' },
        ] },
        { type: 'order', q: '슬라이드가 준 라벨에서 모형을 역산하는 순서로 놓으세요.', lines: [
          '절편이 "기준 수준의 평균"인가 "전체 평균"인가를 본다 → 열 합이 0인 코딩이 필요한지 결정',
          'x축 라벨이 원점수인가 centered인가를 본다 → 중심화 여부 결정',
          '비교가 "한 수준 vs 기준"인가 "묶음 vs 묶음"인가를 본다 → 열의 가중치를 설계',
          'contrasts()<- 로 넣고 lm()을 돌린다',
          '계수를 조건별 평균·기울기로 검산한다',
        ], why: '절편 → x의 0 → 비교의 모양 → 적합 → 검산. 이 순서가 wk12 연습의 사고 흐름이에요.' },
      ],
    },
  ],
});

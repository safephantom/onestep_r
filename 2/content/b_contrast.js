/* 단원 ctr: wk11 대조 코딩 — 같은 모형, 다른 질문 */
RS.units.push({
  id: 'ctr',
  title: '대조 코딩: 계수 표에 "내가 보고 싶은 비교"를 띄우기',
  short: '데이터 준비의 함정 둘, contrasts() 행렬 읽기, treatment · relevel · simple · sum · Helmert 다섯 가지와 각각이 주는/못 주는 비교',
  desc: '`wk11_contrast coding.R` 전체. 같은 데이터·같은 `lm()`인데 **범주를 숫자로 바꾸는 방식**만 바꿔서 모형 다섯 개를 만들어요. 예측값도 R²도 전혀 바뀌지 않아요 — 바뀌는 건 **표에 어떤 비교가 적히는가**입니다.',
  lessons: [
    {
      id: 'c-setup',
      title: '데이터 준비: 남성·병합·권설음, 그리고 함정 두 개',
      src: 'wk11_contrast coding.R 1–45행',
      key: '분석 전에 **조건을 좁혀 세 수준짜리 `Task`만 남긴다**. 그 과정에서 `droplevels()`가 왜 필요한지, `summarize <- dplyr::summarize`가 왜 맨 위에 있는지, 그리고 스크립트에 숨어 있는 **끊긴 파이프**를 짚는다.',
      body: [
        { code: `library(tidyverse)
library(broom)
summarize <- dplyr::summarize
library(Hmisc)

sibimit <- read_csv("QuantAnalysis_data/sib_imit_data.csv")

sibimit <- sibimit %>%
  mutate(Task = as_factor(Task))
levels(sibimit$Task)`, out: '[1] "baseline" "imit1"    "imit2"    "model"' },
        '**① `summarize <- dplyr::summarize`가 맨 위에 있는 이유**',
        '`library(Hmisc)`를 부르면 Hmisc의 `summarize()`가 dplyr의 것을 **가립니다(masking)**. 나중에 부른 패키지가 이기기 때문이에요. 그래서 **미리** "앞으로 `summarize`라고 쓰면 dplyr 것을 뜻한다"고 못박아 둔 거예요.',
        { note: '같은 함정, 다른 이름', kind: 'warn', t: '스크립트 끝에 `# MASS also has a select() function`이라는 주석이 있어요. `MASS`를 부르면 `select()`가 dplyr 것이 아니게 돼서 `select(Subject, Task, COGm)`이 이상하게 동작해요. 이럴 때 쓰는 영구 해법이 **`dplyr::select(...)`처럼 패키지 이름을 붙이는 것**이에요. Ⅰ에서 `View`·`view` 차이로 헷갈렸던 것과 같은 종류의 문제예요.' },
        '**② 조건 좁히기와 `droplevels()`**',
        { code: `sibimit_male <- sibimit %>%
  filter(Gender == "M",
         MergerStatus == "MERGED",
         Place == "retro",
         !Task == "model") %>%
          droplevels()
  select(Subject, Task, COGm)   # <- 이 줄은 파이프에 연결되어 있지 않다!`, out: '# sibimit_male: 504행\n# levels(sibimit_male$Task): "baseline" "imit1" "imit2"' },
        { table: { head: ['거른 조건', '왜'], rows: [
          ['`Gender == "M"`', '성별에 따라 치찰음 주파수대가 크게 달라서, 한쪽만 봐야 Task 효과가 묻히지 않는다'],
          ['`MergerStatus == "MERGED"`', '병합 화자와 비병합 화자는 애초에 다른 체계 — 한 집단만 (wk12 사후검정에서는 **두 집단을 같이** 본다)'],
          ['`Place == "retro"`', '권설음 한 조음 위치만'],
          ['`!Task == "model"`', '**모델 음성 자체**는 참가자의 발화가 아니다. 이걸 빼야 Task가 baseline / imit1 / imit2 **세 수준**이 된다'],
        ] } },
        { note: '`droplevels()`가 없으면', kind: 'warn', t: '`as_factor()`로 이미 factor를 만든 뒤에 `filter()`로 행을 지우면, **쓰이지 않는 수준 `model`이 그대로 남아 있어요.** 그 상태에서 `contrasts(Task) <- cbind(...)`처럼 3×2 행렬을 넣으면 *"contrast 행렬의 행의 개수가 잘못되었습니다"* 에러가 나요 (R은 아직 4수준이라고 믿으니까요). `droplevels()`는 "실제로 안 쓰는 수준을 버려라"예요. **대조 코딩을 직접 지정하기 전에는 반드시 확인하세요.**' },
        { note: '끊긴 파이프 — 실제 스크립트의 오타', kind: 'warn', t: '`droplevels()` 다음 줄의 `select(Subject, Task, COGm)` 앞에는 `%>%`가 없어요. 그래서 R은 앞 줄까지로 할당을 끝내고, `select(...)`를 **독립된 명령**으로 실행하려다 에러를 냅니다. 다행히 `sibimit_male`은 이미 만들어져 있고 뒤 코드가 열을 다 쓰지 않으므로 분석 결과에는 영향이 없어요. (오히려 `select`로 열을 줄였다면 `Subject`가 필요한 뒤 코드가 돌아갔을지 확인해야 했겠죠.)' },
        '**③ 그림 두 장: 원자료와 피험자 평균**',
        { code: `ggplot(sibimit_male, aes(Task, COGm)) +
  geom_boxplot()`, img: 'wk11_box.png' },
        { code: `(sibimit_male_summary <- sibimit_male %>%
    group_by(Subject, Task) %>%
    summarize(mean_COG = mean(COGm),
              N = n()))

(sibimit_male_summary_plot <- ggplot(sibimit_male_summary, aes(Task, mean_COG)) +
  stat_summary(fun.data = 'mean_cl_boot') +
  geom_hline(aes(yintercept = mean(mean_COG)), lty = 2, color = "purple"))`, img: 'wk11_meancl.png', out: '# sibimit_male_summary: 54행 (피험자 18명 x Task 3)\n#    Subject     Task mean_COG  N\n# 1      CSL baseline 5274.600 10\n# 2      CSL    imit1 4802.444  9\n# 3      CSL    imit2 5128.667  9\n# ...' },
        '두 번째 그림이 중요한 이유: **한 사람이 여러 번 발화했기 때문에** 원자료 상자그림은 "사람"과 "조건"의 변이가 섞여 있어요. 피험자별로 먼저 평균을 내면 **점 하나 = 사람 한 명**이 되죠. `stat_summary(fun.data = "mean_cl_boot")`은 Hmisc의 함수로 **평균과 부트스트랩 95% 신뢰구간**을 그려요. 보라색 점선은 **세 조건을 통틀어 본 평균**(grand mean)이고, 이 선이 [[c-simple|simple coding]]과 [[c-sum|sum coding]]에서 절편으로 올라오게 됩니다.',
        { note: '이 "피험자별 평균 내기"는 임시방편이다', kind: 'tip', t: '한 사람에게서 여러 번 잰 데이터를 다루는 깔끔한 방법은 **[[lmer|혼합효과 모형]]**이에요 (wk13). wk11에서는 아직 `lm()`만 쓰므로, 그림에서라도 사람 단위로 요약해 본 거예요. 즉 이 그림은 "곧 lmer가 필요해진다"는 예고편이에요.' },
      ],
      quiz: [
        { type: 'mcq', q: '`!Task == "model"`로 모델 발화를 빼는 이유는?', opts: [
          { t: '모델 음성은 참가자의 발화가 아니라 **따라 할 대상**이므로, 참가자의 baseline/imit1/imit2 비교에 섞이면 안 된다', ok: true, why: '이걸 빼야 Task가 세 수준이 되고, 대조 코딩 행렬도 3행이 돼요.' },
          { t: '결측치가 많아서', why: '결측 때문이 아니에요.' },
          { t: '남성 화자가 아니라서', why: '성별은 `Gender == "M"`이 따로 처리해요.' },
        ] },
        { type: 'mcq', q: '`filter()`로 "model" 행을 지웠는데 `levels()`에 여전히 "model"이 보인다. 왜?', opts: [
          { t: 'factor의 수준 목록은 행을 지워도 자동으로 줄지 않는다 — `droplevels()`가 필요하다', ok: true, why: 'Ⅰ의 forcats 단원에서 본 그대로예요. 여기서는 대조 행렬 크기 때문에 치명적이 돼요.' },
          { t: '`filter()`가 실패했다', why: '행은 제대로 지워졌어요. 수준 목록만 남은 거예요.' },
          { t: '`as_factor()`를 다시 불러야 한다', why: '`as_factor()`는 이미 factor인 것의 안 쓰는 수준을 지우지 않아요.' },
        ] },
        { type: 'mcq', q: '3수준 factor에 2열짜리 대조 행렬을 넣었는데 "contrast 행렬의 행의 개수가 잘못되었습니다"가 나온다면?', opts: [
          { t: '쓰이지 않는 수준이 남아 실제로는 4수준이다 — `droplevels()`를 하지 않았다', ok: true, why: '대조 행렬은 **수준 수 × (수준 수 − 1)** 이어야 해요.' },
          { t: '열을 하나 더 넣어야 한다', why: '3수준이면 열은 2개가 맞아요.' },
          { t: '`cbind` 대신 `rbind`를 써야 한다', why: '열(비교) 단위로 묶는 게 맞아요.' },
        ] },
        { type: 'mcq', q: '`summarize <- dplyr::summarize`를 `library(Hmisc)` **앞에** 쓰면 어떻게 되나?', opts: [
          { t: '소용이 없다 — 나중에 부른 Hmisc가 다시 가려 버린다', ok: true, why: '그래서 스크립트는 Hmisc 바로 앞이 아니라, 쓰기 직전에 못박는 순서를 취했어요. 가장 안전한 건 `dplyr::summarize()`처럼 매번 붙이는 것.' },
          { t: '똑같이 동작한다', why: '`library()`가 덮어써요.' },
          { t: '에러가 난다', why: '에러는 아니고, 조용히 가려져요 — 그래서 더 위험해요.' },
        ] },
      ],
    },
    {
      id: 'c-matrix',
      title: '`contrasts()`: 범주가 숫자로 바뀌는 바로 그 자리',
      src: 'wk11 48–60행',
      key: '`lm()`은 "baseline"이라는 **글자를 모른다.** 범주형 변수는 계산 전에 **숫자 열 (수준 수 − 1)개**로 바뀌고, 그 변환표가 `contrasts(변수)`다. 계수 표의 각 행은 **그 열이 1 늘 때 y가 얼마나 변하는가**이다.',
      body: [
        { code: `contrasts(sibimit_male$Task)`, out: '         imit1 imit2\nbaseline     0     0\nimit1        1     0\nimit2        0     1' },
        '**읽는 법**: 행 = factor의 수준, 열 = 모형이 실제로 쓰는 **숫자 변수**. 열 이름이 그대로 계수 이름(`Taskimit1`, `Taskimit2`)이 돼요.',
        { table: { head: ['Task', '`imit1` 열', '`imit2` 열', '모형이 계산하는 예측값'], rows: [
          ['baseline', '0', '0', '절편'],
          ['imit1', '1', '0', '절편 + `Taskimit1`'],
          ['imit2', '0', '1', '절편 + `Taskimit2`'],
        ] } },
        '그래서 **세 수준이 열 두 개로 표현**돼요. 왜 세 개가 아니라 두 개일까요? 절편이 이미 "기준점" 하나를 쓰고 있으니, 나머지 둘만 있으면 세 칸을 전부 표현할 수 있어요. 열이 세 개면 정보가 겹쳐서 계산이 불가능해져요 (수준 수 − 1이 늘 지켜지는 이유).',
        '**① 계수의 뜻은 "열이 1 늘 때"로 정해진다**',
        '이게 대조 코딩의 전부예요. `Taskimit1` 계수 = **`imit1` 열이 0에서 1로 갈 때 y의 변화** = imit1 평균 − baseline 평균. 열을 다르게 만들면, 같은 데이터에서 **다른 비교**가 계수로 나와요.',
        '**② 두 가지 불변량**',
        { note: '코딩을 바꿔도 절대 안 바뀌는 것', kind: 'tip', t: '- 각 칸의 **예측값**(= 각 Task의 평균)\n- **Residual standard error, R², F통계량, 전체 p값**\n\n**바뀌는 것**: 절편과 각 행의 Estimate·SE·t·p, 그리고 행의 **이름**.\n\n즉 대조 코딩은 *같은 사실을 다른 각도에서 적는 일*이에요. 뒤에 나올 다섯 모형의 `Multiple R-squared`가 전부 **0.2195**로 똑같은 것을 확인해 보세요.' },
        '**③ 대조를 직접 지정하는 법**',
        { code: `# 열 하나 = 비교 하나. 행 순서는 levels() 순서와 같아야 한다
contrasts(sibimit_male$Task_simple) <- cbind(
  "imit1.vs.baseline" = c(-1/3,  2/3, -1/3),
  "imit2.vs.baseline" = c(-1/3, -1/3,  2/3))`, run: false },
        '`cbind()`의 이름(`"imit1.vs.baseline"`)이 그대로 **계수 이름**이 돼요. 즉 **이름은 내가 붙이는 라벨일 뿐**이고, 실제 뜻은 숫자가 정해요. (실제로 wk11의 Helmert 라벨 하나는 방향이 이름과 반대예요 — [[c-helm|Helmert]]에서 확인해요.)',
        { note: '수업이 알려 준 참고 사이트', kind: 'src', t: '스크립트 맨 위: *"Here is a super useful website that gives some general templates for creating contrast matrices"* — UCLA의 contrast coding 정리 페이지예요. 수업에서는 그중 **treatment / simple / sum / Helmert**(와 기준 바꾸기)를 골라 다뤘어요.' },
      ],
      quiz: [
        { type: 'mcq', q: '3수준 factor의 대조 행렬이 3행 × 2열인 이유는?', opts: [
          { t: '수준은 3개지만, 절편이 기준 하나를 담당하므로 **수준 수 − 1**개의 숫자 열이면 세 칸을 모두 표현할 수 있다', ok: true, why: '열을 3개 쓰면 정보가 겹쳐 모형이 풀리지 않아요.' },
          { t: 'R의 제한일 뿐 이론적 이유는 없다', why: '수학적인 이유가 있어요 (완전 공선성).' },
          { t: '열 하나는 항상 비워 둔다', why: '비워 두는 게 아니라, 애초에 두 개로 충분해요.' },
        ] },
        { type: 'mcq', q: '`contrasts()` 행렬에서 `imit1` 열의 값이 baseline=0, imit1=1, imit2=0이다. `Taskimit1` 계수의 뜻은?', opts: [
          { t: 'imit1 평균 − baseline 평균', ok: true, why: '그 열이 0에서 1로 갈 때의 y 변화. imit2는 이 열이 0이라 관여하지 않아요.' },
          { t: 'imit1의 평균값', why: '평균이 아니라 기준과의 차이예요.' },
          { t: 'imit1과 imit2의 차이', why: 'imit2 열이 따로 있어요.' },
        ] },
        { type: 'tf', q: '대조 코딩을 바꾸면 모형의 R²와 예측값도 바뀐다.', ans: false, why: '같은 모형을 다른 좌표로 적은 것일 뿐이에요. wk11의 다섯 모형 모두 R² = 0.2195, RSE = 1047로 동일해요.' },
        { type: 'mcq', q: '`cbind("A.vs.B" = c(-1, 1, 0), ...)`에서 이름 `"A.vs.B"`의 역할은?', opts: [
          { t: '계수 표에 찍힐 라벨일 뿐 — 실제 비교의 방향은 숫자가 정한다', ok: true, why: '이름을 잘못 붙여도 R은 말리지 않아요. 숫자를 보고 방향을 확인해야 해요.' },
          { t: '이 이름을 보고 R이 비교를 계산한다', why: 'R은 숫자만 봐요.' },
          { t: '아무 효과 없는 주석이다', why: '계수 이름으로 쓰이니 아주 유용해요.' },
        ] },
      ],
    },
    {
      id: 'c-treat',
      title: 'Treatment coding (기본값): 무엇을 얻고 무엇을 못 얻나',
      src: 'wk11 63–78행 — "what information/comparison(s) do you NOT get directly?"',
      key: 'R의 기본. **첫 수준이 기준**이고, 각 계수는 "그 수준 − 기준". 절편은 **기준 수준의 평균**. 얻지 못하는 것은 **기준이 끼지 않은 비교**(여기서는 imit1 vs imit2)와 **전체 평균**.',
      body: [
        { code: `mod1 <- lm(COGm ~ Task, sibimit_male)
tidy(mod1)
summary(mod1)`, out: `# A tibble: 3 x 5
  term        estimate std.error statistic   p.value
  <chr>          <dbl>     <dbl>     <dbl>     <dbl>
1 (Intercept)    6262.      78.1     80.2  4.64e-288
2 Taskimit1      -982.     113.      -8.68 5.75e- 17
3 Taskimit2     -1277.     114.     -11.2  2.65e- 26

Coefficients:
            Estimate Std. Error t value Pr(>|t|)
(Intercept)  6261.58      78.05  80.224   <2e-16 ***
Taskimit1    -982.35     113.22  -8.676   <2e-16 ***
Taskimit2   -1277.01     113.59 -11.242   <2e-16 ***

Residual standard error: 1047 on 501 degrees of freedom
Multiple R-squared:  0.2195,	Adjusted R-squared:  0.2163
F-statistic: 70.43 on 2 and 501 DF,  p-value: < 2.2e-16` },
        { note: '`tidy()`는 무엇인가', kind: 'tip', t: 'broom 패키지의 함수로, `summary()`의 계수 표를 **tibble로** 돌려줘요. 숫자를 뽑아 쓰거나 ggplot으로 그릴 때 편해요. 보여 주는 내용은 `summary()`의 계수 표와 같아요 (R²·F는 `glance()`가 따로 줍니다). Ⅰ wk7에서 본 그대로예요.' },
        '**① 계수와 평균 맞춰 보기**',
        { table: { head: ['Task', '관측 평균', '모형이 적는 방식'], rows: [
          ['baseline', '**6261.58**', '(Intercept)'],
          ['imit1', '5279.23', '6261.58 + (−982.35)'],
          ['imit2', '4984.57', '6261.58 + (−1277.01)'],
        ] } },
        '즉 Estimate 두 개는 **"따라 말하면 baseline보다 COG가 982 Hz(imit1), 1277 Hz(imit2) 낮아진다"**예요. 둘 다 p < .001이니 "모방 과제에서 치찰음 중심주파수가 유의하게 내려간다"고 말할 수 있어요.',
        '**② 스크립트의 질문에 답하기**',
        { note: '"what information/comparison(s) do you NOT get directly in the model output with this coding scheme?"', kind: 'src', t: '**① imit1 vs imit2 비교.** 둘 다 baseline과만 비교돼 있어요. 두 계수의 차(−1277.01 − (−982.35) = −294.66)를 손으로 구할 수는 있지만, **그 차이의 SE와 p값은 표에 없어요.** 표준오차는 단순히 빼지지 않거든요 (두 추정값이 서로 상관되어 있어서).\n\n**② 전체 평균(grand mean).** 절편은 baseline 평균이지 전체 평균이 아니에요.\n\n**③ "모방 전체 vs baseline"** 같은 묶음 비교. imit1과 imit2를 한 덩어리로 보는 비교는 어느 행에도 없어요.\n\n→ ①을 p값과 함께 얻는 길이 두 가지예요: **기준을 바꾸거나**([[c-relevel|relevel]]), **코딩을 바꾸거나**([[c-helm|Helmert]]). 혹은 **[[emm|사후검정(emmeans)]]**으로 모든 짝을 한 번에.' },
        '**③ 왜 baseline이 기준인가**',
        '`as_factor()`는 **데이터에 나타난 순서**로 수준을 정해요 (알파벳 순이 아니라!). 이 파일은 baseline 행이 먼저 나오니 baseline이 1번 수준이 되고, 기본 treatment coding이 그걸 기준으로 삼아요. 다행히 의미상으로도 적절한 기준이었죠.',
        { note: '`factor()` vs `as_factor()`', kind: 'warn', t: '- `factor(x)` (base R): **알파벳 순**으로 수준을 정한다\n- `as_factor(x)` (forcats): **등장 순서**대로 정한다\n\n같은 열에 어느 것을 쓰느냐에 따라 기준 수준이 달라지고, 그러면 계수 표 전체가 달라져요. Ⅰ의 wk8 `neutralization` 예제에서 `voiced`가 기준이 되었던 것은 **알파벳 순**(`read.csv`가 만든 factor) 때문이었어요.' },
      ],
      quiz: [
        { type: 'fill', q: 'treatment coding 출력에서 imit2의 평균을 구하세요.', code: '6261.58 + (-1277.01) = ▢', ans: [['4984.57']], why: '범주 행은 기준과의 차이. 절편에 더해야 그 칸의 평균이 돼요.' },
        { type: 'mcq', q: '이 표에서 **직접** 읽을 수 없는 것은?', opts: [
          { t: 'imit1과 imit2 차이가 유의한지 (그 비교의 p값)', ok: true, why: '두 계수를 빼서 차이값은 구할 수 있지만 SE·p는 못 구해요.' },
          { t: 'baseline의 평균', why: '절편 6261.58이 바로 그 값이에요.' },
          { t: 'imit2가 baseline보다 낮은지', why: '`Taskimit2` = −1277.01, p < .001.' },
        ] },
        { type: 'mcq', q: '`(Intercept)` 행의 p값(< 2e-16)이 뜻하는 것은?', opts: [
          { t: '"baseline 조건의 COG 평균이 0인가?"를 검정한 것 — 주파수가 0 Hz일 리 없으니 관심 밖이다', ok: true, why: 'Ⅰ에서 본 그대로예요. 절편의 p는 대개 의미가 없어요.' },
          { t: '모형 전체가 유의하다는 뜻', why: '그건 맨 아래 F통계량의 p값이에요.' },
          { t: 'baseline이 다른 조건과 다르다는 뜻', why: '그건 `Taskimit1`·`Taskimit2` 행이 말해요.' },
        ] },
        { type: 'mcq', q: '데이터에 `imit1` 행이 맨 처음 나오도록 정렬한 뒤 `as_factor()`를 했다면?', opts: [
          { t: 'imit1이 기준이 되어 계수 표가 완전히 달라진다 (모형의 설명력은 그대로)', ok: true, why: '`as_factor()`는 등장 순서를 따라요. 기준이 바뀌면 절편과 모든 행의 뜻이 바뀌어요.' },
          { t: '알파벳 순이라 baseline이 그대로 기준', why: '그건 `factor()`의 동작이에요.' },
          { t: '에러가 난다', why: '아무 경고 없이 조용히 달라져요 — 그래서 `levels()` 확인이 필요해요.' },
        ] },
      ],
    },
    {
      id: 'c-relevel',
      title: '`relevel()`: 기준만 옮겨도 새 비교가 보인다',
      src: 'wk11 81–90행 — "now what information do you not get?"',
      key: '`relevel(Task, "imit1")`은 **코딩 방식은 그대로(treatment) 두고 기준 수준만** 바꾼다. 그러면 imit1 vs imit2 비교가 **p값과 함께** 표에 올라오고, 대신 baseline vs imit2 비교가 사라진다.',
      body: [
        { code: `sibimit_male <- sibimit_male %>%
  mutate(Task2 = relevel(Task, "imit1"))

contrasts(sibimit_male$Task2)`, out: '         baseline imit2\nimit1           0     0\nbaseline        1     0\nimit2           0     1' },
        { code: `mod2 <- lm(COGm ~ Task2, sibimit_male)
tidy(mod2)`, out: `# A tibble: 3 x 5
  term          estimate std.error statistic   p.value
  <chr>            <dbl>     <dbl>     <dbl>     <dbl>
1 (Intercept)      5279.      82.0     64.4  2.16e-244
2 Task2baseline     982.     113.       8.68 5.75e- 17
3 Task2imit2       -295.     116.      -2.53 1.16e-  2` },
        '**① 무엇이 새로 보이나**',
        { table: { head: ['', 'mod1 (기준 = baseline)', 'mod2 (기준 = imit1)'], rows: [
          ['절편', '6261.58 (baseline 평균)', '**5279.23 (imit1 평균)**'],
          ['baseline vs imit1', '−982.35, p < .001', '+982.35, p < .001 *(부호만 반대)*'],
          ['baseline vs imit2', '−1277.01, p < .001', '**없음**'],
          ['imit1 vs imit2', '**없음**', '**−294.66, p = .012** ← 새로 등장'],
        ] } },
        '**이것이 핵심이에요.** mod1에서 손으로 뺄 수 있었던 −294.66이, mod2에서는 **SE 116.4, t = −2.53, p = .012**를 달고 나와요. 즉 "두 번째 모방이 첫 번째보다 COG가 또 한 번 유의하게 낮아졌다"고 **말할 수 있게** 된 거예요.',
        { note: '스크립트의 질문: "now what information do you not get?"', kind: 'src', t: '**baseline vs imit2** 비교가 사라졌어요. 기준이 끼지 않은 쌍은 늘 한 개 남고, 그게 어느 쌍인지가 기준에 따라 바뀔 뿐이에요.\n\n3수준이면 가능한 짝 비교가 3개인데 treatment coding은 늘 **2개만** 보여 줘요. 그래서 어떤 기준을 골라도 하나는 빠집니다. 모든 짝을 다 보려면 [[emm|emmeans]]로 가야 해요.' },
        '**② 바뀌지 않는 것 확인**',
        '`summary(mod2)`의 R²는 여전히 0.2195, RSE는 1047, F = 70.43이에요. **같은 모형**이에요. 심지어 baseline↔imit1 비교의 |t| = 8.676과 p = 5.75e-17도 mod1과 **완전히 같아요** — 부호만 반대죠.',
        { note: '`relevel()`과 `fct_relevel()`', kind: 'tip', t: '`relevel(f, "x")`은 base R, `fct_relevel(f, "x")`는 forcats예요. 둘 다 "이 수준을 맨 앞으로"예요. forcats 쪽은 여러 개를 한꺼번에 옮기거나 순서를 통째로 지정할 수 있어요. wk12 사후검정 스크립트는 `fct_relevel(MergerStatus, "MERGED")`를 써요 — 같은 일입니다.' },
      ],
      quiz: [
        { type: 'mcq', q: 'mod1에서 −1277.01 − (−982.35) = −294.66을 직접 계산했는데도 `relevel`이 필요한 이유는?', opts: [
          { t: '차이값은 맞지만 그 차이의 **표준오차와 p값**은 두 계수를 빼서 얻을 수 없기 때문', ok: true, why: '두 추정값이 서로 상관돼 있어 SE는 단순 뺄셈이 안 돼요. mod2가 SE 116.4를 직접 줘요.' },
          { t: '계산이 틀렸기 때문', why: '값 자체는 정확히 같아요.' },
          { t: '부호가 반대로 나오기 때문', why: '부호 문제가 아니에요.' },
        ] },
        { type: 'mcq', q: 'mod2에서 사라진 비교는?', opts: [
          { t: 'baseline vs imit2', ok: true, why: '기준(imit1)이 끼지 않은 쌍이에요.' },
          { t: 'baseline vs imit1', why: '`Task2baseline` 행으로 있어요 (+982.35).' },
          { t: 'imit1 vs imit2', why: '이게 새로 생긴 쪽이에요.' },
        ] },
        { type: 'tf', q: 'mod1과 mod2는 R², RSE, F가 모두 같다.', ans: true, why: '같은 모형의 다른 표현이에요. 바뀐 건 어느 칸을 "0"으로 두었는가뿐이에요.' },
        { type: 'fill', q: 'mod2의 절편에서 imit2의 평균을 구하세요.', code: '5279.23 + (-294.66) = ▢', ans: [['4984.57']], why: 'mod1에서 구한 imit2 평균과 같아요 — 같은 사실을 다르게 적었을 뿐.' },
      ],
    },
    {
      id: 'c-simple',
      title: 'Simple coding: 비교는 그대로, **절편만** 전체 평균으로',
      src: 'wk11 93–121행 — "which of these is the intercept from mod3?"',
      key: '각 열의 합이 0이 되도록 (−1/3, 2/3, −1/3) 식으로 만들면, **계수는 treatment와 똑같고 절편만 grand mean**이 된다. 그리고 그 grand mean은 관측치 전체 평균(weighted)이 아니라 **집단 평균들의 평균(unweighted)**이다.',
      body: [
        { code: `sibimit_male$Task_simple <- sibimit_male$Task

contrasts(sibimit_male$Task_simple) <- cbind(
  "imit1.vs.baseline" = c(-1/3,  2/3, -1/3),
  "imit2.vs.baseline" = c(-1/3, -1/3,  2/3))

contrasts(sibimit_male$Task_simple)`, out: '         imit1.vs.baseline imit2.vs.baseline\nbaseline        -0.3333333        -0.3333333\nimit1            0.6666667        -0.3333333\nimit2           -0.3333333         0.6666667' },
        '**① treatment 행렬과 비교해 보세요**',
        { table: { head: ['', 'treatment', 'simple'], rows: [
          ['baseline 행', '0, 0', '−1/3, −1/3'],
          ['imit1 행', '1, 0', '2/3, −1/3'],
          ['imit2 행', '0, 1', '−1/3, 2/3'],
          ['**열의 차이** (imit1 − baseline)', '1 − 0 = 1', '2/3 − (−1/3) = **1**'],
          ['**열의 합**', '1 (0이 아님)', '**0**'],
        ] } },
        'simple coding은 treatment 행렬의 각 열에서 **1/3씩 빼서** 만든 거예요. **열 안의 차이는 그대로 1**이라서 비교의 뜻이 안 바뀌고, **열의 합이 0**이 되어 절편의 뜻만 바뀌어요.',
        { code: `mod3 <- lm(COGm ~ Task_simple, sibimit_male)
summary(mod3)`, out: `Coefficients:
                             Estimate Std. Error t value Pr(>|t|)
(Intercept)                    5508.5       46.7 117.947   <2e-16 ***
Task_simpleimit1.vs.baseline   -982.4      113.2  -8.676   <2e-16 ***
Task_simpleimit2.vs.baseline  -1277.0      113.6 -11.242   <2e-16 ***

Residual standard error: 1047 on 501 degrees of freedom
Multiple R-squared:  0.2195,	Adjusted R-squared:  0.2163
F-statistic: 70.43 on 2 and 501 DF,  p-value: < 2.2e-16` },
        '두 Estimate(−982.4, −1277.0)와 SE·t·p가 **mod1과 완전히 같아요.** 절편만 6261.58 → **5508.5**로 바뀌었어요. (절편의 SE도 78.05 → 46.70으로 줄었어요 — 한 칸의 평균보다 세 칸의 평균이 더 정밀하니까요.)',
        '**② 스크립트의 질문: 이 5508.5는 어느 "전체 평균"인가?**',
        { code: `mean(sibimit_male$COGm)              # weighted grand mean (관측치 전체 평균)
mean(sibimit_male_summary$mean_COG)  # unweighted grand mean (집단 평균들의 평균)`, out: '[1] 5535.938\n[1] 5508.799' },
        { table: { head: ['', '값', '정체'], rows: [
          ['`mean(sibimit_male$COGm)`', '5535.94', '관측치 504개의 평균 — **행이 많은 조건에 더 끌린다** (weighted)'],
          ['`mean(sibimit_male_summary$mean_COG)`', '5508.80', '피험자×Task 칸 54개의 평균'],
          ['**세 Task 평균의 평균**', '**5508.46**', '(6261.58 + 5279.23 + 4984.57) ÷ 3 ← **mod3의 절편**'],
        ] } },
        { note: '정확한 답', kind: 'tip', t: 'mod3의 절편은 **세 Task 평균의 단순 평균(unweighted grand mean) 5508.46**이에요. 스크립트가 비교용으로 보여 준 `mean(sibimit_male_summary$mean_COG)` = 5508.80은 아주 가깝지만 **똑같지는 않아요** (피험자마다 Task 안 발화 수가 조금씩 달라서). 분명한 것은 **`mean(sibimit_male$COGm)` = 5535.94는 아니라는 것**이에요.\n\n왜 차이가 날까요? Task별 n이 180 / 163 / 161로 다르기 때문이에요. 관측치를 통째로 평균 내면 n이 큰 baseline(값이 높은 조건)이 더 세게 끌어당겨 5535.94가 되죠. 대조 코딩이 주는 grand mean은 **각 칸을 똑같이 한 표씩 주는** 평균이에요.' },
        { note: '이름이 혼란스럽다는 스크립트의 토로', kind: 'src', t: '*"(I have seen this called effect coding, but I\'ve also seen sum coding called effect coding. I\'ve also seen simple coding called sum coding. YIKES.)"*\n\n→ **이름에 기대지 말고 `contrasts()` 행렬을 보세요.** 열의 합이 0인가? 열 안의 차이가 1인가? 그 두 가지가 계수의 뜻을 결정해요.' },
      ],
      quiz: [
        { type: 'mcq', q: 'simple coding이 treatment coding과 **같은** Estimate를 주는 이유는?', opts: [
          { t: '각 열에서 "비교되는 두 수준의 값 차이"가 둘 다 1이기 때문 (2/3 − (−1/3) = 1)', ok: true, why: '계수는 "그 열이 1 늘 때의 변화"예요. 열 전체를 평행이동해도 차이는 그대로.' },
          { t: '우연의 일치', why: '구조적인 이유가 있어요.' },
          { t: '소수점 계산 때문', why: '정확히 같은 값이에요.' },
        ] },
        { type: 'mcq', q: '절편이 grand mean이 되게 하는 조건은?', opts: [
          { t: '모든 열의 **합이 0**인 것', ok: true, why: '합이 0이면 세 수준을 평균 낸 지점이 "모든 열 = 0"이 돼요.' },
          { t: '열의 값이 −1, 0, 1인 것', why: '값이 아니라 합이 0인지가 관건이에요.' },
          { t: '열이 2개인 것', why: '3수준이면 항상 2개예요.' },
        ] },
        { type: 'mcq', q: '`mean(sibimit_male$COGm)` = 5535.94가 mod3의 절편(5508.5)과 다른 이유는?', opts: [
          { t: 'Task별 관측 수가 180/163/161로 달라, 관측치 전체 평균은 n이 큰 조건 쪽으로 끌리기 때문', ok: true, why: 'weighted vs unweighted의 차이예요. 설계가 완벽히 균형 잡혔다면 두 값이 같아져요.' },
          { t: '결측치 때문', why: '결측이 아니라 불균형(n 차이)이에요.' },
          { t: '반올림 오차', why: '27 Hz는 반올림으로 설명되지 않아요.' },
        ] },
        { type: 'tf', q: 'simple coding에서는 절편의 표준오차가 treatment coding보다 작아진다.', ans: true, why: '78.05 → 46.70. 한 칸의 평균보다 세 칸 전체의 평균이 더 많은 자료에 기대고 있으니까요.' },
      ],
    },
    {
      id: 'c-sum',
      title: 'Sum coding: 각 수준이 전체 평균에서 얼마나 떨어져 있나',
      src: 'wk11 124–139행 — "what comparisons is this scheme making clear? which are missing?"',
      key: '마지막 수준에 −1을 몰아 주면, 각 계수는 **그 수준의 평균 − grand mean**이 된다. 세 수준의 편차를 다 합치면 0이므로, **마지막 수준의 편차는 표에 나오지 않고** 나머지 둘을 더해 부호를 뒤집어 구한다.',
      body: [
        { code: `sibimit_male$Task_sum <- sibimit_male$Task
levels(sibimit_male$Task_sum)

contrasts(sibimit_male$Task_sum) <- cbind(
  "baseline.vs.GM" = c(1, 0, -1),
  "imit1.vs.GM"    = c(0, 1, -1))
contrasts(sibimit_male$Task_sum)`, out: '         baseline.vs.GM imit1.vs.GM\nbaseline              1           0\nimit1                 0           1\nimit2                -1          -1' },
        { code: `mod4 <- lm(COGm ~ Task_sum, sibimit_male)
summary(mod4)`, out: `Coefficients:
                       Estimate Std. Error t value Pr(>|t|)
(Intercept)             5508.46      46.70 117.947  < 2e-16 ***
Task_sumbaseline.vs.GM   753.12      64.90  11.605  < 2e-16 ***
Task_sumimit1.vs.GM     -229.23      66.51  -3.447 0.000616 ***

Residual standard error: 1047 on 501 degrees of freedom
Multiple R-squared:  0.2195,	Adjusted R-squared:  0.2163
F-statistic: 70.43 on 2 and 501 DF,  p-value: < 2.2e-16` },
        '**① 숫자 검산**',
        { table: { head: ['계수', '값', '검산'], rows: [
          ['(Intercept)', '5508.46', 'grand mean (= simple coding의 절편과 **같다**)'],
          ['baseline.vs.GM', '**+753.12**', '6261.58 − 5508.46 = 753.12 ✔'],
          ['imit1.vs.GM', '**−229.23**', '5279.23 − 5508.46 = −229.23 ✔'],
          ['*(imit2.vs.GM)*', '*−523.89*', '**표에 없음.** 4984.57 − 5508.46 = −523.89 = −(753.12 − 229.23)'],
        ] } },
        '**② 스크립트의 질문 두 개에 답하기**',
        { note: '"what information/comparisons is this scheme making clear?"', kind: 'src', t: '**각 수준이 전체 평균에서 얼마나 떨어져 있는가**를, 그리고 **그 편차가 0과 다른지(p값)**를 바로 보여 줘요. "baseline은 평균보다 753 Hz 높고 (p < .001), imit1은 평균보다 229 Hz 낮다 (p < .001)"처럼 바로 쓸 수 있어요.\n\n이것은 ANOVA의 "주효과" 사고방식과 같아요. 그래서 **상호작용이 있는 모형에서 "평균적인 주효과"를 보고 싶을 때** sum coding이 자주 쓰여요 ([[sel-paper|Wade 2022]]가 `Dialect`를 sum coded로 둔 이유가 정확히 이것이에요).' },
        { note: '"which are missing?"', kind: 'src', t: '**① imit2의 편차**가 표에 없어요 (손으로 −523.89를 구할 수는 있지만 SE·p는 없음).\n\n**② 수준끼리의 직접 비교**(baseline vs imit1 등)가 없어요. 두 편차를 빼면 753.12 − (−229.23) = 982.35로 값은 맞지만, 역시 p값은 안 나와요.' },
        '**③ 이름이 조금 거짓말을 한다**',
        '열 이름 `baseline.vs.GM`은 정확해요 (baseline − grand mean). 하지만 이 열이 하는 일은 "baseline에 1, imit2에 −1"이라, 겉보기에는 baseline과 imit2를 비교하는 것처럼 생겼어요. **그런데도 계수가 편차가 되는 이유**는, 두 열이 **함께** 작동해서 imit2 행에서만 둘 다 −1이 되기 때문이에요. 열 하나만 떼어 읽지 말고 **행렬 전체**로 읽어야 하는 이유예요.',
      ],
      quiz: [
        { type: 'fill', q: '표에 나오지 않는 imit2의 편차를 구하세요.', code: '-(753.12 + (-229.23)) = ▢', ans: [['-523.89']], why: '세 편차의 합이 0이므로, 마지막 편차는 나머지 둘의 합에 마이너스를 붙인 값이에요.' },
        { type: 'mcq', q: 'sum coding의 절편이 simple coding의 절편과 같은 이유는?', opts: [
          { t: '두 행렬 모두 **열의 합이 0**이라서 절편이 unweighted grand mean을 가리키기 때문', ok: true, why: '둘 다 5508.46이에요.' },
          { t: '우연', why: '구조적인 이유예요.' },
          { t: '같은 행렬이라서', why: '행렬은 서로 다른데 절편만 같아요.' },
        ] },
        { type: 'mcq', q: 'sum coding이 특히 쓸모 있는 상황은?', opts: [
          { t: '상호작용이 있는 모형에서, 다른 변수의 수준에 치우치지 않은 **평균적인 주효과**를 읽고 싶을 때', ok: true, why: 'treatment coding이면 단독 행이 "상대 변수가 기준일 때의 효과"가 돼요.' },
          { t: '기준 조건이 분명할 때', why: '그럴 땐 treatment가 읽기 쉬워요.' },
          { t: '수준이 두 개일 때만', why: '수준 수와 무관해요.' },
        ] },
        { type: 'tf', q: 'sum coding으로 바꾸면 baseline vs imit1 비교의 p값을 표에서 바로 읽을 수 있다.', ans: false, why: '각 수준과 전체 평균의 비교만 나와요. 수준끼리의 직접 비교는 빠져 있어요.' },
      ],
    },
    {
      id: 'c-helm',
      title: 'Helmert coding: 묶어서 비교하기 (그리고 라벨의 함정)',
      src: 'wk11 142–155행',
      key: '"앞의 수준(들) vs 그다음 수준"을 차례로 비교한다. **이 데이터에서 쓸모 있는 이유**: imit1과 imit2를 한 덩어리로 묶어 baseline과 견줄 수 있다. 그리고 **계수의 방향은 라벨이 아니라 어느 쪽이 양수 가중치를 받았는지가 정한다.**',
      body: [
        { code: `sibimit_male$Task_Helm <- sibimit_male$Task

contrasts(sibimit_male$Task_Helm) <- cbind(
  "baseline.vs.imit1"       = c(-.5, .5, 0),
  "imit2.vs.baseline/imit1" = c(-(1/3), -(1/3), (2/3)))
contrasts(sibimit_male$Task_Helm)`, out: '         baseline.vs.imit1 imit2.vs.baseline/imit1\nbaseline              -0.5              -0.3333333\nimit1                  0.5              -0.3333333\nimit2                  0.0               0.6666667' },
        { code: `mod5 <- lm(COGm ~ Task_Helm, sibimit_male)
summary(mod5)`, out: `Coefficients:
                                 Estimate Std. Error t value Pr(>|t|)
(Intercept)                        5508.5       46.7 117.947  < 2e-16 ***
Task_Helmbaseline.vs.imit1         -982.4      113.2  -8.676  < 2e-16 ***
Task_Helmimit2.vs.baseline/imit1   -785.8      100.1  -7.852  2.5e-14 ***

Residual standard error: 1047 on 501 degrees of freedom
Multiple R-squared:  0.2195,	Adjusted R-squared:  0.2163` },
        '**① 두 열이 하는 일**',
        { table: { head: ['열', '가중치', '비교하는 것', '값'], rows: [
          ['1열', 'baseline −0.5, imit1 +0.5, imit2 0', '**imit1 − baseline** (imit2는 아예 빠짐)', '5279.23 − 6261.58 = **−982.35** ✔'],
          ['2열', 'baseline −1/3, imit1 −1/3, imit2 +2/3', '**imit2 − (baseline과 imit1의 평균)**', '4984.57 − 5770.41 = **−785.84** ✔'],
        ] } },
        '**② 라벨의 함정**',
        { note: '이름이 방향을 뒤집어 적고 있다', kind: 'warn', t: '1열 이름은 `"baseline.vs.imit1"`인데, **양수 가중치를 받은 쪽은 imit1**이에요. 그래서 계수 −982.35는 "baseline − imit1"이 아니라 **"imit1 − baseline"**이에요.\n\n규칙: **양수 가중치를 받은 쪽에서 음수 가중치를 받은 쪽을 뺀 값**이 계수예요. 라벨은 사람이 붙인 메모일 뿐이고, R은 숫자만 봅니다. 표를 받으면 **부호를 평균과 대조해 확인**하는 습관을 들이세요.\n\n(wk12 key는 같은 코딩을 `"base.vs.imit"= c(2/3, -1/3, -1/3)`처럼 **baseline에 양수**를 줘서 이름과 방향을 맞췄어요 — [[i-slide5|wk12 슬라이드 5]]에서 비교해 보세요.)' },
        '**③ 왜 "Helmert"인가, 그리고 왜 이 데이터에 맞나**',
        'Helmert 코딩은 "수준을 **순서대로 쌓아 가며** 비교"해요. 1열은 처음 두 수준끼리, 2열은 그 둘을 묶은 덩어리와 세 번째 수준. 이 실험은 **baseline → imit1 → imit2**라는 시간 순서가 있으니 자연스러워요.',
        '게다가 **"모방이라는 행위 자체의 효과(baseline vs 모방 전체)"와 "모방을 두 번 하면 더 심해지는가(imit1 vs imit2)"는 서로 다른 질문**이에요. Helmert는 이 두 질문을 계수 두 개로 깔끔하게 분리해 줘요. wk12 연습에서 교수가 이 코딩을 요구한 이유가 바로 이것이에요.',
        { note: '"reverse Helmert"라는 말', kind: 'src', t: '스크립트 주석: *"apparently people disagree about which direction is \'reverse\' for Helmert coding"*. 어떤 사람은 "각 수준 vs 이후 수준들의 평균"을 Helmert라 부르고, 어떤 사람은 그 반대를 Helmert라 불러요. **이름 논쟁에 끌려가지 말고 행렬을 보세요** — 수업의 일관된 메시지예요.' },
        '**④ 열의 합이 0이므로 절편은 또 grand mean**: 5508.5. simple·sum coding과 같은 값이에요.',
      ],
      quiz: [
        { type: 'mcq', q: '계수 `Task_Helmbaseline.vs.imit1` = −982.4의 정확한 뜻은?', opts: [
          { t: 'imit1 평균 − baseline 평균 (양수 가중치를 받은 imit1이 기준점에서 빼는 쪽이 아니라 더하는 쪽)', ok: true, why: '라벨은 "baseline.vs.imit1"이지만 숫자는 반대 방향이에요.' },
          { t: 'baseline 평균 − imit1 평균', why: '그러면 +982.4여야 해요. 라벨에 속지 마세요.' },
          { t: 'baseline과 imit1의 평균', why: '평균이 아니라 차이예요.' },
        ] },
        { type: 'fill', q: '2열 계수를 검산하세요 (baseline 6261.58, imit1 5279.23, imit2 4984.57).', code: '4984.57 - (6261.58 + 5279.23)/2 = ▢', ans: [['-785.84']], why: 'imit2에서 앞 두 수준의 평균을 뺀 값. 출력의 −785.8과 같아요.' },
        { type: 'mcq', q: 'Helmert 2열에서 baseline과 imit1이 **둘 다 −1/3**을 받는 것의 뜻은?', opts: [
          { t: '그 둘을 하나의 덩어리로 묶어 평균 내고, imit2와 비교한다', ok: true, why: '가중치가 같으면 "같은 편"이라는 뜻이에요.' },
          { t: '둘을 서로 비교한다', why: '서로 비교하려면 부호가 달라야 해요 (1열이 그 일을 해요).' },
          { t: '둘을 분석에서 제외한다', why: '제외는 가중치 0이에요 (1열의 imit2가 그 경우).' },
        ] },
        { type: 'mcq', q: '이 실험에서 Helmert 코딩이 특히 알맞은 이유는?', opts: [
          { t: '"모방했는가(baseline vs 모방 블록)"와 "두 번째 모방에서 더 심해지는가"라는 서로 다른 두 질문을 계수 두 개로 분리해 주기 때문', ok: true, why: '연구 질문이 그렇게 생겼을 때 그 모양의 대조를 짜는 거예요.' },
          { t: '수준이 3개일 때만 쓸 수 있어서', why: '수준이 더 많아도 써요.' },
          { t: 'p값이 가장 작게 나와서', why: 'p값을 작게 만들려고 코딩을 고르는 건 하면 안 되는 일이에요.' },
        ] },
      ],
    },
    {
      id: 'c-choose',
      title: '정리: 질문이 코딩을 고른다',
      src: 'wk11 전체',
      key: '**먼저 "무엇을 알고 싶은가"를 문장으로 적고, 그 비교가 계수로 나오게 행렬을 짠다.** 코딩을 바꿔 가며 p값이 작아지는 걸 고르는 것은 반대 방향이고, 해서는 안 되는 일이다.',
      body: [
        { table: { head: ['알고 싶은 것', '쓸 코딩', '절편', '예시 계수'], rows: [
          ['각 조건이 **기준 조건**과 얼마나 다른가', 'treatment (기본)', '기준 수준의 평균', '−982.35 = imit1 − baseline'],
          ['**다른 쌍**을 보고 싶다', 'treatment + `relevel()`', '새 기준의 평균', '−294.66 = imit2 − imit1'],
          ['기준 비교는 유지하되 절편은 **전체 평균**으로', 'simple', 'grand mean', 'treatment와 동일'],
          ['각 조건이 **전체 평균**에서 얼마나 벗어났나', 'sum', 'grand mean', '+753.12 = baseline − GM'],
          ['조건을 **묶어서** 비교하고 싶다', 'Helmert', 'grand mean', '−785.84 = imit2 − (base, imit1)의 평균'],
          ['**모든 짝**을 다중비교 보정과 함께', '— (코딩으로 안 됨)', '—', '[[emm|emmeans]]'],
        ] } },
        '**다섯 모형이 모두 같았던 것**',
        { table: { head: ['', 'mod1', 'mod2', 'mod3', 'mod4', 'mod5'], rows: [
          ['코딩', 'treatment', 'relevel', 'simple', 'sum', 'Helmert'],
          ['절편', '6261.58', '5279.23', '5508.46', '5508.46', '5508.46'],
          ['**Residual SE**', '**1047**', '**1047**', '**1047**', '**1047**', '**1047**'],
          ['**R²**', '**0.2195**', '**0.2195**', '**0.2195**', '**0.2195**', '**0.2195**'],
          ['**F (2, 501)**', '**70.43**', '**70.43**', '**70.43**', '**70.43**', '**70.43**'],
        ] } },
        { note: '시험에 나온다면 이렇게 묻는다', kind: 'tip', t: '- "이 계수는 무엇과 무엇의 비교인가?" → **행렬을 보고** 양수 쪽에서 음수 쪽을 뺀다\n- "이 절편은 무엇인가?" → 열의 합이 0인가? 0이면 grand mean, 아니면 기준 수준의 평균\n- "이 코딩으로는 못 보는 비교는?" → 가능한 짝 비교 개수 − (수준 수 − 1)개가 늘 빠진다\n- "코딩을 바꾸면 R²도 바뀌나?" → **아니오**' },
        { note: '해서는 안 되는 일', kind: 'warn', t: '다섯 가지 코딩을 다 돌려 보고 **가장 유의한 계수가 나오는 것을 골라 보고**하면, 그건 사실상 같은 데이터로 여러 번 검정한 것이에요(다중비교 문제). 가설은 **모형을 돌리기 전에** 정하고, 코딩은 그 가설을 읽기 쉽게 만드는 도구로만 쓰세요. ([[sel-advice|wk14 모형 선택]]에서 같은 이야기를 다시 합니다.)' },
      ],
      quiz: [
        { type: 'mcq', q: '"모방 과제 전체가 baseline과 다른가"를 한 계수로 검정하고 싶다. 알맞은 코딩은?', opts: [
          { t: 'Helmert — imit1과 imit2를 한 덩어리로 묶고 baseline과 비교하는 열을 만든다', ok: true, why: '묶음 비교는 가중치를 똑같이 주는 것으로 표현해요.' },
          { t: 'treatment', why: '두 계수로 따로 나와요. 묶음 비교가 아니에요.' },
          { t: 'sum', why: '각 수준과 전체 평균의 비교예요.' },
        ] },
        { type: 'mcq', q: '어떤 계수 표의 절편이 집단 평균들의 평균과 같았다. 알 수 있는 것은?', opts: [
          { t: '대조 행렬의 각 열의 합이 0이다 (simple·sum·Helmert 계열)', ok: true, why: '열 합이 0 ⇔ 절편이 grand mean.' },
          { t: 'treatment coding이다', why: 'treatment는 기준 수준의 평균이 절편이에요.' },
          { t: '모든 집단의 n이 같다', why: 'n이 같으면 weighted와 unweighted가 일치하지만, 그건 다른 이야기예요.' },
        ] },
        { type: 'order', q: '대조 코딩을 정하는 순서로 놓으세요.', lines: [
          '연구 질문을 "A와 B를 비교하고 싶다" 꼴의 문장으로 적는다',
          'levels()로 수준 순서를 확인하고 droplevels()로 정리한다',
          '그 비교가 나오도록 열(가중치)을 설계한다 — 묶을 쪽은 같은 부호, 뺄 쪽은 반대 부호',
          'contrasts()<- 로 넣고 행렬을 출력해 확인한다',
          'lm()을 돌린 뒤 계수를 관측 평균으로 검산한다',
        ], why: '질문 → 수준 확인 → 설계 → 확인 → 검산. 모형을 먼저 돌리고 질문을 고르는 순서가 아니에요.' },
        { type: 'tf', q: '3수준 변수에서는 어떤 대조 코딩을 써도 계수 행은 2개다.', ans: true, why: '수준 수 − 1이 바뀌지 않아요. 그래서 "무엇을 못 보는가"가 항상 생겨요.' },
      ],
    },
  ],
});

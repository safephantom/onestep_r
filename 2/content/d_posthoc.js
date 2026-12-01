/* 단원 emm: wk12 사후검정 — 계수 표가 주지 않는 비교를, 보정과 함께 */
RS.units.push({
  id: 'emm',
  title: '사후검정 (emmeans): 모든 비교를, 보정과 함께',
  short: '다중비교 문제가 왜 생기나, emmean이란 무엇인가, `pairwise ~ A:B`와 `pairwise ~ A|B`의 차이, 보정 방법이 p값을 어떻게 바꾸나',
  desc: '`wk12_posthoc_emmeans_sibimit.R`. 대조 코딩으로는 **한 번에 수준 수 − 1개의 비교**밖에 못 봤어요. 모든 짝을 보려면 여러 번 검정해야 하는데, 그러면 **우연히 유의해질 확률이 올라갑니다.** emmeans는 모든 비교를 한 번에 주면서 그 위험을 보정해 줘요.',
  lessons: [
    {
      id: 'e-why',
      title: '왜 "사후"검정인가: 여러 번 검정하면 생기는 일',
      src: 'wk12_posthoc_emmeans_sibimit.R 1–12행 (주석의 링크 세 개)',
      key: '검정 한 번의 1종 오류 확률이 5%라면, **독립적인 검정 15번 중 적어도 하나가 우연히 유의할 확률은 약 54%**다. 그래서 "모든 짝을 다 본다"고 하면 **p값의 기준을 깐깐하게 조정**해야 한다.',
      body: [
        '스크립트가 맨 위에 링크 세 개를 걸어 뒀어요. 그 셋이 이 단원의 전부예요.',
        { table: { head: ['스크립트의 링크', '내용', '여기서 필요한 만큼'], rows: [
          ['Type I and type II errors', '1종 오류 / 2종 오류', '**1종**: 사실 차이가 없는데 "있다"고 한다 (거짓 양성). **2종**: 차이가 있는데 못 잡는다'],
          ['Multiple comparisons problem', '다중비교 문제', '검정을 많이 할수록 **거짓 양성이 적어도 하나 나올 확률**이 올라간다'],
          ['Type 1 error rate control', '보정 방법', 'Bonferroni, Tukey … — 기준을 깐깐하게 해 전체 1종 오류율을 5%로 묶는다'],
        ] } },
        '**① 숫자로 느껴 보기**',
        { table: { head: ['독립 검정 횟수', '모두 "유의하지 않다"일 확률', '적어도 하나가 우연히 유의할 확률'], rows: [
          ['1', '0.95', '**5%**'],
          ['3', '0.95³ = 0.857', '**14%**'],
          ['6', '0.95⁶ = 0.735', '**26%**'],
          ['15', '0.95¹⁵ = 0.463', '**54%**'],
        ] } },
        '이 단원에서 다룰 `Task × MergerStatus` 여섯 칸의 **모든 짝 비교는 15개**예요. 보정 없이 그대로 보면 **반 이상의 확률로 가짜 유의**가 하나는 섞여 있다는 뜻이에요.',
        '**② 보정의 두 방식**',
        { table: { head: ['방법', '하는 일', '성격'], rows: [
          ['**Bonferroni**', '기준을 비교 횟수로 나눈다 (또는 p에 횟수를 곱한다)', '가장 단순하고 가장 **보수적**. 비교가 많으면 너무 깐깐해진다'],
          ['**Tukey (HSD)**', '"모든 짝을 비교한다"는 상황에 **맞춰 설계된** 분포를 쓴다', '모든 짝 비교에서는 Bonferroni보다 **덜 보수적이면서 정확**. emmeans의 기본값'],
        ] } },
        { note: '"사후(post-hoc)"라는 말', kind: 'tip', t: '모형을 **적합한 다음에(post)**, 미리 정해 두지 않은 비교들을 탐색적으로 보는 것이라 "사후"예요.\n\n- **미리 정한 비교** = 계획 대조(planned contrast) → wk11의 **대조 코딩**이 바로 이것. 보정이 꼭 필요하지는 않아요.\n- **다 보는 비교** = 사후검정 → **보정이 필요**해요.\n\n즉 wk11과 wk12의 사후검정은 **경쟁 관계가 아니라 서로 다른 상황의 도구**예요. 연구 가설이 분명하면 대조 코딩이 더 검정력이 높고, 탐색이라면 emmeans가 안전해요.' },
      ],
      quiz: [
        { type: 'mcq', q: '다중비교 문제의 핵심은?', opts: [
          { t: '검정을 많이 할수록, 실제로는 차이가 없는데도 **적어도 하나는** 우연히 유의해질 확률이 올라간다', ok: true, why: '각 검정의 5%가 쌓여요.' },
          { t: '검정을 많이 하면 p값 계산이 부정확해진다', why: '각 p값 자체는 정확해요. 문제는 "여러 개 중 하나"를 보는 데서 생겨요.' },
          { t: '표본이 부족해진다', why: '표본 크기와는 다른 문제예요.' },
        ] },
        { type: 'mcq', q: '1종 오류(Type I error)란?', opts: [
          { t: '실제로는 차이가 없는데 "유의한 차이가 있다"고 결론 내리는 것', ok: true, why: '거짓 양성. 보정이 통제하려는 대상이에요.' },
          { t: '차이가 있는데 못 잡아내는 것', why: '그건 2종 오류예요.' },
          { t: '계산 실수', why: '통계적 결정의 오류를 말해요.' },
        ] },
        { type: 'mcq', q: '미리 정한 계획 대조(planned contrast)와 사후검정의 차이는?', opts: [
          { t: '전자는 모형 전에 가설로 정한 소수의 비교, 후자는 적합 후 모든 짝을 탐색하는 것 — 후자에 보정이 필요하다', ok: true, why: 'wk11의 대조 코딩이 전자, wk12의 emmeans가 후자예요.' },
          { t: '전자는 p값을 쓰지 않는다', why: 'p값은 똑같이 써요.' },
          { t: '후자가 항상 더 정확하다', why: '가설이 분명하면 계획 대조가 검정력이 더 높아요.' },
        ] },
      ],
    },
    {
      id: 'e-fit1',
      title: '두 범주의 상호작용 모형: 여섯 칸, 보이는 비교는 다섯 개',
      src: 'wk12 posthoc 15–45행',
      key: '`COGm ~ Task * MergerStatus`는 **3 × 2 = 여섯 칸**의 평균을 추정한다. 그런데 계수 표의 행은 절편 포함 여섯 개뿐이고, 그중 실제 비교는 다섯 개 — **가능한 짝 비교 15개 중 일부만** 보인다.',
      body: [
        { code: `sibimit_male <- sibimit %>%
  filter(Gender == "M",
         Place == "retro",
         !Task == "model") %>%
  mutate(Task = as_factor(Task),
         MergerStatus = as_factor(MergerStatus),
         MergerStatus = fct_relevel(MergerStatus, "MERGED"))`, out: '# 700행 (wk11의 504행보다 많다 — MergerStatus로 거르지 않았으므로)\n#\n#            MERGED DISTINCT\n#   baseline    180       70\n#   imit1       163       65\n#   imit2       161       61' },
        { note: 'wk11과 달라진 한 줄', kind: 'tip', t: 'wk11에서는 `MergerStatus == "MERGED"`로 **걸러 냈지만**, 여기서는 **예측변수로 넣어요.** 그래서 행이 504 → 700으로 늘고, "병합 화자와 비병합 화자에서 모방 효과가 다른가?"라는 새 질문이 가능해져요.\n\n`fct_relevel(MergerStatus, "MERGED")`는 MERGED를 기준으로 올리는 것 — 알파벳 순이면 DISTINCT가 먼저 올 테니까요.' },
        { code: `ggplot(sibimit_male, aes(x = Task, y = COGm)) +
  geom_boxplot() +
  labs(x = "Task", y = "Spectral Mean (COG)", title = "retroflex produciton by male speakers") +
  facet_wrap(~MergerStatus) +
  theme_bw()`, img: 'wk12_posthoc_box.png' },
        '그림이 벌써 말해 줘요: **병합(MERGED) 화자는 전체적으로 COG가 높고, 과제에 따라 뚜렷이 내려간다. 비병합(DISTINCT) 화자는 전체적으로 낮고, 과제 간 차이가 작아 보인다.** 이 "효과의 크기가 집단마다 다르다"가 바로 상호작용이에요.',
        { code: `fit1 <- lm(COGm ~ Task*MergerStatus, sibimit_male)
summary(fit1)`, out: `Coefficients:
                               Estimate Std. Error t value Pr(>|t|)
(Intercept)                     6261.58      73.27  85.456  < 2e-16 ***
Taskimit1                       -982.35     106.29  -9.242  < 2e-16 ***
Taskimit2                      -1277.01     106.64 -11.975  < 2e-16 ***
MergerStatusDISTINCT           -1997.91     138.47 -14.428  < 2e-16 ***
Taskimit1:MergerStatusDISTINCT   576.53     199.93   2.884  0.00405 **
Taskimit2:MergerStatusDISTINCT   906.72     202.53   4.477 8.85e-06 ***

Residual standard error: 983.1 on 694 degrees of freedom
Multiple R-squared:  0.4213,	Adjusted R-squared:  0.4171` },
        '**① 여섯 칸의 평균 복원하기** (Ⅰ wk8에서 한 그대로)',
        { table: { head: ['', 'baseline', 'imit1', 'imit2'], rows: [
          ['**MERGED** (기준)', '6261.58', '6261.58 − 982.35 = **5279.23**', '6261.58 − 1277.01 = **4984.57**'],
          ['**DISTINCT**', '6261.58 − 1997.91 = **4263.67**', '위 + (−982.35) + 576.53 = **3857.85**', '위 + (−1277.01) + 906.72 = **3893.38**'],
          ['**Task 효과 (imit1 − baseline)**', '', '**−982.35** (MERGED) / **−405.82** (DISTINCT)', ''],
        ] } },
        '**② 상호작용 계수의 뜻**',
        '`Taskimit1:MergerStatusDISTINCT` = **+576.53** = "imit1의 효과가 DISTINCT에서 576 Hz 덜 떨어진다" = (−405.82) − (−982.35). p = .004이니 **"모방 효과의 크기가 두 집단에서 다르다"**고 말할 수 있어요.',
        '**③ 그런데 못 보는 비교들**',
        { note: '여섯 칸, 짝 비교 15개, 표에 있는 건 5개', kind: 'warn', t: '6개 중 2개를 고르는 방법은 15가지인데, 계수 표에는 절편 말고 다섯 줄뿐이에요. 특히 이런 것들이 없어요.\n\n- **imit1 MERGED vs imit2 MERGED** (한 집단 안에서 두 모방 블록 비교)\n- **baseline DISTINCT vs imit1 DISTINCT** (DISTINCT 집단 안에서의 모방 효과 그 자체 — 계수를 더해 −405.82임은 알지만 p가 없다)\n- **imit1 MERGED vs baseline DISTINCT** 같은 대각선 비교\n\n`relevel`을 이리저리 바꿔 가며 여러 번 돌릴 수도 있지만, 그건 **보정 없이 검정을 여러 번 하는 것**이라 [[e-why|바로 그 문제]]에 빠져요. 그래서 emmeans가 필요해요.' },
      ],
      quiz: [
        { type: 'fill', q: 'DISTINCT 집단의 baseline 평균을 구하세요.', code: '6261.58 + (-1997.91) = ▢', ans: [['4263.67']], why: 'Task는 기준(baseline)이므로 Task 행과 상호작용 행은 0.' },
        { type: 'mcq', q: '`Taskimit1 = -982.35`의 정확한 뜻은?', opts: [
          { t: 'MergerStatus가 기준(MERGED)일 때의 imit1 효과', ok: true, why: '상호작용이 있는 모형의 단독 행은 "상대 변수가 기준일 때".' },
          { t: '두 집단을 평균한 imit1 효과', why: 'treatment coding이라 평균이 아니에요. 평균 효과를 보려면 sum coding이나 emmeans가 필요해요.' },
          { t: 'imit1 조건의 평균', why: '차이지 평균이 아니에요.' },
        ] },
        { type: 'mcq', q: '`Taskimit1:MergerStatusDISTINCT = +576.53 (p = .004)`로 쓸 수 있는 문장은?', opts: [
          { t: '모방(imit1)으로 COG가 떨어지는 정도가 DISTINCT 집단에서 유의하게 작다', ok: true, why: '−982 vs −406. 차이 576이 유의해요.' },
          { t: 'DISTINCT 집단에서 imit1의 COG가 576 높다', why: '그건 칸 평균의 차이가 아니라 "효과의 차이"예요.' },
          { t: 'DISTINCT 집단에서는 모방 효과가 없다', why: '−405.82로 있어요. 다만 그 p값은 이 표에 없어요.' },
        ] },
        { type: 'mcq', q: '여섯 칸에서 가능한 짝 비교는 몇 개이고, 계수 표는 몇 개를 보여 주나?', opts: [
          { t: '15개 중 5개', ok: true, why: '6C2 = 15. 계수 행은 절편 외 5개.' },
          { t: '6개 중 5개', why: '칸 수가 아니라 짝의 수예요.' },
          { t: '15개 모두', why: '그걸 주는 게 emmeans예요.' },
        ] },
      ],
    },
    {
      id: 'e-emm',
      title: '`emmeans(fit1, specs = pairwise ~ Task:MergerStatus)`: 열다섯 개를 한 번에',
      src: 'wk12 posthoc 47–60행',
      key: '**emmean = estimated marginal mean**, 모형이 추정한 각 칸의 평균. `pairwise ~`를 붙이면 그 칸들의 **모든 짝 차이**를 Tukey 보정된 p값과 함께 돌려준다. 결과는 `$emmeans`와 `$contrasts` 두 덩어리.',
      body: [
        { code: `library(emmeans)
emm1 <- emmeans(fit1, specs = pairwise ~ Task:MergerStatus)
emm1$emmeans`, out: ` Task     MergerStatus emmean    SE  df lower.CL upper.CL
 baseline MERGED         6262  73.3 694     6118     6405
 imit1    MERGED         5279  77.0 694     5128     5430
 imit2    MERGED         4985  77.5 694     4832     5137
 baseline DISTINCT       4264 117.0 694     4033     4494
 imit1    DISTINCT       3858 122.0 694     3618     4097
 imit2    DISTINCT       3893 126.0 694     3646     4141

Confidence level used: 0.95 ` },
        '**① `$emmeans`: 계수를 더하지 않아도 여섯 칸이 나온다**',
        '앞 레슨에서 손으로 더해 구한 값과 정확히 같아요 (6262, 5279, 4985, 4264, 3858, 3893). 게다가 각 칸의 **SE와 95% 신뢰구간**까지 붙어 있어요. 계수 표에서는 이걸 손으로 구할 수 없었죠.',
        { note: '"marginal"이 붙은 이유', kind: 'tip', t: '예측변수가 더 있을 때, emmean은 **다른 변수를 평균적인 값에 고정해 놓고** 구한 각 칸의 평균이에요. 그래서 "주변(marginal)" 평균이라 불러요.\n\n이 모형처럼 예측변수가 두 범주뿐이고 상호작용까지 다 들어 있으면 emmean은 **각 칸의 관측 평균과 정확히 같아요.** 하지만 공변량(숫자 변수)이 섞여 있으면 "공변량을 평균값에 고정했을 때의 예측값"이 되어 관측 평균과 달라질 수 있어요 — **그게 emmeans를 쓰는 또 하나의 이유**예요.' },
        { code: `emm1$contrasts`, out: ` contrast                            estimate  SE  df t.ratio p.value
 baseline MERGED - imit1 MERGED         982.4 106 694   9.242 <0.0001
 baseline MERGED - imit2 MERGED        1277.0 107 694  11.975 <0.0001
 baseline MERGED - baseline DISTINCT   1997.9 138 694  14.428 <0.0001
 baseline MERGED - imit1 DISTINCT      2403.7 142 694  16.897 <0.0001
 baseline MERGED - imit2 DISTINCT      2368.2 146 694  16.261 <0.0001
 imit1 MERGED - imit2 MERGED            294.7 109 694   2.698  0.0770
 imit1 MERGED - baseline DISTINCT      1015.6 140 694   7.229 <0.0001
 imit1 MERGED - imit1 DISTINCT         1421.4 144 694   9.856 <0.0001
 imit1 MERGED - imit2 DISTINCT         1385.8 148 694   9.392 <0.0001
 imit2 MERGED - baseline DISTINCT       720.9 141 694   5.122 <0.0001
 imit2 MERGED - imit1 DISTINCT         1126.7 144 694   7.799 <0.0001
 imit2 MERGED - imit2 DISTINCT         1091.2 148 694   7.383 <0.0001
 baseline DISTINCT - imit1 DISTINCT     405.8 169 694   2.397  0.1588
 baseline DISTINCT - imit2 DISTINCT     370.3 172 694   2.151  0.2627
 imit1 DISTINCT - imit2 DISTINCT        -35.5 175 694  -0.203  1.0000

P value adjustment: tukey method for comparing a family of 6 estimates ` },
        '**② 맨 아랫줄이 핵심이다**',
        '`P value adjustment: tukey method for comparing a family of 6 estimates` — **"여섯 개를 전부 비교하는 집합(family)"**을 전제로 보정했다는 뜻이에요. 이 한 줄이 없으면 그 p값들은 믿을 수 없어요.',
        '**③ 계수 표와 맞춰 보기**',
        { table: { head: ['비교', 'emmeans', '계수 표에서', ''], rows: [
          ['baseline MERGED − imit1 MERGED', '982.4, p < .0001', '`Taskimit1` = −982.35', '부호만 반대 (빼는 방향이 반대)'],
          ['baseline MERGED − baseline DISTINCT', '1997.9', '`MergerStatusDISTINCT` = −1997.91', '같음'],
          ['**imit1 MERGED − imit2 MERGED**', '**294.7, p = .077**', '**없음**', '← 새로 얻은 비교'],
          ['**baseline DISTINCT − imit1 DISTINCT**', '**405.8, p = .159**', '**없음**', '← DISTINCT 안에서의 모방 효과'],
        ] } },
        { note: '결론이 달라지는 자리', kind: 'warn', t: '계수 표만 보면 "모방 효과가 두 집단에서 다르다(상호작용 유의)"까지만 말할 수 있었어요. emmeans를 보면 한 걸음 더 나아가요.\n\n- **MERGED 집단**: baseline → imit1 **982, p < .0001** (분명한 효과)\n- **DISTINCT 집단**: baseline → imit1 **406, p = .159** (보정 후에는 유의하지 않음)\n\n즉 **"모방으로 인한 변화는 병합 화자에게서만 분명하다"**는 것이 이 분석의 이야기예요.' },
        { note: '`specs = pairwise ~ ...`의 문법', kind: 'tip', t: '`specs`는 "무엇을 어떻게 볼지"를 적는 자리예요.\n- `~ Task:MergerStatus` → **여섯 칸을 따로따로** 세운다\n- `pairwise` → 그 칸들의 **모든 짝**을 비교한다\n\n`pairwise` 자리에는 `trt.vs.ctrl`(모두 대조군과만), `consec`(이웃끼리만) 같은 것도 올 수 있어요. 비교를 줄이면 보정이 덜 깐깐해져 검정력이 올라가요.' },
      ],
      quiz: [
        { type: 'mcq', q: 'emmean(estimated marginal mean)이란?', opts: [
          { t: '모형이 추정한 각 칸의 평균 — 다른 예측변수는 평균값에 고정한 채로', ok: true, why: '이 모형처럼 범주만 있고 상호작용이 다 들어 있으면 관측 평균과 같아요.' },
          { t: '관측된 원자료의 평균', why: '공변량이 있으면 달라져요. "모형이 추정한" 평균이에요.' },
          { t: '계수들의 평균', why: '계수가 아니라 칸의 예측값이에요.' },
        ] },
        { type: 'mcq', q: '출력 맨 아래 `tukey method for comparing a family of 6 estimates`의 뜻은?', opts: [
          { t: '여섯 칸을 모두 서로 비교하는 상황을 전제로 p값을 보정했다', ok: true, why: '"family"가 무엇이냐에 따라 보정 정도가 달라져요.' },
          { t: '여섯 개의 비교만 했다', why: '비교는 15개예요. 6은 비교 대상(칸)의 수.' },
          { t: 'Tukey 검정을 따로 돌렸다', why: 'emmeans 안에서 p값을 보정한 거예요.' },
        ] },
        { type: 'mcq', q: '`imit1 MERGED - imit2 MERGED` 비교가 계수 표에 없었던 이유는?', opts: [
          { t: 'treatment coding에서는 두 수준 모두 기준(baseline)과만 비교되기 때문', ok: true, why: '기준이 끼지 않은 쌍은 늘 빠져요.' },
          { t: '유의하지 않아서 생략됐다', why: '유의성과 무관하게 구조적으로 없어요.' },
          { t: '상호작용 항 때문에 계산할 수 없어서', why: '계산은 가능해요 — 표에 안 나올 뿐.' },
        ] },
        { type: 'mcq', q: 'emmeans 결과로 내릴 수 있는 가장 정확한 결론은?', opts: [
          { t: '모방 효과는 MERGED 집단에서 분명하고 (p < .0001), DISTINCT 집단에서는 보정 후 유의하지 않다 (p = .159)', ok: true, why: '집단별 효과를 각각 보고, 그 차이는 상호작용 p로 뒷받침해요.' },
          { t: '두 집단 모두 모방 효과가 있다', why: 'DISTINCT에서는 확인되지 않았어요.' },
          { t: 'DISTINCT 집단에는 모방 효과가 없음이 증명되었다', why: '"유의하지 않음"은 "없음의 증명"이 아니에요. 게다가 DISTINCT는 n이 작아 검정력이 낮아요.' },
        ] },
      ],
    },
    {
      id: 'e-by',
      title: '`:` 대신 `|`: "어느 집합 안에서 비교하는가"가 p값을 바꾼다',
      src: 'wk12 posthoc 69–77행',
      key: '`Task:MergerStatus`는 여섯 칸을 한 집합으로 묶어 15개를 비교한다. `Task|MergerStatus`는 **집단별로 따로** 3개씩 비교한다. 비교의 "가족"이 작아지므로 **보정이 덜 깐깐해지고 p값이 작아진다.** 어느 쪽이 옳은가는 **연구 질문**이 정한다.',
      body: [
        { code: `emm2 <- emmeans(fit1, specs = pairwise ~ Task | MergerStatus)
emm2$contrasts`, out: `MergerStatus = MERGED:
 contrast         estimate  SE  df t.ratio p.value
 baseline - imit1    982.4 106 694   9.242 <0.0001
 baseline - imit2   1277.0 107 694  11.975 <0.0001
 imit1 - imit2       294.7 109 694   2.698  0.0196

MergerStatus = DISTINCT:
 contrast         estimate  SE  df t.ratio p.value
 baseline - imit1    405.8 169 694   2.397  0.0443
 baseline - imit2    370.3 172 694   2.151  0.0807
 imit1 - imit2       -35.5 175 694  -0.203  0.9776

P value adjustment: tukey method for comparing a family of 3 estimates ` },
        '**① 같은 비교, 다른 p값**',
        { table: { head: ['비교', 'estimate', '`A:B` (15개, family of 6)', '`A|B` (3개씩, family of 3)'], rows: [
          ['imit1 − imit2 (MERGED)', '294.7', 'p = **.0770**', 'p = **.0196** ← 유의해짐'],
          ['baseline − imit1 (DISTINCT)', '405.8', 'p = **.1588**', 'p = **.0443** ← 유의해짐'],
          ['imit1 − imit2 (DISTINCT)', '−35.5', 'p = 1.0000', 'p = .9776'],
        ] } },
        { note: '이것이 왜 무서운가', kind: 'warn', t: '**똑같은 추정값(294.7)과 똑같은 t(2.698)인데 p가 .077이 되기도 하고 .020이 되기도 해요.** 바뀐 것은 "내가 몇 개의 비교를 한 집합으로 보는가"뿐이에요.\n\n그러니 결과를 보고 나서 유리한 쪽을 고르면 안 돼요. **분석을 시작하기 전에** "내 질문은 집단 안의 과제 비교인가, 아니면 여섯 칸 전부의 비교인가"를 정해 두고, 보고할 때 **어떤 집합에 대해 어떤 방법으로 보정했는지 반드시 적어야** 합니다.' },
        '**② 어느 쪽을 골라야 하나**',
        { table: { head: ['연구 질문', '쓸 문법', '왜'], rows: [
          ['"병합 화자 안에서 과제들이 서로 다른가?" (집단별로)', '`pairwise ~ Task | MergerStatus`', '집단 안에서만 비교하므로 가족이 3개'],
          ['"여섯 조건 중 어디와 어디가 다른가?" (대각선 비교 포함)', '`pairwise ~ Task : MergerStatus`', '가족이 6개(비교 15개)'],
          ['"모방 효과가 집단마다 다른가?"', '**계수 표의 상호작용 행** 또는 `emmeans`의 `contrast(interaction = ...)`', '짝 비교가 아니라 "차이의 차이"가 질문'],
        ] } },
        '**③ `rbind()`로 두 집단을 다시 한 가족으로**',
        { code: `emm2$contrasts %>% rbind()`, out: ` MergerStatus contrast         estimate  SE  df t.ratio p.value
 MERGED       baseline - imit1    982.4 106 694   9.242 <0.0001
 MERGED       baseline - imit2   1277.0 107 694  11.975 <0.0001
 MERGED       imit1 - imit2       294.7 109 694   2.698  0.0429
 DISTINCT     baseline - imit1    405.8 169 694   2.397  0.1009
 DISTINCT     baseline - imit2    370.3 172 694   2.151  0.1911
 DISTINCT     imit1 - imit2       -35.5 175 694  -0.203  1.0000

P value adjustment: bonferroni method for 6 tests ` },
        '`rbind()`는 따로 나온 두 덩어리를 **하나의 가족으로 합쳐** 다시 보정해요. 합치면 검정이 6개가 되니 기본 보정이 **Bonferroni**로 바뀌고, `imit1 − imit2 (MERGED)`의 p는 .0196 → **.0429**로 올라가요. 세 번째 값이죠!',
        { table: { head: ['같은 비교(294.7)의 p값', '가족', '방법'], rows: [
          ['**.0770**', '여섯 칸 전부 (15개 비교)', 'Tukey'],
          ['**.0429**', '두 집단 합쳐 6개 비교', 'Bonferroni'],
          ['**.0196**', 'MERGED 안의 3개 비교', 'Tukey'],
          ['(.0072)', '보정 없음 (t = 2.698, df = 694)', '—'],
        ] } },
        { note: '마지막 줄 `?emmeans`', kind: 'src', t: '스크립트가 `?emmeans`로 끝나요. 도움말을 열어 보라는 뜻이에요. 이 함수는 옵션이 아주 많아서(`adjust = "bonferroni"`, `"none"`, `"sidak"` … / `type = "response"` / `emtrends()`로 기울기 비교) 필요할 때 찾아보는 종류의 도구예요. 시험에 나온다면 **옵션 이름이 아니라 위 표의 사고방식**일 거예요.' },
      ],
      quiz: [
        { type: 'mcq', q: '`pairwise ~ Task | MergerStatus`와 `pairwise ~ Task : MergerStatus`의 차이는?', opts: [
          { t: '앞은 집단별로 3개씩 따로 비교(가족 3), 뒤는 여섯 칸 전부를 한 집합으로 15개 비교(가족 6)', ok: true, why: '`|`는 "~별로 쪼개서", `:`는 "조합을 한 집합으로".' },
          { t: '앞은 상호작용을 보고 뒤는 주효과를 본다', why: '둘 다 같은 모형의 칸들을 비교해요.' },
          { t: '계산 결과가 완전히 같다', why: 'estimate와 t는 같지만 p값이 달라요.' },
        ] },
        { type: 'mcq', q: '같은 비교(estimate 294.7, t = 2.698)의 p값이 .077 / .043 / .020으로 달라지는 이유는?', opts: [
          { t: '"몇 개의 비교를 한 가족으로 보는가"와 "어떤 보정 방법인가"가 달라서', ok: true, why: '추정값도 t도 그대로예요. 보정만 달라요.' },
          { t: '계산 방법이 달라서', why: 't까지 동일해요.' },
          { t: '표본이 달라서', why: '모두 같은 700행이에요.' },
        ] },
        { type: 'mcq', q: '`rbind()`를 쓰면 보정이 Bonferroni로 바뀌는 이유는?', opts: [
          { t: '서로 다른 집단에서 나온 비교들을 묶은 것이라 "모든 짝 비교"라는 Tukey의 전제가 깨지기 때문 — 범용 보정인 Bonferroni를 쓴다', ok: true, why: 'Tukey는 "한 집합의 모든 짝"이라는 특수 상황용이에요.' },
          { t: 'Bonferroni가 더 정확해서', why: '오히려 더 보수적이에요. 상황이 달라져서 쓰는 거예요.' },
          { t: '비교가 6개 이하일 때는 Bonferroni를 쓰게 되어 있어서', why: '개수의 문제가 아니에요.' },
        ] },
        { type: 'tf', q: '분석을 끝낸 뒤 `|`와 `:` 중 p값이 작게 나오는 쪽을 골라 보고해도 된다.', ans: false, why: '그것이 바로 다중비교 문제를 뒷문으로 다시 들이는 일이에요. 비교 계획은 분석 전에 정하고, 보고할 때 보정 방법을 밝혀야 해요.' },
      ],
    },
    {
      id: 'e-report',
      title: '신뢰구간과 보고: `confint()`와 `summary(infer = TRUE)`',
      src: 'wk12 posthoc 62–67행',
      key: '`$contrasts`는 기본적으로 p값만 보여 준다. `confint()`를 붙이면 **차이의 95% 신뢰구간**이, `summary(infer = TRUE)`를 붙이면 **구간과 p값이 함께** 나온다. 보고에는 구간을 함께 적는 쪽이 좋다.',
      body: [
        { code: `emm1$contrasts %>% confint()`, out: ` contrast                            estimate  SE  df lower.CL upper.CL
 baseline MERGED - imit1 MERGED         982.4 106 694    678.6     1286
 baseline MERGED - imit2 MERGED        1277.0 107 694    972.3     1582
 baseline MERGED - baseline DISTINCT   1997.9 138 694   1602.2     2394
 ...
 imit1 MERGED - imit2 MERGED            294.7 109 694    -17.5      607
 ...
 baseline DISTINCT - imit1 DISTINCT     405.8 169 694    -78.1      890
 baseline DISTINCT - imit2 DISTINCT     370.3 172 694   -121.8      862
 imit1 DISTINCT - imit2 DISTINCT        -35.5 175 694   -536.3      465

Confidence level used: 0.95
Conf-level adjustment: tukey method for comparing a family of 6 estimates ` },
        '**① 구간과 p값은 같은 이야기를 한다**',
        { table: { head: ['비교', '95% CI', '0을 포함?', 'p값'], rows: [
          ['baseline MERGED − imit1 MERGED', '[679, 1286]', '아니오', '< .0001'],
          ['imit1 MERGED − imit2 MERGED', '**[−17.5, 607]**', '**예 (간신히)**', '.0770'],
          ['baseline DISTINCT − imit1 DISTINCT', '**[−78, 890]**', '**예**', '.1588'],
          ['imit1 DISTINCT − imit2 DISTINCT', '[−536, 465]', '예 (넉넉히)', '1.0000'],
        ] } },
        '**구간이 0을 포함하지 않으면 그 수준에서 유의**해요. 그런데 구간은 p값이 못 하는 말을 해 줘요.',
        '- `imit1 MERGED − imit2 MERGED`: [−17.5, 607]. **"차이가 없다"가 아니라 "0에서 607 사이 어디쯤일 수 있다"**예요. 작은 효과일 수도, 꽤 큰 효과일 수도 있다는 뜻이죠. 자료가 더 있으면 유의해질 만한 자리예요.\n- `imit1 DISTINCT − imit2 DISTINCT`: [−536, 465]. 폭이 1000이 넘어요. **"차이가 없다"가 아니라 "아무것도 모르겠다"**에 가까워요 (n = 61, 65로 작으니까요).',
        { note: '구간의 폭이 말해 주는 것', kind: 'tip', t: '**p값은 "0인가 아닌가"만 말하지만, 구간은 "얼마나 모르는가"까지 말해 줘요.** 두 비교가 모두 "유의하지 않음"이어도, 하나는 "효과가 작다는 증거"이고 다른 하나는 "증거가 부족하다"일 수 있어요. 둘을 구별하려면 구간을 봐야 해요.\n\n맨 아랫줄 `Conf-level adjustment: tukey`도 확인하세요 — **구간도 보정되어 있어요** (보정 안 한 구간보다 넓어요).' },
        { code: `emm1$contrasts %>% summary(infer = TRUE) %>% as.data.frame()`, out: '# estimate, SE, df, lower.CL, upper.CL, t.ratio, p.value 를 모두 담은 data.frame\n# -> ggplot으로 그리거나 표로 저장하기 좋은 형태' },
        '`infer = TRUE`는 "구간과 검정을 **둘 다** 보여 달라"예요 (`infer = c(TRUE, TRUE)`의 줄임). `as.data.frame()`으로 바꾸면 그대로 `ggplot()`에 넣어 **차이와 오차막대 그림**을 그릴 수 있어요.',
        { note: '보고 문장 틀', kind: 'src', t: '"Task × MergerStatus 상호작용이 유의했다 (β = 576.5, SE = 199.9, t = 2.88, p = .004). Tukey 보정한 사후 짝 비교 결과, 병합 화자에서는 baseline이 imit1보다 COG가 유의하게 높았으나 (Δ = 982 Hz, 95% CI [679, 1286], p < .001), 비병합 화자에서는 같은 비교가 유의하지 않았다 (Δ = 406 Hz, 95% CI [−78, 890], p = .159)."\n\n→ **① 상호작용으로 "효과가 다르다"를 말하고 ② 조건별 효과를 구간과 함께 보고하고 ③ 보정 방법을 밝힌다.** 이 세 가지가 들어가면 충분해요.' },
      ],
      quiz: [
        { type: 'mcq', q: '95% 신뢰구간이 [−17.5, 607]인 비교에 대해 가장 정확한 설명은?', opts: [
          { t: '0을 아슬아슬하게 포함하므로 유의하지 않지만, 실제 차이가 꽤 클 가능성도 남아 있다', ok: true, why: '구간이 대부분 양수 쪽에 있어요. "효과 없음"이 아니라 "확정 못 함"이에요.' },
          { t: '차이가 없음이 확인되었다', why: '0을 포함한다고 0인 건 아니에요.' },
          { t: '95% 확률로 차이가 0이다', why: '구간은 "참값이 있을 만한 범위"지 0일 확률이 아니에요.' },
        ] },
        { type: 'mcq', q: '`Conf-level adjustment: tukey`가 뜻하는 것은?', opts: [
          { t: '신뢰구간도 다중비교에 맞춰 넓혀 두었다는 뜻', ok: true, why: 'p값만 보정하고 구간을 보정하지 않으면 둘이 어긋나요.' },
          { t: '신뢰수준이 95%가 아니라는 뜻', why: '95%는 그대로예요. 폭을 조정한 거예요.' },
          { t: 'Tukey 검정을 추가로 돌렸다는 뜻', why: '같은 보정의 구간판이에요.' },
        ] },
        { type: 'mcq', q: '두 비교가 모두 "유의하지 않음"일 때, 신뢰구간이 추가로 알려 주는 것은?', opts: [
          { t: '효과가 작다는 증거인지(좁은 구간), 아니면 자료가 부족해 아무 말도 못 하는 것인지(넓은 구간)', ok: true, why: 'p값만으로는 이 둘을 구별할 수 없어요.' },
          { t: '어느 쪽이 더 유의한지', why: '유의성은 이분법이에요.' },
          { t: '표본 크기', why: '간접적으로 반영되지만 표본 크기 자체를 주지는 않아요.' },
        ] },
      ],
    },
  ],
});

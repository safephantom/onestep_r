/* 단원 pmid (실습): 중간고사 직접 풀기 — 1~4번을 손으로, 마지막엔 빈 화면에서 한 번에 */
RS.units.push({
  id: 'pmid',
  title: '중간고사 직접 풀기 (English vowels)',
  short: '시험지 1~4번을 한 문제씩 직접 쓰고 채점, 5번은 해석, 마지막은 빈 화면에서 1–4번 한 번에',
  desc: '실제 중간고사 문제를 **답안을 보지 않고** 풀어 보는 곳이에요. 문제마다 앞 문제의 정답이 준비 코드로 미리 실행돼요. 막히면 [[mid|중간고사 해설]]로 가세요.',
  setup: [],
  lessons: [
    {
      id: 'pm-q1',
      title: '1번: 읽고 붙이고 거르기 → `ay_data`',
      src: '시험지 Task 1',
      key: '두 파일을 읽어 `participant`로 붙이고, AY 모음만 남겨 `ay_data`라는 tibble 하나를 만든다.',
      body: [
        { note: '시험지 Task 1', kind: 'src', t: '"Read both data files in to your workspace as tibbles, join them, then filter for only the data about the AY vowel to create a single tibble named `ay_data`."\n\n두 데이터 파일을 결합하고 AY 모음에 해당하는 데이터만 필터링하여 `ay_data`라는 하나의 tibble을 만드시오.' },
        '파일 경로는 `QuantAnalysis_data/QuantAnalysis_english_speakers.csv`와 `QuantAnalysis_data/QuantAnalysis_english_tokens.csv`예요.',
        { table: { head: ['파일', '행 × 열', '열 이름'], rows: [
          ['speakers', '200 × 4', '`participant`, `gender`, `birthyear`, `age`'],
          ['tokens', '37,264 × 11', '`participant`, `vowel`, `word`, `F1.n`, `F2.n`, `beg`, `end`, `pre_seg`, `fol_seg`, `context`, `fol_voicing`'],
        ] } },
        { note: '생각할 것', kind: 'tip', t: '어느 표를 **왼쪽**에 둬야 토큰 37,264개를 하나도 잃지 않을까요? 그리고 `filter()` 안에서 "같다"는 기호는 무엇이었죠?' },
      ],
      quiz: [
        { type: 'write', q: '두 CSV를 읽고, `participant`로 붙이고, AY 모음만 남겨 `ay_data`를 만드세요. (준비 코드 없음 — 처음부터)', setup: [], checks: [
          { r: 'obj_df("ay_data") && nrow(obj("ay_data")) == 12792', m: '`ay_data`가 12,792행 (AY 토큰 수)' },
          { r: 'all(obj("ay_data")$vowel == "AY")', m: 'AY 모음만 남기기' },
          { r: 'all(c("birthyear", "F1.n", "F2.n", "fol_voicing") %in% names(obj("ay_data")))', m: '화자 정보(`birthyear`)와 토큰 정보(`F1.n`, `F2.n`, `fol_voicing`)가 **한 표에** 있기' },
        ], sol: `spk <- read_csv("QuantAnalysis_data/QuantAnalysis_english_speakers.csv")
token <- read_csv("QuantAnalysis_data/QuantAnalysis_english_tokens.csv")

token_spk <- left_join(token, spk, by = "participant")

ay_data <- token_spk %>%
  filter(vowel == "AY")`, solNote: '답안 스크립트(5–22행) 그대로예요. `by = "participant"`는 생략해도 되지만 적어 두면 안전해요.', tips: '[[mid-q1|해설 1번]] · N단원 join · O단원 filter' },
        { type: 'mcq', q: '`nrow(ay_data)`가 12,792가 아니라 37,264로 나왔다면 무엇을 빠뜨린 걸까?', opts: [
          { t: '`filter(vowel == "AY")` — 모든 모음이 그대로 남아 있다', ok: true, why: '37,264는 토큰 전체 수예요.' },
          { t: 'join', why: 'join을 안 했으면 열이 모자랐을 거예요. 행 수는 그대로 37,264.' },
          { t: '`read_csv`', why: '읽지 않았으면 객체 자체가 없어요.' },
        ] },
      ],
    },
    {
      id: 'pm-q2',
      title: '2번: 화자별 · 유무성별 평균 → `ay_data_mean`',
      src: '시험지 Task 2',
      key: '화자마다, 유성 앞과 무성 앞 **각각**의 평균 F1·F2. 출생 연도는 **잃어버리지 않게** 들고 간다.',
      body: [
        { note: '시험지 Task 2', kind: 'src', t: '"Create a new tibble called `ay_data_mean` that calculates the mean `F1.n` and `F2.n` for AY tokens preceding voiced and voiceless consonants, respectively, for each speaker (`participant`), **while preserving the speaker\'s birth year (`birthyear`)**."' },
        '`fol_voicing` 열의 값은 `vcd`(유성)와 `vls`(무성) 두 가지예요.',
        { note: '함정은 한 곳', kind: 'warn', t: '`summarise()`는 **그룹 열과 새로 만든 열만** 남기고 나머지를 전부 버려요. 시험지가 굳이 "출생 연도를 유지하면서"라고 쓴 이유가 바로 이것이에요. 4번에서 `birthyear`가 x축이니 여기서 잃으면 끝까지 막혀요.' },
        '결과는 **397행**이 나와야 해요 (화자 199명 × 조건 2개 − 한 조건밖에 없는 화자 1명).',
      ],
      quiz: [
        { type: 'write', q: '`ay_data`에서 화자별·유무성별 평균 F1.n과 F2.n을 구해 `ay_data_mean`을 만드세요. `birthyear`도 결과에 남겨야 해요.', setup: ['mt_read', 'mt_join', 'mt_ay'], given: `spk <- read_csv("QuantAnalysis_data/QuantAnalysis_english_speakers.csv")
token <- read_csv("QuantAnalysis_data/QuantAnalysis_english_tokens.csv")
token_spk <- left_join(token, spk, by = "participant")
ay_data <- token_spk %>%
  filter(vowel == "AY")`, checks: [
          { r: 'obj_df("ay_data_mean") && nrow(obj("ay_data_mean")) == 397', m: '`ay_data_mean`이 397행 (화자 × 조건)' },
          { r: 'all(c("participant", "birthyear", "fol_voicing") %in% names(obj("ay_data_mean")))', m: '`participant`, `birthyear`, `fol_voicing`이 남아 있기' },
          { r: '{ d <- as.data.frame(obj("ay_data_mean")); n <- d[, vapply(d, is.numeric, TRUE) & !(names(d) %in% c("birthyear", "age")), drop = FALSE]; ncol(n) == 2 && isTRUE(all.equal(sort(unname(colMeans(n))), sort(c(0.98974, -0.44837)), tolerance = 1e-3)) }', m: '평균 열 두 개(F1·F2)의 값이 맞기' },
        ], sol: `ay_data_mean <- ay_data %>%
  group_by(participant, birthyear, fol_voicing) %>%
  summarise(meanF1 = mean(F1.n, na.rm = TRUE),
            meanF2 = mean(F2.n, na.rm = TRUE),
            .groups = "drop")`, solNote: '열 이름은 자유예요 (`meanF1`/`mean_F1` 등). `birthyear`를 `group_by`에 함께 넣은 것이 핵심이에요.', tips: '[[mid-q2|해설 2번]] · R단원 group_by·summarise' },
        { type: 'mcq', q: '397행이 아니라 199행이 나왔다면?', opts: [
          { t: '`fol_voicing`을 `group_by`에 넣지 않아 유성·무성을 합쳐 평균 냈다', ok: true, why: '화자당 한 행이 되면 199행이에요. 조건별로 갈라야 해요.' },
          { t: '`birthyear`를 넣지 않았다', why: '`birthyear`는 그룹 수를 바꾸지 않아요.' },
          { t: '`.groups = "drop"`을 빠뜨렸다', why: '행 수와는 무관해요 (그룹 표시만 남아요).' },
        ] },
      ],
    },
    {
      id: 'pm-q3',
      title: '3번: 유성 − 무성 차이 내기 → `ay_data_dist`',
      src: '시험지 Task 3',
      key: '뺄셈을 하려면 두 값이 **한 행**에 있어야 한다. long → wide로 펼친 뒤 빼기.',
      body: [
        { note: '시험지 Task 3', kind: 'src', t: '"Calculate the differences in mean `F1.n` and `F2.n` between AY tokens before voiced and voiceless consonants for each speaker. **Use the voiced-minus-voiceless difference (vcd − vls).**"' },
        '지금 `ay_data_mean`은 한 화자가 **두 행**(vcd 행·vls 행)에 걸쳐 있어요. `mutate()`는 같은 행 안에서만 계산하니, 먼저 모양을 바꿔야 해요.',
        { note: '이 문제에서만 이름을 지정해요', kind: 'tip', t: '시험지는 차이 열의 이름을 정해 주지 않았지만, **4번 그림에서 바로 쓰도록** 여기서는 `F1dist`, `F2dist`로 만들어 주세요. 결과 표의 이름은 `ay_data_dist`로 해 주세요.' },
        { note: '순서가 결론', kind: 'warn', t: '**vcd − vls** 입니다. 뒤집으면 모든 값의 부호가 바뀌고 5번 해석이 정반대가 돼요.' },
      ],
      quiz: [
        { type: 'write', q: '`ay_data_mean`을 wide로 펼치고, 화자별 `F1dist`·`F2dist`(= vcd − vls)를 만들어 `ay_data_dist`를 완성하세요.', setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean'], given: `# 1~2번 정답이 미리 실행되어 있어요 (ay_data, ay_data_mean)`, checks: [
          { r: 'obj_df("ay_data_dist") && nrow(obj("ay_data_dist")) == 199', m: '`ay_data_dist`가 199행 (화자당 한 행)' },
          { r: 'all(c("F1dist", "F2dist", "birthyear") %in% names(obj("ay_data_dist")))', m: '`F1dist`, `F2dist`, `birthyear` 열이 있기' },
          { r: 'isTRUE(all.equal(mean(obj("ay_data_dist")$F1dist, na.rm = TRUE), 0.45454, tolerance = 1e-3))', m: '`F1dist` = vcd − vls 방향 (평균 +0.455)' },
          { r: 'isTRUE(all.equal(mean(obj("ay_data_dist")$F2dist, na.rm = TRUE), -0.09848, tolerance = 1e-3))', m: '`F2dist` = vcd − vls 방향 (평균 −0.098)' },
        ], sol: `ay_data_dist <- ay_data_mean %>%
  pivot_wider(names_from = fol_voicing,
              values_from = c(meanF1, meanF2)) %>%
  mutate(F1dist = meanF1_vcd - meanF1_vls,
         F2dist = meanF2_vcd - meanF2_vls)`, solNote: '`values_from`에 값 열을 **둘** 넘겼기 때문에 새 열 이름이 `meanF1_vcd`처럼 조합돼요. 2번에서 평균 열을 다른 이름으로 지었다면 여기 이름도 그에 맞춰 바뀌어요.', tips: '[[mid-q3|해설 3번]] · W단원 pivot_wider · Q단원 mutate' },
        { type: 'mcq', q: '결과에 `NA`가 하나 보인다. 어떻게 해야 하나?', opts: [
          { t: '그대로 둔다 — 한 조건의 AY 토큰이 없는 화자 한 명이고, 그림에서 경고 한 줄과 함께 빠진다', ok: true, why: '데이터의 성질이에요. 억지로 0으로 채우면 없는 사실을 만드는 셈이에요.' },
          { t: '`na.rm = TRUE`를 mutate에 넣는다', why: '`mutate`에는 그런 인자가 없어요. `NA - 숫자`는 `NA`예요.' },
          { t: '0으로 바꾼다', why: '"차이가 없다"는 뜻이 돼 버려요. 사실이 아니에요.' },
        ] },
      ],
    },
    {
      id: 'pm-q4',
      title: '4번: 그림 두 장 (F1 차이 · F2 차이)',
      src: '시험지 Task 4',
      key: '요구 사항 여섯 개: 점(반투명) · 선형회귀선 · y=0의 검은 점선 · x축 이름 · y축 이름 · 제목.',
      body: [
        { note: '시험지 Task 4', kind: 'src', t: '"Create **two separate graphs** showing the F1 and F2 differences as a function of birth year. For each graph, **add a linear regression line**, **make the points slightly transparent**, and include a **black dashed horizontal line at (y = 0)**. **Label both axes** and give each graph an **informative title**."' },
        '두 그림은 `y`와 제목·축 이름만 다르고 나머지는 똑같아요. 아래 "목표 그림"과 같은 모양이면 통과예요.',
      ],
      quiz: [
        { type: 'write', q: '첫 번째 그림: 출생 연도(x)에 따른 **F1 차이**(y). 반투명 점 + 선형회귀선 + y=0의 검은 점선 + 축 이름 둘 + 제목.', setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean', 'mt_dist'], given: `# 1~3번 정답이 미리 실행되어 있어요 (ay_data_dist)`, target: `ggplot(ay_data_dist, aes(x = birthyear, y = F1dist)) +
  geom_point(alpha = 0.5) +
  geom_smooth(method = "lm") +
  geom_hline(yintercept = 0, linetype = "dashed", color = "black") +
  labs(title = "F1 Distance by Birth Year",
       x = "Birth Year", y = "F1 Difference (vcd - vls)") +
  theme_bw()`, checks: [
          { r: 'maps("x", "birthyear") && maps("y", "F1dist")', m: 'x = birthyear, y = F1dist' },
          { r: 'has_geom("point") && param_between("point", "alpha", 0.05, 0.9)', m: '반투명한 점 (`geom_point(alpha = ...)`)' },
          { r: 'has_param("smooth", "method", "lm")', m: '선형회귀선 (`geom_smooth(method = "lm")`)' },
          { r: 'has_geom("hline") && has_param("hline", "linetype", "dashed") && has_param("hline", "colour", "black")', m: '검은 점선 (`geom_hline(linetype = "dashed", color = "black")`)' },
          { r: '{ i <- idx("hline"); length(i) > 0 && { l <- layers()[[i[1]]]; is.data.frame(l$data) && isTRUE(all.equal(as.numeric(l$data$yintercept), 0)) } }', m: '그 선의 높이가 **y = 0**' },
          { r: 'lab_set("x") && lab_set("y") && lab_set("title")', m: '축 이름 둘과 제목' },
        ], sol: `ggplot(ay_data_dist, aes(x = birthyear, y = F1dist)) +
  geom_point(alpha = 0.5) +
  geom_smooth(method = "lm") +
  geom_hline(yintercept = 0, linetype = "dashed", color = "black") +
  labs(title = "F1 Distance by Birth Year",
       x = "Birth Year", y = "F1 Difference (vcd - vls)") +
  theme_bw()`, tips: '[[mid-q4|해설 4번]] · K단원 geom_hline · G단원 geom_smooth · L단원 labs' },
        { type: 'write', q: '두 번째 그림: 같은 방식으로 **F2 차이**. 제목과 y축 이름도 F2에 맞게 바꾸세요.', setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean', 'mt_dist'], given: `# 1~3번 정답이 미리 실행되어 있어요 (ay_data_dist)`, target: `ggplot(ay_data_dist, aes(x = birthyear, y = F2dist)) +
  geom_point(alpha = 0.5) +
  geom_smooth(method = "lm") +
  geom_hline(yintercept = 0, linetype = "dashed", color = "black") +
  labs(title = "F2 Distance by Birth Year",
       x = "Birth Year", y = "F2 Difference (vcd - vls)") +
  theme_bw()`, checks: [
          { r: 'maps("x", "birthyear") && maps("y", "F2dist")', m: 'x = birthyear, y = **F2dist**' },
          { r: 'has_geom("point") && param_between("point", "alpha", 0.05, 0.9)', m: '반투명한 점' },
          { r: 'has_param("smooth", "method", "lm")', m: '선형회귀선' },
          { r: 'has_geom("hline") && has_param("hline", "linetype", "dashed") && has_param("hline", "colour", "black")', m: '검은 점선' },
          { r: 'lab_set("x") && lab_set("y") && lab_set("title")', m: '축 이름 둘과 제목' },
          { r: 'lab_has("title", "F2") || lab_has("y", "F2")', m: '제목이나 y축 이름에 F2가 드러나기 (두 그림을 구별할 수 있게)' },
        ], sol: `ggplot(ay_data_dist, aes(x = birthyear, y = F2dist)) +
  geom_point(alpha = 0.5) +
  geom_smooth(method = "lm") +
  geom_hline(yintercept = 0, linetype = "dashed", color = "black") +
  labs(title = "F2 Distance by Birth Year",
       x = "Birth Year", y = "F2 Difference (vcd - vls)") +
  theme_bw()` },
      ],
    },
    {
      id: 'pm-q5',
      title: '5번: 그림을 글로 — 소리 변화 설명하기',
      src: '시험지 Task 5',
      key: '두 그림 **모두**에 대해, 점들이 0선의 어느 쪽에 있는지와 회귀선의 기울기를 말한다.',
      body: [
        { note: '시험지 Task 5', kind: 'src', t: '"Discuss the characteristics of the sound change revealed by the graphs. In your answer, describe how the F1 **and** F2 differences vary with speakers\' birth years."' },
        '코드로 채점할 수 없는 문제라 객관식으로 연습해요. 먼저 4번에서 그린 두 그림을 머릿속에 떠올려 보세요. 쓰고 나서 [[mid-q5|해설 5번]]의 모범 문단과 비교해 보면 좋아요.',
      ],
      quiz: [
        { type: 'mcq', q: 'F1 그림에서 점들이 대부분 0선 **위**에 있고 회귀선이 오른쪽으로 **올라간다**. 맞는 설명은?', opts: [
          { t: '무성음 앞 /aɪ/가 유성음 앞보다 높게 실현되며(F1이 낮다), 그 차이가 젊은 세대일수록 크다', ok: true, why: 'F1dist = vcd − vls > 0 → vls 쪽 F1이 작다 → 더 높은 모음. 기울기가 양수 → 세대가 내려올수록 차이 증가.' },
          { t: '유성음 앞 /aɪ/가 더 높고, 그 차이가 줄고 있다', why: '부호도 기울기도 반대로 읽었어요.' },
          { t: '모든 화자의 F1이 점점 커지고 있다', why: '커지는 건 F1 자체가 아니라 **두 조건의 차이**예요.' },
        ] },
        { type: 'mcq', q: 'F2 그림(기울기 −0.0002, p = .70)에 대한 가장 정확한 한 문장은?', opts: [
          { t: 'F2 차이는 0 근처에 머물고, 출생 연도에 따른 변화가 보이지 않는다', ok: true, why: '기울기가 0과 구별되지 않아요.' },
          { t: 'F2 차이는 세대가 내려올수록 조금씩 줄어든다', why: 'p = .70이면 그 "조금"을 0과 구별하지 못해요.' },
          { t: 'F2에는 두 조건의 차이가 없다는 것이 증명되었다', why: '유의하지 않음 ≠ 없음의 증명.' },
        ] },
        { type: 'mcq', q: '두 그림을 합쳐 내릴 결론으로 가장 알맞은 것은?', opts: [
          { t: '이 변화는 모음의 **높이(F1)** 차원에서 일어나는 환경 조건부 변화이고, 세대를 거치며 강해지는 진행 중인 변화다', ok: true, why: 'F1은 커지고 F2는 평평 — 높이만 변해요.' },
          { t: '모음 전체가 앞쪽으로 이동하는 변화다', why: '앞뒤는 F2인데, F2 차이는 변하지 않아요.' },
          { t: '유성·무성의 구별이 사라지고 있다', why: '오히려 차이가 **커지고** 있어요.' },
        ] },
        { type: 'order', q: '5번 답안을 쓰는 순서로 놓으세요.', lines: [
          'F1 차이가 0보다 크다는 것 (어느 환경에서 모음이 더 높은가)',
          '출생 연도에 따라 F1 차이가 커진다는 것 (진행 중인 변화)',
          'F2 차이는 0 근처이고 세대에 따라 변하지 않는다는 것',
          '따라서 이 변화는 높이(F1) 차원의 변화라는 결론',
        ], why: '관찰(부호) → 변화(기울기) → 다른 차원 확인 → 결론. 시험지가 "F1 and F2"를 모두 요구했어요.' },
      ],
    },
    {
      id: 'pm-all',
      title: '전체: 빈 화면에서 1–4번 한 번에',
      src: '시험지 Task 1–4',
      key: '앞 레슨들은 앞 문제의 정답을 준비 코드로 깔아 줬어요. 여기서는 **아무것도 없는 상태에서** 제출용 스크립트 하나로 1–4번을 이어서 써요.',
      body: [
        '- 파일: `QuantAnalysis_data/QuantAnalysis_english_speakers.csv`, `QuantAnalysis_data/QuantAnalysis_english_tokens.csv`\n- 이름은 시험지 그대로: `ay_data`, `ay_data_mean`, 차이 표는 `ay_data_dist`(`F1dist`, `F2dist`)\n- 그림 두 장을 모두 그리되, **마지막 줄이 F2 그림**이 되게 쓰세요 (채점은 마지막 그림만 봐요)\n- 중간중간 `nrow()`로 12,792 → 397 → 199를 확인하면서 가세요',
        '막히면 그 문제 레슨으로: [[pm-q1|1]] · [[pm-q2|2]] · [[pm-q3|3]] · [[pm-q4|4]] / 해설: [[mid|중간고사 해설]]',
        { note: 'RStudio에서도', kind: 'tip', t: '여기서 통과한 스크립트를 `RExam.Rproj`(또는 `baseline_data.Rproj`)를 연 RStudio에 그대로 붙여 넣으면 똑같이 돌아가요. 맨 위에 `library(tidyverse)`만 추가하세요.' },
      ],
      quiz: [
        { type: 'write', q: '시험지 1–4번을 한 스크립트로 처음부터 쓰세요. (준비 코드 없음)', setup: [], checks: [
          { r: 'obj_df("ay_data") && nrow(obj("ay_data")) == 12792 && all(obj("ay_data")$vowel == "AY")', m: '1. `ay_data` 12,792행 (AY만)' },
          { r: 'obj_df("ay_data_mean") && nrow(obj("ay_data_mean")) == 397 && all(c("birthyear", "fol_voicing") %in% names(obj("ay_data_mean")))', m: '2. `ay_data_mean` 397행, `birthyear` 유지' },
          { r: 'obj_df("ay_data_dist") && nrow(obj("ay_data_dist")) == 199 && isTRUE(all.equal(mean(obj("ay_data_dist")$F1dist, na.rm = TRUE), 0.45454, tolerance = 1e-3))', m: '3. `ay_data_dist` 199행, `F1dist` = vcd − vls' },
          { r: 'isTRUE(all.equal(mean(obj("ay_data_dist")$F2dist, na.rm = TRUE), -0.09848, tolerance = 1e-3))', m: '3. `F2dist`도 같은 방향' },
          { r: 'maps("x", "birthyear") && maps("y", "F2dist")', m: '4. 마지막 그림: x = birthyear, y = F2dist' },
          { r: 'has_geom("point") && param_between("point", "alpha", 0.05, 0.9) && has_param("smooth", "method", "lm")', m: '4. 반투명 점 + 선형회귀선' },
          { r: 'has_geom("hline") && has_param("hline", "linetype", "dashed") && has_param("hline", "colour", "black")', m: '4. y = 0의 검은 점선' },
          { r: 'lab_set("x") && lab_set("y") && lab_set("title")', m: '4. 축 이름 둘과 제목' },
        ], sol: `spk <- read_csv("QuantAnalysis_data/QuantAnalysis_english_speakers.csv")
token <- read_csv("QuantAnalysis_data/QuantAnalysis_english_tokens.csv")

# 1
token_spk <- left_join(token, spk, by = "participant")

ay_data <- token_spk %>%
  filter(vowel == "AY")

# 2
ay_data_mean <- ay_data %>%
  group_by(participant, birthyear, fol_voicing) %>%
  summarise(meanF1 = mean(F1.n, na.rm = TRUE),
            meanF2 = mean(F2.n, na.rm = TRUE),
            .groups = "drop")

# 3
ay_data_dist <- ay_data_mean %>%
  pivot_wider(names_from = fol_voicing,
              values_from = c(meanF1, meanF2)) %>%
  mutate(F1dist = meanF1_vcd - meanF1_vls,
         F2dist = meanF2_vcd - meanF2_vls)

# 4
ggplot(ay_data_dist, aes(x = birthyear, y = F1dist)) +
  geom_point(alpha = 0.5) +
  geom_smooth(method = "lm") +
  geom_hline(yintercept = 0, linetype = "dashed", color = "black") +
  labs(title = "F1 Distance by Birth Year",
       x = "Birth Year", y = "F1 Difference (vcd - vls)") +
  theme_bw()

ggplot(ay_data_dist, aes(x = birthyear, y = F2dist)) +
  geom_point(alpha = 0.5) +
  geom_smooth(method = "lm") +
  geom_hline(yintercept = 0, linetype = "dashed", color = "black") +
  labs(title = "F2 Distance by Birth Year",
       x = "Birth Year", y = "F2 Difference (vcd - vls)") +
  theme_bw()`, solNote: '`wk9_eng data_midterm.R` 답안과 같은 코드예요.' },
      ],
    },
  ],
});

RS.goals.push(
  { lesson: 'pm-q1', src: '중간고사', title: '1. 붙이고 거르기 (ay_data)' },
  { lesson: 'pm-q2', src: '중간고사', title: '2. 화자별 평균 (ay_data_mean)' },
  { lesson: 'pm-q3', src: '중간고사', title: '3. vcd − vls 차이' },
  { lesson: 'pm-q4', src: '중간고사', title: '4. 그림 두 장' },
  { lesson: 'pm-all', src: '중간고사', title: '전체: 빈 화면에서 1–4번' },
);

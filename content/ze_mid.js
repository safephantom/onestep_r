/* 단원 mid: wk9 중간고사 (English vowels) 해설 — 문제 1~5를 왜 그렇게 푸는가 */
(function () {

RS.units.push({
  id: 'mid',
  title: '중간고사 해설: 필라델피아 영어 모음',
  short: '시험지 읽는 법, 1번 붙이기·거르기, 2번 화자별 평균, 3번 long→wide 차이 내기, 4번 그림 두 장, 5번 소리 변화 해석, 자주 틀리는 곳',
  desc: '중간고사(Midterm: English vowels) 문제 1–5를 **왜 그 코드인지**까지 풀어서 설명해요. 직접 풀어 보려면 [[pmid|실습: 중간고사 직접 풀기]]로 먼저 가세요.',
  setup: ['mt_read', 'mt_join'],
  lessons: [
    {
      id: 'mid-map',
      title: '시험지 읽기: 데이터 두 개와 과제 다섯 개',
      src: 'Midterm: English vowels (시험지), wk9_eng data_midterm.R',
      key: '시험은 **wk2–8에서 배운 것만** 쓴다. 1번 붙이기·거르기(N·O단원), 2번 group_by·summarise(R단원), 3번 pivot_wider·mutate(W·Q단원), 4번 ggplot 층 쌓기(D–L단원), 5번 그림 읽고 글로 쓰기.',
      body: [
        '**데이터 두 개** (Philadelphia Neighborhood Corpus, 일상 대화에서 잰 모음)',
        { table: { head: ['파일', '크기', '열', '한 행 = 무엇'], rows: [
          ['`QuantAnalysis_english_speakers.csv`', '200행 × 4열', '`participant`, `gender`, `birthyear`, `age`', '**화자** 한 명'],
          ['`QuantAnalysis_english_tokens.csv`', '37,264행 × 11열', '`participant`, `vowel`, `word`, `F1.n`, `F2.n`, `beg`, `end`, `pre_seg`, `fol_seg`, `context`, `fol_voicing`', '**모음 토큰** 하나'],
        ] } },
        '두 표를 잇는 열은 `participant` 하나뿐이에요. 그래서 1번이 join으로 시작해요.',
        { note: '시험지가 알려 준 배경', kind: 'src', t: '- `F1.n`, `F2.n`은 모음의 **음질(vowel quality)** 측정값이에요. 한 토큰당 대표값 하나 (단모음은 중간점, 이중모음은 핵(nucleus)).\n- 이미 **z점수로 정규화**되어 있어서 화자끼리 비교해도 돼요. (그래서 이 시험에서는 `scale()`을 다시 할 필요가 없어요 — HW1과 다른 점!)\n\n음성학 복습: **F1은 높이**(F1이 크면 입을 더 벌린 = 낮은 모음), **F2는 앞뒤**(F2가 크면 앞쪽 모음)예요.' },
        '**과제 다섯 개와 쓸 도구**',
        { table: { head: ['', '시키는 일', '쓰는 도구', '단원'], rows: [
          ['1', '두 파일 읽고 → 붙이고 → AY만 남겨 `ay_data`', '`read_csv()`, `left_join()`, `filter()`', 'M단원 · N단원 · O단원'],
          ['2', '화자별·유무성별 평균 F1·F2 (`birthyear`는 남기고) → `ay_data_mean`', '`group_by()`, `summarise()`', 'R단원'],
          ['3', '화자마다 유성 − 무성 차이 계산', '`pivot_wider()`, `mutate()`', 'W단원 · Q단원'],
          ['4', '출생 연도에 따른 F1 차이·F2 차이 그림 두 장', '`ggplot()` + 점·직선·가로선·이름', 'D단원–L단원'],
          ['5', '그림이 보여 주는 소리 변화를 글로 설명', '(코드 없음)', '— '],
        ] } },
        { note: '1 → 2 → 3 → 4는 한 줄로 이어진다', kind: 'tip', t: '앞 문제의 결과가 다음 문제의 재료예요. `ay_data` → `ay_data_mean` → `ay_data_dist` → 그림 두 장. 그래서 **중간에 이름을 잘못 붙이면 뒤가 전부 막혀요.** 시험지가 정해 준 이름(`ay_data`, `ay_data_mean`)은 그대로 쓰세요.' },
        '**한 행이 무엇인가**가 매 단계 바뀌어요. 이것만 따라가면 코드가 저절로 정해져요.',
        { table: { head: ['표', '행 수', '한 행 = 무엇'], rows: [
          ['`token`', '37,264', '모음 토큰 하나'],
          ['`token_spk`', '37,264', '모음 토큰 하나 (+ 그 화자 정보)'],
          ['`ay_data`', '12,792', '**AY** 토큰 하나'],
          ['`ay_data_mean`', '397', '화자 한 명의 **한 조건**(vcd 또는 vls) 평균'],
          ['`ay_data_dist`', '199', '화자 한 명 (vcd와 vls가 한 행에)'],
        ] } },
      ],
      quiz: [
        { type: 'mcq', q: '두 파일을 꼭 붙여야 하는 이유는?', opts: [
          { t: '`birthyear`는 speakers에만, `F1.n`·`vowel`은 tokens에만 있어서 — 한 표에 모아야 "출생 연도에 따른 F1"을 그릴 수 있다', ok: true, why: '4번 그림의 x(birthyear)와 y(F1 차이)가 서로 다른 파일에 있어요.' },
          { t: '행 수를 늘리려고', why: 'left_join은 왼쪽 표의 행 수를 그대로 둬요 (37,264행).' },
          { t: '파일이 두 개면 R이 읽지 못해서', why: '두 개를 따로 읽는 건 전혀 문제없어요.' },
        ] },
        { type: 'mcq', q: '`F1.n`과 `F2.n`이 이미 z점수로 정규화되어 있다는 안내가 중요한 이유는?', opts: [
          { t: '화자마다 성도 길이가 달라 원래 F1·F2는 바로 비교할 수 없는데, 정규화가 끝났으니 화자끼리 바로 비교·평균해도 된다', ok: true, why: 'HW1에서 참가자별 `scale(rt.raw)`을 직접 했던 그 단계를 시험에서는 이미 해 준 거예요.' },
          { t: '값이 모두 0과 1 사이라는 뜻', why: 'z점수는 음수도 되고 1보다도 커요 (평균 0, 표준편차 1).' },
          { t: '`scale()`을 한 번 더 해야 한다는 뜻', why: '이미 되어 있으니 다시 할 필요가 없어요.' },
        ] },
      ],
    },
    {
      id: 'mid-q1',
      title: '1번: 읽고 → 붙이고 → 거르기 (`ay_data`)',
      src: '시험지 Task 1, 답안 5–22행',
      key: '`left_join(token, spk, by = "participant")`는 **왼쪽(token) 행을 그대로 두고** 오른쪽 표의 열을 붙인다. 그다음 `filter(vowel == "AY")`로 12,792행만 남긴다.',
      body: [
        { code: `spk <- read_csv("QuantAnalysis_data/QuantAnalysis_english_speakers.csv")
token <- read_csv("QuantAnalysis_data/QuantAnalysis_english_tokens.csv")

token_spk <- left_join(token, spk, by = "participant")

ay_data <- token_spk %>%
  filter(vowel == "AY")`, setup: [], run: false },
        '**① 어느 표를 왼쪽에 둘까**',
        '`left_join(x, y)`는 **x의 행을 하나도 잃지 않고** y의 열을 가져다 붙여요 (N단원). 여기서 우리가 지키고 싶은 건 **토큰 37,264개**예요. 그래서 `token`이 왼쪽.',
        { table: { head: ['쓴 코드', '결과', '왜'], rows: [
          ['`left_join(token, spk)`', '37,264행 × 14열 ✅', '토큰마다 그 화자의 `gender`·`birthyear`·`age`가 붙는다'],
          ['`left_join(spk, token)`', '37,264행 (열 순서가 다름)', '화자 표가 왼쪽 → 토큰이 없는 화자가 있으면 그 행이 `NA`로 남는다'],
          ['`inner_join(token, spk)`', '양쪽에 다 있는 것만', '여기선 결과가 같지만, 원칙은 "토큰을 다 지킨다"'],
        ] } },
        { note: '`by = "participant"`를 생략하면?', kind: 'tip', t: '이름이 같은 열이 `participant` 하나뿐이라 **생략해도 똑같이 돌아가요.** 다만 `Joining with by = join_by(participant)` 메시지가 떠요. 답안 스크립트는 `by = "participant"`를 명시했어요 — 어느 열로 붙이는지 눈에 보이니 더 안전해요. (HW1의 `left_join(trials, stims)`는 생략한 예였죠.)' },
        '**② `vowel == "AY"` — 왜 `=`가 아니라 `==`인가**',
        '`=`는 "넣어라"(할당), `==`는 "같으냐?"(비교)예요. `filter()` 안에는 **TRUE/FALSE를 만드는 식**이 들어가야 하니 `==`. `filter(vowel = "AY")`라고 쓰면 에러가 나요.',
        { code: `ay_data <- token_spk %>%
  filter(vowel == "AY")

nrow(ay_data)
table(ay_data$fol_voicing)`, setup: ['mt_read', 'mt_join'] },
        '전체 모음 5종 중 AY만 12,792개예요. 뒤따르는 자음이 유성(`vcd`) 6,859개, 무성(`vls`) 5,933개 — 2번에서 이 둘을 갈라 평균 낼 거예요.',
        { note: 'AY가 왜 하필 AY인가', kind: 'src', t: 'AY는 /aɪ/ (price, ride, write의 모음)예요. 영어에서 **뒤따르는 자음이 무성음일 때 핵모음이 높아지는**(raising) 현상으로 유명한 모음이라, "유성 앞 vs 무성 앞"을 비교하는 이 시험의 주인공이 된 거예요. 5번에서 이 이야기를 다시 해요.' },
      ],
      quiz: [
        { type: 'fill', q: '`filter()`로 AY 토큰만 남기는 줄을 완성하세요.', code: 'ay_data <- token_spk %>%\n  filter(vowel ▢ "AY")', ans: [['==']], why: '비교는 `==`. `=`는 값을 넣는 기호예요.' },
        { type: 'mcq', q: '`left_join(token, spk, by = "participant")`의 결과 행 수는?', opts: [
          { t: '37,264행 — 왼쪽 token의 행 수 그대로', ok: true, why: 'left_join은 왼쪽 표를 기준으로 열만 붙여요.' },
          { t: '37,464행 — 두 표의 행 수를 더한 값', why: 'join은 위아래로 쌓는 게 아니라 옆으로 붙이는 거예요 (`bind_rows`와 다름).' },
          { t: '200행 — 화자 수', why: '화자 표 쪽으로 줄어들지 않아요.' },
        ] },
        { type: 'tf', q: '이 데이터에서는 `by = "participant"`를 빼도 결과가 같다.', ans: true, why: '이름이 같은 열이 `participant` 하나뿐이라 dplyr이 자동으로 그 열을 써요. 다만 메시지가 뜨고, 공통 열이 여러 개면 위험해져요.' },
      ],
    },
    {
      id: 'mid-q2',
      title: '2번: 화자별 · 유무성별 평균 (`ay_data_mean`)',
      src: '시험지 Task 2, 답안 25–30행',
      key: '"각 화자별로, 유성·무성 각각" → `group_by(participant, fol_voicing)`. "**출생 연도 정보를 유지하면서**" → `birthyear`도 group_by에 함께 넣는다 (화자마다 하나뿐이라 그룹 수는 그대로).',
      body: [
        { code: `ay_data_mean <- ay_data %>%
  group_by(participant, birthyear, fol_voicing) %>%
  summarise(meanF1 = mean(F1.n, na.rm = TRUE),
            meanF2 = mean(F2.n, na.rm = TRUE),
            .groups = "drop")`, setup: ['mt_read', 'mt_join', 'mt_ay'], run: false },
        '**① 문제 문장을 그대로 번역하기**',
        { table: { head: ['시험지 문장', '코드 조각'], rows: [
          ['"각 화자별로(for each speaker)"', '`group_by(participant, ...)`'],
          ['"유성인 경우와 무성인 경우에 대해 각각"', '`group_by(..., fol_voicing)`'],
          ['"평균 F1.n과 F2.n을 계산"', '`summarise(meanF1 = mean(F1.n), meanF2 = mean(F2.n))`'],
          ['"출생 연도(birthyear)를 유지하면서"', '`group_by(..., birthyear, ...)` ← 이 문제의 핵심'],
        ] } },
        '**② `birthyear`를 왜 `group_by`에 넣나**',
        '`summarise()`는 **그룹 열과 새로 만든 열만** 남기고 나머지는 전부 버려요 (R단원). 그냥 `group_by(participant, fol_voicing)`만 하면 결과에 `birthyear`가 없어져서, 4번에서 x축에 쓸 수가 없어요.',
        '`birthyear`는 **화자 한 명당 값이 하나**예요. 그래서 `group_by`에 더해도 그룹이 쪼개지지 않아요 (199명 → 여전히 199명). "들고 다니기 위한 group_by"인 셈이에요.',
        { note: '다른 답도 맞다', kind: 'tip', t: '`summarise(birthyear = first(birthyear), ...)`나, 평균을 낸 뒤 `left_join(spk)`으로 `birthyear`를 다시 붙이는 것도 같은 결과예요. 수업 답안은 `group_by`에 넣는 방식을 썼어요 — 가장 짧으니까요.' },
        '**③ `na.rm = TRUE`와 `.groups = "drop"`**',
        { table: { head: ['쓴 것', '안 쓰면', '왜 쓰나'], rows: [
          ['`mean(F1.n, na.rm = TRUE)`', '값 중 하나라도 `NA`면 평균이 통째로 `NA`', '빠진 측정값을 빼고 나머지로 평균 내기'],
          ['`.groups = "drop"`', '결과가 `participant`, `birthyear`로 **여전히 묶인 채** 남고 메시지가 뜬다', '다음 단계(`pivot_wider`)가 그룹 때문에 이상하게 굴지 않도록 깨끗이 풀기'],
        ] } },
        { code: `ay_data_mean <- ay_data %>%
  group_by(participant, birthyear, fol_voicing) %>%
  summarise(meanF1 = mean(F1.n, na.rm = TRUE),
            meanF2 = mean(F2.n, na.rm = TRUE),
            .groups = "drop")

ay_data_mean
nrow(ay_data_mean)`, setup: ['mt_read', 'mt_join', 'mt_ay'] },
        '**397행**이에요. 화자 199명 × 조건 2개 = 398이어야 하는데 하나가 모자라죠. **한 화자는 둘 중 한 조건의 AY 토큰이 없어요.** 3번에서 이 화자가 `NA`로 남고, 4번 그림에서 경고 한 줄과 함께 빠져요.',
        { note: '한 행이 무엇인지 다시 확인', kind: 'tip', t: '`ay_data`의 한 행은 **토큰 하나**, `ay_data_mean`의 한 행은 **화자 한 명의 한 조건**이에요. `summarise()`를 지날 때마다 "한 행 = 무엇"이 바뀐다는 걸 소리 내어 말해 보면 다음 단계가 쉬워져요.' },
      ],
      quiz: [
        { type: 'mcq', q: '`group_by(participant, fol_voicing)`만 쓰고 `birthyear`를 뺐다면 4번에서 무슨 일이 생기나?', opts: [
          { t: '`ay_data_mean`에 `birthyear` 열이 없어서 `aes(x = birthyear, ...)`가 "object not found" 에러를 낸다', ok: true, why: 'summarise는 그룹 열과 새 열만 남겨요.' },
          { t: '아무 문제 없다 — `birthyear`는 자동으로 따라온다', why: '따라오지 않아요. summarise는 나머지 열을 버려요.' },
          { t: '행 수가 199행으로 줄어든다', why: '행 수는 그대로 397행이에요. 사라지는 건 열.' },
        ] },
        { type: 'mcq', q: '`birthyear`를 `group_by`에 넣어도 그룹 수가 늘지 않는 이유는?', opts: [
          { t: '`birthyear`는 화자마다 값이 하나뿐이라 `participant`를 더 쪼개지 못하기 때문', ok: true, why: '같은 화자 안에서 birthyear는 늘 같은 값이에요.' },
          { t: 'dplyr이 숫자 열은 그룹으로 세지 않기 때문', why: '숫자 열도 그룹이 돼요. 여기서 안 쪼개지는 건 값이 하나여서예요.' },
          { t: '`.groups = "drop"`이 그룹을 지우기 때문', why: '`.groups`는 계산이 **끝난 뒤** 그룹을 푸는 것이지, 평균을 어떻게 내는지는 바꾸지 않아요.' },
        ] },
        { type: 'fill', q: '평균을 낼 때 빠진 값(`NA`)을 빼고 계산하라는 인자를 넣으세요.', code: 'summarise(meanF1 = mean(F1.n, ▢ = TRUE))', ans: [['na.rm']], why: '`na.rm`은 "NA를 remove할까?"예요.' },
      ],
    },
    {
      id: 'mid-q3',
      title: '3번: long → wide로 바꿔 차이 내기 (`vcd − vls`)',
      src: '시험지 Task 3, 답안 33–38행',
      key: '뺄셈은 **두 값이 같은 행에 있어야** 가능하다. `pivot_wider()`로 vcd/vls를 두 열로 펼친 다음 `mutate()`로 뺀다. `values_from = c(meanF1, meanF2)`를 쓰면 열 이름이 `meanF1_vcd`처럼 **자동으로 조합**된다.',
      body: [
        '**① 왜 모양을 바꿔야 하나**',
        '지금 `ay_data_mean`은 한 화자가 **두 행**(vcd 행, vls 행)에 걸쳐 있어요. `mutate()`는 **같은 행 안에서만** 계산해요 (Q단원). 그러니 뺄셈을 하려면 두 값이 한 행에 나란히 있어야 해요 — 그게 `pivot_wider()`가 하는 일이에요 (W단원).',
        { table: { head: ['', 'long (`ay_data_mean`)', 'wide (pivot_wider 후)'], rows: [
          ['한 행', '화자 × 한 조건', '화자 한 명'],
          ['행 수', '397', '199'],
          ['F1 값이 있는 곳', '`meanF1` 한 열 (조건은 `fol_voicing` 열이 알려 줌)', '`meanF1_vcd`, `meanF1_vls` 두 열'],
          ['뺄셈', '불가능 (다른 행)', '`mutate(F1dist = meanF1_vcd - meanF1_vls)`'],
        ] } },
        { code: `ay_data_dist <- ay_data_mean %>%
  pivot_wider(names_from = fol_voicing,
              values_from = c(meanF1, meanF2)) %>%
  mutate(F1dist = meanF1_vcd - meanF1_vls,
         F2dist = meanF2_vcd - meanF2_vls)

ay_data_dist`, setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean'] },
        '**② `names_from`과 `values_from`**',
        '- `names_from = fol_voicing` → 이 열의 **값**(`vcd`, `vls`)이 새 **열 이름**이 된다\n- `values_from = c(meanF1, meanF2)` → 이 열들의 값이 새 열의 **내용**이 된다\n- 값 열이 둘이니 이름이 겹쳐요. 그래서 R이 `값열이름_조건` 꼴로 **자동 조합**해서 `meanF1_vcd`, `meanF1_vls`, `meanF2_vcd`, `meanF2_vls` 네 열을 만들어요.',
        { note: '값 열이 하나뿐이었다면', kind: 'tip', t: '`values_from = meanF1` 하나만 썼다면 새 열 이름은 그냥 `vcd`, `vls`가 돼요. 그럼 `mutate(F1dist = vcd - vls)`라고 써야 하죠. **열 이름이 어떻게 생기는지 먼저 출력해 보고** mutate를 쓰는 습관이 안전해요. HW1 9번의 `` `1` - `2` ``도 같은 이야기였어요 (이름이 숫자라 백틱이 필요했던).' },
        '**③ `vcd − vls` 방향이 왜 중요한가**',
        '시험지가 **"유성 − 무성(voiced-minus-voiceless)"이라고 못박았어요.** 방향을 바꾸면 모든 값의 부호가 뒤집히고, 5번의 해석 문장도 정반대가 돼요. 부호는 결론 그 자체예요.',
        { table: { head: ['`F1dist = meanF1_vcd - meanF1_vls`', '뜻'], rows: [
          ['**양수 (+)**', '유성음 앞 F1이 더 크다 = 유성음 앞 모음이 더 **낮다** = 무성음 앞에서 더 **높다**'],
          ['0', '두 조건의 높이가 같다 (4번의 점선이 바로 이 지점)'],
          ['음수 (−)', '무성음 앞에서 더 낮다'],
        ] } },
        '**④ `NA` 한 개**',
        '2번에서 한 조건만 있던 그 화자예요. wide로 펼칠 때 빈 칸이 `NA`가 되고, `NA - 숫자 = NA`라서 `F1dist`도 `NA`가 돼요. 4번 그림에서 `Removed 1 row containing missing values` 경고와 함께 그 점 하나가 빠져요 — **정상이에요.**',
        { code: `nrow(ay_data_dist)
sum(is.na(ay_data_dist$F1dist))
summary(ay_data_dist$F1dist)
summary(ay_data_dist$F2dist)`, setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean', 'mt_dist'] },
        '벌써 답이 보여요: `F1dist`의 평균은 **+0.45**(대부분 양수), `F2dist`의 평균은 **−0.10**(0 근처). 5번은 이걸 "출생 연도에 따라" 다시 보는 거예요.',
      ],
      quiz: [
        { type: 'mcq', q: '`pivot_wider()` 없이 `ay_data_mean`에서 바로 `mutate(F1dist = ...)`로 차이를 낼 수 없는 이유는?', opts: [
          { t: 'vcd 값과 vls 값이 서로 다른 행에 있어서. `mutate()`는 같은 행 안에서만 계산한다', ok: true, why: '행을 가로지르는 계산은 mutate의 일이 아니에요.' },
          { t: '`mutate()`는 숫자 열을 못 다루기 때문', why: '숫자 계산이 바로 mutate의 주특기예요.' },
          { t: '그룹이 풀려 있어서', why: '그룹 여부와 상관없이, 값이 다른 행에 있다는 게 문제예요.' },
        ] },
        { type: 'mcq', q: '`values_from = c(meanF1, meanF2)`를 썼을 때 생기는 새 열 이름은?', opts: [
          { t: '`meanF1_vcd`, `meanF1_vls`, `meanF2_vcd`, `meanF2_vls`', ok: true, why: '값 열이 둘 이상이면 `값열이름_names에서온값`으로 조합돼요.' },
          { t: '`vcd`, `vls` 두 개', why: '값 열이 하나일 때의 이름이에요. 둘이면 겹치니까 조합해요.' },
          { t: '`meanF1`, `meanF2` 그대로', why: '그러면 조건 구분이 사라져요.' },
        ] },
        { type: 'fill', q: '시험지가 지정한 방향(유성 − 무성)으로 F2 차이를 만드세요.', code: 'mutate(F2dist = ▢ - ▢)', ans: [['meanF2_vcd'], ['meanF2_vls']], why: 'voiced-minus-voiceless. 순서를 바꾸면 부호가 뒤집혀 5번 해석이 반대가 돼요.' },
        { type: 'tf', q: '`ay_data_dist`에 `NA`가 하나 생긴 것은 코드를 잘못 썼다는 뜻이다.', ans: false, why: '한 조건의 AY 토큰이 없는 화자가 한 명 있어서예요. 데이터의 성질이지 실수가 아니에요.' },
      ],
    },
    {
      id: 'mid-q4',
      title: '4번: 그림 두 장 — 지시문을 층으로 번역하기',
      src: '시험지 Task 4, 답안 42–57행',
      key: '지시문의 요구 하나 = ggplot 층 하나. 선형회귀선 → `geom_smooth(method = "lm")`, 반투명 점 → `geom_point(alpha = 0.5)`, y = 0의 검은 점선 → `geom_hline(yintercept = 0, linetype = "dashed", color = "black")`.',
      body: [
        { table: { head: ['시험지 지시', '코드 층', '단원'], rows: [
          ['"F1 차이를 출생 연도의 함수로"', '`aes(x = birthyear, y = F1dist)`', 'E단원'],
          ['"add a linear regression line"', '`geom_smooth(method = "lm")`', 'G단원'],
          ['"make the points slightly transparent"', '`geom_point(alpha = 0.5)`', 'E단원'],
          ['"black dashed horizontal line at y = 0"', '`geom_hline(yintercept = 0, linetype = "dashed", color = "black")`', 'K단원'],
          ['"Label both axes / informative title"', '`labs(title = , x = , y = )`', 'L단원'],
          ['(답안이 더한 것)', '`theme_bw()` — 흰 배경', 'L단원'],
        ] } },
        { code: `ggplot(ay_data_dist, aes(x = birthyear, y = F1dist)) +
  geom_point(alpha = 0.5) +
  geom_smooth(method = "lm") +
  geom_hline(yintercept = 0, linetype = "dashed", color = "black") +
  labs(title = "F1 Distance by Birth Year",
       x = "Birth Year", y = "F1 Difference (vcd - vls)") +
  theme_bw()`, setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean', 'mt_dist'] },
        { code: `ggplot(ay_data_dist, aes(x = birthyear, y = F2dist)) +
  geom_point(alpha = 0.5) +
  geom_smooth(method = "lm") +
  geom_hline(yintercept = 0, linetype = "dashed", color = "black") +
  labs(title = "F2 Distance by Birth Year",
       x = "Birth Year", y = "F2 Difference (vcd - vls)") +
  theme_bw()`, setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean', 'mt_dist'] },
        '**① `geom_hline`은 왜 특별한가**',
        '다른 층은 데이터의 행마다 뭔가를 그리지만, `geom_hline()`은 **데이터와 무관하게** 지정한 높이에 선 하나를 그어요. 그래서 `aes()`가 아니라 `yintercept =`에 숫자를 직접 줘요.',
        '여기서 **y = 0의 뜻은 "두 조건의 차이가 없음"**이에요. 점이 선 위에 있으면 유성음 앞 F1이 더 큼, 아래면 더 작음. 이 기준선이 있어야 5번을 쓸 수 있어요 — 시험지가 괜히 시킨 게 아니에요.',
        { note: '`color`를 `aes()` 안에 넣지 않기', kind: 'warn', t: '`geom_hline(aes(yintercept = 0), color = "black")`처럼 `aes()`를 써도 되지만, **색과 선 모양은 `aes()` 밖**에 두세요. `aes(color = "black")`이라고 쓰면 "black"이라는 **이름의 그룹**이 생겨서 엉뚱한 색(연어색)과 범례가 나와요 (E단원의 그 함정이에요).' },
        '**② `method = "lm"`을 빼면**',
        '행이 1,000개 미만이면 기본값은 `loess`(구불구불한 곡선), 이상이면 `gam`이에요. 여기는 199행이니 곡선이 나와요. 시험지가 요구한 건 **직선(linear regression line)**이니 `method = "lm"`이 꼭 필요해요.',
        '**③ 두 그림을 따로 만드는 이유**',
        '시험지가 "two separate graphs"라고 했어요. `facet_wrap()`으로 한 장에 두 패널을 만들려면 F1dist·F2dist를 `pivot_longer()`로 다시 길게 펴야 하는데, 시험이 요구한 건 그게 아니에요. **똑같은 코드에서 `y`와 제목·축 이름만 바꿔** 두 번 쓰는 게 정답이에요.',
        { note: '경고 한 줄은 괜찮다', kind: 'tip', t: '`Removed 1 row containing non-finite outside the scale range` 경고가 떠요. 3번에서 생긴 `NA` 화자 한 명이에요. **에러가 아니라 경고**이고, 그림은 정상으로 그려져요.' },
      ],
      quiz: [
        { type: 'mcq', q: '`geom_hline()`에 `aes()`가 보통 필요 없는 이유는?', opts: [
          { t: '데이터의 열이 아니라 지정한 숫자 높이 하나에 선을 긋기 때문', ok: true, why: '`yintercept = 0`처럼 값을 직접 줘요.' },
          { t: 'ggplot이 가로선만 특별 취급해서', why: '특별 취급이 아니라, 매핑할 데이터가 없어서예요.' },
          { t: '`aes()`를 쓰면 에러가 나서', why: '쓸 수도 있어요 (`aes(yintercept = ...)`). 다만 보통 필요 없어요.' },
        ] },
        { type: 'mcq', q: '`geom_smooth()`에서 `method = "lm"`을 빼면 199행 데이터에서는?', opts: [
          { t: 'loess 곡선이 그려진다 — 시험지가 요구한 직선이 아니다', ok: true, why: '1,000행 미만의 기본값은 loess예요.' },
          { t: '선이 안 그려진다', why: '기본 방법으로라도 그려요.' },
          { t: '에러가 난다', why: '기본값이 있어서 에러는 아니에요.' },
        ] },
        { type: 'order', q: 'F1 그림의 층을 쌓는 순서로 놓으세요 (점이 선에 가리지 않게).', lines: [
          'ggplot(ay_data_dist, aes(x = birthyear, y = F1dist))',
          'geom_point(alpha = 0.5)',
          'geom_smooth(method = "lm")',
          'geom_hline(yintercept = 0, linetype = "dashed", color = "black")',
          'labs(title = ..., x = ..., y = ...) + theme_bw()',
        ], why: '바탕(데이터·축) → 점 → 회귀선 → 기준선 → 이름·테마. 나중에 쓴 층이 위에 그려져요 (D단원).' },
        { type: 'mcq', q: '`geom_point(aes(alpha = 0.5))`라고 쓰면?', opts: [
          { t: '0.5라는 값 하나짜리 "그룹"이 생겨 범례가 붙고, 의도한 투명도가 안 나온다', ok: true, why: '고정값은 `aes()` 밖에 둬요.' },
          { t: '똑같이 동작한다', why: '`aes()` 안은 "열에 따라 달라지게 하라"는 뜻이에요.' },
          { t: '에러가 난다', why: '에러는 아니고, 이상한 그림이 나와요.' },
        ] },
      ],
    },
    {
      id: 'mid-q5',
      title: '5번: 그림이 말하는 소리 변화 (글로 답하기)',
      src: '시험지 Task 5',
      key: '**F1 차이는 양수이고 출생 연도가 늦을수록 커진다 → 무성음 앞 /aɪ/ 상승(raising)이 세대를 거치며 강해지는 진행 중인 변화. F2 차이는 0 근처에서 평평 → 앞뒤(前後) 차원은 거의 변하지 않았다.** 즉 이 변화는 **높이(F1)의 변화**다.',
      body: [
        '**① 그림에서 읽어야 할 세 가지**',
        { table: { head: ['볼 것', 'F1 그림', 'F2 그림'], rows: [
          ['점들이 0선의 **어느 쪽**에 있나', '대부분 **위(양수)**', '0선 **주위에 흩어짐** (약간 아래)'],
          ['회귀선의 **기울기**', '뚜렷하게 **올라감**', '거의 **수평**'],
          ['0선과 만나는 곳', '가장 오래된 화자들 근처에서만 0에 가깝다', '전 구간에서 0 근처'],
        ] } },
        '**② 숫자로 확인하기** (시험은 글로만 답하면 되지만, 눈으로 본 것이 맞는지 확인해 보면 이렇게 나와요)',
        { code: `summary(lm(F1dist ~ birthyear, data = ay_data_dist))`, setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean', 'mt_dist'] },
        { code: `summary(lm(F2dist ~ birthyear, data = ay_data_dist))`, setup: ['mt_read', 'mt_join', 'mt_ay', 'mt_mean', 'mt_dist'] },
        { table: { head: ['', '기울기(1년당)', 'p', 'R²', '읽기'], rows: [
          ['`F1dist ~ birthyear`', '**+0.0071**', '3.1e-12 (`***`)', '0.22', '100년 늦게 태어나면 차이가 **0.71 z점수**만큼 커진다'],
          ['`F2dist ~ birthyear`', '−0.0002', '0.70', '0.0008', '**0과 구별되지 않는다** = 변화의 근거 없음'],
        ] } },
        '회귀 표 읽는 법은 [[rev-concepts|핵심 개념 다섯]]에서 본 그대로예요. F2 쪽 p = .70은 "효과가 0임을 증명"한 게 아니라 **"0과 구별하지 못했다"**는 뜻이라는 것까지 같이 기억해 두세요.',
        '**③ 음성학으로 번역하기**',
        { table: { head: ['숫자', '음성학적 뜻'], rows: [
          ['F1dist > 0', '유성음 앞 F1 > 무성음 앞 F1 → **무성음 앞에서 F1이 더 낮다** → 무성음 앞 핵모음이 더 **높다**'],
          ['출생 연도 ↑ → F1dist ↑', '젊은 화자일수록 그 높이 차이가 **더 크다**'],
          ['F2dist ≈ 0, 평평', '유성/무성에 따라 혀의 **앞뒤** 위치는 거의 다르지 않고, 세대에 따라서도 변하지 않았다'],
        ] } },
        { note: '이 현상의 이름', kind: 'src', t: '무성 자음 앞에서 /aɪ/의 핵이 높아지는 현상을 **/ay/ raising** (캐나다식 상승 Canadian raising과 같은 종류)이라고 불러요. 필라델피아는 이 변화가 20세기 내내 진행된 것으로 잘 알려진 도시예요. 출생 연도를 x축에 두고 세대 차이를 보는 방법을 사회언어학에서 **겉보기 시간(apparent time)** 이라고 해요 — 지금 한 번 녹음해도 여러 세대를 비교하면 시간의 흐름을 볼 수 있다는 가정이에요.' },
        '**④ 답안 문장 예시** (영어로 써도 되고 한국어로 써도 돼요)',
        { note: '모범 답 한 문단', kind: 'tip', t: '"F1 차이(vcd − vls)는 거의 모든 화자에서 **0보다 크고**, 출생 연도가 늦을수록 **뚜렷하게 커진다**. 즉 무성 자음 앞의 /aɪ/ 핵모음이 유성 자음 앞보다 높게 실현되며(/ay/ raising), 그 정도가 세대를 거치며 강해지고 있다 — **진행 중인 변화**다. 반면 F2 차이는 전 세대에 걸쳐 **0 근처에 머물고 회귀선도 거의 수평**이므로, 두 환경 사이의 전후(front–back) 차이는 거의 없고 변화도 보이지 않는다. 따라서 이 소리 변화는 **모음 높이(F1) 차원에서 일어나는 환경 조건부 변화**로 볼 수 있다."' },
        { note: '감점 포인트', kind: 'warn', t: '- "F1이 커진다"고만 쓰면 안 돼요. 커지는 건 **두 조건의 차이**예요.\n- 부호의 뜻을 뒤집어 쓰면 결론이 반대가 돼요 (vcd − vls 임을 꼭 확인).\n- F2에 대해 "약간 줄어든다"고 쓰면 과한 해석이에요. **기울기가 0과 구별되지 않는다**가 정확해요.\n- 시험지가 "describe how the F1 **and F2** differences vary"라고 했으니 **두 그림 모두** 언급해야 해요.' },
      ],
      quiz: [
        { type: 'mcq', q: 'F1dist가 양수라는 것의 음성학적 뜻은?', opts: [
          { t: '무성 자음 앞에서 /aɪ/ 핵모음이 더 높게(=F1이 더 낮게) 실현된다', ok: true, why: 'F1dist = vcd − vls > 0 → vls 쪽 F1이 작다 → 높은 모음. F1이 높이의 역수 같은 지표라는 걸 기억하세요.' },
          { t: '유성 자음 앞에서 모음이 더 높다', why: '방향이 반대예요. 유성 앞 F1이 더 **크다** = 더 낮다.' },
          { t: '무성 자음 앞에서 모음이 더 앞쪽이다', why: '앞뒤는 F2예요. F1은 높이.' },
        ] },
        { type: 'mcq', q: 'F2 그림을 보고 쓸 수 있는 가장 정확한 문장은?', opts: [
          { t: 'F2 차이는 세대와 거의 관계없이 0 근처에 머문다 (기울기가 0과 구별되지 않는다)', ok: true, why: '기울기 −0.0002, p = .70.' },
          { t: 'F2 차이는 세대가 내려올수록 조금씩 줄어든다', why: '기울기가 음수이긴 하지만 p = .70으로 0과 구별되지 않아요. 과한 해석이에요.' },
          { t: 'F2에는 두 조건의 차이가 전혀 없음이 증명되었다', why: '"유의하지 않다"는 "없음을 증명했다"가 아니에요 ([[rev-concepts]]).' },
        ] },
        { type: 'mcq', q: '출생 연도를 x축에 두고 세대를 비교하는 이 방법의 가정은?', opts: [
          { t: '한 시점에 녹음한 여러 세대의 말이 시간의 흐름을 반영한다 (겉보기 시간)', ok: true, why: '사회언어학의 apparent time 가정이에요.' },
          { t: '같은 화자를 여러 해에 걸쳐 녹음했다', why: '그건 실시간(real time) 연구예요. 이 데이터는 한 시점의 대화 녹음이에요.' },
          { t: '나이가 들면 발음이 변한다', why: '겉보기 시간은 오히려 "성인의 발음은 크게 변하지 않는다"를 가정해요.' },
        ] },
        { type: 'tf', q: '5번 답에는 F1 그림만 설명해도 충분하다.', ans: false, why: '시험지가 "F1 and F2 differences"를 모두 기술하라고 했어요. F2가 평평하다는 것 자체가 "높이 차원의 변화"라는 결론의 근거예요.' },
      ],
    },
    {
      id: 'mid-traps',
      title: '다시 본다면: 자주 미끄러지는 자리 일곱 곳',
      src: '중간고사 1–5번 종합',
      key: '**시험지가 정해 준 이름·방향·개수를 그대로 지키기.** 나머지는 wk2–8에서 이미 다 해 본 것들이다.',
      body: [
        { table: { head: ['', '미끄러지는 곳', '바로잡기'], rows: [
          ['1', '`filter(vowel = "AY")`', '비교는 `==`. `=`는 할당'],
          ['2', 'join 순서를 바꿔 `left_join(spk, token)`', '지키고 싶은 쪽(토큰)을 **왼쪽**에'],
          ['3', '`group_by`에서 `birthyear`를 빠뜨림', '`summarise()`는 그룹 열과 새 열만 남긴다 — 들고 갈 열은 `group_by`에'],
          ['4', '`mean(F1.n)`만 쓰고 `na.rm` 생략', '`NA`가 하나라도 있으면 평균이 `NA`'],
          ['5', '`pivot_wider` 후 열 이름을 짐작해서 `mutate`', '먼저 출력해서 `meanF1_vcd` 같은 **실제 이름**을 확인'],
          ['6', '차이를 `vls - vcd`로', '시험지가 **vcd − vls**로 못박았다 — 부호가 결론'],
          ['7', '한 그림에 F1·F2를 같이', '"two separate graphs" — 코드를 두 번'],
        ] } },
        '**제출 직전 점검표**',
        '1. 객체 이름이 `ay_data`, `ay_data_mean`인가 (시험지가 지정한 이름)\n2. `nrow()`로 12,792 → 397 → 199를 확인했는가\n3. 그림마다 **점(반투명) · 직선 · 검은 점선 · x축 이름 · y축 이름 · 제목** 여섯 가지가 다 있는가\n4. 5번 답에 **F1과 F2를 모두** 썼는가, 그리고 **차이의 부호**를 올바르게 설명했는가',
        { note: '쓴 도구 정리', kind: 'tip', t: '이 시험에 나온 함수는 전부 wk2–6에서 본 것이에요: `read_csv` · `left_join` · `filter` · `group_by` · `summarise` · `mean` · `pivot_wider` · `mutate` · `ggplot` · `geom_point` · `geom_smooth` · `geom_hline` · `labs` · `theme_bw`. 새 함수는 **하나도 없어요.** [[pmid|직접 풀기]]에서 빈 화면부터 한 번 더 써 보세요.' },
      ],
      quiz: [
        { type: 'mcq', q: '다음 중 이 시험에서 **하지 않아도 되는** 작업은?', opts: [
          { t: '`scale()`로 F1·F2를 화자별 z점수로 바꾸기', ok: true, why: '시험지가 "already z-score normalized"라고 알려 줬어요. HW1과 다른 점이에요.' },
          { t: '두 파일을 `participant`로 붙이기', why: '1번이 바로 그 일이에요.' },
          { t: '`fol_voicing`별로 평균 내기', why: '2번의 핵심이에요.' },
        ] },
        { type: 'order', q: '1번부터 4번까지의 작업 순서로 놓으세요.', lines: [
          '두 CSV를 read_csv로 읽기',
          'left_join으로 토큰에 화자 정보 붙이기',
          'filter(vowel == "AY")로 ay_data 만들기',
          'group_by + summarise로 화자별·조건별 평균',
          'pivot_wider + mutate로 vcd − vls 차이',
          'ggplot으로 F1·F2 그림 두 장',
        ], why: '한 행이 무엇인지가 단계마다 바뀌어요: 토큰 → 토큰 → AY 토큰 → 화자×조건 → 화자 → 그림.' },
      ],
    },
  ],
});

})();

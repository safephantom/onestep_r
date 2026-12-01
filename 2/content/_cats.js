/* 카테고리: 준비 → wk11 … wk14 → 종합. 단원 번호(01, 02 …)와 "다음" 순서도 이 순서를 따른다. */
RS.cats = [
  { id: 'intro', title: '준비', units: ['start'],
    note: 'Ⅰ을 끝낸 사람이 Ⅱ를 읽기 전에 알아 두면 좋은 것 — 모형 공식 문법(`+`, `*`, `|`)과 "혼합효과"라는 말의 뜻이에요.' },
  { id: 'wk11', title: 'wk11 · 대조 코딩 (contrast coding)', units: ['ctr'] },
  { id: 'wk12', title: 'wk12 · 상호작용 연습 · 사후검정', units: ['int', 'emm'] },
  { id: 'wk13', title: 'wk13 · 선형 혼합효과 모형 (lmer)', units: ['lmer', 'ran'] },
  { id: 'wk14', title: 'wk14 · 모형 선택', units: ['sel'] },
  { id: 'prep', title: '기말 대비', units: ['exam'],
    note: '기말고사는 코딩이 없어요. **논문의 글과 그림에서 모형 공식을 거꾸로 만들고, 그 결과를 해석하고, 연구 질문과 그 답을 넓게 말하는 것**이 시험이에요. 수업에서 다룬 논문 네 편으로 그것만 연습해요.' },
  { id: 'fin', title: '종합', units: ['read'],
    note: '출력 한 장을 처음부터 끝까지 읽는 순서와 보고 문장, 그리고 wk11–14를 섞은 해석 문제예요.' },
];

(function () {
  const byId = Object.fromEntries(RS.units.map((u) => [u.id, u]));
  const listed = new Set(RS.cats.flatMap((c) => c.units));
  const rest = RS.units.filter((u) => !listed.has(u.id)).map((u) => u.id);
  if (rest.length) RS.cats.push({ id: 'etc', title: '기타', units: rest });
  RS.units = RS.cats.flatMap((c) => c.units.filter((id) => byId[id]).map((id) => Object.assign(byId[id], { cat: c.id })));
})();

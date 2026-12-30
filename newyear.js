/* ============================================================
   신년운세 — 한 해의 세운을 원국·용신·대운에 대어 본다
   여섯 분야(재물·직업·연애·건강·학업문서·대인)를 점수로 매기고
   어느 운이 앞서는지, 어느 달이 좋고 조심할지 뽑는다.
   ============================================================ */
(function (global) {
  'use strict';
  var S = global.Saju;

  function mod(n, m) { return ((n % m) + m) % m; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, Math.round(v))); }
  function jong(w) { var c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 && (c % 28) > 0; }
  function j(w, a, b) { return w + (jong(w) ? a : b); }
  function sgn(v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v); }
  function mainStem(b) { var h = S.HIDDEN[b]; return h[h.length - 1][0]; }
  function groupOf(R, s) { return S.GOD_GROUP[S.tenGod(R.dm, s)]; }

  /** 11월부터는 다가오는 해를, 그 전에는 올해를 본다 */
  function targetYear(now) {
    now = now || new Date();
    return now.getFullYear() + (now.getMonth() >= 10 ? 1 : 0);
  }

  /** 삼합 무리: 0 신자진, 1 해묘미, 2 인오술, 3 사유축 */
  function tri(b) { return [0, 3, 2, 1][b % 4]; }
  var DOHWA = [9, 0, 3, 6], YEOKMA = [2, 5, 8, 11];
  var SAMJAE = [2, 5, 8, 11];      // 삼재가 드는 첫 해의 지지
  var SAMJAE_NAME = ['들삼재', '눌삼재', '날삼재'];
  var SEAT = ['년지', '월지', '일지', '시지'];

  /** 그 오행이 이 사주에 약이 되는 정도 (-1 ~ 1) */
  function fit(R, e) {
    var y = R.yongsin, v = 0;
    if (e === y.main) v = 1;
    else if (e === y.johu) v = 0.7;
    else if (e === y.sub) v = 0.5;
    else if (e === y.gi) v = -1;
    else {
      var mine = e === R.dmEl || e === (R.dmEl + 4) % 5;
      v = mine === y.weak ? 0.3 : -0.4;
    }
    return v;
  }

  /** 운의 지지 b 가 원국 지지 t 와 맺는 관계. w>0 이면 묶고 w<0 이면 흔든다 */
  function branchRel(b, t) {
    if (S.branchChung(b, t)) return { k: '충', w: -1 };
    if (S.yukhap(b, t) >= 0) return { k: '육합', w: 1 };
    if (b !== t && S.samhapInfo(b, t)) return { k: '삼합', w: 0.8 };
    var hy = S.branchHyeong(b, t);
    if (hy) return { k: hy, w: -0.7 };
    if (S.branchHae(b, t)) return { k: '해', w: -0.5 };
    if (S.branchPa(b, t)) return { k: '파', w: -0.4 };
    return null;
  }

  /* ---------- 문구 ---------- */
  var STEM_THEME = {
    비견: '내 뜻대로 하려는 힘이 세진다. 독립하고 새 판을 짜기 좋지만 나눠 가질 사람도 늘어난다',
    겁재: '경쟁자가 붙는다. 승부욕이 살아나지만 돈과 사람을 뺏기지 않게 지켜야 한다',
    식신: '재주가 편하게 풀려 나온다. 꾸준히 만들고 보여 주면 알아보는 사람이 생긴다',
    상관: '표현하고 튀고 싶어진다. 아이디어는 터지는데 윗사람과 말로 부딪히기 쉽다',
    편재: '바깥 기회가 많아진다. 활동 반경이 넓어지고 큰돈이 보이지만 들고 나는 폭도 크다',
    정재: '노력한 만큼 들어온다. 욕심을 줄이고 차곡차곡 쌓는 쪽이 이긴다',
    편관: '압박과 책임이 커진다. 버거운 자리가 오지만 견디면 급이 달라진다',
    정관: '이름과 자리가 생긴다. 규칙 안에서 인정받는 해라 원칙대로 가는 게 빠르다',
    편인: '생각이 깊어진다. 전문 공부와 자격에는 좋고, 혼자 파고들다 때를 놓치는 건 조심해야 한다',
    정인: '도와주는 어른과 배움이 들어온다. 문서와 계약, 공부가 풀린다'
  };
  var BRANCH_THEME = {
    비견: '결국 내 편과 내 자리를 다지는 쪽으로 마무리된다',
    겁재: '사람 때문에 쓰는 돈이 뒤늦게 드러난다',
    식신: '먹고사는 일이 편안해지고 결과물이 남는다',
    상관: '하던 틀을 깨고 방식을 바꾸게 된다',
    편재: '움직인 만큼 돈이 되는 자리가 생긴다',
    정재: '손에 쥐는 실속이 남는다',
    편관: '미뤄 둔 책임을 매듭지어야 한다',
    정관: '소속과 직함이 정리된다',
    편인: '방향을 다시 고민하며 안으로 들어간다',
    정인: '기댈 언덕과 다음을 위한 밑천이 생긴다'
  };

  // [운이 약이 될 때, 짐이 될 때]
  var TEXT = {
    money: {
      비겁: ['동업이나 공동 구매처럼 여럿이 힘을 합치는 돈이 풀린다.', '들어온 돈이 사람을 타고 나간다. 빌려주기, 보증, 동업은 거절하는 게 맞다.'],
      식상: ['재주가 돈이 된다. 부업이나 내 이름을 건 작업에서 수입이 붙는다.', '기분에 따라 쓰는 돈이 늘어난다. 벌이는 일마다 예산부터 정해라.'],
      재성: ['재물이 직접 들어온다. 수입원을 늘리거나 값을 올려 받기에 좋다.', '돈은 보이는데 감당하기 벅차다. 규모를 키우면 뒤처리가 더 커진다.'],
      관성: ['월급이나 계약처럼 틀이 있는 돈이 안정된다.', '세금, 벌금, 책임져야 할 비용이 생긴다. 고정 지출부터 줄여라.'],
      인성: ['문서로 굳히는 돈이 좋다. 계약과 지원금, 장학금을 챙겨라.', '배우고 준비하는 데 돈이 나간다. 당장 회수되지는 않는다.']
    },
    work: {
      비겁: ['주도권을 쥐고 내 일을 벌이기 좋다.', '같은 자리를 놓고 경쟁이 붙는다. 공을 나눌 선을 미리 그어라.'],
      식상: ['실력을 보여 줄 무대가 생긴다. 포트폴리오와 발표에서 점수를 딴다.', '윗사람과 부딪히기 쉽다. 옳은 말도 자리를 봐 가며 해라.'],
      재성: ['성과가 숫자로 잡힌다. 실적으로 말하면 통한다.', '일거리만 늘고 몫은 그대로일 수 있다. 범위부터 정하고 맡아라.'],
      관성: ['취업, 승진, 합격처럼 자리를 얻는 일이 움직인다. 지원할 곳이 있으면 미루지 마라.', '책임만 무거워지기 쉽다. 맡기 전에 권한도 같이 오는지 따져라.'],
      인성: ['자격과 추천이 길을 연다. 윗사람 덕을 본다.', '준비만 길어진다. 마감일을 정해 놓고 내보내라.']
    },
    love: {
      spouse: ['배우자성이 직접 들어온다. 새 인연이든 지금 관계든 한 단계 나아간다.', '사람은 들어오는데 마음이 바빠진다. 끌린다고 서두르면 지친다.'],
      비겁: ['친구나 모임에서 자연스럽게 엮인다.', '경쟁자나 주변 말이 끼어든다. 둘의 일은 둘이 정해라.'],
      식상: ['표현이 늘어 매력이 산다. 먼저 말을 거는 쪽이 유리하다.', '말이 앞서 상처를 준다. 다툰 날 바로 결론을 내지 마라.'],
      재성: ['밖으로 나갈 일이 많아 만남의 기회도 늘어난다.', '일과 돈에 신경이 쏠려 연애가 뒤로 밀린다.'],
      관성: ['관계에 이름을 붙이고 책임지려는 마음이 생긴다.', '의무감이 커져 설렘이 줄어든다. 숨 쉴 틈을 만들어라.'],
      인성: ['챙겨 주고 기댈 수 있는 관계가 깊어진다.', '생각이 많아 기회를 흘려보낸다. 연락은 고민하기 전에 해라.']
    },
    study: {
      비겁: ['함께 공부하는 사람이 있을 때 오래 간다.', '비교하다 흔들린다. 남의 진도는 보지 마라.'],
      식상: ['배운 것을 풀어내는 시험, 발표, 글쓰기에 강하다.', '이것저것 손대다 흩어진다. 한 과목씩 끝내라.'],
      재성: ['바로 써먹는 실무 공부가 잘 붙는다.', '돈과 약속이 책상을 밀어낸다. 공부 시간을 먼저 빼 놓아라.'],
      관성: ['시험과 자격처럼 기준이 분명한 목표에서 성과가 난다.', '부담감이 집중을 깬다. 목표를 잘게 쪼개라.'],
      인성: ['머리에 잘 들어온다. 자격증, 진학, 계약 문서가 풀린다.', '자료만 모으다 끝난다. 정리보다 문제를 먼저 풀어라.']
    },
    people: {
      비겁: ['뜻이 맞는 동료가 생기고 내 편이 늘어난다.', '가까운 사이에서 돈과 자존심 문제가 생긴다. 셈은 그때그때 해라.'],
      식상: ['말재주로 사람이 모인다.', '농담 한마디가 오래 남는다. 뒷말은 듣기만 해라.'],
      재성: ['넓게 만나고 실속 있는 인맥이 생긴다.', '필요할 때만 찾는 사람이 섞인다. 골라 만나라.'],
      관성: ['믿을 만한 윗사람과 연결된다.', '눈치 볼 사람이 늘어난다. 못 하는 일은 일찍 거절해라.'],
      인성: ['스승이나 선배 같은 사람이 손을 내민다.', '남의 조언에 휘둘리기 쉽다. 결정은 스스로 해라.']
    }
  };
  var EL_CARE = [
    '눈의 피로, 근육 뭉침, 술자리를 조심해라', '열이 오르기 쉽다. 수면과 혈압, 두근거림을 살펴라',
    '소화가 먼저 흔들린다. 끼니를 거르지 말고 야식을 줄여라', '목과 기관지, 피부가 예민해진다. 환절기를 조심해라',
    '몸이 차고 붓기 쉽다. 허리와 수분, 휴식을 챙겨라'
  ];
  var EL_FILL = [
    '아침에 걷고 초록이 있는 곳에 자주 가라', '햇볕을 쬐고 땀나는 운동을 해라', '식사 시간을 고정하고 한곳에 뿌리를 내려라',
    '방을 치우고 할 일을 줄여 끝맺어라', '잠을 충분히 자고 물 가까운 곳에서 쉬어라'
  ];
  var AREAS = [
    { id: 'money', title: '재물운', w: { 재성: 1, 식상: 0.5, 비겁: -0.6, 관성: 0.1, 인성: 0 }, seat: 1 },
    { id: 'work', title: '직업·성취운', w: { 관성: 1, 식상: 0.4, 인성: 0.4, 재성: 0.3, 비겁: 0 }, seat: 1 },
    { id: 'love', title: '연애운', w: { 식상: 0.3, 비겁: -0.3 }, seat: 2 },
    { id: 'health', title: '건강운' },
    { id: 'study', title: '학업·문서운', w: { 인성: 1, 관성: 0.4, 식상: 0.3, 재성: -0.5, 비겁: 0 }, seat: 3 },
    { id: 'people', title: '대인운', w: { 비겁: 0.6, 인성: 0.4, 식상: 0.4, 재성: 0.2, 관성: 0 }, seat: 0 }
  ];
  function gradeOf(v) { return v >= 75 ? '아주 좋음' : v >= 63 ? '좋음' : v >= 50 ? '무난' : v >= 40 ? '주의' : '조심'; }

  function of(R, year) {
    year = year || targetYear();
    var idx = mod(year - 1984, 60), ys = idx % 10, yb = idx % 12;
    var g = [groupOf(R, ys), groupOf(R, mainStem(yb))];
    var gods = [S.tenGod(R.dm, ys), S.tenGod(R.dm, mainStem(yb))];
    var els = [S.STEM_EL[ys], S.BRANCH_EL[yb]];
    var fits = [fit(R, els[0]), fit(R, els[1])];
    var sg = R.input.gender === 'M' ? '재성' : '관성';
    var gz = S.gz(ys, yb), dayB = R.pillars[2].b, bornB = R.pillars[0].b;

    var rels = [];
    R.active.forEach(function (p, i) {
      var r = branchRel(yb, p.b);
      if (r) rels.push({ seat: i, k: r.k, w: r.w, t: SEAT[i] + ' ' + S.BRANCH_H[p.b] + '와 ' + r.k });
    });
    function relAt(i) { return rels.filter(function (r) { return r.seat === i; })[0]; }

    var gwiin = S.CHEONEUL[R.dm].indexOf(yb) >= 0;
    var munchang = S.MUNCHANG[R.dm] === yb;
    var dohwa = DOHWA[tri(bornB)] === yb || DOHWA[tri(dayB)] === yb;
    var yeokma = YEOKMA[tri(bornB)] === yb || YEOKMA[tri(dayB)] === yb;
    var gongmang = R.gongmang.indexOf(yb) >= 0;
    var sj = mod(yb - SAMJAE[tri(bornB)], 12);
    var samjae = sj < 3 ? SAMJAE_NAME[sj] : '';

    var dw = null;
    R.daewoon.list.forEach(function (d) { if (year >= d.year) dw = d; });
    var dwFit = dw ? (fit(R, S.STEM_EL[dw.s]) + fit(R, S.BRANCH_EL[dw.b])) / 2 : 0;
    var yearFit = fits[0] * 0.45 + fits[1] * 0.55;

    var areas = AREAS.map(function (a) {
      var v = 58 + dwFit * 4, why = [], lines = [];
      function add(n, t) { n = Math.round(n); if (!n) return; v += n; why.push(t + ' ' + sgn(n)); }

      if (a.id === 'health') {
        var base = global.Persona ? global.Persona.health(R).score : 65;
        v = 62 + (base - 66) * 0.35 + dwFit * 4;
        why.push('타고난 건강 ' + base + '점');
        add(yearFit * 9, '세운과 용신의 궁합');
        var tot = R.scores.reduce(function (x, y) { return x + y; }, 0) || 1;
        els.filter(function (e, i) { return els.indexOf(e) === i; }).forEach(function (e) {
          var share = R.scores[e] / tot;
          if (share >= 0.33) { add(-6, '이미 많은 ' + S.EL[e] + ' 추가'); lines.push(S.EL[e] + ' 기운이 넘치는데 더 들어온다. ' + EL_CARE[e] + '.'); }
          else if (share <= 0.08) { add(6, '부족한 ' + S.EL[e] + ' 보충'); lines.push('모자라던 ' + S.EL[e] + ' 기운이 채워져 몸의 균형이 나아진다.'); }
        });
        var hits = rels.filter(function (r) { return r.w < 0; });
        if (hits.length) {
          add(-Math.min(9, hits.length * 3), hits.map(function (r) { return r.t; }).join(', '));
          lines.push('원국과 부딪히는 글자가 있어 이동과 운동 중에 다치지 않게 살펴야 한다.');
        }
        if (gwiin) add(3, '천을귀인');
        if (!lines.length) lines.push(yearFit >= 0 ? '크게 흔드는 기운이 없다. 하던 관리를 그대로 이어 가면 된다.' : '큰 탈보다 피로가 쌓이는 쪽이다. 쉬는 날을 먼저 잡아라.');
        lines.push('도움 되는 습관 — ' + EL_FILL[R.yongsin.main] + '.');
      } else {
        [0, 1].forEach(function (i) {
          var w = (a.id === 'love' && g[i] === sg) ? 1 : (a.w[g[i]] || 0);
          var power = i ? 13 : 10;
          // 좋은 십신도 짐이 되는 기운이면 절반만 살고, 나쁜 십신도 약이 되면 덜 아프다
          add(w * power * (w > 0 ? 0.65 + fits[i] * 0.45 : 0.65 - fits[i] * 0.45),
            (i ? '지지 ' : '천간 ') + gods[i]);
          var key = (a.id === 'love' && g[i] === sg) ? 'spouse' : g[i];
          var t = TEXT[a.id][key][fits[i] > 0 ? 0 : 1];
          if (lines.indexOf(t) < 0) lines.push(t);
        });
        add(yearFit * 6, '세운과 용신의 궁합');
        var r = relAt(a.seat);
        if (r) add(r.w * (a.id === 'love' ? 10 : 6), r.t);
        if (a.id === 'love') {
          if (r && r.k === '충') lines.push('배우자 자리를 충한다. 만남도 이별도 크게 움직이니 큰 결정은 한 박자 늦춰라.');
          else if (r && r.w > 0) lines.push('배우자 자리와 합이 든다. 관계가 묶이기 쉬운 해다.');
          else if (r) lines.push('배우자 자리에 ' + j(r.k, '이', '가') + ' 걸린다. 사소한 서운함을 쌓아 두지 마라.');
          if (dohwa) { add(7, '도화'); lines.push('도화가 들어 눈에 띈다. 제안이 들어온다.'); }
        }
        if (a.id === 'work' && yeokma) { add(3, '역마'); lines.push('역마가 들어 이동, 출장, 이직 수가 있다.'); }
        if (a.id === 'study' && munchang) { add(7, '문창귀인'); lines.push('문창귀인이 들어 시험과 글에 힘이 붙는다.'); }
        if (a.id === 'people' && gwiin) { add(8, '천을귀인'); lines.push('천을귀인이 들어 막힐 때 도와줄 사람이 나타난다.'); }
        if (a.id === 'money' && gongmang) { add(-3, '공망'); lines.push('세운이 공망이라 들어온 것보다 남는 게 적게 느껴진다. 기록해 두어라.'); }
      }
      var sc = clamp(v, 25, 96);
      return { id: a.id, title: a.title, score: sc, grade: gradeOf(sc), lines: lines, why: why };
    });

    var rank = areas.slice().sort(function (a, b) { return b.score - a.score; });
    var avg = areas.reduce(function (s, a) { return s + a.score; }, 0) / areas.length;
    var total = clamp(avg + yearFit * 4 - (samjae ? 2 : 0), 25, 96);

    /* 월운 — 寅월(2월)부터 이듬해 丑월(1월)까지 */
    var months = [];
    for (var off = 0; off < 12; off++) {
      var mb = (2 + off) % 12, ms = mod((ys % 5) * 2 + 2 + off, 10);
      var mg = [groupOf(R, ms), groupOf(R, mainStem(mb))];
      var mv = 60 + fit(R, S.STEM_EL[ms]) * 9 + fit(R, S.BRANCH_EL[mb]) * 12, tags = [];
      if (mg.indexOf('재성') >= 0) tags.push('재물');
      if (mg.indexOf('관성') >= 0) tags.push('일·책임');
      if (mg.indexOf('인성') >= 0) tags.push('공부·문서');
      if (mg.indexOf('식상') >= 0) tags.push('표현·활동');
      if (mg.indexOf('비겁') >= 0) tags.push('사람·경쟁');
      if (S.CHEONEUL[R.dm].indexOf(mb) >= 0) { mv += 6; tags.push('귀인'); }
      var rd = branchRel(mb, dayB), rm = branchRel(mb, R.pillars[1].b);
      if (rd) { mv += rd.w * 8; tags.push('일지와 ' + rd.k); }
      if (rm) { mv += rm.w * 5; tags.push('월지와 ' + rm.k); }
      months.push({ m: off === 11 ? '이듬해 1월' : (off + 2) + '월', gz: S.gz(ms, mb), score: clamp(mv, 20, 98), tags: tags, i: off });
    }
    function byTime(a, b) { return a.i - b.i; }
    var sorted = months.slice().sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    var best = sorted.slice(0, 3).sort(byTime), care = sorted.slice(-3).sort(byTime);

    var signs = [];
    rels.forEach(function (r) { signs.push({ t: r.t, good: r.w }); });
    if (gwiin) signs.push({ t: '천을귀인', good: 1 });
    if (munchang) signs.push({ t: '문창귀인', good: 1 });
    if (dohwa) signs.push({ t: '도화', good: 0 });
    if (yeokma) signs.push({ t: '역마', good: 0 });
    if (gongmang) signs.push({ t: '공망', good: -1 });
    if (samjae) signs.push({ t: samjae, good: -1 });

    var ip = new Date((S.solarTermJD(year, 315) - 2440587.5 + 9 / 24) * 86400000); // KST
    var top = rank[0], low = rank[rank.length - 1];
    var tone = total >= 70 ? '밀고 나가도 되는 해다.' : total >= 58 ? '기회가 부담보다 조금 크다. 고를 것만 고르면 된다.'
      : total >= 48 ? '좋고 나쁨이 섞인다. 넓히기보다 지킬 것을 정해라.' : '힘을 아끼는 해다. 벌이기보다 정리가 먼저다.';
    var dwLine = dw ? '지금 대운은 ' + S.gz(dw.s, dw.b) + '. ' +
      (dwFit > 0.2 ? '10년 흐름이 뒤를 받쳐 준다.' : dwFit < -0.2 ? '10년 흐름이 버거운 구간이라 무리한 확장은 피해라.' : '10년 흐름은 중립이라 세운의 영향이 크게 느껴진다.')
      : '아직 첫 대운이 시작되기 전이라 세운만으로 본다.';

    return {
      year: year, gz: gz, ko: S.gzKo(ys, yb), animal: S.ZODIAC[yb], gods: gods,
      start: (ip.getUTCMonth() + 1) + '월 ' + ip.getUTCDate() + '일',
      total: total, grade: gradeOf(total), tone: tone,
      first: '상반기(천간 ' + S.STEM_H[ys] + ' ' + gods[0] + ') — ' + STEM_THEME[gods[0]] + '.',
      second: '하반기(지지 ' + S.BRANCH_H[yb] + ' ' + gods[1] + ') — ' + BRANCH_THEME[gods[1]] + '.',
      daewoon: dwLine, areas: areas, rank: rank, top: top, low: low,
      signs: signs, months: months, best: best, care: care
    };
  }

  global.NewYear = { of: of, targetYear: targetYear };
})(typeof window !== 'undefined' ? window : this);

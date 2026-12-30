/* ============================================================
   다른 세계의 나 — 로맨스 판타지·무협·조선·현대 판타지·판타지
   앞에 등장인물을 한 번 소개하고, 그 뒤는 worldstory.js(개인)와 pairstory.js(궁합·단체)의 장면을 이어 단편소설로 쓴다.
   월지 십신 → 직업 / 일간 오행 → 능력 / 용신 → 조력자 / 기신 → 적
   년간 → 어린 시절과 그것을 되받는 결말 / 많은 십신 → 몰락 / 강약 → 절정
   ============================================================ */
(function (global) {
  'use strict';
  var S = global.Saju;
  var GODS = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
  var GRP = ['비겁', '식상', '재성', '관성', '인성'];
  var ORDER = ['rofan', 'murim', 'joseon', 'modern', 'fantasy'];

  /* job: [직업, 신분·소속, 설명] — GODS 순서.  el/ally/foe: 목화토금수.  origin/end: GRP 순서.  climax: 신약·중화·신강 */
  var W = {
    rofan: {
      name: '로맨스 판타지', rank: '신분',
      job: [
        ['변경 기사단장', '자작가의 독립한 후계', '황실의 명령보다 자기 사람들의 목숨을 먼저 챙긴다. 부하들은 황제의 이름이 아니라 이 사람의 이름을 걸고 싸운다'],
        ['몰락 가문의 결투 대리인', '작위를 빼앗긴 백작가의 핏줄', '남의 명예를 걸고 대신 칼을 든다. 이길 때마다 가문의 문장이 하나씩 되돌아온다'],
        ['황궁 디저트 장인', '평민 출신으로 황실의 인장을 받은 자', '손끝으로 사람의 경계를 무너뜨린다. 황후의 다과상에서 오간 비밀이 전부 이 사람의 귀를 거친다'],
        ['사교계의 익명 소설가', '남작가의 골칫거리 자식', '필명으로 귀족들의 위선을 폭로한다. 수도의 모두가 다음 권을 기다리고, 절반은 작가를 찾아 없애려 한다'],
        ['대륙 상단의 주인', '돈으로 작위를 산 신흥 귀족', '보석, 향신료, 정보를 함께 판다. 무도회장에서 한 번 웃을 때마다 계약서 한 장이 생긴다'],
        ['공작가의 재산 관리인', '하급 귀족 출신 가신', '파산 직전의 공작가를 숫자로 되살린다. 장부 한 줄에서 독살 음모의 대금을 찾아낸다'],
        ['북부 대공', '황제도 함부로 못 하는 대귀족', '마물이 넘어오는 국경을 홀로 지킨다. 잔혹하다는 소문이 돌지만 그 소문을 직접 퍼뜨려 영지를 지킨 사람이다'],
        ['황실 재판관', '후작가의 정통 후계', '황족에게도 같은 법을 읽는다. 매수하려던 자들의 이름이 다음 날 판결문에 오른다'],
        ['금서고의 마법사', '신전에서 이단으로 지목된 학자', '금지된 책을 읽고 미래의 한 장면을 본다. 자신이 악역으로 죽는 결말을 먼저 알아 버린다'],
        ['황태자의 스승', '학자 가문의 적통', '제국의 다음 황제를 가르친다. 칼을 들지 않고도 황위의 향방을 정하는 사람이다']
      ],
      el: ['초록 눈과 곧은 자세가 눈에 띈다. 손이 닿은 꽃이 다시 피는 회복의 힘을 지녔다', '방에 들어서면 촛불이 밝아진다. 불의 정령이 따르고, 감정이 격해지면 눈빛이 금빛으로 변한다', '차분한 목소리로 사람을 안심시킨다. 대지의 맹세를 받아 한 번 지키기로 한 것은 어떤 마법으로도 깨지지 않는다', '은빛 장신구와 서늘한 눈매가 특징이다. 거짓을 베는 검을 다루고, 이 사람 앞에서 한 거짓말은 목소리가 떨린다', '깊은 푸른 옷을 즐겨 입는다. 물에 비친 과거를 읽는 힘이 있어 숨긴 사연을 먼저 안다'],
      ally: ['약초원을 지키는 젊은 영주', '웃음이 많은 근위대장', '말수 적은 노집사', '독설을 하는 여기사', '정체를 숨긴 정보상'],
      foe: ['개혁을 내세워 황위를 노리는 황자', '사교계를 불태우듯 뒤흔드는 황제의 총신', '낡은 관습으로 모두를 묶어 두는 대신관', '웃으며 단검을 숨기는 재상', '독과 소문을 다루는 비밀 조직의 수장']
    },
    murim: {
      name: '무협', rank: '소속',
      job: [
        ['독문 검객', '정파도 사파도 아닌 낭인', '스승도 문파도 없이 검 하나로 이름을 얻었다. 빚을 지지 않고, 진 빚은 목숨으로 갚는다'],
        ['녹림의 총채주', '사파 — 녹림십팔채', '빼앗긴 자들을 모아 산채를 세웠다. 부하의 원한을 자기 원한으로 삼고 관군과 명문 정파를 함께 상대한다'],
        ['약선', '정파 — 의선곡', '음식과 약으로 내공을 다스린다. 죽어 가는 고수 셋을 살렸고, 그 셋이 강호의 판도를 바꿨다'],
        ['음공의 고수', '사파 — 유랑 악문', '피리 소리로 상대의 혈도를 흔든다. 명문 정파의 비무대에서 장문인의 허세를 노래로 비웃고 쫓기는 몸이 됐다'],
        ['표국의 국주', '중립 — 천리표국', '정파와 사파의 물건을 모두 나른다. 모든 문파에 빚을 지우고 어느 문파의 부하도 되지 않는다'],
        ['세가의 총관', '정파 — 오대세가', '세가의 금고와 무공 비급을 관리한다. 칼보다 장부로 배신자를 먼저 찾아낸다'],
        ['마교의 호법', '마도 — 천마신교', '열 살에 시험장에서 혼자 살아 나왔다. 교주의 명을 따르면서도 아이를 베라는 명만은 거부했다'],
        ['무림맹의 집법당주', '정파 — 무림맹', '강호의 규율을 어긴 자를 심판한다. 자기 사형의 죄를 밝히고 직접 판결을 내렸다'],
        ['사술을 익힌 도사', '정사지간 — 폐문된 도관', '금지된 진법을 풀어낸 마지막 전인이다. 정파는 두려워하고 마교는 데려가려 한다'],
        ['비급을 지키는 장경각주', '정파 — 소림과 무당의 맥을 이은 문파', '천 권의 무공서를 외웠다. 직접 싸우는 일은 드물지만, 이 사람의 한마디로 하수가 고수가 된다']
      ],
      el: ['내공은 목 속성이다. 버들처럼 휘었다가 튕겨 내는 유검을 쓴다. 상처가 빨리 아문다', '내공은 화 속성이다. 장법에 열기가 실려 겨울 비무장의 눈을 녹인다. 단숨에 몰아치고 길게 끌지 않는다', '내공은 토 속성이다. 발을 땅에 붙이면 누구도 밀어내지 못한다. 금강처럼 버티며 상대의 힘을 빼놓는다', '내공은 금 속성이다. 군더더기 없는 쾌검을 쓴다. 검이 칼집에서 나온 순간 승부가 끝난다', '내공은 수 속성이다. 보법이 물처럼 흘러 그림자만 남긴다. 상대의 초식을 받아 그대로 돌려준다'],
      ally: ['약초를 캐는 의녀', '술과 불을 좋아하는 개방의 장로', '바위처럼 과묵한 소림의 무승', '한쪽 팔을 잃은 노검객', '얼굴을 바꾸는 하오문의 정보꾼'],
      foe: ['정의를 외치며 세력을 불리는 무림맹의 야심가', '화공을 쓰는 마교의 소교주', '산처럼 버티며 비급을 독점한 명문 장문인', '돈을 받고 고수만 베는 살수 문파의 주인', '독과 암계로 문파들을 이간질하는 흑막']
    },
    joseon: {
      name: '조선시대', rank: '계급',
      job: [
        ['의병장', '몰락한 양반', '나라가 비운 고을을 스스로 지킨다. 문중의 땅을 팔아 군량을 사고 농민과 같은 밥을 먹는다'],
        ['보부상단의 행수', '상민', '팔도를 걸어 다니며 시장의 규칙을 만든다. 관아보다 이 사람의 한마디가 장터에서 먼저 통한다'],
        ['수라간의 숙수', '중인에 준하는 궁인', '임금의 입맛과 병세를 함께 안다. 상에 올린 나물 한 접시로 독살을 막아 낸다'],
        ['전기수', '천민으로 태어난 이야기꾼', '저잣거리에서 소설을 읽어 준다. 탐관오리를 빗댄 대목에서 사람들이 웃고, 그날 밤 포졸이 찾아온다'],
        ['역관', '중인', '청과 왜를 오가며 말과 물건을 옮긴다. 조정이 모르는 바다 건너의 소식을 먼저 안다'],
        ['시전의 대행수', '상민에서 부를 이룬 자', '한양의 쌀값을 손에 쥐고 있다. 흉년에 창고를 열어 백성의 마음을 사고 사대부의 미움을 산다'],
        ['포도청 종사관', '무과에 오른 무반', '권세가의 담장을 넘어 범인을 잡는다. 상관이 덮으라는 사건일수록 끝까지 판다'],
        ['사헌부 대사헌', '정통 사대부 양반', '임금 앞에서 임금의 잘못을 아뢴다. 세 번 유배를 가고 세 번 돌아온다'],
        ['관상감의 천문관', '중인', '하늘의 움직임을 읽어 나라의 날을 정한다. 일식을 맞힌 밤에 궁궐의 비밀까지 읽는다'],
        ['성균관의 대제학', '명문 양반', '글로 나라의 방향을 정한다. 신분을 숨긴 제자를 거두어 조정을 뒤집을 인재로 키운다']
      ],
      el: ['키가 크고 곧아 멀리서도 알아본다. 뜻을 굽히지 않는 붓글씨가 이름났고, 심은 나무마다 잘 자란다', '목소리가 맑고 얼굴에 기운이 돈다. 사람들 앞에서 말하면 장터가 조용해진다', '몸가짐이 무겁고 약속을 어기지 않는다. 고을의 다툼이 관아보다 이 집 마당에 먼저 온다', '눈빛이 날카롭고 옷깃이 흐트러지지 않는다. 문서의 거짓 도장을 한눈에 가려낸다', '말수가 적고 기억이 깊다. 한 번 들은 이야기를 십 년 뒤에도 날짜까지 말한다'],
      ally: ['산에서 약을 캐는 젊은 의원', '웃음소리가 큰 소리꾼', '고을을 떠난 적 없는 늙은 농부', '손끝이 매서운 대장장이', '바다를 건너온 역관'],
      foe: ['새 법을 내세워 권력을 쥐려는 젊은 권신', '임금의 총애를 등에 업은 외척', '땅을 움켜쥔 지방의 토호', '없는 죄를 만드는 의금부의 실세', '밀서를 조작하는 숨은 모사꾼']
    },
    modern: {
      name: '현대 판타지', rank: '등급·소속',
      job: [
        ['무소속 헌터', 'A급 — 길드 제안을 모두 거절한 독립 각성자', '협회의 순위표보다 자기 기준을 믿는다. 버려진 게이트만 골라 들어가 고립된 사람을 데리고 나온다'],
        ['신생 길드의 창립자', 'B급에서 S급으로 오른 후발 각성자', '대형 길드에서 쫓겨난 사람들을 모았다. 3년 만에 자신을 내쫓은 길드의 순위를 뒤집는다'],
        ['던전 식재료 요리사', '비전투계 각성자', '몬스터를 요리해 능력치를 올린다. 손님 가운데 세계 랭커가 줄을 선다'],
        ['게이트 전문 스트리머', '프리랜서 각성자', '협회가 숨긴 사고를 생중계한다. 구독자 천만 명이 이 사람의 방패다'],
        ['아이템 거래소 대표', '감정 스킬 보유자', '쓰레기로 팔리는 물건에서 신화 등급을 알아본다. 첫 자본 오십만 원이 5년 뒤 거래소 하나가 된다'],
        ['길드의 재무이사', '등급 미공개 각성자', '낮에는 숫자를 보고 밤에는 던전의 핵을 계산한다. 이 사람이 짠 계획으로 들어간 공격대는 전원이 살아 돌아온다'],
        ['각성자 범죄 수사관', '협회 특수대응팀 S급', '타락한 헌터를 잡는다. 가장 위험한 용의자는 한때의 파트너다'],
        ['헌터협회 최연소 협회장', '공인 S급', '재벌 길드와 정부 사이에서 규칙을 세운다. 자기 등급을 공개하고 첫 게이트에 직접 들어간다'],
        ['회귀한 전략 분석가', '기록에 없는 각성자', '멸망한 미래에서 돌아왔다. 사람들이 우연이라고 부르는 사고의 날짜를 전부 알고 있다'],
        ['각성 아카데미의 교수', '이론 등급 1위', '낙제생만 모인 반을 맡는다. 그 반에서 다음 세대의 S급이 다섯 명 나온다']
      ],
      el: ['고유 능력은 성장이다. 쓰러질 때마다 한계가 올라가고, 주변 사람의 회복 속도까지 끌어올린다', '고유 능력은 점화다. 짧은 시간 모든 능력치를 폭발시킨다. 전장의 사기를 한꺼번에 올린다', '고유 능력은 영역이다. 발을 디딘 곳을 안전지대로 바꾼다. 이 사람 뒤에 선 사람은 다치지 않는다', '고유 능력은 절단이다. 스킬과 계약과 저주까지 끊는다. 한 번의 공격에 모든 것을 건다', '고유 능력은 해석이다. 상태창의 숨은 문장을 읽는다. 남들이 못 보는 퀘스트의 진짜 조건을 안다'],
      ally: ['치유 능력을 숨긴 대학생', '언제나 앞장서는 불 속성 탱커', '은퇴한 1세대 방패 헌터', '무기만 만드는 괴팍한 장인', '얼굴 없는 해커'],
      foe: ['인류의 진화를 내세우는 각성자 교단의 교주', '방송으로 여론을 불태우는 스타 헌터', '도시의 땅과 게이트를 독점한 재벌 총수', '사람을 부품으로 쓰는 무기 회사의 대표', '회귀의 비밀을 아는 정체불명의 관리자']
    },
    fantasy: {
      name: '판타지', rank: '신분·소속',
      job: [
        ['방랑 검사', '왕국의 기사 작위를 반납한 자유민', '왕의 검보다 길 위의 약속을 택했다. 지나간 마을마다 이 사람의 이름을 딴 아이가 있다'],
        ['용병단장', '깃발 없는 자들의 우두머리', '돈을 받고 싸우지만 의뢰주를 고른다. 배신한 왕의 성을 하룻밤에 비워 버렸다'],
        ['엘릭서를 빚는 연금술사', '장인 길드의 마스터', '솥 하나로 전염병을 멈춘다. 왕궁의 초대를 거절하고 골목에 가게를 연다'],
        ['저주를 노래하는 음유시인', '왕국에서 추방된 방랑자', '노래 한 곡으로 폭동을 일으키고 다른 한 곡으로 재운다. 금지곡이 된 노래가 가장 널리 퍼진다'],
        ['던전 탐험대의 물주', '자유도시의 거상', '지도와 탐험가에게 돈을 건다. 세 번 망하고 네 번째 던전에서 고대 왕국을 찾아낸다'],
        ['드워프 은행의 금고지기', '자유도시 의회의 의원', '용의 보물까지 맡아 둔다. 이자 한 푼을 추적하다 마왕군의 자금줄을 찾는다'],
        ['마왕군 토벌대장', '왕국 최전선의 지휘관', '돌아온 사람이 없는 전선에서 세 번 돌아왔다. 영웅이라는 말을 싫어하고 전사자의 이름을 전부 외운다'],
        ['성기사단의 단장', '신전과 왕국의 서약자', '신의 뜻과 신전의 욕심을 구분한다. 타락한 대주교에게 가장 먼저 검을 겨눈다'],
        ['고대어를 읽는 흑마법사', '마탑에서 제명된 연구자', '봉인된 언어로 죽은 신과 대화한다. 세상이 끝나는 날짜를 알지만 믿어 주는 사람이 없다'],
        ['왕국의 현자', '마탑의 원로', '용사를 찾아내고 가르친다. 예언에 없는 아이를 골라 예언 자체를 바꾼다']
      ],
      el: ['숲과 통한다. 엘프의 활과 치유 마법을 다루고, 마른 땅에서도 길을 찾는다', '불꽃과 통한다. 화염 마법과 양손 무기를 함께 쓰고, 어둠 속의 군대가 이 사람의 불빛을 따라온다', '대지와 통한다. 골렘을 세우고 성벽을 일으킨다. 드워프들이 형제라고 부른다', '강철과 통한다. 말하는 검의 주인이다. 마법을 베고 계약의 사슬을 끊는다', '바다와 달과 통한다. 환영과 예지를 다루고, 정령이 물 위에 길을 놓아 준다'],
      ally: ['활을 쏘는 엘프 순찰자', '술에 취한 불의 마법사', '고집 센 드워프 석공', '저주받은 갑옷의 기사', '기억을 잃은 인어'],
      foe: ['숲을 되찾겠다며 인간을 멸하려는 요정왕', '세상을 태워 새로 만들겠다는 화룡', '산맥 아래 잠든 바위 거인의 왕', '영혼을 벼려 무기를 만드는 철의 황제', '꿈속에서 사람을 조종하는 심연의 마왕']
    }
  };

  function nm(R) { return (R.input && R.input.name) || '이 사람'; }
  function jong(w) { var c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 && c % 28 > 0; }
  function ida(w) { return w + (jong(w) ? '이다' : '다'); }
  function level(R) { return R.strength.pct < 45 ? 0 : R.strength.pct <= 56 ? 1 : 2; }
  function g(god) { return GRP.indexOf(S.GOD_GROUP[god]); }
  function top(R) { var c = R.godCount; return GRP.indexOf(Object.keys(c).reduce(function (a, b) { return c[b] > c[a] ? b : a; })); }
  function fill(t, o) { return t.replace(/\{(\w+)\}/g, function (m, k) { return o[k] === undefined ? m : o[k]; }); }

  /** 겹치지 않는 첫 후보를 고른다. 모두 쓰였으면 첫 후보 */
  function pick(cands, used) {
    for (var i = 0; i < cands.length; i++) if (used.indexOf(cands[i].v) < 0) { used.push(cands[i].v); return cands[i]; }
    return cands[0];
  }

  /** 등장인물 배정. 직업과 능력이 서로 겹치지 않게 월지 → 월간 → 일지 … 순서로 넘어간다 */
  function castAll(list, w) {
    var d = W[w], st = global.WorldStory[w], usedJob = [], usedEl = [], names = list.map(nm);
    var people = list.map(function (R) {
      var p = R.pillars, c = [];
      [['월지', p[1] && p[1].branchGod], ['월간', p[1] && p[1].stemGod], ['일지', p[2] && p[2].branchGod], ['년간', p[0] && p[0].stemGod], ['년지', p[0] && p[0].branchGod], ['시간', p[3] && p[3].stemGod], ['시지', p[3] && p[3].branchGod]].forEach(function (x) {
        var i = GODS.indexOf(x[1]); if (i >= 0) c.push({ v: i, from: x[0] + ' ' + x[1] });
      });
      GODS.forEach(function (x, i) { c.push({ v: i, from: x + '의 기운' }); });
      var j = pick(c, usedJob), y = R.yongsin;
      var e = pick([R.dmEl, y.main, 0, 1, 2, 3, 4].map(function (v) { return { v: v }; }), usedEl).v;
      return { R: R, name: nm(R), god: j.v, from: j.from, job: d.job[j.v][0], rank: d.job[j.v][1], desc: d.job[j.v][2], elI: e, el: d.el[e] };
    });
    // 궁합과 단체에는 보는 사람 말고 아무도 넣지 않는다
    if (list.length > 1) return { people: people };
    // 조력자는 용신, 적은 기신에서 온다
    function side(noun, name, i) {
      for (var k = 0; k < 5; k++) { var x = (i + k) % 5; if (names.indexOf(name[x]) < 0) return { i: x, name: name[x], desc: noun[x] }; }
      return { i: i, name: name[i], desc: noun[i] };
    }
    return { people: people, ally: side(d.ally, st.ally, list[0].yongsin.main), foe: side(d.foe, st.foe, list[0].yongsin.gi) };
  }

  function intro(C, w) {
    var out = ['**등장인물**'];
    C.people.forEach(function (c) { out.push(c.name + ' — ' + c.job + '. ' + W[w].rank + '은(는) ' + ida(c.rank) + '. ' + c.desc + '. ' + c.el + '.'); });
    if (C.ally) out.push(C.ally.name + ' — ' + C.ally.desc + '.', C.foe.name + ' — ' + C.foe.desc + '.');
    return out.join('\n\n');
  }
  function novel(C, w, scenes, o) {
    if (C.ally) { o.a = C.ally.name; o.f = C.foe.name; }
    var pol = C.ally && global.WorldStory[w].polite[C.ally.i];
    return intro(C, w) + '\n\n---\n\n' + scenes.map(function (t) {
      return fill(t.replace(/<([^|<>]*)\|([^<>]*)>/g, function (m, p, q) { return pol ? p : q; }), o);
    }).join('\n\n');
  }
  function act(st, c) { return st.act[c.god].replace(/\{n\}/g, c.name); }
  function deed(st, c) { return st.deed[c.god].replace(/([.!?]) “/g, '$1\n\n“').replace(/” (?=[^“])/g, '”\n\n').replace(/\{n\}/g, c.name); }

  function solo(R, w) {
    if (w === 'love') return global.LoveStory.solo(R);
    if (w === 'past') return global.PastStory.solo(R);
    var st = global.WorldStory[w], C = castAll([R], w), c = C.people[0];
    return novel(C, w, [st.open[g(R.pillars[0].stemGod)], st.start, st.flee, st.help[C.ally.i], global.LongScene.solo[w], st.face + '\n\n' + st.threat[C.foe.i], st.after,
      st.fall[top(R)], st.dark, st.brink[level(R)], deed(st, c), st.turn, st.save, st.end[g(R.pillars[0].stemGod)]], { n: c.name });
  }

  function dmType(C) { var l = C.dm.label; return l === '천간합' ? 0 : l.indexOf('같은') === 0 ? 1 : l.indexOf('생') >= 0 ? 2 : 3; }
  function pair(A, B, Cm, w, ld) {
    if (w === 'love') return global.LoveStory.pair(A, B, Cm, ld);
    if (w === 'past') return global.PastStory.pair(A, B, Cm, ld);
    var P = global.PairStory[w], C = castAll([A, B], w);
    var bad = Cm.relations.filter(function (r) { return r.w < 0; });
    var ci = bad.some(function (r) { return r.k === '충' || r.k === '천간충'; }) ? 0 : bad.length ? 1 : 2;
    return novel(C, w, [P.meet[dmType(Cm)], P.road, global.LongScene.pair[w], P.clash[ci], P.back,
      act(P, C.people[0]), P.link, act(P, C.people[1]), P.after, P.end[Cm.total >= 65 ? 0 : Cm.total >= 48 ? 1 : 2]],
      { n: C.people[0].name, A: Cm.a, B: Cm.b, X: nm(ld[0]), Y: nm(ld[1]) });
  }

  /** 이끄는 사람 — 가장 부딪히는 쌍을 뺀 사람 가운데 관성이 가장 많은 사람 */
  function leaderOf(list, G) {
    var rest = list.filter(function (R) { return nm(R) !== G.worst.a && nm(R) !== G.worst.b; });
    return (rest.length ? rest : list.slice()).sort(function (x, y) { return (y.godCount.관성 * 10 + y.strength.pct / 10) - (x.godCount.관성 * 10 + x.strength.pct / 10); })[0];
  }
  function group(list, G, w) {
    if (w === 'love') return global.LoveStory.group(list);
    if (w === 'past') return global.PastStory.group(list, G, nm(leaderOf(list, G)));
    var P = global.PairStory[w], T = P.group, C = castAll(list, w), L = nm(leaderOf(list, G));
    return novel(C, w, [T.open, T.mid].concat(C.people.map(function (c) { return act(P, c); }), [global.LongScene.group[w], T.after, T.end[G.avg >= 55 ? 0 : 1]]),
      { n: list.length, L: L, all: list.map(nm).join(', '), b1: G.best.a, b2: G.best.b, w1: G.worst.a, w2: G.worst.b });
  }

  /** AI 프롬프트에 넣는 배역표 — 화면의 배역과 어긋나지 않게 한다 */
  function castBrief(list, w) {
    if (w === 'love') return global.LoveStory.castBrief(list);
    if (w === 'past') return global.PastStory.castBrief(list);
    var C = castAll(list, w);
    return '[' + W[w].name + ' 배역]\n' + C.people.map(function (c) {
      return '- ' + c.name + ': 직업 ' + c.job + ' / ' + W[w].rank + ' ' + c.rank + ' / 인물 ' + c.desc + ' / 능력 ' + c.el;
    }).join('\n') + (!C.ally ? '' : '\n- 조력자 ' + C.ally.name + ': ' + C.ally.desc + '\n- 적 ' + C.foe.name + ': ' + C.foe.desc);
  }

  global.Worlds = { ORDER: ORDER, name: function (w) { return W[w].name; }, solo: solo, pair: pair, group: group, castBrief: castBrief, castAll: castAll };
})(typeof window !== 'undefined' ? window : this);

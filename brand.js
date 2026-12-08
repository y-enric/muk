/* 브랜드 북 (포트폴리오 구성). 시장·타깃·수치는 기획 가정이며 조사 결과가 아닙니다. */
const TONES = ['#C6C2B8', '#9A968D', '#66625B', '#34312D', '#121110'];

/* 심볼: 다섯 번짐. 옅은 원에서 짙은 원으로 겹쳐집니다. */
function symbolSVG(cls = '', colors = TONES) {
  return `<svg class="${cls}" viewBox="0 0 300 100" role="img" aria-label="묵 심볼, 다섯 번짐">
    ${colors.map((c, i) => `<circle cx="${50 + i * 50}" cy="50" r="40" fill="${c}" style="mix-blend-mode:multiply" opacity=".9"/>`).join('')}
  </svg>`;
}

/* 용기 도면 (높이 mm 기준 1:1 비례) */
function bottleSVG(id) {
  const shapes = {
    cheong: { w: 72, h: 168, d: 'M40 62h20v10q16 4 16 20v100q0 8-8 8H32q-8 0-8-8V92q0-16 16-20z M41 62V48h18v14 M47 48V36 M53 48V36 M30 36h28v-8H30z' },
    dam:    { w: 52, h: 150, d: 'M28 50h44l-7 128H35z M28 50v-6h44v6 M39 178h22v18H39z' },
    jung:   { w: 80, h: 205, d: 'M40 35h20v10q22 6 22 28v119q0 8-8 8H26q-8 0-8-8V73q0-22 22-28z M41 35V21h18v14 M47 21V10 M53 21V10 M30 10h28V2H30z' },
    nong:   { w: 44, h: 165, d: 'M31 80q19-6 38 0v114q0 6-6 6H37q-6 0-6-6z M39 77V44h22v33' },
    cho:    { w: 48, h: 215, d: 'M32 8h36v192H32z M32 24h36' }
  };
  const s = shapes[id], top = 200 - s.h;
  return `<svg viewBox="-6 -24 120 234" role="img" aria-label="${LABELS[id].name} 용기 도면">
    <g fill="none" stroke="currentColor" stroke-width=".8"><path d="${s.d}"/></g>
    <g stroke="#8E2F1F" stroke-width=".5" fill="none"><path d="M96 ${top}v${s.h}M92 ${top}h8M92 200h8M18 207h64M18 204v6M82 204v6"/></g>
    <text x="101" y="${top + s.h / 2}" font-size="7" fill="#8E2F1F">${s.h}</text>
    <text x="50" y="218" font-size="7" fill="#8E2F1F" text-anchor="middle" dy="-2">⌀ ${s.w}</text>
  </svg>`;
}

function colorCodes(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const k = 1 - Math.max(r, g, b) / 255;
  const f = v => Math.round(((1 - v / 255 - k) / (1 - k || 1)) * 100);
  return `RGB ${r} ${g} ${b}<br>CMYK ${f(r)} ${f(g)} ${f(b)} ${Math.round(k * 100)}`;
}

function brandPage() {
  const block = (id, tag, title, lead, body, theme = '') => `
    <section class="bk ${theme}" id="b-${id}">
      <header class="bk-head">
        <p class="bk-tag">${tag}</p>
        <h2>${title}</h2>
        ${lead ? `<p class="bk-lead">${lead}</p>` : ''}
      </header>
      ${body}
    </section>`;
  const cols = (list, n = 3) => `<div class="bk-cols n${n}">${list.map(([k, h, p]) => `<article><small>${k}</small><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>`;
  const table = (head, body) => `<div class="table"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${body.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const ids = Object.keys(LABELS);
  const toc = [['overview', '개요'], ['strategy', '전략'], ['keyword', '키워드'], ['naming', '네이밍'], ['logo', '로고'], ['motif', '모티프'], ['color', '색'],
    ['type', '글자'], ['label', '라벨'], ['container', '용기'], ['package', '패키지'], ['apply', '적용'], ['marketing', '마케팅']];

  return `
    <section class="bk-cover">
      ${img('lineup', '돌 위에 놓인 묵의 다섯 제품', 'bk-cover-img')}
      <div class="bk-title">
        <div>
          <h1>MUK</h1>
          <p>먹의 다섯 농담으로 하루를 돌보는 아포테케리 브랜드</p>
        </div>
        <dl>
          <div><dt>프로젝트</dt><dd>개인 브랜딩 · 2026</dd></div>
          <div><dt>범위</dt><dd>전략 · 아이덴티티 · 패키지 · 웹</dd></div>
          <div><dt>제작</dt><dd>HTML · CSS · JS / 사진은 AI 생성</dd></div>
        </dl>
      </div>
      <nav class="bk-toc" aria-label="브랜드 북 목차">${toc.map(([id, t], i) => `<button type="button" data-jump="b-${id}"><i>${String(i + 1).padStart(2, '0')}</i>${t}</button>`).join('')}</nav>
    </section>

    ${block('overview', 'Project overview', '고르기 쉬운<br>케어 브랜드', '제품 종류는 많지만 무엇부터 써야 하는지는 알기 어렵다고 보았습니다. 묵은 다섯 제품에 번호를 붙여 사용 순서를 알려줍니다.', `
      <div class="bk-flow">
        ${[['시장의 말', '함량, 즉각 효과, 한정 수량을 앞세워 패키지 정보가 많고 서로 비슷합니다.', '비교의 피로'],
           ['고객의 감각', '재구매는 향과 질감에서 정해지지만 제품 분류명만으로는 알 수 없습니다.', '설명되지 않는 감각'],
           ['비어 있는 자리', '전통 요소를 문양 장식이 아니라 제품을 나누는 기준으로 쓸 수 있습니다.', '장식이 아닌 한국성']]
          .map(([h, p, c]) => `<article><h3>${h}</h3><p>${p}</p><b>${c}</b></article>`).join('')}
      </div>
      <h3 class="bk-sub">타깃 <small>기획용 가정 인물</small></h3>
      ${table(['', '핵심 고객', '선물 고객', '확장 고객'], [
        ['누구', '서연, 29세 · 편집 디자이너', '도현, 36세 · 팀장', '작은 숙소·카페 운영자'],
        ['장면', '원룸에서 일하고 쉰다', '선물은 잦고 시간은 짧다', '비품으로 공간의 인상을 만든다'],
        ['원하는 것', '일과 휴식을 구분하는 루틴', '설명이 필요 없는 포장', '손님이 이름을 묻는 비품'],
        ['망설임', '모양만 예쁠까', '향이 호불호를 탈까', '유지 비용'],
        ['묵의 답', '재료와 사용법 명시', '농담 세트와 시향지', '리필 구조']
      ])}`, 'dark')}

    ${block('strategy', 'Brand strategy', '먹의 농도를 제품 체계로', '', `
      <div class="bk-pair">
        <article><small>Mission</small><h3>매일 쓰는 순서를 쉽게</h3><p>번호와 색으로 무엇을 언제 쓰는지 바로 알 수 있게 합니다.</p></article>
        <article><small>Vision</small><h3>먹으로 기억되는 한국 케어 브랜드</h3><p>문양 없이도 농도 체계와 한자 한 글자로 알아보게 합니다.</p></article>
      </div>
      <blockquote><small>Slogan</small>천천히 갈아, 오래 남도록.<p>'갈다'는 먹을 준비하는 동작, '남다'는 씻고 바른 뒤의 향을 뜻합니다.</p></blockquote>
      ${cols([['Essence 1', '덜어냄', '제품은 다섯 가지, 색은 먹의 다섯 단계와 인주 한 색만 씁니다.'],
              ['Essence 2', '드러냄', '핵심 재료와 사용 순서를 라벨 앞면에 적습니다.'],
              ['Essence 3', '남김', '유리병은 매장에서 리필해 포장 쓰레기를 줄입니다.']])}
      <h3 class="bk-sub">포지셔닝</h3>
      <div class="position">
        <figure>
          <div class="map">
            <span class="ax top-l">감각 · 의식</span><span class="ax bottom-l">기능 · 효능</span>
            <span class="ax left-l">설명이 많은</span><span class="ax right-l">말을 아끼는</span>
            <i style="--x:20%;--y:76%">더마 코스메틱</i><i style="--x:28%;--y:60%">대중 바디케어</i>
            <i style="--x:34%;--y:26%">향 라이프스타일</i><i style="--x:70%;--y:60%">미니멀 뷰티</i>
            <i class="me" style="--x:78%;--y:20%">MUK</i>
          </div>
          <figcaption>브랜드 유형을 기준으로 한 기획상의 위치</figcaption>
        </figure>
        <p class="statement">집에서의 씻기와 보습을 루틴으로 만들고 싶은 20–30대를 위한 케어 브랜드입니다. 효능 수치 대신 사용 순서, 향, 패키지 디자인으로 차별화합니다.</p>
      </div>`, 'alt')}

    ${block('keyword', 'Design strategy', '가치에서 형태까지', '브랜드 가치가 어떤 디자인 요소가 되었는지 정리했습니다.', `
      <div class="bk-chain">
        <div class="bk-chain-label"><span>Core value</span><span>Brand keyword</span><span>Design keyword</span></div>
        ${[['덜어냄', '조용한', '여백과 단색', '화면과 라벨의 바탕은 한지, 색은 먹의 농도만'],
           ['드러냄', '정확한', '정돈된 위계', '한 줄 테두리 안에 번호, 품명, 용량 순으로 배치'],
           ['남김', '깊은', '번지는 원', '원의 개수로 순서 표시, 다섯 번짐 심볼']]
          .map(([a, b, c, d]) => `<div><b>${a}</b><b>${b}</b><b>${c}<small>${d}</small></b></div>`).join('')}
      </div>`)}

    <section class="bk-story">
      ${img('ink', '한지 위에 번지는 먹')}
      <div><p class="bk-tag">Brand story</p><h2>왜 먹인가</h2><p>먹은 한 가지 색이지만 물의 양에 따라 농도가 나뉩니다. 색을 늘리지 않고도 다섯 제품을 구분할 수 있어 브랜드의 기준으로 삼았습니다.</p></div>
    </section>

    ${block('naming', 'Brand naming', '墨과 默', '', `
      <div class="bk-naming">
        <div><b>墨</b><h3>먹 묵</h3><p>소나무 그을음으로 만드는 먹. 제품 색과 농도 체계의 출발점입니다.</p></div>
        <i>+</i>
        <div><b>默</b><h3>잠잠할 묵</h3><p>말을 적게 한다는 뜻. 광고 문구와 라벨 표기를 짧게 쓰는 원칙입니다.</p></div>
        <i>=</i>
        <div><b class="en">MUK</b><h3>두 뜻을 담은 이름</h3><p>알파벳 세 글자라 좁은 라벨에서도 넓은 자간으로 읽힙니다.</p></div>
      </div>`)}

    ${block('logo', 'Brand logo', '메인 로고', '대문자 M·U·K를 넓은 자간으로 놓고, 아래에 가는 선 하나를 긋습니다. 장식 없이 서체, 간격, 선 세 가지로만 구성했습니다.', `
      <figure class="spec">
        <svg viewBox="0 0 900 400" role="img" aria-label="MUK 워드마크 도해. 서체 Cormorant Garamond, 자간 0.4em, 아래 한 획">
          <g class="area">
            <rect x="211" y="143" width="140" height="119"/>
            <rect x="355" y="143" width="49" height="119"/>
            <rect x="523" y="143" width="50" height="119"/>
            <rect x="205" y="274" width="490" height="24"/>
          </g>
          <g class="mark">
            <text x="217" y="250" textLength="130" lengthAdjust="spacingAndGlyphs">M</text>
            <text x="408" y="250" textLength="110" lengthAdjust="spacingAndGlyphs">U</text>
            <text x="577" y="250" textLength="106" lengthAdjust="spacingAndGlyphs">K</text>
            <rect x="217" y="285" width="466" height="2"/>
          </g>
          <path class="lead" d="M281 143V112H100V92 M379.5 143V112H750V92 M548 143V112 M450 298V332"/>
          <g class="call">
            <text x="40" y="50">① 서체</text><text x="40" y="78" class="sub">Cormorant Garamond Medium · 올드스타일 세리프</text>
            <text x="860" y="50" text-anchor="end">② 자간 0.4em</text><text x="860" y="78" text-anchor="end" class="sub">글자 크기의 40% 간격</text>
            <text x="450" y="360" text-anchor="middle">③ 밑줄 · 일획(一)</text><text x="450" y="388" text-anchor="middle" class="sub">M 왼쪽 끝부터 K 오른쪽 끝까지</text>
          </g>
        </svg>
      </figure>
      <div class="spec-list">
        ${[['1', '서체', 'Cormorant Garamond Medium', '16세기 프랑스의 가라몬드(Garamond) 활자를 바탕으로 한 올드스타일 세리프입니다. 세로획은 굵고 가로획과 세리프는 가늘어 획의 대비가 큽니다. 굵기가 변하는 획이 붓으로 쓴 먹 글씨와 닮아 골랐습니다.'],
           ['', '서체의 인상', '고서와 약방 라벨의 클래식', '고딕 산세리프는 현대적이지만 다른 케어 브랜드와 비슷해 보였습니다. 오래된 책의 활자 같은 세리프로 한자·한지와 어울리게 하고, 대문자만 써서 정돈된 인상을 만듭니다.'],
           ['2', '자간', '글자 크기의 0.4배 (0.4em)', '기본 자간으로 붙여 쓰면 세 글자가 한 덩어리로 보입니다. 간격을 넓혀 한 글자씩 읽히게 했고, 먹이 번지는 여백과 \'默(말을 아낌)\'의 느린 호흡을 담았습니다. 폭이 좁은 라벨에서는 0.3em까지 줄입니다.'],
           ['3', '밑줄', '일획(一) · 먹을 긋는 첫 획', '동양화와 서예의 기본이 되는 가로 한 획을 가장 단순한 선으로 옮겼습니다. 제품이 놓이는 돌 선반의 수평선이기도 합니다. 길이는 M의 왼쪽 끝부터 K의 오른쪽 끝까지, 두께는 글자의 가는 획에 맞춥니다.']]
          .map(([n, k, h, p]) => `<article><small>${n ? `<em>${n}</em>` : ''}${k}</small><h3>${h}</h3><p>${p}</p></article>`).join('')}
      </div>
      <h3 class="bk-sub">심볼 — 다섯 번짐</h3>
      <div class="spec-symbol">
        ${symbolSVG('bk-symbol')}
        <p>淸·淡·重·濃·焦 다섯 농도의 원을 옅은 순서로 지름의 약 3분의 1씩 겹쳤습니다. 겹친 부분이 더 짙어지는 것은 먹이 겹쳐 번지는 모습입니다. 왼쪽에서 오른쪽은 아침에서 밤, 제품 01에서 05의 순서입니다.</p>
      </div>
      <h3 class="bk-sub">사용 규칙 <small>밑줄은 워드마크를 단독으로 쓸 때만 넣습니다</small></h3>
      <div class="logos">
        <div class="logo-tile"><div>${symbolSVG('bk-mini')}<b class="wordmark">MUK</b></div><small>심볼 조합 — 밑줄 생략</small></div>
        <div class="logo-tile inv"><b class="wordmark">MUK<i></i></b><small>단독 · 반전 — 밑줄 사용</small></div>
        <div class="logo-tile"><span class="seal big">墨</span><small>인장 — 완성된 사물에만</small></div>
      </div>
      <p class="rule-text">사방 여백은 \'M\' 높이의 절반 이상. 최소 크기: 화면 64px, 인쇄 14mm. 심볼의 순서는 바꾸지 않고, 사진 위에서는 단색 워드마크만 씁니다.</p>`)}

    ${block('motif', 'Graphic motif', '원의 개수로 시간 표현', '원의 개수가 하루의 순서를 나타냅니다. 하나씩 늘어날수록 시간은 밤으로, 색은 짙게 갑니다. 라벨, 패턴, 패키지에 같은 규칙을 씁니다.', `
      <div class="bk-motif">
        ${[['원 1개 · 淸', '아침', [0]], ['원 2개 · 淡', '낮', [0, 1]], ['원 3개 · 重', '저녁', [0, 1, 2]], ['원 4개 · 濃', '밤', [0, 1, 2, 3]], ['원 5개 · 焦', '잠들기 전', [0, 1, 2, 3, 4]]]
          .map(([h, p, use]) => `<article><svg viewBox="0 0 140 70" aria-hidden="true">${use.map((t, i) => `<circle cx="${70 + (i - (use.length - 1) / 2) * 20}" cy="35" r="26" fill="none" stroke="#ECE8DF" stroke-width="${.5 + t * .5}"/>`).join('')}</svg><h3>${h}</h3><p>${p}</p></article>`).join('')}
      </div>
      <div class="bk-pattern" aria-hidden="true">${Array.from({ length: 4 }, () => symbolSVG()).join('')}</div>`, 'dark')}

    ${block('color', 'Brand color', '오묵 五墨', '동양화에서 먹빛을 나누는 초·농·중·담·청을 제품 체계로 옮겼습니다. 색을 누르면 코드가 복사됩니다.', `
      <div class="bk-colors">
        ${[['淸 Cheong', '#C6C2B8', '01 핸드 워시', 1], ['淡 Dam', '#9A968D', '02 핸드 밤', 1], ['重 Jung', '#66625B', '03 바디 워시', 0],
           ['濃 Nong', '#34312D', '04 바디 오일', 0], ['焦 Cho', '#121110', '05 인센스, 본문 글자', 0], ['韓紙 Hanji', '#ECE8DF', '바탕색', 1], ['印朱 Inju', '#8E2F1F', '인장, 포인트. 한 면에 한 번', 0]]
          .map(([n, hex, m, light]) => `<button type="button" data-copy="${hex}" style="--tone:${hex}" class="${light ? 'light' : ''}"><b>${n}</b><em>${m}</em><span>${hex}<br>${colorCodes(hex)}</span></button>`).join('')}
      </div>
      <div class="ratio" aria-label="사용 비율: 한지 70, 초 20, 농담 9, 인주 1">
        <i style="flex:70;background:#E1DCD0">한지 70</i><i style="flex:20;background:#121110;color:#ECE8DF">초 20</i><i style="flex:9;background:#9A968D">농담 9</i><i style="flex:1;background:#8E2F1F"></i>
      </div>
      <p class="rule-text">CMYK는 화면색을 계산한 환산값이라 인쇄 전 교정이 필요합니다.</p>`)}

    ${block('type', 'Brand typeface', '서체 네 가지', '', `
      <div class="bk-type">
        <article><small>한글 제목</small><b class="serif-ko">먹빛</b><h3>Noto Serif KR</h3><p>ExtraLight · Light<br>제목에 사용합니다. 가는 굵기만 씁니다.</p></article>
        <article><small>로고 · 영문</small><b class="serif-en">Aa</b><h3>Cormorant Garamond</h3><p>Light · Medium<br>로고와 라벨의 영문에 사용합니다.</p></article>
        <article><small>본문</small><b class="sans">가나</b><h3>Pretendard</h3><p>Light · Regular<br>작은 크기에서 또렷해 설명과 메뉴를 맡습니다.</p></article>
        <article><small>제품 표기</small><b class="mono">No.04</b><h3>IBM Plex Mono</h3><p>Regular<br>번호, 용량, 가격. 고정폭이라 숫자가 세로로 정렬됩니다.</p></article>
      </div>
      ${table(['단계', '크기 (웹)', '행간', '쓰임'], [['Display', '30–80px', '1.3', '첫 화면, 이야기'], ['Title', '22–32px', '1.35', '구역 제목'], ['Body', '14px', '1.85', '설명문, 메뉴'], ['Data', '11–13px', '1.7', '번호, 용량, 가격']])}`)}

    ${block('label', 'Label system', '여백이 먼저 보이는 라벨', '앞면에는 순서, 향, 용량만 남겼습니다. 나머지 설명은 뒷면이 맡습니다.', `
      <div class="anatomy">
        <div class="label-art">${labelSVG('nong')}</div>
        <ol>
          ${[['머리', '워드마크 아래 번호와 음 한 줄. 순서를 먼저 알립니다.'],
             ['원의 개수', '01은 원 1개, 05는 원 5개. 글자를 읽지 않아도 순서를 알 수 있습니다.'],
             ['한자', '마지막 원 위에 그 제품의 농도 한 글자를 둡니다.'],
             ['품명과 재료', '영문 품명은 크게, 한글 품명과 재료 두 가지는 한 줄로.'], ['용량과 인장', '라벨에서 유일한 색.']]
            .map(([h, p], i) => `<li><span>${i + 1}</span><div><b>${h}</b><p>${p}</p></div></li>`).join('')}
        </ol>
      </div>
      <div class="label-row">${ids.map(labelSVG).join('')}</div>
      <h3 class="bk-sub">뒷면 라벨 <small>예시 표기</small></h3>
      <div class="bk-back">
        <div><b>04 濃 바디 오일</b><i>동백 오일 위에 송진과 마른 나무 향이 무겁게 남습니다.</i></div>
        <dl>
          <div><dt>사용법</dt><dd>물기가 남은 몸에 몇 방울 펴 발라 흡수시킵니다.</dd></div>
          <div><dt>주요 성분</dt><dd>동백씨 오일, 호호바씨 오일, 소나무 수지 추출물, 토코페롤</dd></div>
          <div><dt>주의</dt><dd>눈에 들어가면 물로 씻고, 이상이 있으면 사용을 멈춥니다. 직사광선을 피해 보관합니다.</dd></div>
          <div><dt>용량</dt><dd>100 mL · 재활용 유리</dd></div>
        </dl>
      </div>`, 'alt')}

    ${block('container', 'Product identity', '제품별 용기', '용기의 색이 농담을 따라 짙어져, 나란히 놓는 것만으로 체계가 보입니다.', `
      <div class="bk-bottles">
        ${[['cheong', '서리 유리 · 펌프', '내용물 잔량 확인'], ['dam', '알루미늄 튜브', '휴대하기 좋은 크기'], ['jung', '회색 서리 유리 · 펌프', '욕실에서 쓰는 대용량'],
           ['nong', '갈흑색 유리', '오일을 빛에서 보호'], ['cho', '먹색 종이 상자', '40개입, 무광 마감']]
          .map(([id, m, p]) => `<figure>${bottleSVG(id)}<figcaption><b>${LABELS[id].no} ${LABELS[id].hanja}</b>${m}<br>${p}</figcaption></figure>`).join('')}
      </div>
      <p class="rule-text">단위 mm, 디자인 시안 치수. 라벨: 질감 있는 비코팅지, 먹 1도 + 인주 별색.</p>
      <div class="bk-shots">${ids.map(id => `<figure>${img('p-' + id, LABELS[id].name)}</figure>`).join('')}</div>`)}

    ${block('package', 'Package design', '선물 포장 구성', '한지 포장, 면 끈, 띠지, 선물 상자, 쇼핑백, 안내 카드로 구성합니다.', `
      <figure class="bk-wide">${img('package', '묵 쇼핑백, 선물 상자, 한지 포장, 카드')}</figure>`)}

    ${block('apply', 'Brand experience', '명함, 태그, SNS 적용', '', `
      <div class="bk-stationery">
        <div class="card-front">${symbolSVG()}<b class="wordmark">MUK</b></div>
        <div class="card-back"><b>묵 서촌</b><span>서울 종로구, 골목 안쪽<br>화—일 11:00–19:00</span><span class="seal">墨</span></div>
        <div class="tag"><i></i><b>濃</b><span>04 · 바디 오일<br>천천히 갈아, 오래 남도록</span></div>
        <div class="tape">${Array.from({ length: 6 }, () => '<span>MUK — 천천히 갈아, 오래 남도록 — 墨</span>').join('')}</div>
      </div>
      <div class="bk-social">
        <div class="phone">
          <div class="ph-head"><span class="seal">墨</span><div><b>muk.seoul</b><p>묵 · 손과 몸과 공간의 케어<br>천천히 갈아, 오래 남도록.</p></div></div>
          <div class="ph-grid">
            ${['p-nong', 'ink', 'p-cheong'].map(n => `<span>${img(n, '')}</span>`).join('')}
            <span class="txt">淸<small>유자 · 편백</small></span><span>${img('lineup', '')}</span><span class="txt dk">焦<small>송연 · 침향</small></span>
            ${['stone', 'p-cho', 'space'].map(n => `<span>${img(n, '')}</span>`).join('')}
          </div>
        </div>
        <div>
          <h3>SNS 운영 원칙</h3>
          <p>정물, 글자 카드, 재료를 번갈아 배치해 화면이 빽빽해 보이지 않게 합니다. 글자 카드에는 한자 하나와 재료 두 단어만 씁니다.</p>
          <div class="voice">
            <div><h3>이렇게 씁니다</h3><p>"약 30분 탑니다."</p><p>"다 쓰면 다시 채워드립니다."</p></div>
            <div class="no"><h3>쓰지 않습니다</h3><p>"기적의 광채!"</p><p>"지금 안 사면 후회해요."</p></div>
          </div>
        </div>
      </div>`, 'alt')}

    ${block('marketing', 'Marketing', '4P와 런칭 계획', '광고 노출보다 매장과 협업 공간에서 직접 써보게 하는 데 예산을 둡니다.', `
      ${cols([['Product', '다섯 단품과 두 세트', '손 세트(淸+淡), 밤 세트(重+濃+焦). 번호가 곧 사용 순서입니다.'],
              ['Price', '단품 24,000–58,000원', '세트는 52,000원·116,000원. 상시 할인 대신 리필 가격으로 보상합니다.'],
              ['Place', '자사 웹 · 서촌 · 편집숍', '초기에는 대형 오픈마켓을 제외합니다.'],
              ['Promotion', '체험 중심', '먹 갈기, 농담 엽서, 협업 숙소 비치.']], 4)}
      <h3 class="bk-sub">런칭 캠페인 「다섯 번 갈다」</h3>
      ${cols([['1–2주 · 예고', '티저 게시물 5회', '제품 없이 하루 한 장. 한자 하나와 향 단어 두 개만 공개합니다.'],
              ['3–4주 · 공개', '서촌 팝업', '제품을 써보고 먹을 직접 갈아 고른 농도의 엽서를 받습니다.'],
              ['2–3개월 · 확산', '숙소 협업', '협업 숙소에 淸과 焦를 두고 카드의 QR로 제품 페이지에 연결합니다.']])}
      <h3 class="bk-sub">고객 여정</h3>
      ${table(['단계', '접점', '고객의 마음', '묵이 하는 일'], [['발견', '숙소·카페, 소셜', '이 병 뭐지?', '라벨 앞면만으로 이름과 향이 읽힘'], ['탐색', '웹, 매장', '내게 맞는 건?', '다섯 농담을 한 화면에서 비교'], ['구매', '장바구니, 계산대', '선물해도 될까', '한지 포장과 시향지'], ['사용', '욕실, 책상', '다음엔 뭘 써보지', '라벨의 원 개수와 사용 카드'], ['재방문', '리필대', '다시 채울 때다', '빈 병 리필 가격']])}
      <h3 class="bk-sub">목표 <small>6개월, 계획용 가정</small></h3>
      <div class="bk-kpi">${[['3%', '게시물 저장률'], ['1.8%', '웹 구매 전환율'], ['25%', '매장 방문 대비 구매'], ['22%', '90일 재구매율']].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>`)}

    <section class="bk-end">
      ${symbolSVG('bk-mini', ['#ECE8DF', '#C6C2B8', '#9A968D', '#66625B', '#34312D'])}
      <p class="bk-end-title">MUK Branding Project</p>
      <p>상업적 목적이 아닌 개인 프로젝트입니다. 브랜드, 제품, 인물, 수치는 모두 가상입니다.</p>
      <a class="link" href="#/">브랜드 사이트 보기</a>
    </section>`;
}

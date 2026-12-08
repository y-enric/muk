const PRODUCTS = [
  { id: 'cheong', hanja: '淸', ko: '청', roman: 'CHEONG', no: '01', tone: '#C6C2B8', cat: '손', moment: '아침',
    name: '핸드 워시', note: '유자 · 편백', line: '코코넛 유래 세정 성분을 쓴 액상 핸드 워시. 자주 씻는 손을 위한 첫 번째 제품입니다.',
    sizes: [['300 mL', 32000], ['500 mL', 46000]],
    scent: '처음에는 유자 껍질의 시트러스 향, 헹군 뒤에는 편백 향이 남습니다.',
    ingredients: '유자 껍질 추출물, 편백수, 코코넛 유래 세정 성분, 글리세린',
    use: '젖은 손에 한 번 덜어 손가락 사이까지 천천히 문지른 뒤 미온수로 헹굽니다.' },
  { id: 'dam', hanja: '淡', ko: '담', roman: 'DAM', no: '02', tone: '#9A968D', cat: '손', moment: '낮',
    name: '핸드 밤', note: '쌀겨 · 백단', line: '쌀겨 오일과 시어 버터를 담은 손 전용 보습 밤입니다.',
    sizes: [['50 mL', 24000], ['100 mL', 39000]],
    scent: '고소한 쌀겨 향과 백단의 나무 향. 향의 세기는 약한 편입니다.',
    ingredients: '쌀겨 오일, 시어 버터, 백단 추출물, 해바라기씨 왁스',
    use: '콩알만큼 덜어 손등부터 손톱 둘레까지 눌러 바릅니다.' },
  { id: 'jung', hanja: '重', ko: '중', roman: 'JUNG', no: '03', tone: '#66625B', cat: '몸', moment: '저녁',
    name: '바디 워시', note: '쑥 · 흙', line: '쑥 추출물과 숯 가루를 담은 저녁용 바디 워시입니다.',
    sizes: [['500 mL', 42000]],
    scent: '쑥의 쌉싸름한 풀 향과 흙 향이 납니다.',
    ingredients: '쑥 추출물, 숯 가루, 알로에 베라 잎즙, 코코넛 유래 세정 성분',
    use: '거품을 낸 뒤 어깨에서 발끝 방향으로 씻어냅니다.' },
  { id: 'nong', hanja: '濃', ko: '농', roman: 'NONG', no: '04', tone: '#34312D', cat: '몸', moment: '밤',
    name: '바디 오일', note: '동백 · 송진', line: '동백씨 오일과 호호바씨 오일을 섞은 바디 오일. 샤워 후에 바릅니다.',
    sizes: [['100 mL', 58000]],
    scent: '동백 오일 위에 송진과 마른 나무 향이 무겁게 남습니다.',
    ingredients: '동백씨 오일, 호호바씨 오일, 소나무 수지 추출물, 토코페롤',
    use: '물기가 남은 몸에 몇 방울 펴 발라 흡수시킵니다.' },
  { id: 'cho', hanja: '焦', ko: '초', roman: 'CHO', no: '05', tone: '#121110', cat: '공간', moment: '잠들기 전',
    name: '인센스', note: '송연 · 침향', line: '소나무 숯과 침향 분말로 만든 막대 향. 40개입, 한 개에 약 30분.',
    sizes: [['40\u00a0sticks', 28000]],
    scent: '나무를 태운 연기 향에 침향과 솔잎 향이 섞여 있습니다.',
    ingredients: '소나무 숯, 침향 분말, 느릅나무 껍질 가루, 식물성 향료',
    use: '받침에 세워 불을 붙인 뒤 불꽃은 끄고 연기만 남깁니다. 약 30분. 환기가 되는 곳에서 사용합니다.' }
];

const SETS = [
  { id: 'set-hand', set: true, hanja: '淸淡', cat: '세트', name: '손 세트', note: '핸드 워시 + 핸드 밤',
    line: '핸드 워시와 핸드 밤 구성. 따로 살 때보다 4,000원 저렴합니다.', parts: ['cheong', 'dam'],
    sizes: [['300\u00a0mL + 50\u00a0mL', 52000]] },
  { id: 'set-night', set: true, hanja: '重濃焦', cat: '세트', name: '밤 세트', note: '바디 워시 + 바디 오일 + 인센스',
    line: '바디 워시, 바디 오일, 인센스 구성. 따로 살 때보다 12,000원 저렴합니다.', parts: ['jung', 'nong', 'cho'],
    sizes: [['500\u00a0mL + 100\u00a0mL + 40\u00a0sticks', 116000]] }
];

const ALL = [...PRODUCTS, ...SETS];
const FREE_SHIP = 50000, SHIP_FEE = 3000;
const view = document.getElementById('view');
const byId = id => ALL.find(p => p.id === id);
const won = n => '₩' + n.toLocaleString('ko-KR');
const img = (name, alt, cls = '') => `<img class="${cls}" src="assets/${name}.jpg" alt="${alt}">`;
const pic = (p, alt = p.name) => img(p.set ? p.id : 'p-' + p.id, alt);

const card = p => `
  <article class="card reveal${p.set ? ' set' : ''}">
    <a href="#/product/${p.id}">
      <figure>${pic(p)}</figure>
      <p class="card-code"><span class="dot" style="--tone:${p.tone || '#8E2F1F'}"></span>${p.set ? 'GIFT SET' : `No.${p.no} ${p.roman}`}</p>
      <h3>${p.name} <em>${p.hanja}</em></h3>
      <p class="card-note">${p.note}</p>
      <p class="card-price"><span>${p.sizes[0][0]}</span><span>${won(p.sizes[0][1])}</span></p>
    </a>
    <button type="button" class="add" data-add="${p.id}" aria-label="${p.name} 장바구니에 담기">장바구니에 담기</button>
  </article>`;

const film = (name, label) => `<video src="assets/film/${name}.mp4" poster="assets/film/${name}.jpg" muted loop playsinline preload="auto" aria-label="${label}"></video>`;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 첫 화면 영상 */
const SLIDES = [
  { film: 'ink', en: 'INK', ko: '먹', sub: '브랜드 소개', title: '천천히 갈아,<br>오래 남도록.', links: [['#/shop', '제품 보기'], ['#/story', '묵의 이야기']] },
  { film: 'lineup', en: 'COLLECTION', ko: '오묵', sub: '손·몸·공간의 다섯 제품', title: '손·몸·공간을 위한<br>다섯 가지 제품.', links: [['#/shop', '전체 제품'], ['#/shop/세트', '선물 세트']] },
  { film: 'space', en: 'SEOCHON', ko: '매장', sub: '서촌 · 체험과 리필', title: '묵 서촌<br>화—일 11:00–19:00', links: [['#/store', '매장 안내'], ['#/help', '리필 안내']] },
  { film: 'smoke', en: 'INCENSE', ko: '인센스', sub: '焦 · 송연과 침향', title: '인센스 40개입,<br>한 개에 30분.', links: [['#/product/cho', '제품 보기'], ['#/shop/공간', '공간의 향']] }
];

const hero = () => `
  <section class="hero" id="hero" aria-label="묵 필름">
    <h1 class="sr">MUK 묵 — 손과 몸과 공간을 위한 케어</h1>
    ${SLIDES.map(s => `
      <div class="slide slide-${s.film}">
        ${film(s.film, s.sub)}
        <div class="slide-copy">
          <h2>${s.title}</h2>
          <p>${s.links.map(([href, text]) => `<a class="link" href="${href}">${text}</a>`).join('')}</p>
        </div>
      </div>`).join('')}
    <button type="button" class="hero-pause" id="heroPause">정지</button>
    <div class="hero-index">
      ${SLIDES.map((s, i) => `<button type="button" data-slide="${i}"><b>${s.en}</b><span>${s.ko}</span><small>${s.sub}</small><i></i></button>`).join('')}
    </div>
  </section>`;

let slide = 0, paused = false;
function showSlide(i) {
  const box = document.getElementById('hero');
  if (!box) return;
  slide = (i + SLIDES.length) % SLIDES.length;
  box.querySelectorAll('.slide').forEach((el, k) => {
    const v = el.querySelector('video');
    el.classList.toggle('on', k === slide);
    el.inert = k !== slide;
    if (k !== slide) setTimeout(() => { if (k !== slide) v.pause(); }, 1100);   // 겹쳐 넘어가는 동안은 계속 재생
    else { v.currentTime = 0; if (!paused) v.play().catch(() => {}); }
  });
  box.querySelectorAll('[data-slide]').forEach((b, k) => {
    b.setAttribute('aria-current', k === slide);
    b.classList.remove('run');
    if (k === slide) { void b.offsetWidth; b.classList.add('run'); }
  });
}
function setPaused(value) {
  paused = value;
  const box = document.getElementById('hero');
  if (!box) return;
  box.classList.toggle('paused', paused);
  const v = box.querySelector('.slide.on video');
  if (paused) v.pause(); else v.play().catch(() => {});
  document.getElementById('heroPause').textContent = paused ? '재생' : '정지';
}

const CATS = [['손', '핸드 워시 · 밤', 'p-dam'], ['몸', '바디 워시 · 오일', 'p-jung'], ['공간', '인센스', 'p-cho'], ['세트', '세트와 포장', 'package']];

const momentPanel = p => `
  <figure>${pic(p)}</figure>
  <div>
    <p class="eyebrow">${p.moment}의 농담 · No. ${p.no}</p>
    <h3><span>${p.hanja}</span>${p.name}</h3>
    <p>${p.line}<br>${p.scent}</p>
    <p class="price">${p.sizes[0][0]} · ${won(p.sizes[0][1])}</p>
    <a class="link" href="#/product/${p.id}">자세히 보기</a>
  </div>`;

const pageHead = (title, lead) => `<section class="page-head"><h1>${title}</h1><p>${lead}</p></section>`;
const faq = list => list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

const totals = () => {
  const sum = items.reduce((n, it) => n + byId(it.id).sizes[it.size][1] * it.qty, 0);
  const ship = !sum || sum >= FREE_SHIP ? 0 : SHIP_FEE;
  return { sum, ship, total: sum + ship };
};

const pages = {
  home: () => `
    ${hero()}

    <section class="shelf">
      <div class="shelf-head">
        <h2>오묵 컬렉션</h2>
        <p>01부터 05까지, 아침에서 밤 순서입니다.</p>
        <div class="arrows"><button type="button" data-scroll="-1" aria-label="이전 제품">←</button><button type="button" data-scroll="1" aria-label="다음 제품">→</button></div>
      </div>
      <div class="rail" id="rail">${ALL.map(card).join('')}</div>
    </section>

    <section class="manifesto reveal">
      <p>동양화는 먹의 농도를 淸·淡·重·濃·焦 다섯 단계로 나눕니다.<br>묵은 이 다섯 단계를 아침부터 밤까지 쓰는 제품 번호로 삼았습니다.</p>
    </section>

    <section class="tones" aria-label="다섯 가지 농담">
      ${PRODUCTS.map((p, i) => `
        <a class="tone${i === 0 ? ' on' : ''}" href="#/product/${p.id}" style="--tone:${p.tone}">
          ${pic(p)}
          <span class="tone-hanja">${p.hanja}</span>
          <span class="tone-info"><b>${p.no} ${p.ko} — ${p.name}</b><i>${p.line}</i></span>
        </a>`).join('')}
    </section>

    <section class="ritual">
      <figure class="reveal">${img('stone', '벼루와 먹')}</figure>
      <div class="ritual-text">
        <h2 class="reveal">쓰는 순서</h2>
        <p class="ritual-cta reveal"><a class="link" href="#/blend">나의 농담 직접 갈아보기</a></p>
        <ol>
          <li class="reveal"><span>씻기</span><p>손은 01 핸드 워시, 몸은 03 바디 워시. 거품을 낸 뒤 미온수로 헹굽니다.</p></li>
          <li class="reveal"><span>바르기</span><p>손은 02 핸드 밤, 몸은 04 바디 오일. 물기가 조금 남아 있을 때 바릅니다.</p></li>
          <li class="reveal"><span>태우기</span><p>잠들기 전 05 인센스 한 개. 약 30분 타며, 환기가 되는 곳에서 사용합니다.</p></li>
        </ol>
      </div>
    </section>

    <section class="finder">
      <h2 class="reveal">지금은 어떤 시간인가요?</h2>
      <div class="filters" role="group" aria-label="시간 고르기">
        ${PRODUCTS.map((p, i) => `<button type="button" data-moment="${p.id}" aria-pressed="${i === 0}">${p.moment}</button>`).join('')}
      </div>
      <div class="moment" id="moment" aria-live="polite">${momentPanel(PRODUCTS[0])}</div>
    </section>

    <section class="cats">
      <h2 class="reveal">분류로 찾기</h2>
      <div class="cat-row">
        ${CATS.map(([cat, lead, pict]) => `<a class="reveal" href="#/shop/${cat}"><figure>${img(pict, '')}</figure><p><span>${lead}</span>${cat === '세트' ? '선물' : cat}</p></a>`).join('')}
      </div>
    </section>

    <section class="split">
      <div class="reveal">
        <h2>묵 서촌</h2>
        <p>세면대에서 핸드 워시와 핸드 밤을 직접 써 보고 고를 수 있습니다. 다 쓴 유리병은 리필해 드립니다.</p>
        <a class="link" href="#/store">매장과 리필 안내</a>
      </div>
      <figure class="reveal">${img('refill', '묵의 리필 카운터')}</figure>
    </section>`,

  shop: (cat = '전체') => {
    const cats = ['전체', '손', '몸', '공간', '세트'];
    const on = cats.includes(cat) ? cat : '전체';
    return `
    <section class="page-head">
      <h1>${on === '전체' ? '전체 제품' : on === '세트' ? '선물' : on}</h1>
      <p>번호 순서가 하루에 쓰는 순서입니다.</p>
      <div class="filters" role="group" aria-label="분류">
        ${cats.map(c => `<button type="button" data-filter="${c}" aria-pressed="${c === on}">${c === '세트' ? '선물' : c}</button>`).join('')}
      </div>
    </section>
    <section class="grid" id="grid">${ALL.filter(p => on === '전체' || p.cat === on).map(card).join('')}</section>`;
  },

  product: id => {
    const p = byId(id);
    if (!p) return pages.shop();
    const i = PRODUCTS.indexOf(p);
    const others = p.set ? p.parts.map(byId) : [1, 2, 3].map(k => PRODUCTS[(i + k) % PRODUCTS.length]);
    return `
    <section class="pdp">
      <figure class="pdp-img">${p.id === 'cho' ? film('smoke', '연기가 피어오르는 인센스') : pic(p)}</figure>
      <div class="pdp-info">
        <p class="eyebrow">${p.set ? 'GIFT SET' : `No. ${p.no} · ${p.roman}`}</p>
        <h1><span class="pdp-hanja">${p.hanja}</span>${p.name}</h1>
        <p class="lead">${p.line}</p>
        ${p.set ? '' : `<div class="scale" aria-label="농담: ${p.ko}">
          ${PRODUCTS.map(q => `<a href="#/product/${q.id}" style="--tone:${q.tone}" class="${q === p ? 'on' : ''}" aria-label="${q.name}">${q.ko}</a>`).join('')}
        </div>`}
        <form id="buy" data-id="${p.id}">
          <fieldset><legend>${p.set ? '구성' : '용량'}</legend>
            ${p.sizes.map(([s, price], k) => `<label><input type="radio" name="size" value="${k}" ${k === 0 ? 'checked' : ''}><span>${s} · ${won(price)}</span></label>`).join('')}
          </fieldset>
          <button class="btn solid" type="submit">장바구니에 담기</button>
          <p class="ship-note">${won(FREE_SHIP)} 이상 무료 배송 · 한지 포장 무료</p>
        </form>
        ${p.set
          ? `<details open><summary>담긴 것</summary><p>${p.parts.map(k => `${byId(k).no} ${byId(k).name} — ${byId(k).note}`).join('<br>')}</p></details>
             <details><summary>포장</summary><p>한지 속지를 댄 상자에 담아 면 끈으로 묶고, 사용 순서 카드를 넣습니다.</p></details>`
          : `<details open><summary>향</summary><p>${p.scent}</p></details>
             <details><summary>주요 성분</summary><p>${p.ingredients}</p></details>
             <details><summary>사용법</summary><p>${p.use}</p></details>`}
      </div>
    </section>
    <section class="page-head small"><h2>${p.set ? '세트 구성' : '함께 쓰는 제품'}</h2></section>
    <section class="grid three">${others.map(card).join('')}</section>`;
  },

  story: () => `
    <section class="story-head">
      <h1>먹의 농도<br>다섯 단계로 만든<br>케어 브랜드</h1>
      <p>묵(MUK)은 손·몸·공간에 쓰는 다섯 제품을 만듭니다. 동양화에서 먹의 농도를 나누는 청·담·중·농·초를 제품 이름과 번호로 가져왔습니다. 번호가 커질수록 용기 색이 짙어지고, 쓰는 시간은 아침에서 밤으로 넘어갑니다.</p>
    </section>
    <section class="wide reveal">${img('botanics', '한지 위의 솔가지, 쑥, 유자, 편백, 송연')}
      <div class="caption"><span>재료 — 솔, 쑥, 유자, 편백, 송연</span></div>
    </section>
    <section class="principles">
      <article class="reveal"><span>一</span><h3>제품은 다섯 가지</h3><p>한 단계에 제품 하나만 둡니다. 용량이 다른 제품은 핸드 워시와 핸드 밤뿐입니다.</p></article>
      <article class="reveal"><span>二</span><h3>유리병 리필</h3><p>핸드 워시, 바디 워시, 바디 오일은 매장에서 다시 채울 수 있고 새 제품보다 20% 이상 저렴합니다.</p></article>
      <article class="reveal"><span>三</span><h3>표기 원칙</h3><p>효능을 내세우지 않고 주요 성분, 용량, 사용법을 적습니다.</p></article>
    </section>
    <section class="split dark">
      <figure class="reveal">${img('space', '묵 서촌 매장 내부')}</figure>
      <div class="reveal">
        <h2>묵 서촌</h2>
        <p>서울 서촌에 있는 매장입니다. 다섯 제품을 모두 써 볼 수 있고, 유리병 리필과 선물 포장을 해 드립니다. 화—일 11:00–19:00.</p>
        <a class="link" href="#/store">매장 안내</a>
      </div>
    </section>`,

  store: () => `
    ${pageHead('묵 서촌', '제품 체험, 유리병 리필, 선물 포장을 할 수 있는 매장입니다.')}
    <section class="split">
      <div class="reveal">
        <dl class="info">
          <div><dt>주소</dt><dd>서울 종로구, 골목 안쪽 (가상)</dd></div>
          <div><dt>시간</dt><dd>화—일 11:00–19:00<br>월요일 휴무</dd></div>
          <div><dt>할 수 있는 것</dt><dd>손 씻어보기, 먹 갈기, 리필, 선물 포장</dd></div>
        </dl>
      </div>
      <figure class="reveal">${img('space', '검은 돌 세면대가 있는 묵 매장 내부')}</figure>
    </section>
    <section class="split dark">
      <figure class="reveal">${img('refill', '묵의 리필 카운터')}</figure>
      <div class="reveal">
        <h2>다시 채우기</h2>
        <p>다 쓴 유리병을 가져오시면 씻어 말린 뒤 다시 채워드립니다.</p>
        <dl class="info">
          <div><dt>핸드 워시 300 mL</dt><dd>₩24,000</dd></div>
          <div><dt>바디 워시 500 mL</dt><dd>₩32,000</dd></div>
          <div><dt>바디 오일 100 mL</dt><dd>₩45,000</dd></div>
        </dl>
      </div>
    </section>`,

  help: () => `
    ${pageHead('안내', '배송, 교환, 리필에 대해.')}
    <section class="narrow">
      <h2>배송</h2>
      ${faq([['얼마나 걸리나요?', '결제 확인 후 영업일 기준 2–3일 안에 출고합니다.'], ['배송비는 얼마인가요?', `${won(SHIP_FEE)}이며, ${won(FREE_SHIP)} 이상 주문하면 무료입니다.`], ['선물 포장이 되나요?', '모든 주문을 한지로 싸 드립니다. 추가 비용은 없습니다.']])}
      <h2>교환 · 환불</h2>
      ${faq([['언제까지 가능한가요?', '받으신 날부터 7일 안에, 개봉하지 않은 제품에 한해 가능합니다.'], ['깨져서 도착했어요.', '사진과 함께 알려주시면 새 제품을 보내드립니다.']])}
      <h2>사용</h2>
      ${faq([['리필은 어디서 하나요?', '묵 서촌에서 할 수 있습니다.'], ['인센스는 어디에 두나요?', '내열 받침 위, 환기가 되는 곳에 두고 자리를 비울 때는 끕니다.']])}
    </section>`,

  order: () => {
    if (!items.length) return `${pageHead('주문', '장바구니가 비어 있습니다.')}<section class="narrow"><a class="link" href="#/shop">제품 보러 가기</a></section>`;
    const t = totals();
    return `
    ${pageHead('주문', '데모 화면입니다. 입력한 내용은 저장되거나 전송되지 않으며, 비워두어도 진행됩니다.')}
    <section class="checkout">
      <form id="orderForm" autocomplete="off">
        <h2>받는 분</h2>
        <label>이름<input type="text" placeholder="예: 홍길동"></label>
        <label>연락처<input type="text" placeholder="예: 010-0000-0000"></label>
        <label>주소<input type="text" placeholder="예: 서울 종로구"></label>
        <label>함께 보낼 말<textarea rows="3" placeholder="카드에 적어 드립니다"></textarea></label>
        <button class="btn solid" type="submit">${won(t.total)} 주문하기 (데모)</button>
      </form>
      <aside aria-label="주문 요약">
        <h2>담은 것</h2>
        <ul>${items.map(it => { const p = byId(it.id), [size, price] = p.sizes[it.size];
          return `<li>${pic(p, '')}<div><b>${p.name}</b><span>${size} × ${it.qty}</span></div><strong>${won(price * it.qty)}</strong></li>`; }).join('')}</ul>
        <dl class="info">
          <div><dt>상품</dt><dd>${won(t.sum)}</dd></div>
          <div><dt>배송</dt><dd>${t.ship ? won(t.ship) : '무료'}</dd></div>
          <div><dt>합계</dt><dd><b>${won(t.total)}</b></dd></div>
        </dl>
      </aside>
    </section>`;
  },

  done: () => `
    <section class="done">
      <span class="seal">墨</span>
      <h1>주문이 접수되었습니다.</h1>
      <p>데모 주문이 끝났습니다. 실제 결제와 배송은 이루어지지 않습니다.</p>
      <a class="link" href="#/">처음으로</a>
    </section>`,

  blend: () => blendPage(),

  brand: () => brandPage()
};

const titles = { home: '천천히 갈아, 오래 남도록', shop: '제품', story: '이야기', store: '매장과 리필', help: '안내', order: '주문', done: '주문 완료', blend: '향 조합', brand: '브랜드 북' };

function render() {
  const [route = '', id] = location.hash.replace(/^#\//, '').split('/').map(part => { try { return decodeURIComponent(part); } catch { return part; } });
  const name = Object.hasOwn(pages, route) ? route : 'home';
  view.innerHTML = pages[name](id);
  view.className = 'page-' + name;
  document.title = `MUK 묵 — ${name === 'product' ? byId(id)?.name || '제품' : titles[name]}`;
  const here = name === 'product' ? 'shop' : name === 'shop' && ['손', '몸', '공간', '세트'].includes(id) ? 'shop/' + id : name;
  document.querySelectorAll('[data-nav]').forEach(a => a.toggleAttribute('aria-current', a.dataset.nav === here));
  closeBag();
  window.scrollTo(0, 0);
  showCurrentMenu();
  view.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  if (name === 'blend') initBlend();
  if (name === 'home') { paused = calm(); showSlide(0); setPaused(paused); }
  if (!calm()) view.querySelectorAll('.pdp video, .film-wide video').forEach(v => v.play().catch(() => {}));
}

/* 휴대폰 메뉴: 현재 메뉴가 보이게 옮기고, 뒤에 더 있으면 끝을 흐리게 */
const menu = document.querySelector('.top nav');
const menuMore = () => menu.classList.toggle('more', menu.scrollLeft + menu.clientWidth < menu.scrollWidth - 2);
function showCurrentMenu() {
  const current = menu.querySelector('[aria-current]');
  if (current) menu.scrollLeft = current.offsetLeft - menu.offsetLeft - (menu.clientWidth - current.offsetWidth) / 2;
  menuMore();
}
menu.addEventListener('scroll', menuMore, { passive: true });
addEventListener('resize', menuMore);
document.fonts?.ready.then(showCurrentMenu);

const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
}), { threshold: 0.12 });

/* 장바구니 */
const bag = document.getElementById('bag');
const scrim = document.getElementById('scrim');
let items = [];
try {
  items = JSON.parse(localStorage.getItem('muk-bag') || '[]')
    .filter(it => byId(it.id)?.sizes[it.size] && it.qty > 0);
} catch { items = []; }

function drawBag() {
  try { localStorage.setItem('muk-bag', JSON.stringify(items)); } catch { /* 저장 불가 환경 */ }
  const t = totals();
  document.getElementById('bagCount').textContent = items.reduce((n, it) => n + it.qty, 0);
  document.getElementById('bagTotal').textContent = won(t.total);
  document.getElementById('bagShip').textContent = !items.length ? ''
    : t.ship ? `배송비 ${won(t.ship)} 포함 · ${won(FREE_SHIP - t.sum)} 더 담으면 무료` : '무료 배송';
  document.getElementById('checkout').disabled = !items.length;
  document.getElementById('bagList').innerHTML = items.length ? items.map((it, i) => {
    const p = byId(it.id), [size, price] = p.sizes[it.size];
    return `<li>${pic(p, '')}
      <div><b>${p.name} ${p.hanja}</b><span>${size} · ${won(price)}</span>
        <div class="qty">
          <button type="button" data-q="-1" data-i="${i}" aria-label="수량 줄이기">−</button>
          <span>${it.qty}</span>
          <button type="button" data-q="1" data-i="${i}" aria-label="수량 늘리기">+</button>
          <button type="button" class="rm" data-rm="${i}">삭제</button>
        </div>
      </div></li>`;
  }).join('') : '<li class="empty">아직 담은 것이 없습니다.</li>';
}

function openBag() {
  bag.classList.add('open'); bag.inert = false; bag.setAttribute('aria-hidden', 'false'); scrim.hidden = false;
  document.getElementById('bagClose').focus();
}
function closeBag() {
  bag.classList.remove('open'); bag.inert = true; bag.setAttribute('aria-hidden', 'true'); scrim.hidden = true;
}

let toastTimer;
function toast(text) {
  const el = document.getElementById('toast');
  el.textContent = text; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

document.getElementById('bagOpen').addEventListener('click', openBag);
document.getElementById('bagClose').addEventListener('click', closeBag);
scrim.addEventListener('click', closeBag);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBag(); });

document.getElementById('bagList').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.rm !== undefined) items.splice(+b.dataset.rm, 1);
  else {
    const it = items[+b.dataset.i];
    it.qty += +b.dataset.q;
    if (it.qty < 1) items.splice(+b.dataset.i, 1);
  }
  drawBag();
  if (location.hash === '#/order') { view.innerHTML = pages.order(); }
});

document.getElementById('checkout').addEventListener('click', () => {
  if (location.hash === '#/order') closeBag(); else location.hash = '#/order';
});

function addToBag(id, size) {
  const found = items.find(it => it.id === id && it.size === size);
  if (found) found.qty++; else items.push({ id, size, qty: 1 });
  drawBag();
  openBag();
}

view.addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  if (form.id === 'orderForm') {
    items = [];
    drawBag();
    location.hash = '#/done';
    return;
  }
  addToBag(form.dataset.id, +new FormData(form).get('size'));
});

view.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) addToBag(add.dataset.add, 0);

  const dot = e.target.closest('[data-slide]');
  if (dot) showSlide(+dot.dataset.slide);
  if (e.target.closest('#heroPause')) setPaused(!paused);

  const arrow = e.target.closest('[data-scroll]');
  if (arrow) {
    const rail = document.getElementById('rail');
    rail.scrollBy({ left: +arrow.dataset.scroll * rail.clientWidth * .8, behavior: calm() ? 'auto' : 'smooth' });
  }

  const j = e.target.closest('[data-jump]');
  if (j) document.getElementById(j.dataset.jump).scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });

  const f = e.target.closest('[data-filter]');
  if (f) {
    view.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === f));
    const list = ALL.filter(p => f.dataset.filter === '전체' || p.cat === f.dataset.filter);
    const grid = document.getElementById('grid');
    grid.innerHTML = list.map(card).join('');
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }

  const m = e.target.closest('[data-moment]');
  if (m) {
    view.querySelectorAll('[data-moment]').forEach(b => b.setAttribute('aria-pressed', b === m));
    document.getElementById('moment').innerHTML = momentPanel(byId(m.dataset.moment));
  }

  const c = e.target.closest('[data-copy]');
  if (c) {
    const hex = c.dataset.copy;
    (navigator.clipboard?.writeText(hex) ?? Promise.reject())
      .then(() => toast(hex + ' 복사됨'), () => toast(hex));
  }
});

/* 농담 패널: 마우스와 키보드로 펼침 */
function expandTone(e) {
  const t = e.target.closest('.tone');
  if (t) t.parentElement.querySelectorAll('.tone').forEach(x => x.classList.toggle('on', x === t));
}
/* 터치 기기(아이패드 가로 등): 접힌 패널은 첫 터치에 펼치고, 한 번 더 누르면 이동 */
let tap = { type: 'mouse', open: true };
view.addEventListener('pointerdown', e => {
  const t = e.target.closest('.tone');
  if (t) tap = { type: e.pointerType, open: t.classList.contains('on') };
}, true);
view.addEventListener('click', e => {
  if (e.target.closest('.tone') && tap.type !== 'mouse' && !tap.open && innerWidth > 860) e.preventDefault();
});
view.addEventListener('mouseover', expandTone);
view.addEventListener('focusin', expandTone);
view.addEventListener('animationend', e => { if (e.target.closest('.hero-index')) showSlide(slide + 1); });

const header = document.getElementById('top');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 40), { passive: true });
addEventListener('hashchange', render);
drawBag();
render();

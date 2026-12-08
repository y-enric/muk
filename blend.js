/* 향 조합 체험: 재료를 고르면 먹이 번지고, 벼루에 갈면 나의 농담이 나옵니다. */
const NOTES = [
  { id: 'yuzu', ko: '유자', of: 'cheong', layer: 0, color: '150,128,72', feel: '갓 벗긴 껍질의 밝은 신맛',
    smell: '유자 껍질을 벗길 때 나는 새콤한 시트러스 향',
    effect: '손에 남은 음식 냄새를 덮고 산뜻하게 마무리합니다.' },
  { id: 'hinoki', ko: '편백', of: 'cheong', layer: 1, color: '112,120,100', feel: '물에 젖은 나무의 서늘함',
    smell: '물에 젖은 편백 나무의 서늘한 향',
    effect: '헹군 뒤에도 남아 개운한 느낌을 줍니다.' },
  { id: 'rice', ko: '쌀겨', of: 'dam', layer: 1, color: '150,132,108', feel: '고소하고 포근한 곡물',
    smell: '볶은 곡물처럼 고소하고 부드러운 향',
    effect: '쌀겨 오일이 씻고 난 손의 건조함을 덜어 줍니다.' },
  { id: 'sandal', ko: '백단', of: 'dam', layer: 2, color: '132,98,70', feel: '마른 나무의 부드러운 단내',
    smell: '마른 나무에서 나는 부드러운 단 향',
    effect: '바른 뒤 손에 약하게, 오래 남습니다.' },
  { id: 'mugwort', ko: '쑥', of: 'jung', layer: 0, color: '82,94,66', feel: '비 온 뒤의 쌉싸름한 풀',
    smell: '쑥을 찧을 때의 쌉싸름한 풀 향',
    effect: '쑥 추출물을 담아 샤워 뒤 몸이 산뜻합니다.' },
  { id: 'earth', ko: '흙', of: 'jung', layer: 2, color: '104,80,60', feel: '따뜻하게 데워진 흙',
    smell: '비가 그친 뒤 마당에서 나는 흙냄새',
    effect: '풀 향이 가볍게 날아가지 않도록 아래를 받쳐 줍니다.' },
  { id: 'camellia', ko: '동백', of: 'nong', layer: 1, color: '118,64,52', feel: '매끄럽고 도톰한 꽃기름',
    smell: '향은 옅고, 도톰한 꽃기름의 질감',
    effect: '동백씨 오일이 물기 남은 피부에 보습막을 만듭니다.' },
  { id: 'resin', ko: '송진', of: 'nong', layer: 2, color: '104,70,36', feel: '끈끈하게 남는 솔의 진',
    smell: '솔가지를 꺾었을 때의 끈적한 나무 향',
    effect: '오일의 향이 피부에 오래 머물게 합니다.' },
  { id: 'soot', ko: '송연', of: 'cho', layer: 2, color: '30,28,28', feel: '솔을 태운 가마의 연기',
    smell: '소나무를 태운 가마 곁의 연기 향',
    effect: '태우면 방 안의 음식 냄새 위로 마른 연기 향이 남습니다.' },
  { id: 'agar', ko: '침향', of: 'cho', layer: 2, color: '62,46,40', feel: '깊고 마른, 오래된 나무',
    smell: '오래된 목가구 같은 깊고 마른 향',
    effect: '연기의 매운 끝을 눌러 향을 차분하게 만듭니다.' }
];
const LAYERS = ['첫 향', '가운데 향', '남는 향'];
const STRENGTHS = ['아주 옅게', '옅게', '고르게', '짙게', '아주 짙게'];
const SLOTS = [[[.5, .5]], [[.39, .43], [.62, .59]], [[.36, .38], [.65, .45], [.47, .66]]];
const TURNS = 3;

const blendPage = () => `
  <section class="page-head blend-head">
    <h1>나의 농담 갈기</h1>
    <p>재료를 세 가지까지 고르고, 진하기를 정한 뒤, 종이 위에서 천천히 갈아 보세요.</p>
  </section>
  <section class="blend">
    <div class="paper-col">
      <div class="paper">
        <canvas id="inkCanvas" width="900" height="900" aria-hidden="true"></canvas>
        <p class="paper-empty" id="paperEmpty">재료를 고르면<br>먹이 번집니다.</p>
        <svg class="grind-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86"/><circle class="done-ring" id="ring" cx="100" cy="100" r="86" pathLength="100"/></svg>
        <div class="grind-zone" id="grindZone"></div>
        <span class="stick" id="stick" aria-hidden="true">墨</span>
        <p class="grind-guide" id="grindGuide">원을 그리듯 끌어 갈아 주세요</p>
      </div>
      <dl class="layers" id="layers"></dl>
    </div>
    <div class="steps">
      <section>
        <h2><span>01</span> 재료 고르기 <small id="pickCount">0 / 3</small></h2>
        <div class="notes">
          ${NOTES.map(n => `<button type="button" data-note="${n.id}" aria-pressed="false"><i style="--c:rgb(${n.color})"></i>${n.ko}</button>`).join('')}
        </div>
        <div class="note-card" id="noteCard" aria-live="polite"></div>
      </section>
      <section>
        <h2><span>02</span> 진하기 <small id="strengthName">${STRENGTHS[2]}</small></h2>
        <input type="range" id="strength" min="1" max="5" step="1" value="3" aria-label="진하기" aria-valuetext="${STRENGTHS[2]}">
        <p class="range-ends"><span>물을 더</span><span>먹을 더</span></p>
      </section>
      <section>
        <h2><span>03</span> 갈기 <small id="grindPct">0%</small></h2>
        <div class="grind">
          <p id="grindHint">재료를 먼저 골라 주세요.</p>
          <button type="button" class="btn" id="grindAuto" disabled>버튼으로 갈기</button>
        </div>
      </section>
    </div>
  </section>
  <section class="result" id="result" aria-live="polite" hidden></section>`;

/* 먹 번짐: 가장자리를 거칠게 흩뜨린 얇은 층을 여러 번 겹칩니다. */
function seeded(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function roughen(points, depth, amount, rand) {
  for (let d = 0; d < depth; d++) {
    const next = [];
    points.forEach(([x, y], i) => {
      const [x2, y2] = points[(i + 1) % points.length];
      const len = Math.hypot(x2 - x, y2 - y), a = rand() * Math.PI * 2, k = (rand() - .35) * len * amount;
      next.push([x, y], [(x + x2) / 2 + Math.cos(a) * k, (y + y2) / 2 + Math.sin(a) * k]);
    });
    points = next;
  }
  return points;
}
const blots = {};
function blotLayers(id) {
  if (blots[id]) return blots[id];
  const rand = seeded(NOTES.findIndex(n => n.id === id) * 97 + 11);
  const base = roughen(Array.from({ length: 11 }, (_, i) => {
    const a = i / 11 * Math.PI * 2, r = .85 + rand() * .3;
    return [Math.cos(a) * r, Math.sin(a) * r];
  }), 2, .6, rand);
  return blots[id] = Array.from({ length: 30 }, () => roughen(base, 4, .75, rand));
}
function drawLayer(g, note, [sx, sy], i, strength, grow) {
  const size = g.canvas.width, r = size * (.2 + strength * .012) * grow * (.62 + .38 * (i / 30));
  g.beginPath();
  blotLayers(note.id)[i].forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](sx * size + x * r, sy * size + y * r));
  g.fillStyle = `rgba(${note.color},${.018 + strength * .013})`;
  g.fill();
}

/* 갈기: 번짐을 소용돌이로 비틀면서 고른 색이 한 덩이 먹으로 섞입니다. */
function makeMixer(source, colors, strength) {
  const N = 360, off = document.createElement('canvas');
  off.width = off.height = N;
  const og = off.getContext('2d', { willReadFrequently: true });
  og.drawImage(source, 0, 0, N, N);
  const from = og.getImageData(0, 0, N, N).data, out = og.createImageData(N, N), to = out.data;
  const radius = new Float32Array(N * N), theta = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    radius[y * N + x] = Math.hypot(x - N / 2, y - N / 2) / N;
    theta[y * N + x] = Math.atan2(y - N / 2, x - N / 2);
  }
  const rgb = colors.map(c => c.split(',').map(Number));
  const mean = [0, 1, 2].map(k => rgb.reduce((n, c) => n + c[k], 0) / rgb.length * .62);
  const TAU = Math.PI * 2, body = .62 + strength * .07;
  const wave = Float32Array.from({ length: 4096 }, (_, i) => Math.sin(i / 4096 * TAU));   // 사인 표
  const sin = a => wave[(a * 4096 / TAU) & 4095];
  return (g, p, turned) => {
    const m = p * p * (3 - 2 * p);
    for (let i = 0; i < N * N; i++) {
      const r = radius[i], t = theta[i];
      const a = t - turned * .35 - m * 9 * Math.max(0, 1 - r / .5);
      let x = (N / 2 + sin(a + TAU / 4) * r * N) | 0, y = (N / 2 + sin(a) * r * N) | 0;
      x = x < 0 ? 0 : x >= N ? N - 1 : x; y = y < 0 ? 0 : y >= N ? N - 1 : y;
      const s = (y * N + x) * 4, sa = from[s + 3] / 255;
      // 모여드는 먹 웅덩이: 가장자리는 조금 일렁이고, 안에는 색 줄기가 남습니다.
      const edge = .34 + .018 * sin(a * 5) + .012 * sin(a * 11 + r * 30);
      const pa = Math.max(0, Math.min(1, (edge - r) / .07)) * body;
      const w = ((a / TAU + r * 2.6) % 1 + 1) % 1 * rgb.length, k = w | 0, f = w - k;
      const c1 = rgb[k % rgb.length], c2 = rgb[(k + 1) % rgb.length], streak = .75 - .45 * m;
      const alpha = sa * (1 - m) + pa * m, i4 = i * 4;
      for (let c = 0; c < 3; c++) {
        const line = c1[c] + (c2[c] - c1[c]) * f * f * (3 - 2 * f);
        const pool = (mean[c] + (line - mean[c]) * streak) * (1 - .3 * m);   // 갈수록 먹빛이 짙어짐
        to[i4 + c] = alpha ? (from[s + c] * sa * (1 - m) + pool * pa * m) / alpha : 0;
      }
      to[i4 + 3] = alpha * 255;
    }
    og.putImageData(out, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, g.canvas.width, g.canvas.height);
    g.drawImage(off, 0, 0, g.canvas.width, g.canvas.height);
  };
}

/* 결과까지 천천히 내려갑니다. 사용자가 직접 스크롤하면 바로 멈춥니다. */
function glideTo(el) {
  const goal = () => Math.min(el.getBoundingClientRect().top + scrollY - document.getElementById('top').offsetHeight,
    document.documentElement.scrollHeight - innerHeight);
  if (calm() || document.hidden) return scrollTo({ top: goal(), behavior: 'instant' });
  const from = scrollY, start = performance.now(), stops = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  let stopped = false;
  const stop = () => { stopped = true; };
  stops.forEach(type => addEventListener(type, stop, { once: true, passive: true }));
  const step = now => {
    const t = Math.min(1, Math.max(0, (now - start) / 1400));
    const k = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    if (!stopped && el.isConnected) scrollTo({ top: from + (goal() - from) * k, behavior: 'instant' });
    if (!stopped && el.isConnected && t < 1) requestAnimationFrame(step);
    else stops.forEach(type => removeEventListener(type, stop));
  };
  requestAnimationFrame(step);
}

function initBlend() {
  const canvas = document.getElementById('inkCanvas');
  if (!canvas) return;
  const g = canvas.getContext('2d');
  const $ = id => document.getElementById(id);
  const paper = canvas.parentElement;
  const picked = [];
  let strength = 3, turned = 0, finished = false, timer = 0, auto = 0, mixer = null, drawn = 0;
  const note = id => NOTES.find(n => n.id === id);

  function paint(animateId, focusId) {
    clearInterval(timer);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.globalCompositeOperation = 'multiply';
    const slots = SLOTS[picked.length - 1];
    picked.forEach((id, k) => {
      g.globalAlpha = focusId && id !== focusId ? .18 : 1;
      if (id !== animateId || calm()) for (let i = 0; i < 30; i++) drawLayer(g, note(id), slots[k], i, strength, 1);
      g.globalAlpha = 1;
    });
    if (animateId && !calm() && picked.includes(animateId)) {
      const slot = slots[picked.indexOf(animateId)];
      let i = 0;
      timer = setInterval(() => {
        if (i >= 30 || !canvas.isConnected) return clearInterval(timer);
        drawLayer(g, note(animateId), slot, i, strength, .45 + .55 * Math.min(1, (i + 1) / 18));
        i++;
      }, 32);
    }
    $('paperEmpty').hidden = picked.length > 0;
  }

  /* 번짐 아래의 '향의 층' 목록. 이름에 올리면 해당 번짐만 진하게 보입니다. */
  function listLayers() {
    $('layers').innerHTML = picked.length ? LAYERS.map((name, i) => `<div><dt>${name}</dt><dd>${
      picked.map(note).filter(c => c.layer === i).map(c => `<button type="button" data-layer="${c.id}"><i style="--c:rgb(${c.color})"></i>${c.ko}</button>`).join('') || '<span>—</span>'
    }</dd></div>`).join('') : '';
  }

  /* 재료 설명 카드 */
  let shown = null;
  function describe(id) {
    const card = $('noteCard');
    if (!id) { card.innerHTML = '<p class="note-empty">재료를 누르면 어떤 향인지, 어떤 역할을 하는지 여기에 나옵니다.</p>'; return; }
    const n = note(id);
    const full = picked.length >= 3 && !picked.includes(id);
    card.innerHTML = `
      <h3><i style="--c:rgb(${n.color})"></i>${n.ko}<small>${LAYERS[n.layer]}</small></h3>
      <dl>
        <div><dt>향</dt><dd>${n.smell}</dd></div>
        <div><dt>효과</dt><dd>${n.effect}</dd></div>
      </dl>
      ${full ? '<p class="note-full">이미 세 가지를 골랐습니다. 하나를 빼면 담을 수 있습니다.</p>' : ''}`;
  }

  function reset() {
    turned = 0; finished = false; mixer = null; clearInterval(auto);
    $('stick').style.left = '74%'; $('stick').style.top = '24%'; $('stick').style.transform = '';
    progress(0);
    $('result').hidden = true;
    $('grindAuto').disabled = !picked.length;
    $('grindHint').textContent = picked.length ? '왼쪽 종이 위에서 원을 그리듯 끌거나, 버튼을 눌러 주세요.' : '재료를 먼저 골라 주세요.';
    if (matchMedia('(max-width: 860px)').matches && picked.length) $('grindHint').textContent = '위 종이에서 원을 그리듯 끌거나, 버튼을 눌러 주세요.';
    paper.classList.toggle('ready', picked.length > 0);
    paper.classList.remove('grinding', 'is-ground');
  }

  function progress(p) {
    $('ring').style.strokeDashoffset = 100 - p * 100;
    $('grindPct').textContent = Math.round(p * 100) + '%';
  }

  function turn(amount, at) {
    if (finished || !picked.length) return;
    if (!mixer) {   // 번지는 중이었다면 다 번진 모습에서 시작합니다.
      paint();
      mixer = makeMixer(canvas, picked.map(id => note(id).color), strength);
      paper.classList.add('grinding');
    }
    turned = Math.min(TURNS * Math.PI * 2, turned + amount);
    const p = turned / (TURNS * Math.PI * 2);
    const [x, y] = at ?? [50 + Math.cos(turned) * 22, 50 + Math.sin(turned) * 22];
    $('stick').style.left = x + '%'; $('stick').style.top = y + '%';
    $('stick').style.transform = `rotate(${Math.sin(turned) * 10}deg)`;
    if (p >= 1 || performance.now() - drawn > 30) { mixer(g, p, turned); drawn = performance.now(); }
    progress(p);
    if (p >= 1) {
      finished = true; clearInterval(auto);
      paper.classList.remove('grinding'); paper.classList.add('is-ground');
      auto = setTimeout(showResult, calm() ? 0 : 1100);   // 다 섞인 먹을 잠깐 보여 줍니다.
    }
  }

  function summary() {
    const chosen = picked.map(note);
    const level = chosen.reduce((n, c) => n + PRODUCTS.findIndex(p => p.id === c.of) + 1, 0) / chosen.length;
    const tone = PRODUCTS[Math.min(4, Math.max(0, Math.round((level + strength) / 2) - 1))];
    const products = PRODUCTS.filter(p => chosen.some(c => c.of === p.id));
    return { chosen, tone, products, title: chosen.map(c => c.ko).join(' · ') };
  }

  function showResult() {
    const s = summary();
    const set = SETS.find(x => x.parts.length === s.products.length && x.parts.every(id => s.products.some(p => p.id === id)));
    $('grindHint').textContent = '다 갈았습니다.';
    $('grindAuto').disabled = true;
    const box = $('result');
    box.innerHTML = `
      <div class="result-tone" style="--tone:${s.tone.tone}">
        <p class="eyebrow">당신의 농담</p>
        <b${['cheong', 'dam'].includes(s.tone.id) ? ' class="light"' : ''}>${s.tone.hanja}</b>
        <h2>${s.title}</h2>
        <p>${s.tone.ko}(${s.tone.hanja}) · ${STRENGTHS[strength - 1]} 간 먹</p>
        <dl class="info">
          ${LAYERS.map((name, i) => `<div><dt>${name}</dt><dd>${s.chosen.filter(c => c.layer === i).map(c => `${c.ko} — ${c.feel}`).join('<br>') || '비워 두었습니다'}</dd></div>`).join('')}
        </dl>
        <div class="result-actions">
          <button type="button" class="link" id="saveCard">향 카드 이미지 저장</button>
          <button type="button" class="link" id="again">다시 갈기</button>
        </div>
      </div>
      <div class="result-products">
        <h3>이 조합의 재료가 담긴 묵</h3>
        <p class="muted">${s.products.length > 1 ? '위에서부터 하루에 쓰는 순서입니다.' : '고른 재료가 모두 이 안에 있습니다.'}</p>
        <ul>${s.products.map(p => `<li><a href="#/product/${p.id}">${pic(p, '')}<span><small>${p.moment}</small><b>${p.name} ${p.hanja}</b><em>${p.note} · ${won(p.sizes[0][1])}</em></span></a></li>`).join('')}</ul>
        <button type="button" class="btn solid" id="addBlend">${set ? `${set.name}로 담기 · ${won(set.sizes[0][1])}` : `${s.products.length}개 모두 담기 · ${won(s.products.reduce((n, p) => n + p.sizes[0][1], 0))}`}</button>
        <p class="ship-note">조합 향을 따로 만들어 드리는 서비스는 아닙니다. 위 제품을 겹쳐 쓰는 제안입니다.</p>
      </div>`;
    box.hidden = false;
    $('addBlend').addEventListener('click', () => (set ? [set] : s.products).forEach(p => addToBag(p.id, 0)));
    $('again').addEventListener('click', () => {
      picked.length = 0;
      shown = null;
      sync(); describe(); paint(); reset();
      scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
    });
    $('saveCard').addEventListener('click', async () => {
      const card = await blendCard(canvas, s, STRENGTHS[strength - 1]);
      card.toBlob(blob => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'muk-my-tone.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
    });
    glideTo(box);
  }

  function sync() {
    document.querySelectorAll('[data-note]').forEach(b => {
      const on = picked.includes(b.dataset.note);
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-disabled', !on && picked.length >= 3);
    });
    $('pickCount').textContent = `${picked.length} / 3`;
    listLayers();
  }

  document.querySelector('.notes').addEventListener('click', e => {
    const b = e.target.closest('[data-note]');
    if (!b) return;
    const id = b.dataset.note, at = picked.indexOf(id);
    shown = id;
    if (at < 0 && picked.length >= 3) return describe(id);
    if (at >= 0) picked.splice(at, 1); else picked.push(id);
    sync(); describe(id); paint(at >= 0 ? null : id); reset();
  });

  const notes = document.querySelector('.notes');
  notes.addEventListener('pointerover', e => {
    const b = e.target.closest('[data-note]');
    if (b && e.pointerType === 'mouse') describe(b.dataset.note);
  });
  notes.addEventListener('pointerleave', () => describe(shown));

  const layers = $('layers');
  const focusBlot = e => {
    const b = e.target.closest('[data-layer]');
    if (!b) return;
    shown = b.dataset.layer;
    describe(shown);
    if (!turned) paint(null, shown);
  };
  ['pointerover', 'focusin', 'click'].forEach(type => layers.addEventListener(type, focusBlot));
  ['pointerleave', 'focusout'].forEach(type => layers.addEventListener(type, () => { if (!turned) paint(); }));

  $('strength').addEventListener('input', e => {
    strength = +e.target.value;
    $('strengthName').textContent = STRENGTHS[strength - 1];
    e.target.setAttribute('aria-valuetext', STRENGTHS[strength - 1]);
    paint(); reset();
  });

  const zone = $('grindZone');
  let last = null;
  const pointAt = e => {
    const r = paper.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
    return { angle: Math.atan2(y - 50, x - 50), at: [Math.max(8, Math.min(92, x)), Math.max(10, Math.min(90, y))] };
  };
  zone.addEventListener('pointerdown', e => {
    if (!picked.length || finished) return;
    clearInterval(auto);
    const { angle, at } = pointAt(e);
    last = angle;
    $('stick').style.left = at[0] + '%'; $('stick').style.top = at[1] + '%';
    zone.setPointerCapture(e.pointerId);
  });
  zone.addEventListener('pointermove', e => {
    if (last === null) return;
    const { angle, at } = pointAt(e);
    const d = Math.abs(Math.atan2(Math.sin(angle - last), Math.cos(angle - last)));
    last = angle;
    if (d < 1.2) turn(d, at);
  });
  ['pointerup', 'pointercancel'].forEach(type => zone.addEventListener(type, () => { last = null; }));

  $('grindAuto').addEventListener('click', () => {
    clearInterval(auto);
    const box = paper.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) paper.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
    if (calm()) return turn(TURNS * Math.PI * 2);
    auto = setInterval(() => {
      if (!zone.isConnected) return clearInterval(auto);
      turn(.13);
    }, 30);
  });

  describe();
  reset();
}

/* 저장용 향 카드 (1080 × 1350) */
async function blendCard(ink, s, strengthName) {
  await Promise.all(['500 64px "Cormorant Garamond"', '300 300px "Noto Serif KR"', '300 46px "Noto Serif KR"'].map(f => document.fonts.load(f, s.title + s.tone.hanja + 'MUK')));
  const c = document.createElement('canvas');
  c.width = 1080; c.height = 1350;
  const g = c.getContext('2d');
  g.fillStyle = '#ECE8DF'; g.fillRect(0, 0, 1080, 1350);
  g.strokeStyle = '#121110'; g.lineWidth = 2; g.strokeRect(40, 40, 1000, 1270);
  g.drawImage(ink, 90, 160, 900, 900);
  g.textAlign = 'center'; g.fillStyle = '#121110';
  g.font = '500 64px "Cormorant Garamond", serif';
  g.fillText('M U K', 540, 150);
  g.font = '300 300px "Noto Serif KR", serif';
  g.shadowColor = '#ECE8DF'; g.shadowBlur = 36;
  g.fillText(s.tone.hanja, 540, 715);
  g.shadowBlur = 0;
  const serif = getComputedStyle(document.documentElement).getPropertyValue('--ko');
  await document.fonts.load('300 46px ' + serif, t(s.title));
  g.font = '300 46px ' + serif;
  g.fillText(t(s.title), 540, 1130);
  g.font = '300 28px ' + serif;
  g.fillText(t(`${s.tone.ko}(${s.tone.hanja}) · ${strengthName} 간 먹`), 540, 1190);
  g.fillStyle = '#8E2F1F'; g.fillRect(512, 1226, 56, 56);
  g.fillStyle = '#ECE8DF'; g.font = '400 36px "Noto Serif KR", serif';
  g.fillText('墨', 540, 1267);
  return c;
}

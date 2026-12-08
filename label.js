/* 묵 제품 라벨 (500 × 700). 사이트와 라벨 시트가 같은 원본을 씁니다. */
const LABELS = {
  cheong: { no: '01', hanja: '淸', roman: 'CHEONG', en: 'HAND WASH', name: '핸드 워시', ingKo: '유자 · 편백', vol: '300 mL', tone: '#C6C2B8' },
  dam:    { no: '02', hanja: '淡', roman: 'DAM',    en: 'HAND BALM', name: '핸드 밤',   ingKo: '쌀겨 · 백단', vol: '50 mL', tone: '#9A968D' },
  jung:   { no: '03', hanja: '重', roman: 'JUNG',   en: 'BODY WASH', name: '바디 워시', ingKo: '쑥 · 흙', vol: '500 mL', tone: '#66625B' },
  nong:   { no: '04', hanja: '濃', roman: 'NONG',   en: 'BODY OIL',  name: '바디 오일', ingKo: '동백 · 송진', vol: '100 mL', tone: '#34312D' },
  cho:    { no: '05', hanja: '焦', roman: 'CHO',    en: 'INCENSE',   name: '인센스',    ingKo: '송연 · 침향', vol: '40 STICKS', tone: '#121110' }
};

function labelSVG(id) {
  const d = LABELS[id];
  const ink = '#121110', paper = '#F3EFE6';
  const en = "font-family:'Cormorant Garamond',serif";
  const ko = "font-family:'Noto Serif KR',serif";
  const onBlot = ['cheong', 'dam'].includes(id) ? ink : paper;
  const t = (x, y, size, text, style = en, extra = '') =>
    `<text x="${x}" y="${y}" font-size="${size}" style="${style}" text-anchor="middle" fill="${ink}" ${extra}>${text}</text>`;
  /* 원의 개수 = 번호 = 쓰는 순서. 마지막 원에 한자를 둡니다. */
  const count = Number(d.no), r = 60, step = 70;
  const first = 250 - (count - 1) * step / 2;
  const circles = Object.values(LABELS).slice(0, count).map((l, i) =>
    `<circle cx="${first + i * step}" cy="332" r="${r}" fill="${l.tone}" style="mix-blend-mode:multiply" opacity=".93"/>`).join('');
  const last = first + (count - 1) * step;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 700" data-no-i18n role="img" aria-label="${d.name} 라벨">
    <rect width="500" height="700" fill="${paper}"/>
    <rect x="22" y="22" width="456" height="656" fill="none" stroke="${ink}" stroke-width="1.2"/>
    ${t(262, 122, 82, 'MUK', en + ';font-weight:500', 'letter-spacing="24"')}
    ${t(253, 164, 18, `No. ${d.no}　${d.roman}`, en, 'letter-spacing="6"')}
    <g style="isolation:isolate">${circles}</g>
    <text x="${last}" y="357" font-size="72" text-anchor="middle" fill="${onBlot}" style="${ko};font-weight:400">${d.hanja}</text>
    ${t(255, 530, 40, d.en, en + ';font-weight:500', 'letter-spacing="9"')}
    ${t(251, 566, 19, `${d.name}　|　${d.ingKo}`, ko, 'letter-spacing="2"')}
    ${t(97, 637, 17, d.vol, en + ';font-weight:500', 'letter-spacing="2"')}
    <rect x="404" y="615" width="32" height="32" fill="#8E2F1F"/>
    <text x="420" y="639" font-size="21" text-anchor="middle" fill="${paper}" style="${ko}">墨</text>
  </svg>`;
}

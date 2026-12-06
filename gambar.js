/* =========================================================
   GAMBAR FLIPCARD - rajah neon (SVG) & ilustrasi emoji
   GAMBAR['T-B'][indeks kad] = 'svg:nama' | 'svg:nama:pilihan' | 'emoji'
   ========================================================= */
(function () {
const W = '#eef0ff', CY = '#22e5ff', MG = '#ff3df2', LM = '#b6ff3b', AM = '#ffc93c', RD = '#ff4d6d', VI = '#a78bfa', BL = '#4f8bff', GR = '#2bff9a', DM = '#7c80bd';
const t = (x, y, s, c = W, z = 10, a = 'middle', w = 600) => `<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${a}" font-weight="${w}">${s}</text>`;
const ln = (x1, y1, x2, y2, c = W, w = 2, ex = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
const ar = (x1, y1, x2, y2, c = W, w = 2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
  const p = d => [(x2 - h * Math.cos(a + d)).toFixed(1), (y2 - h * Math.sin(a + d)).toFixed(1)].join(',');
  return ln(x1, y1, x2, y2, c, w) + `<polygon points="${x2},${y2} ${p(.45)} ${p(-.45)}" fill="${c}"/>`;
};
const ci = (x, y, r, f = 'none', s = W, w = 2, ex = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}" ${ex}/>`;
const el = (x, y, rx, ry, f = 'none', s = W, w = 2, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}" ${ex}/>`;
const rc = (x, y, w, h, f = 'none', s = W, sw = 2, r = 4, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${ex}/>`;
const pa = (d, s = W, w = 2, f = 'none', ex = '') => `<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const em = (x, y, e, z = 22) => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" dominant-baseline="central">${e}</text>`;
const op = (c, o) => c + Math.round(o * 255).toString(16).padStart(2, '0');
let uid = 0;
const S = (g, txt = '') => { const id = 'ng' + (++uid); const emo = g.match(/<text [^>]*dominant-baseline="central"[^>]*>[^<]*<\/text>/g) || []; emo.forEach(e => { g = g.replace(e, ''); }); txt = emo.join('') + txt; return `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" font-family="Lexend,system-ui,sans-serif" class="dg" role="img"><defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${id})">${g}</g>${txt}</svg>`; };
const hl = (on, c) => on ? c : DM;

const L = {
/* ---------------- T1 BAB 1 ---------------- */
hazard: () => S(
  [[40, RD], [120, AM], [200, MG]].map(([x, c]) => pa(`M${x} 22 L${x + 34} 86 L${x - 34} 86 Z`, c, 3, op(c, .12))).join('') + em(40, 64, '🔥', 24) + em(120, 64, '☠️', 22) + em(200, 64, '🧪', 22),
  t(40, 108, 'Mudah', RD, 10) + t(40, 121, 'terbakar', RD, 10) + t(120, 108, 'Toksik /', AM, 10) + t(120, 121, 'beracun', AM, 10) + t(200, 108, 'Mengakis', MG, 10) + t(120, 142, 'Kenali simbol sebelum guna bahan kimia!', W, 9)),
parallax: () => S(
  pa('M100 20 V128 Q100 134 106 134 H134 Q140 134 140 128 V20', CY, 2.5) + `<path d="M101 70 Q120 82 139 70 V128 Q139 133 134 133 H106 Q101 133 101 128 Z" fill="${op(BL, .35)}"/>` + pa('M101 70 Q120 82 139 70', BL, 2) +
  [30, 50, 70, 90, 110].map(y => ln(140, y, 148, y, W, 1.2)).join('') + em(40, 40, '👁️', 18) + em(40, 78, '👁️', 18) + em(40, 116, '👁️', 18) +
  ln(52, 40, 118, 76, RD, 1.5, 'stroke-dasharray="4 3"') + ln(52, 78, 118, 78, LM, 2) + ln(52, 116, 118, 80, RD, 1.5, 'stroke-dasharray="4 3"'),
  t(190, 46, '✗ terlalu tinggi', RD, 9) + t(190, 82, '✓ betul', LM, 11) + t(190, 120, '✗ terlalu rendah', RD, 9) + t(120, 146, 'Baca di bawah meniskus', W, 9)),
density: () => S(
  rc(30, 40, 180, 95, op(BL, .18), CY, 2.5, 6) + pa('M30 62 Q75 54 120 62 T210 62', BL, 2) + rc(60, 48, 40, 18, op(AM, .5), AM, 2, 4) + rc(140, 108, 34, 24, op(DM, .6), W, 2, 3),
  t(80, 61, 'gabus', '#1a1200', 9) + t(80, 35, '0.24 g/cm³ → terapung', AM, 9) + t(157, 124, 'besi', W, 9) + t(157, 100, '7.9 g/cm³ → tenggelam', W, 9) + t(120, 147, 'Ketumpatan air = 1 g/cm³', CY, 9)),
displace: () => S(
  [[60, 90], [170, 70]].map(([x, y], i) => pa(`M${x - 20} 20 V128 Q${x - 20} 134 ${x - 14} 134 H${x + 14} Q${x + 20} 134 ${x + 20} 128 V20`, CY, 2.5) + `<rect x="${x - 19}" y="${y}" width="38" height="${133 - y}" fill="${op(BL, .35)}"/>` + ln(x - 19, y, x + 19, y, BL, 2)).join('') +
  pa('M160 112 l8 -8 l10 3 l3 10 l-8 8 l-10 -2 z', AM, 2, op(AM, .4)) + ar(92, 80, 138, 80, LM, 2.5),
  t(60, 84, '50 cm³', W, 10) + t(170, 64, '65 cm³', W, 10) + t(115, 72, 'masuk batu', LM, 9) + t(120, 147, 'Isi padu batu = 65 − 50 = 15 cm³', AM, 10)),
langkah: () => S(
  ['Masalah', 'Hipotesis', 'Rancang', 'Eksperimen', 'Data', 'Kesimpulan'].map((s, i) => { const x = 42 + (i < 3 ? i : 5 - i) * 78, y = i < 3 ? 38 : 102; return rc(x - 34, y - 16, 68, 32, op([CY, MG, LM, AM, VI, GR][i], .15), [CY, MG, LM, AM, VI, GR][i], 2, 10); }).join('') +
  ar(77, 38, 85, 38) + ar(155, 38, 163, 38) + pa('M198 55 Q215 70 198 85', W, 2) + ar(163, 102, 155, 102) + ar(85, 102, 77, 102),
  ['Masalah', 'Hipotesis', 'Rancang', 'Eksperimen', 'Data', 'Kesimpulan'].map((s, i) => { const x = 42 + (i < 3 ? i : 5 - i) * 78, y = i < 3 ? 41 : 105; return t(x, y, (i + 1) + '. ' + s, W, 8.5); }).join('')),
/* ---------------- T1 BAB 2 ---------------- */
selH: (h) => S(
  pa('M40 75 C38 35 95 18 130 30 C175 40 200 60 190 95 C182 128 120 140 80 128 C50 118 42 100 40 75 Z', hl(h === 'mem' || !h, CY), h === 'mem' ? 4 : 2.5, op(h === 'sito' ? MG : CY, h === 'sito' ? .22 : .08)) +
  ci(112, 78, 22, op(hl(h === 'nuk' || !h, VI), .35), hl(h === 'nuk' || !h, VI), h === 'nuk' ? 3.5 : 2) + ci(112, 78, 7, hl(h === 'nuk' || !h, VI), 'none') +
  [[70, 60, -20], [150, 105, 15], [160, 60, 30]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})">${el(x, y, 14, 7, op(hl(h === 'mito' || !h, AM), .3), hl(h === 'mito' || !h, AM), h === 'mito' ? 3 : 1.6)}${pa(`M${x - 9} ${y} q3 -4 6 0 t6 0 t6 0`, hl(h === 'mito' || !h, AM), 1.2)}</g>`).join(''),
  t(20, 22, 'SEL HAIWAN', DM, 9, 'start') + (h === 'mem' ? t(200, 30, 'membran sel', CY, 10) : h === 'sito' ? t(150, 138, 'sitoplasma (bahan seperti jeli)', MG, 10) : h === 'nuk' ? t(112, 116, 'nukleus', VI, 11) : h === 'mito' ? t(195, 130, 'mitokondria', AM, 10) : t(112, 116, 'nukleus', VI, 9) + t(200, 30, 'membran', CY, 9) + t(195, 130, 'mitokondria', AM, 9))),
selT: (h) => S(
  rc(45, 18, 150, 114, op(LM, .06), hl(h === 'dind' || !h, LM), h === 'dind' ? 5 : 3, 8) + rc(52, 25, 136, 100, 'none', CY, 1.5, 6) +
  rc(80, 40, 80, 70, op(hl(h === 'vak' || !h, BL), h === 'vak' ? .45 : .22), hl(h === 'vak' || !h, BL), h === 'vak' ? 3 : 1.5, 20) + ci(170, 45, 12, op(VI, .4), VI, 1.8) +
  [[64, 40], [64, 75], [64, 108], [178, 85], [178, 112], [120, 118]].map(([x, y]) => el(x, y, 8, 5, op(hl(h === 'klo' || !h, GR), .6), hl(h === 'klo' || !h, GR), h === 'klo' ? 2.5 : 1.3)).join(''),
  t(20, 14, 'SEL TUMBUHAN', DM, 9, 'start') + (h === 'dind' ? t(120, 146, 'dinding sel (selulosa)', LM, 10) : h === 'klo' ? t(120, 146, 'kloroplas – ada klorofil', GR, 10) : h === 'vak' ? t(120, 79, 'vakuol besar', W, 10) : t(120, 79, 'vakuol', W, 9) + t(120, 146, 'dinding sel • kloroplas • nukleus', W, 9))),
selBand: () => S(
  el(62, 72, 48, 40, op(CY, .1), CY, 2.5) + ci(62, 72, 12, op(VI, .4), VI, 2) + rc(135, 30, 92, 84, op(LM, .06), LM, 3, 6) + rc(158, 46, 46, 50, op(BL, .3), BL, 1.5, 12) + ci(212, 44, 7, op(VI, .4), VI, 1.5) + el(146, 100, 6, 4, op(GR, .6), GR, 1.2) + el(214, 100, 6, 4, op(GR, .6), GR, 1.2),
  t(62, 130, 'HAIWAN', CY, 11) + t(62, 143, 'tiada dinding sel', W, 8) + t(181, 130, 'TUMBUHAN', LM, 11) + t(181, 143, 'dinding • kloroplas • vakuol', W, 8)),
organisasi: () => S(
  [CY, MG, LM, AM, VI].map((c, i) => ci(26 + i * 47, 62, 20, op(c, .15), c, 2)).join('') + [0, 1, 2, 3].map(i => ar(48 + i * 47, 62, 56 + i * 47, 62, W, 1.6)).join('') + em(26, 62, '🔵', 16) + em(73, 62, '🧫', 18) + em(120, 62, '🫀', 18) + em(167, 62, '🩸', 18) + em(214, 62, '🧍', 18),
  ['Sel', 'Tisu', 'Organ', 'Sistem', 'Organisma'].map((s, i) => t(26 + i * 47, 100, s, [CY, MG, LM, AM, VI][i], 9)).join('') + t(120, 130, 'dari kecil ➜ besar', W, 10)),
respirasi: () => S(
  `<g transform="rotate(-10 120 55)">${el(120, 55, 60, 26, op(AM, .2), AM, 3)}${pa('M70 55 q8 -14 16 0 t16 0 t16 0 t16 0 t16 0 t16 0', AM, 2)}</g>` + ar(20, 105, 40, 105, CY) + ar(195, 105, 215, 105, LM),
  t(120, 100, 'MITOKONDRIA', AM, 10) + t(120, 120, 'Glukosa + Oksigen  ➜  CO₂ + Air + ⚡Tenaga', W, 9.5) + t(120, 140, 'berlaku dalam SEMUA sel, siang & malam', DM, 9)),
foto: () => S(
  ci(36, 32, 16, op(AM, .4), AM, 2.5) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return ln(36 + 21 * Math.cos(r), 32 + 21 * Math.sin(r), 36 + 28 * Math.cos(r), 32 + 28 * Math.sin(r), AM, 2); }).join('') +
  pa('M90 110 C95 55 160 35 200 50 C190 100 140 125 90 110 Z', GR, 2.5, op(GR, .2)) + pa('M95 108 C130 90 165 70 196 52', GR, 1.5) + ar(58, 46, 92, 70, AM, 2) + ar(40, 80, 98, 90, CY, 2) + ar(130, 140, 130, 116, BL, 2) + ar(175, 75, 220, 100, LM, 2) + ar(185, 60, 222, 30, MG, 2),
  t(42, 96, 'CO₂', CY, 11) + t(130, 147, 'air (dari akar)', BL, 9) + t(222, 115, 'O₂', LM, 11, 'end') + t(222, 24, 'glukosa', MG, 10, 'end') + t(36, 68, 'cahaya', AM, 9)),
duaProses: () => S(
  ci(60, 70, 30, op(GR, .15), GR, 2.5) + ci(180, 70, 30, op(AM, .15), AM, 2.5) + em(60, 70, '🌿', 26) + em(180, 70, '🐇', 26) + pa('M90 55 Q120 25 150 55', LM, 2.5) + `<polygon points="150,55 141,52 146,45" fill="${LM}"/>` + pa('M150 88 Q120 118 90 88', CY, 2.5) + `<polygon points="90,88 99,91 94,98" fill="${CY}"/>`,
  t(120, 30, 'O₂ + glukosa', LM, 10) + t(120, 120, 'CO₂ + air', CY, 10) + t(60, 116, 'fotosintesis', GR, 9) + t(180, 116, 'respirasi', AM, 9)),
/* ---------------- T1 BAB 3 ---------------- */
kulit: (m) => { const panas = m === 'panas';
  return S(rc(10, 40, 220, 95, op(AM, .07), 'none', 0, 6) + pa('M10 52 Q60 46 120 52 T230 52', AM, 3) +
    (panas ? pa('M30 75 C80 68 160 68 210 75', RD, 9, 'none', 'opacity=".9"') : pa('M30 112 C80 108 160 108 210 112', RD, 3)) +
    [70, 150].map(x => panas ? pa(`M${x} 70 V52 Q${x + 18} 46 ${x + 34} 44`, W, 2.5) : pa(`M${x} 70 V52 L${x} 18`, W, 2.5)).join('') +
    (panas ? em(110, 34, '💧', 14) + em(196, 30, '💧', 14) + em(40, 30, '☀️', 18) : em(110, 30, '🌬️', 16) + em(205, 30, '❄️', 16)),
    t(225, 96, panas ? 'salur darah MENGEMBANG' : '', RD, 9, 'end') + (panas ? t(120, 128, 'bulu roma condong • banyak peluh', W, 9) : t(120, 104, 'salur darah MENGECUT', RD, 9) + t(120, 128, 'bulu roma MENEGAK • menggigil', W, 9)) + t(120, 147, panas ? 'haba DIBEBASKAN 🔥➜' : 'haba DISIMPAN 🔒', panas ? AM : CY, 10)); },
transpirasi: () => S(
  pa('M40 120 C60 60 140 40 210 60 C180 110 110 130 40 120 Z', GR, 2.5, op(GR, .15)) + el(125, 92, 14, 8, op(GR, .3), GR, 2) + el(125, 92, 4, 6, '#0b0a1f', LM, 1.5) + [100, 125, 150].map((x, i) => ar(x + i * 2, 80, x + 6, 22, CY, 1.8)).join(''),
  t(125, 112, 'stoma', LM, 10) + t(195, 28, 'wap air keluar', CY, 10) + t(120, 145, 'menyejukkan & menarik air dari akar', W, 9)),
/* ---------------- T1 BAB 4 ---------------- */
dedua: () => S(
  ci(45, 75, 26, op(CY, .15), CY, 2.5) + ci(45, 75, 7, VI, 'none') + ar(78, 75, 96, 75) + pa('M108 75 C108 45 160 45 160 75 C160 105 108 105 108 75 Z M134 52 V98', CY, 2.5, op(CY, .1)) + ci(122, 75, 6, VI, 'none') + ci(146, 75, 6, VI, 'none') + ar(168, 75, 184, 75) + ci(200, 52, 16, op(CY, .15), CY, 2) + ci(206, 102, 16, op(CY, .15), CY, 2),
  t(45, 120, 'Amoeba', W, 10) + t(134, 120, 'membahagi', W, 10) + t(204, 140, '2 anak seiras', LM, 10)),
tunas: () => S(
  pa('M100 135 C95 100 92 70 100 40 M140 135 C145 100 148 70 140 40 M100 40 Q120 30 140 40', CY, 3, op(CY, .1)) + [[92, 40, 70, 18], [105, 34, 100, 10], [135, 34, 142, 10], [148, 40, 170, 18]].map(([a, b, c, d]) => pa(`M${a} ${b} Q${(a + c) / 2 - 6} ${(b + d) / 2} ${c} ${d}`, CY, 2)).join('') + pa('M145 95 Q170 88 180 70', LM, 3) + ci(184, 64, 8, op(LM, .3), LM, 2),
  t(120, 148, 'Hydra', W, 10) + t(200, 92, 'tunas', LM, 11)),
kitarHaid: () => S(
  [[0, 64, RD, 'haid 1–5'], [64, 141, AM, 'pemulihan 6–11'], [141, 218, LM, 'subur 12–17'], [218, 360, VI, 'prahaid 18–28']].map(([a, b, c]) => { const r = 48, p = d => [120 + r * Math.cos((d - 90) * Math.PI / 180), 75 + r * Math.sin((d - 90) * Math.PI / 180)].map(v => v.toFixed(1)).join(' '); return `<path d="M${p(a + 2)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${p(b - 2)}" stroke="${c}" stroke-width="14" fill="none"/>`; }).join('') + em(120, 75, '🥚', 20),
  t(120, 98, 'hari 14', LM, 9) + t(190, 30, 'Fasa haid', RD, 10) + t(205, 112, 'Pemulihan', AM, 10) + t(55, 130, 'Fasa subur', LM, 10) + t(40, 30, 'Prahaid', VI, 10)),
gamet: () => S(
  ci(165, 75, 46, op(MG, .15), MG, 3) + ci(165, 75, 14, op(VI, .5), VI, 2) + el(42, 75, 12, 8, op(CY, .3), CY, 2.5) + pa('M54 75 q10 -10 20 0 t20 0 t20 0', CY, 2.5),
  t(65, 105, 'SPERMA', CY, 11) + t(65, 120, 'kecil • berekor', W, 9) + t(165, 136, 'OVUM – sel terbesar', MG, 10)),
senyawa: () => S(
  ci(80, 75, 34, op(MG, .12), MG, 2.5) + el(26, 60, 7, 5, op(CY, .3), CY, 2) + pa('M33 60 q6 -5 12 0 t12 0', CY, 2) + ar(124, 75, 150, 75, LM, 2.5) + ci(190, 75, 30, op(LM, .15), LM, 3) + ci(190, 75, 9, LM, 'none'),
  t(80, 125, 'sperma + ovum', W, 10) + t(190, 125, 'ZIGOT', LM, 12) + t(120, 145, 'di tiub Falopio', AM, 9)),
bunga: () => S(
  pa('M120 140 V88', GR, 4) + pa('M120 118 q-25 -4 -35 -18 q20 0 35 10', GR, 2, op(GR, .3)) + [-60, -25, 25, 60].map(a => `<ellipse cx="120" cy="60" rx="14" ry="34" transform="rotate(${a} 120 88)" fill="${op(MG, .2)}" stroke="${MG}" stroke-width="2"/>`).join('') +
  el(120, 80, 13, 10, op(AM, .3), AM, 2.5) + ln(120, 70, 120, 30, LM, 3) + ci(120, 27, 5, LM, 'none') + ln(103, 75, 90, 30, CY, 1.8) + ln(137, 75, 150, 30, CY, 1.8) + el(90, 27, 6, 4, CY, 'none') + el(150, 27, 6, 4, CY, 'none'),
  t(196, 26, 'stigma', LM, 10, 'start') + ln(130, 27, 192, 26, LM, .8) + t(16, 26, 'anter', CY, 10, 'start') + ln(48, 25, 83, 27, CY, .8) + t(16, 52, 'filamen', CY, 9, 'start') + t(196, 84, 'ovari', AM, 10, 'start') + ln(134, 82, 192, 82, AM, .8) + t(196, 52, 'stil', LM, 9, 'start') + t(16, 108, 'kelopak', MG, 9, 'start')),
biji: () => S(
  pa('M40 75 C40 30 200 30 200 75 C200 120 40 120 40 75 Z', AM, 3, op(AM, .1)) + pa('M120 36 C110 60 110 90 120 114', AM, 1.5) + pa('M120 60 Q100 75 120 90', GR, 3) + pa('M120 60 q10 -8 18 -4', LM, 2.5) + pa('M120 90 q4 12 -4 18', CY, 2.5),
  t(70, 80, 'kotiledon', AM, 10) + t(165, 80, 'kotiledon', AM, 10) + t(150, 24, 'plumul → pucuk', LM, 9, 'start') + t(130, 122, 'radikel → akar', CY, 9, 'start') + t(120, 145, 'testa (kulit biji)', W, 9)),
/* ---------------- T1 BAB 5 ---------------- */
keadaan: (k) => { const box = (x, kind, on) => { const c = hl(on, kind === 'p' ? CY : kind === 'c' ? BL : MG); let d = '';
    if (kind === 'p') for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) d += ci(x + 13 + i * 11, 63 + j * 11, 5, op(c, .7), c, 1);
    if (kind === 'c') [[14, 92], [26, 96], [40, 90], [52, 95], [18, 80], [32, 84], [46, 79], [24, 70], [42, 68], [56, 82]].forEach(([a, b]) => { d += ci(x + a, b, 5, op(c, .7), c, 1); });
    if (kind === 'g') [[12, 64], [48, 70], [30, 90], [56, 100], [18, 104]].forEach(([a, b]) => { d += ci(x + a, b, 5, op(c, .7), c, 1); });
    return rc(x, 55, 68, 55, 'none', c, on ? 3 : 1.6, 4) + d; };
  return S(box(8, 'p', !k || k === 'p') + box(86, 'c', !k || k === 'c') + box(164, 'g', !k || k === 'g'),
    t(42, 128, 'PEPEJAL', hl(!k || k === 'p', CY), 10) + t(120, 128, 'CECAIR', hl(!k || k === 'c', BL), 10) + t(198, 128, 'GAS', hl(!k || k === 'g', MG), 10) +
    t(120, 30, k === 'p' ? 'rapat • teratur • bergetar' : k === 'c' ? 'rapat • tidak teratur • bebas bergerak' : k === 'g' ? 'jauh • rawak • sangat laju' : 'zarah sentiasa bergerak', W, 10)); },
resapan: () => S(
  pa('M70 25 V125 Q70 132 77 132 H163 Q170 132 170 125 V25', CY, 2.5) + `<rect x="71" y="45" width="98" height="86" fill="${op(BL, .15)}"/>` + rc(108, 118, 24, 12, VI, 'none', 0, 2) +
  [[100, 110], [140, 112], [120, 100], [88, 96], [152, 98], [112, 84], [134, 80], [96, 70], [150, 66], [122, 58]].map(([x, y], i) => ci(x, y, 3, op(VI, 1 - i * .07), 'none')).join(''),
  t(120, 146, 'tinggi ➜ rendah kepekatan', W, 10) + t(205, 60, 'GAS > CECAIR', MG, 9) + t(205, 74, '> PEPEJAL', MG, 9) + t(38, 125, 'hablur', VI, 9)),
ubahKeadaan: (m) => { const serap = m !== 'bebas', sub = m === 'sub';
  const P = [40, 118], C = [200, 118], G = [120, 30];
  const nd = ([x, y], s, c) => rc(x - 32, y - 13, 64, 26, op(c, .15), c, 2, 13) + t(x, y + 4, s, c, 10);
  const A = (a, b, lab, c, on) => ar(a[0], a[1], b[0], b[1], on ? c : op(DM, .5), on ? 2.5 : 1.3);
  return S(A([72, 112], [168, 112], '', AM, serap && !sub) + A([168, 124], [72, 124], '', CY, !serap) + A([186, 104], [140, 42], '', AM, serap && !sub) + A([132, 46], [178, 106], '', CY, !serap) + A([56, 104], [100, 42], '', AM, sub || m === 'serap') + A([108, 46], [64, 106], '', CY, sub || !serap),
    nd(P, 'Pepejal', CY) + nd(C, 'Cecair', BL) + nd(G, 'Gas', MG) + (sub ? t(48, 70, 'pemejalwapan', MG, 9) + t(120, 146, 'cth: ais kering, kapur barus, iodin', W, 9) : serap ? t(120, 106, 'peleburan', AM, 9) + t(185, 70, 'pendidihan', AM, 9) + t(120, 146, 'SERAP haba 🔥', AM, 10) : t(110, 140, 'pembekuan', CY, 9) + t(188, 76, 'kondensasi', CY, 9) + t(232, 146, 'BEBAS haba ❄️', CY, 10, 'end'))); },
lengkung: () => S(
  ln(30, 130, 225, 130, W, 1.5) + ln(30, 130, 30, 15, W, 1.5) + pa('M30 120 L65 95 L110 95 L135 50 L195 50 L220 22', AM, 3) + ln(30, 95, 65, 95, DM, 1, 'stroke-dasharray="3 3"') + ln(30, 50, 135, 50, DM, 1, 'stroke-dasharray="3 3"'),
  t(26, 98, '0°C', CY, 9, 'end') + t(26, 53, '100°C', RD, 9, 'end') + t(88, 88, 'melebur', CY, 9) + t(165, 43, 'mendidih', RD, 9) + t(128, 145, 'masa', W, 9) + t(40, 12, 'suhu', W, 9) + t(182, 82, 'suhu MALAR semasa', LM, 9) + t(182, 94, 'perubahan keadaan', LM, 9)),
/* ---------------- T1 BAB 6 ---------------- */
atom: () => S(
  el(120, 72, 90, 30, 'none', CY, 1.8) + el(120, 72, 90, 30, 'none', MG, 1.8, 'transform="rotate(60 120 72)"') + el(120, 72, 90, 30, 'none', LM, 1.8, 'transform="rotate(-60 120 72)"') +
  ci(113, 68, 8, op(RD, .8), RD, 1.5) + ci(126, 70, 8, op(DM, .9), W, 1.5) + ci(118, 80, 8, op(RD, .8), RD, 1.5) + ci(210, 72, 6, CY, 'none') + ci(75, 33, 6, MG, 'none') + ci(75, 111, 6, LM, 'none'),
  t(113, 71, '+', W, 9) + t(210, 94, 'elektron e⁻', CY, 10) + t(30, 140, 'proton (+) • neutron (0) dalam NUKLEUS', W, 9, 'start')),
jadual: () => { let g = ''; const rows = [[1, 18], [1, 2, 13, 14, 15, 16, 17, 18], [1, 2, 13, 14, 15, 16, 17, 18], null, null, null];
  for (let r = 0; r < 6; r++) for (let c = 1; c <= 18; c++) { if (rows[r] && rows[r].indexOf(c) < 0) continue; if (r === 0 && c === 1) { g += rc(12 + (c - 1) * 12, 18 + r * 16, 10, 13, op(MG, .5), MG, 1, 2); continue; }
    const non = (c === 18) || (c >= 14 && c - 13 > r - 0) || (c === 13 && r === 0); const semi = (c - 12 === r + 1) && c >= 13 && c <= 17; const col = c === 18 ? VI : semi ? AM : non ? MG : CY;
    g += rc(12 + (c - 1) * 12, 18 + r * 16, 10, 13, op(col, .45), col, 1, 2); }
  return S(g, t(34, 132, '■ logam', CY, 8.5) + t(104, 132, '■ bukan logam', MG, 8.5) + t(188, 132, '■ separa logam', AM, 8.5) + t(120, 146, 'kumpulan ↓  •  kala →', W, 9) + t(222, 14, 'gas nadir', VI, 8, 'end')); },
campurSebat: () => S(
  rc(10, 22, 100, 90, op(CY, .06), CY, 2, 8) + rc(130, 22, 100, 90, op(MG, .06), MG, 2, 8) +
  [[30, 45], [62, 40], [85, 60], [40, 80], [72, 92], [95, 95], [25, 100], [55, 62]].map(([x, y], i) => ci(x, y, 6, i % 2 ? AM : LM, 'none')).join('') +
  [[150, 45], [195, 42], [160, 85], [205, 88], [178, 65]].map(([x, y]) => ci(x, y, 6, AM, 'none') + ci(x + 11, y, 6, LM, 'none')).join(''),
  t(60, 128, 'CAMPURAN', CY, 11) + t(60, 142, 'bercampur fizikal', W, 8.5) + t(180, 128, 'SEBATIAN', MG, 11) + t(180, 142, 'terikat secara kimia', W, 8.5)),
turas: () => S(
  pa('M70 25 L170 25 L128 75 L128 95 L112 95 L112 75 Z', CY, 2.5, op(CY, .08)) + pa('M80 30 L160 30 L122 70 Z', W, 1.2, op(W, .1)) + [[100, 36], [112, 44], [126, 38], [140, 34]].map(([x, y]) => ci(x, y, 3.5, AM, 'none')).join('') +
  pa('M90 100 V135 H150 V100', BL, 2.5) + `<rect x="91" y="118" width="58" height="16" fill="${op(BL, .4)}"/>` + ln(120, 98, 120, 116, BL, 2, 'stroke-dasharray="2 3"'),
  t(200, 40, 'baki', AM, 10) + t(200, 52, '(pepejal)', AM, 9) + t(200, 125, 'hasil turasan', BL, 10) + t(40, 64, 'kertas', W, 9) + t(40, 75, 'turas', W, 9)),
/* ---------------- T1 BAB 7 ---------------- */
pai: () => { const arc = (a, b, c) => { const r = 52, cx = 75, cy = 75, p = d => [cx + r * Math.cos((d - 90) * Math.PI / 180), cy + r * Math.sin((d - 90) * Math.PI / 180)].map(v => v.toFixed(1)).join(' '); return `<path d="M${cx} ${cy} L${p(a)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${p(b)} Z" fill="${op(c, .45)}" stroke="${c}" stroke-width="2"/>`; };
  return S(arc(0, 280.8, CY) + arc(280.8, 356.4, MG) + arc(356.4, 360, AM), t(150, 50, '78% Nitrogen', CY, 11, 'start') + t(150, 75, '21% Oksigen', MG, 11, 'start') + t(150, 98, '0.97% gas nadir', AM, 9.5, 'start') + t(150, 113, '0.03% CO₂', LM, 9.5, 'start') + t(120, 146, 'Udara ialah CAMPURAN', W, 10)); },
apiTiga: () => S(pa('M120 18 L210 128 L30 128 Z', AM, 3, op(AM, .08)) + em(120, 88, '🔥', 34),
  t(75, 66, 'OKSIGEN', CY, 11, 'end') + t(165, 66, 'HABA', RD, 11, 'start') + t(120, 145, 'BAHAN API', LM, 11) + t(225, 20, 'buang 1 = api padam', W, 9, 'end')),
kitarKarbon: () => S(
  em(45, 70, '🌳', 34) + em(195, 50, '🏭', 26) + em(195, 108, '🐄', 24) + pa('M70 55 Q120 10 175 40', CY, 2) + `<polygon points="70,55 74,46 79,54" fill="${CY}"/>` + pa('M175 112 Q120 140 70 95', LM, 2) + `<polygon points="70,95 80,96 74,103" fill="${LM}"/>` + ci(120, 75, 20, op(W, .08), W, 1.5),
  t(120, 79, 'CO₂', W, 11) + t(120, 22, 'fotosintesis serap CO₂', CY, 9) + t(130, 145, 'respirasi & pembakaran bebas CO₂', LM, 9)),
/* ---------------- T1 BAB 8 ---------------- */
cerminSatah: () => S(ln(120, 15, 120, 125, CY, 4) + [0, 1, 2, 3, 4, 5].map(i => ln(124, 20 + i * 20, 132, 12 + i * 20, CY, 1.2)).join('') + em(70, 70, '🧍', 40) + `<text x="170" y="70" font-size="40" text-anchor="middle" dominant-baseline="central" opacity=".45" transform="scale(-1 1) translate(-340 0)">🧍</text>` + ln(80, 112, 160, 112, DM, 1, 'stroke-dasharray="3 3"'),
  t(70, 135, 'objek', W, 10) + t(170, 135, 'imej MAYA', MG, 10) + t(120, 147, 'tegak • sama saiz • songsang sisi', W, 9)),
cekung: () => S(pa('M200 20 Q170 75 200 130', CY, 4) + [40, 60, 90, 110].map(y => ar(20, y, 182 - Math.abs(y - 75) * .4, y, AM, 1.6) + ln(182 - Math.abs(y - 75) * .4, y, 120, 75, AM, 1.6)).join('') + ci(120, 75, 4, LM, 'none'),
  t(120, 95, 'F', LM, 11) + t(120, 146, 'MENUMPU cahaya • imej boleh dibesarkan', W, 9) + t(215, 20, 'cekung', CY, 10, 'end')),
cembung: () => S(pa('M120 20 Q150 75 120 130', CY, 4) + [40, 60, 90, 110].map(y => { const x = 132 + (1 - Math.abs(y - 75) / 55) * 8; return ar(15, y, x - 2, y, AM, 1.6) + ar(x, y, x - 70, y + (y - 75) * 1.4, AM, 1.4); }).join(''),
  t(195, 75, 'MENCAPAH', CY, 11) + t(195, 90, 'medan luas', W, 9) + t(120, 146, 'cermin sisi kereta & selekoh', W, 9)),
bayang: () => S(em(25, 70, '💡', 30) + pa('M95 55 q8 -18 16 0 q4 10 0 30 h-16 z', AM, 2, op(AM, .3)) + ln(215, 15, 215, 135, W, 3) + pa('M37 66 L215 25 L215 120 L37 74', op(AM, .4), 1, op(AM, .06)) + `<path d="M215 40 q-8 -6 -18 18 q-4 24 18 40 z" fill="#05040f" stroke="${DM}"/>`,
  t(103, 105, 'objek legap', W, 9) + t(200, 145, 'bayang-bayang', W, 9) + t(42, 100, 'cahaya', AM, 9) + t(42, 112, 'bergerak lurus', AM, 9)),
pantulan: () => S(ln(20, 115, 220, 115, CY, 4) + ln(120, 115, 120, 20, DM, 1.5, 'stroke-dasharray="4 4"') + ar(40, 30, 118, 113, AM, 2.5) + ar(122, 113, 200, 30, LM, 2.5) + pa('M108 92 A24 24 0 0 1 120 89', W, 1.5) + pa('M120 89 A24 24 0 0 1 132 92', W, 1.5),
  t(110, 82, 'i', W, 10) + t(131, 82, 'r', W, 10) + t(122, 16, 'normal', DM, 9, 'start') + t(120, 140, 'sudut tuju (i) = sudut pantulan (r)', W, 10)),
biasan: () => S(rc(20, 75, 200, 60, op(BL, .2), BL, 2, 2) + ln(120, 15, 120, 140, DM, 1.2, 'stroke-dasharray="4 4"') + ar(55, 18, 120, 75, AM, 2.5) + ar(120, 75, 150, 135, AM, 2.5),
  t(30, 70, 'udara', W, 10, 'start') + t(30, 128, 'kaca / air', BL, 10, 'start') + t(120, 148, 'masuk kaca: bengkok MENDEKATI normal', LM, 9) + t(120, 10, 'laju cahaya berubah', W, 9)),
pensel: () => S(pa('M70 20 V128 Q70 135 77 135 H163 Q170 135 170 128 V20', CY, 2.5) + `<rect x="71" y="60" width="98" height="74" fill="${op(BL, .25)}"/>` + ln(71, 60, 169, 60, BL, 2) + ln(70, 15, 120, 60, AM, 5) + ln(120, 60, 165, 85, AM, 5),
  t(205, 92, 'kelihatan', W, 9) + t(205, 104, 'BENGKOK', LM, 10) + t(120, 147, 'pembiasan di permukaan air', W, 9)),
prisma: () => S(pa('M110 25 L160 115 L60 115 Z', CY, 2.5, op(CY, .1)) + ar(10, 85, 92, 72, W, 3) + ['#ff3b3b', '#ff9b2f', '#ffe14d', '#3dff7a', '#3da5ff', '#5b5bff', '#b04dff'].map((c, i) => ln(138, 82 + i * 2, 230, 70 + i * 11, c, 3)).join(''),
  t(10, 102, 'cahaya putih', W, 9, 'start') + t(236, 62, 'M J K H B I U', W, 9, 'end') + t(110, 140, 'PENYEBARAN cahaya → pelangi 🌈', AM, 9)),
langit: () => S(rc(10, 10, 220, 85, op(BL, .25), 'none', 0, 6) + ci(40, 120, 16, op(AM, .6), AM, 2) + [[90, 40], [130, 60], [170, 30], [200, 70]].map(([x, y]) => ci(x, y, 3, W, 'none') + ar(x, y, x + 14, y - 12, BL, 1.5) + ar(x, y, x - 12, y - 12, BL, 1.5) + ar(x, y, x + 2, y + 16, BL, 1.5)).join('') + ar(56, 112, 86, 44, AM, 1.6),
  t(160, 112, 'zarah udara serak cahaya BIRU', W, 9) + t(160, 126, 'paling banyak → langit biru', BL, 9) + t(160, 142, 'senja: langit merah/jingga 🌅', AM, 9)),
rgb: () => S(`<g style="mix-blend-mode:screen">${ci(95, 58, 38, op('#ff2a2a', .75), 'none', 0)}${ci(145, 58, 38, op('#2aff4a', .75), 'none', 0)}${ci(120, 98, 38, op('#2a6bff', .8), 'none', 0)}</g>`,
  t(60, 30, 'merah', '#ff6b6b', 10) + t(182, 30, 'hijau', '#6bff8b', 10) + t(120, 146, 'biru', '#6ba0ff', 10) + t(120, 82, 'putih', '#111', 9) + t(205, 100, 'M+H = kuning', W, 8.5, 'start').replace('x="205"', 'x="168"') + t(30, 120, 'H+B = sian', W, 8.5, 'start') + t(30, 108, 'M+B = magenta', W, 8.5, 'start')),
periskop: () => S(pa('M80 10 H120 V105 H200 V145 H160 V50 H80 Z', CY, 2.5, op(CY, .06)) + ln(120, 15, 160, 50, LM, 4) + ln(160, 105, 200, 140, LM, 4) + ar(20, 30, 138, 30, AM, 2) + ar(140, 32, 140, 120, AM, 2) + ar(142, 122, 225, 122, AM, 2) + em(18, 30, '🚢', 16),
  t(205, 112, '👁️', W, 14) + t(40, 80, '2 cermin satah', LM, 9) + t(40, 92, 'condong 45°', LM, 9)),
/* ---------------- T1 BAB 9 ---------------- */
lapisBumi: () => S([[64, CY, .15], [50, AM, .25], [34, '#ff8a3d', .4], [18, RD, .6]].map(([r, c, o]) => `<path d="M${72 - r} 135 A${r} ${r} 0 0 1 ${72 + r} 135 Z" fill="${op(c, o)}" stroke="${c}" stroke-width="2"/>`).join(''),
  t(140, 70, '■ kerak – paling nipis', CY, 8, 'start') + t(140, 88, '■ mantel', AM, 8, 'start') + t(140, 106, '■ teras luar – cecair', '#ff8a3d', 8, 'start') + t(140, 124, '■ teras dalam – pepejal', RD, 8, 'start') + t(20, 30, 'Struktur Bumi', W, 10, 'start')),
atmos: () => S([['Eksosfera', VI, 10], ['Termosfera', MG, 34], ['Mesosfera', AM, 58], ['Stratosfera', CY, 82], ['Troposfera', LM, 106]].map(([s, c, y]) => rc(8, y, 112, 22, op(c, .18), c, 1.5, 4)).join('') + pa('M8 135 Q64 125 120 135', GR, 3),
  ['Eksosfera', 'Termosfera', 'Mesosfera', 'Stratosfera', 'Troposfera'].map((s, i) => t(64, 25 + i * 24, s, [VI, MG, AM, CY, LM][i], 10)).join('') + t(126, 49, '🌌 aurora', W, 8.5, 'start') + t(126, 73, '☄️ meteor terbakar', W, 8.5, 'start') + t(126, 97, '🛡️ lapisan ozon', W, 8.5, 'start') + t(126, 121, '☁️ cuaca berlaku', W, 8.5, 'start')),
kitarBatu: () => S([[120, 28, MG], [44, 118, CY], [196, 118, AM]].map(([x, y, c]) => rc(x - 38, y - 14, 76, 28, op(c, .15), c, 2, 14)).join('') + ar(100, 44, 58, 102, W, 1.8) + ar(82, 122, 158, 122, W, 1.8) + ar(186, 102, 140, 44, W, 1.8),
  t(120, 32, 'IGNEUS', MG, 10) + t(44, 122, 'SEDIMEN', CY, 10) + t(196, 122, 'METAMORFIK', AM, 9) + t(60, 70, 'luluhawa', W, 8.5, 'end') + t(120, 140, 'tekanan & haba', W, 8.5) + t(180, 70, 'lebur → sejuk', W, 8.5, 'start')),
/* ---------------- T2 BAB 1 ---------------- */
dikotomi: () => S(rc(70, 8, 100, 22, op(CY, .15), CY, 2, 11) + ar(105, 30, 60, 58, W, 1.6) + ar(135, 30, 180, 58, W, 1.6) + rc(25, 60, 70, 22, op(MG, .15), MG, 2, 11) + rc(145, 60, 70, 22, op(LM, .15), LM, 2, 11) + ar(45, 82, 30, 108, W, 1.4) + ar(75, 82, 90, 108, W, 1.4) + ar(165, 82, 150, 108, W, 1.4) + ar(195, 82, 210, 108, W, 1.4) + em(28, 122, '🐟', 18) + em(92, 122, '🐦', 18) + em(150, 122, '🦋', 18) + em(212, 122, '🐌', 18),
  t(120, 23, 'Tulang belakang?', CY, 9) + t(60, 75, 'YA', MG, 10) + t(180, 75, 'TIDAK', LM, 10) + t(120, 147, 'dua pilihan berlawanan setiap langkah', W, 9)),
daun: () => S(pa('M60 130 C20 90 30 40 60 15 C90 40 100 90 60 130 Z', GR, 2.5, op(GR, .12)) + [45, 52, 60, 68, 75].map(x => pa(`M${x} 120 Q${x + (60 - x) * .3} 70 ${x + (60 - x) * .6} 28`, LM, 1.2)).join('') + pa('M180 130 C130 90 140 40 180 15 C220 40 230 90 180 130 Z', GR, 2.5, op(GR, .12)) + ln(180, 128, 180, 20, LM, 1.8) + [40, 60, 80, 100].map(y => pa(`M180 ${y} L158 ${y - 14} M180 ${y} L202 ${y - 14}`, LM, 1.2)).join(''),
  t(60, 146, 'MONOKOTILEDON', CY, 9.5) + t(180, 146, 'DIKOTILEDON', MG, 9.5) + t(14, 70, 'selari', W, 8.5, 'start') + t(226, 70, 'bercabang', W, 8.5, 'end')),
/* ---------------- T2 BAB 2 ---------------- */
rantai: () => S(['🌾', '🦗', '🐸', '🐍', '🦅'].map((e, i) => ci(24 + i * 48, 62, 20, op([LM, AM, GR, MG, CY][i], .15), [LM, AM, GR, MG, CY][i], 2) + em(24 + i * 48, 62, e, 20)).join('') + [0, 1, 2, 3].map(i => ar(46 + i * 48, 62, 56 + i * 48, 62, W, 1.6)).join(''),
  t(24, 100, 'pengeluar', LM, 8.5) + t(72, 100, 'primer', AM, 8.5) + t(120, 100, 'sekunder', GR, 8.5) + t(168, 100, 'tertier', MG, 8.5) + t(216, 100, 'puncak', CY, 8.5) + t(120, 132, '➜ bermaksud "dimakan oleh"', W, 9)),
piramid: () => S([[LM, 0], [AM, 1], [MG, 2], [CY, 3]].map(([c, i]) => { const y = 130 - i * 28, w = 190 - i * 44; return pa(`M${120 - w / 2} ${y} L${120 + w / 2} ${y} L${120 + w / 2 - 22} ${y - 26} L${120 - w / 2 + 22} ${y - 26} Z`, c, 2, op(c, .2)); }).join('') + ar(222, 30, 222, 128, RD, 2),
  ['🌿 pengeluar (paling banyak)', '🐛 pengguna primer', '🐦 sekunder', '🦅'].map((s, i) => t(120, 121 - i * 28, s, W, 9)).join('') + t(222, 20, 'tenaga ↓', RD, 8.5)),
kitarAir: () => S(rc(10, 110, 120, 30, op(BL, .35), BL, 2, 2) + pa('M130 140 L160 110 L190 80 L230 75 V140 Z', GR, 2, op(GR, .15)) + ci(30, 26, 13, op(AM, .5), AM, 2) + pa('M120 40 q8 -16 24 -8 q14 -12 26 4 q16 2 10 16 h-58 q-10 -6 -2 -12', W, 2, op(W, .12)) + ar(60, 104, 100, 56, CY, 2) + [150, 162, 174].map(x => ln(x, 62, x - 4, 80, BL, 2)).join('') + ar(200, 112, 140, 122, BL, 1.8),
  t(66, 88, 'sejat', CY, 9, 'end') + t(190, 22, 'kondensasi', W, 8.5, 'start') + t(198, 60, 'hujan', BL, 9, 'start') + t(165, 134, 'air larian', BL, 8.5) + t(70, 130, 'laut', BL, 9)),
hierarki: () => S([[64, VI], [48, AM], [32, MG], [16, CY]].map(([r, c]) => ci(120, 75, r, op(c, .1), c, 2)).join('') + em(120, 75, '🐟', 14),
  t(120, 18, 'EKOSISTEM', VI, 9) + t(120, 35, 'komuniti', AM, 9) + t(120, 52, 'populasi', MG, 9) + t(200, 75, 'spesies', CY, 9, 'start').replace('x="200"', 'x="190"')),
/* ---------------- T2 BAB 3 ---------------- */
pinggan: () => { const arc = (a, b, c) => { const r = 52, cx = 66, cy = 75, p = d => [cx + r * Math.cos((d - 90) * Math.PI / 180), cy + r * Math.sin((d - 90) * Math.PI / 180)].map(v => v.toFixed(1)).join(' '); return `<path d="M${cx} ${cy} L${p(a)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${p(b)} Z" fill="${op(c, .35)}" stroke="${c}" stroke-width="2"/>`; };
  return S(arc(0, 180, GR) + arc(180, 270, AM) + arc(270, 360, MG) + em(90, 75, '🥦', 18) + em(44, 98, '🍚', 18) + em(44, 52, '🍗', 18),
    t(126, 50, '½ sayur & buah', GR, 9.5, 'start') + t(126, 72, '¼ nasi / bijirin', AM, 9.5, 'start') + t(126, 94, '¼ ikan / ayam / kekacang', MG, 9, 'start') + t(126, 116, '+ air kosong 💧', CY, 9.5, 'start') + t(120, 146, 'Suku-suku separuh', W, 10)); },
usus: (h) => { const c = k => (!h || h === k) ? 1 : 0;
  return S(em(120, 14, '👄', 14) + pa('M120 24 V48', hl(c('es'), CY), c('es') ? 4 : 2.5) + pa('M120 48 C150 42 170 56 158 76 C150 88 128 84 122 74', hl(c('perut'), MG), c('perut') ? 4 : 2.5, op(MG, c('perut') ? .3 : .08)) +
    pa('M100 46 C80 40 70 56 78 66 C90 70 104 60 110 54', hl(c('hati'), AM), c('hati') ? 3.5 : 2, op(AM, c('hati') ? .3 : .08)) +
    pa('M78 88 H170 V132 H80 V96', hl(c('besar'), BL), c('besar') ? 7 : 5, 'none', 'opacity=".9"') + pa('M122 82 q-30 6 -8 14 q30 6 4 14 q-30 6 -4 14 q20 4 30 -2', hl(c('kecil'), LM), c('kecil') ? 4 : 2.5),
    (h === 'perut' ? t(198, 66, 'perut', MG, 11, 'start').replace('198', '172') + t(172, 80, 'asid + pepsin', W, 9, 'start') : h === 'hati' ? t(66, 34, 'hati → hempedu', AM, 10, 'start').replace('66', '14') + t(14, 110, 'duodenum: jus pankreas', W, 9, 'start') : h === 'kecil' ? t(178, 112, 'usus kecil', LM, 10, 'start') + t(178, 124, 'cerna lengkap', W, 8.5, 'start') + t(178, 136, '+ serap', W, 8.5, 'start') : h === 'besar' ? t(178, 100, 'usus besar', BL, 10, 'start') + t(178, 112, 'serap air', W, 9, 'start') : t(140, 16, 'mulut: amilase', CY, 9, 'start'))); },
vilus: () => S(rc(20, 115, 200, 20, op(MG, .15), MG, 2, 2) + [60, 120, 180].map(x => pa(`M${x - 18} 115 V50 Q${x - 18} 22 ${x} 22 Q${x + 18} 22 ${x + 18} 50 V115`, MG, 2.5, op(MG, .1)) + pa(`M${x - 10} 112 V48 Q${x} 34 ${x + 10} 48 V112`, RD, 1.5) + ln(x, 110, x, 46, AM, 2)).join(''),
  t(120, 147, 'VILUS: dinding nipis • kapilari darah • lakteal', W, 8.5) + t(212, 40, 'kapilari', RD, 8.5, 'end').replace('212', '236') + t(4, 40, 'lakteal', AM, 8.5, 'start')),
/* ---------------- T2 BAB 4 ---------------- */
perisai: (n) => S([1, 2, 3].map(i => { const x = 40 + (i - 1) * 80, c = [CY, MG, LM][i - 1], on = !n || Number(n) === i; return pa(`M${x} 22 L${x + 30} 32 V70 Q${x + 30} 100 ${x} 116 Q${x - 30} 100 ${x - 30} 70 V32 Z`, hl(on, c), on ? 3 : 1.5, op(hl(on, c), on ? .2 : .05)); }).join('') + em(40, 66, '🧴', 22) + em(120, 66, '⚪', 20) + em(200, 66, '🛡️', 20),
  t(40, 134, 'kulit, mukus', hl(!n || n === '1', CY), 9) + t(120, 134, 'fagositosis', hl(!n || n === '2', MG), 9) + t(200, 134, 'antibodi', hl(!n || n === '3', LM), 9) + t(40, 147, 'ke-1', W, 8) + t(120, 147, 'ke-2', W, 8) + t(200, 147, 'ke-3', W, 8)),
imun: (h) => { const sel = { as: [0, 0], ab: [1, 0], ps: [0, 1], pb: [1, 1] };
  const lab = { as: 'sembuh dari penyakit', ab: 'suntikan VAKSIN 💉', ps: 'susu ibu / plasenta 🍼', pb: 'suntikan SERUM antibodi' };
  return S(Object.keys(sel).map(k => { const [x, y] = sel[k], on = !h || h === k, c = y ? MG : CY; return rc(62 + x * 88, 28 + y * 56, 84, 50, op(hl(on, c), on ? .2 : .04), hl(on, c), on ? 2.5 : 1.2, 8); }).join(''),
    t(104, 20, 'Semula jadi', W, 9) + t(192, 20, 'Buatan', W, 9) + t(30, 56, 'AKTIF', CY, 10) + t(30, 112, 'PASIF', MG, 10) +
    Object.keys(sel).map(k => { const [x, y] = sel[k], on = !h || h === k; const w = lab[k].split(' '); const mid = Math.ceil(w.length / 2); return t(104 + x * 88, 50 + y * 56, w.slice(0, mid).join(' '), on ? W : DM, 8.5) + t(104 + x * 88, 62 + y * 56, w.slice(mid).join(' '), on ? W : DM, 8.5); }).join('') + t(120, 146, h && h[0] === 'p' ? 'antibodi siap → cepat tapi SEMENTARA' : 'badan hasilkan antibodi sendiri → TAHAN LAMA', AM, 9)); },
/* ---------------- T2 BAB 5 ---------------- */
aisApung: () => S(pa('M70 20 V128 Q70 135 77 135 H163 Q170 135 170 128 V20', CY, 2.5) + `<rect x="71" y="56" width="98" height="78" fill="${op(BL, .3)}"/>` + rc(90, 44, 26, 22, op(W, .5), W, 2, 4) + rc(126, 48, 24, 20, op(W, .5), W, 2, 4),
  t(205, 50, 'ais', W, 10) + t(205, 63, '0.92 g/cm³', W, 9) + t(205, 100, 'air', BL, 10) + t(205, 113, '1.00 g/cm³', BL, 9) + t(120, 147, 'ais KURANG tumpat → terapung', AM, 9)),
elektrolisis: () => S(rc(30, 85, 180, 50, op(BL, .25), BL, 2, 4) + rc(65, 20, 30, 100, 'none', CY, 2, 4) + `<rect x="66" y="21" width="28" height="56" fill="${op(CY, .2)}"/>` + rc(145, 20, 30, 100, 'none', MG, 2, 4) + `<rect x="146" y="21" width="28" height="28" fill="${op(MG, .2)}"/>` + ln(80, 120, 80, 140, W, 3) + ln(160, 120, 160, 140, W, 3),
  t(80, 54, 'H₂', CY, 13) + t(160, 40, 'O₂', MG, 13) + t(40, 20, '2 bhg', CY, 9) + t(205, 20, '1 bhg', MG, 9) + t(80, 150, 'katod (−)', W, 8.5) + t(160, 150, 'anod (+)', W, 8.5)),
larutan: (m) => S([0, 1, 2].map(i => { const x = 18 + i * 76, on = !m || m === 'tiga'; return pa(`M${x} 40 V126 Q${x} 132 ${x + 6} 132 H${x + 52} Q${x + 58} 132 ${x + 58} 126 V40`, CY, 2) + `<rect x="${x + 1}" y="60" width="56" height="71" fill="${op(BL, .15 + i * .2)}"/>` + Array.from({ length: [4, 12, 22][i] }, (_, k) => ci(x + 8 + (k * 13) % 44, 70 + ((k * 7) % 52), 2.6, VI, 'none')).join('') + (i === 2 ? rc(x + 10, 124, 38, 6, VI, 'none', 0, 2) : ''); }).join(''),
  t(47, 148, 'cair', W, 10) + t(123, 148, 'pekat', W, 10) + t(199, 148, 'TEPU', AM, 10) + t(199, 32, 'tak boleh larut lagi', AM, 8.5) + t(70, 22, 'zat terlarut + pelarut = larutan', W, 9).replace('x="70"', 'x="92"')),
loji: () => { const st = ['Penapisan', 'Pengoksidaan', 'Penggumpalan', 'Pengenapan', 'Penurasan', 'Klorin+Fluorida'];
  return S(st.map((s, i) => { const x = 42 + (i < 3 ? i : 5 - i) * 78, y = i < 3 ? 38 : 100, c = [CY, BL, VI, MG, AM, LM][i]; return rc(x - 36, y - 16, 72, 32, op(c, .15), c, 2, 10); }).join('') + ar(78, 38, 84, 38) + ar(156, 38, 162, 38) + pa('M198 54 Q214 69 198 84', W, 1.6) + ar(162, 100, 156, 100) + ar(84, 100, 78, 100),
    st.map((s, i) => { const idx = i < 3 ? i : 5 - i; return t(42 + idx * 78, (i < 3 ? 41 : 103), s, W, 8); }).join('') + t(120, 140, 'alum gumpal lumpur • klorin bunuh kuman', AM, 8.5)); },
/* ---------------- T2 BAB 6 ---------------- */
ph: () => { const cols = ['#ff1f3d', '#ff3d2e', '#ff6a2a', '#ff9b2a', '#ffcc2a', '#e9f02a', '#a8f02a', '#3df07a', '#2ae0c2', '#2ab5f0', '#2a80f0', '#3d5bff', '#6a3dff', '#9b2aff', '#c42aff'];
  return S(cols.map((c, i) => rc(8 + i * 15, 40, 14, 40, c, 'none', 0, 2)).join(''),
    cols.map((c, i) => t(15 + i * 15, 95, i, W, 9)).join('') + t(45, 30, 'ASID ⬅', RD, 11) + t(120, 30, 'NEUTRAL', GR, 10) + t(195, 30, '➡ ALKALI', VI, 11) + t(120, 118, 'cuka ~3 • air suling 7 • sabun ~10', W, 9) + t(120, 136, 'pH < 7 berasid  •  pH > 7 beralkali', AM, 9)); },
litmus: () => S(rc(40, 30, 24, 80, op(BL, .7), BL, 2, 3) + ar(70, 70, 100, 70, W) + rc(106, 30, 24, 80, op(RD, .7), RD, 2, 3) + rc(150, 30, 24, 80, op(RD, .7), RD, 2, 3) + ar(178, 70, 196, 70, W) + rc(202, 30, 24, 80, op(BL, .7), BL, 2, 3),
  t(85, 128, 'dalam ASID', RD, 10) + t(188, 128, 'dalam ALKALI', VI, 10) + t(120, 146, 'fenolftalein: merah jambu dalam alkali', W, 8.5)),
neutral: () => S(pa('M14 40 V100 Q14 106 20 106 H54 Q60 106 60 100 V40', RD, 2, op(RD, .2)) + pa('M80 40 V100 Q80 106 86 106 H120 Q126 106 126 100 V40', VI, 2, op(VI, .2)) + pa('M164 40 V100 Q164 106 170 106 H214 Q220 106 220 100 V40', GR, 2, op(GR, .2)),
  t(37, 76, 'ASID', W, 10) + t(70, 76, '+', W, 16) + t(103, 76, 'ALKALI', W, 9) + t(145, 76, '➜', W, 16) + t(192, 70, 'GARAM', W, 10) + t(192, 84, '+ AIR', W, 10) + t(120, 132, 'antasid • ubat gigi • kapur pada tanah', AM, 9)),
/* ---------------- T2 BAB 7 ---------------- */
cas: () => S(ci(40, 45, 16, op(RD, .25), RD, 2) + ci(100, 45, 16, op(RD, .25), RD, 2) + ar(22, 45, 6, 45, W, 2) + ar(118, 45, 134, 45, W, 2) + ci(140, 110, 16, op(RD, .25), RD, 2) + ci(200, 110, 16, op(BL, .25), BL, 2) + ar(158, 110, 172, 110, LM, 2) + ar(182, 110, 168, 110, LM, 2),
  t(40, 50, '+', W, 16) + t(100, 50, '+', W, 16) + t(140, 115, '+', W, 16) + t(200, 115, '−', W, 18) + t(185, 45, 'sama = TOLAK', RD, 10) + t(60, 115, 'berlawanan', LM, 10) + t(60, 128, '= TARIK', LM, 10)),
ohm: () => S(pa('M120 15 L210 130 L30 130 Z', AM, 3, op(AM, .08)) + ln(70, 82, 170, 82, AM, 2.5) + ln(120, 82, 120, 130, AM, 2.5),
  t(120, 68, 'V', CY, 26) + t(88, 118, 'I', MG, 24) + t(152, 118, 'R', LM, 24) + t(232, 30, 'V = I × R', W, 11, 'end') + t(232, 46, 'I = V ÷ R', W, 9, 'end') + t(232, 60, 'R = V ÷ I', W, 9, 'end') + t(8, 146, 'volt • ampere • ohm', DM, 9, 'start')),
litar: (m) => { const sel = m === 'selari'; const bulb = (x, y) => ci(x, y, 10, op(AM, .4), AM, 2) + pa(`M${x - 5} ${y + 2} l3 -6 l4 6 l3 -6`, AM, 1.4);
  return S(sel ? pa('M30 40 V120 H210 V40 Z M30 80 H210', CY, 2.5) + ln(26, 116, 34, 116, W, 3) + ln(28, 124, 32, 124, W, 3) + `<rect x="24" y="115" width="12" height="12" fill="#0b0a1f"/>` + ln(22, 117, 38, 117, W, 3) + ln(26, 124, 34, 124, W, 3) + bulb(120, 40) + bulb(120, 80)
    : pa('M30 40 V120 H210 V40 Z', CY, 2.5) + `<rect x="24" y="74" width="12" height="12" fill="#0b0a1f"/>` + ln(22, 76, 38, 76, W, 3) + ln(26, 83, 34, 83, W, 3) + bulb(95, 40) + bulb(150, 40),
    sel ? t(120, 142, 'voltan SAMA • 1 rosak, lain masih menyala', LM, 9)  : t(120, 142, 'arus SAMA • 1 rosak, SEMUA padam', AM, 9) + t(12, 80, 'bateri', W, 8.5, 'start').replace('x="12"', 'x="44"')); },
magnet: () => S([18, 32, 46].map(h => pa(`M70 75 C70 ${75 - h * 1.6} 170 ${75 - h * 1.6} 170 75`, CY, 1.6) + pa(`M70 75 C70 ${75 + h * 1.6} 170 ${75 + h * 1.6} 170 75`, CY, 1.6)).join('') + rc(70, 62, 50, 26, op(RD, .8), RD, 2, 2) + rc(120, 62, 50, 26, op(BL, .8), BL, 2, 2) ,
  t(95, 80, 'U', W, 14) + t(145, 80, 'S', W, 14) + t(120, 147, 'garis medan: U ➜ S', W, 10)),
elektromagnet: () => S(rc(60, 64, 120, 18, op(DM, .5), W, 2, 3) + [70, 82, 94, 106, 118, 130, 142, 154, 166].map(x => el(x, 73, 5, 15, 'none', AM, 2)).join('') + pa('M70 88 V125 H100 M140 125 H170 V88', AM, 2) + ln(108, 118, 108, 132, W, 3) + ln(116, 121, 116, 129, W, 3) + [30, 205].map(x => [0, 1, 2].map(k => rc(x - 6 + k * 5, 70 + (k % 2) * 6, 6, 3, W, 'none', 0, 1)).join('')).join(''),
  t(120, 52, 'teras besi lembut', W, 9) + t(120, 147, '+ lilitan • + arus = LEBIH KUAT', LM, 9) + t(200, 100, 'klip', DM, 8.5)),
/* ---------------- T2 BAB 8 ---------------- */
dayaBlok: () => S(ln(20, 105, 220, 105, W, 2) + rc(90, 65, 60, 40, op(CY, .15), CY, 2.5, 4) + ar(120, 105, 120, 145, RD, 2.5) + ar(120, 65, 120, 20, LM, 2.5) + ar(150, 85, 200, 85, AM, 2.5) + ar(90, 92, 50, 92, MG, 2.5),
  t(128, 140, 'berat (graviti)', RD, 9, 'start') + t(128, 25, 'daya normal', LM, 9, 'start') + t(205, 78, 'tarikan', AM, 9) + t(40, 84, 'geseran', MG, 9)),
apungan: () => S(ln(70, 8, 70, 30, W, 2) + rc(60, 30, 20, 30, op(DM, .4), W, 1.5, 3) + ln(70, 60, 70, 76, W, 1.5) + rc(58, 76, 24, 20, op(AM, .6), AM, 2, 3) + ln(170, 8, 170, 30, W, 2) + rc(160, 30, 20, 30, op(DM, .4), W, 1.5, 3) + ln(170, 60, 170, 86, W, 1.5) + pa('M135 64 V132 H205 V64', CY, 2) + `<rect x="136" y="78" width="68" height="53" fill="${op(BL, .3)}"/>` + rc(158, 86, 24, 20, op(AM, .6), AM, 2, 3) + ar(170, 125, 170, 108, LM, 2.5),
  t(30, 48, '10 N', W, 11) + t(212, 48, '6 N', W, 11) + t(120, 147, 'daya apungan = 10 − 6 = 4 N', LM, 10) + t(70, 115, 'di udara', W, 9)),
tuasKelas: () => { const one = (x, k) => { const pos = { 1: ['B', 'F', 'D'], 2: ['F', 'B', 'D'], 3: ['F', 'D', 'B'] }[k]; const col = { F: AM, B: RD, D: LM };
  return ln(x, 60, x + 56, 60, W, 3) + pos.map((p, i) => { const px = x + i * 28; return p === 'F' ? pa(`M${px} 62 l-7 14 h14 z`, AM, 2, op(AM, .3)) : p === 'B' ? rc(px - 8, 44, 16, 14, op(RD, .4), RD, 2, 2) : ar(px, 30, px, 56, LM, 2.2); }).join(''); };
  return S(one(14, 1) + one(93, 2) + one(172, 3),
    t(41, 100, 'Kelas 1', CY, 10) + t(41, 113, 'F di tengah', W, 8.5) + t(41, 126, '✂️ gunting', W, 8.5) + t(120, 100, 'Kelas 2', CY, 10) + t(120, 113, 'B di tengah', W, 8.5) + t(120, 126, '🛒 kereta sorong', W, 8.5) + t(199, 100, 'Kelas 3', CY, 10) + t(199, 113, 'D di tengah', W, 8.5) + t(199, 126, '🥢 penyepit', W, 8.5) + t(120, 146, 'F fulkrum • B beban • D daya', AM, 9)); },
momen: () => S(ln(20, 70, 220, 70, W, 3.5) + pa('M120 72 l-10 20 h20 z', AM, 2, op(AM, .3)) + ar(200, 25, 200, 66, LM, 2.5) + ln(120, 100, 200, 100, CY, 1.5) + ln(120, 94, 120, 106, CY, 1.5) + ln(200, 94, 200, 106, CY, 1.5),
  t(208, 30, 'F', LM, 13, 'start') + t(160, 116, 'd (jarak ⟂ dari fulkrum)', CY, 9) + t(120, 140, 'Momen = F × d   (Nm)', W, 11)),
tekanan: () => S(rc(20, 100, 200, 30, op(AM, .25), AM, 2, 2) + em(65, 80, '👠', 32) + em(175, 80, '🥾', 32) + ln(55, 99, 55, 112, RD, 3) + rc(155, 97, 40, 8, op(LM, .5), LM, 1.5, 3),
  t(65, 30, 'luas KECIL', RD, 10) + t(65, 44, '= tekanan TINGGI', RD, 9) + t(175, 30, 'luas BESAR', LM, 10) + t(175, 44, '= tekanan RENDAH', LM, 9) + t(120, 146, 'Tekanan = Daya ÷ Luas  (Pa)', W, 10)),
tekCecair: () => S(pa('M60 15 V135 H130 V15', CY, 2.5) + `<rect x="61" y="25" width="68" height="109" fill="${op(BL, .3)}"/>` + [[50, 30], [85, 55], [118, 85]].map(([y, l]) => pa(`M130 ${y} Q${130 + l * .6} ${y} ${130 + l} ${y + 40 + l * .2}`, BL, 2.5)).join(''),
  t(215, 40, 'cetek: pancut dekat', W, 8.5, 'end') + t(225, 134, 'dalam: pancut JAUH', LM, 9, 'end') + t(30, 147, 'tekanan ↑ apabila kedalaman ↑', AM, 9, 'start')),
/* ---------------- T2 BAB 9 ---------------- */
pindahHaba: (h) => S(
  (!h || h === 'k' ? ln(20, 40, 110, 40, AM, 6) + ci(20, 40, 8, op(RD, .6), RD, 2) : ln(20, 40, 110, 40, DM, 3)) +
  pa('M140 30 Q185 10 200 40 Q215 70 185 70 Q150 70 160 45', hl(!h || h === 'p', CY), !h || h === 'p' ? 2.5 : 1.3) + `<polygon points="160,45 154,54 166,53" fill="${hl(!h || h === 'p', CY)}"/>` +
  ci(55, 110, 16, op(hl(!h || h === 's', AM), .4), hl(!h || h === 's', AM), 2) + [0, 1, 2].map(i => pa(`M78 ${100 + i * 10} q10 -6 20 0 t20 0 t20 0 t20 0`, hl(!h || h === 's', RD), 1.8)).join(''),
  t(65, 22, 'KONDUKSI (pepejal)', hl(!h || h === 'k', AM), 9) + t(180, 90, 'PEROLAKAN', hl(!h || h === 'p', CY), 9) + t(180, 102, '(cecair & gas)', hl(!h || h === 'p', CY), 8) + t(160, 140, 'SINARAN (tanpa medium)', hl(!h || h === 's', RD), 9)),
bayu: (m) => { const siang = m !== 'darat';
  return S(rc(10, 100, 110, 40, op(siang ? AM : DM, .35), siang ? AM : DM, 2, 2) + rc(120, 104, 110, 36, op(BL, .35), BL, 2, 2) + em(30, 24, siang ? '☀️' : '🌙', 20) +
    (siang ? ar(200, 90, 70, 90, CY, 2.5) + pa('M60 86 Q55 40 120 38 Q190 40 200 70', W, 1.5, 'none', 'stroke-dasharray="4 4"') : ar(60, 90, 190, 90, CY, 2.5) + pa('M200 86 Q205 40 120 38 Q50 40 40 70', W, 1.5, 'none', 'stroke-dasharray="4 4"')),
    t(65, 125, 'DARAT', W, 10) + t(175, 125, 'LAUT', W, 10) + t(130, 80, siang ? 'BAYU LAUT (siang)' : 'BAYU DARAT (malam)', CY, 10) + t(120, 147, siang ? 'darat panas cepat → udara naik' : 'laut lebih panas → udara naik', W, 9)); },
permukaan: () => S(rc(40, 40, 50, 80, '#151515', '#555', 2, 6) + rc(150, 40, 50, 80, op(W, .85), W, 2, 6) + ar(40, 15, 60, 38, AM, 2) + ar(70, 15, 75, 38, AM, 2) + ar(150, 15, 165, 38, AM, 2) + ar(172, 38, 200, 12, AM, 2),
  t(65, 135, 'HITAM PUDAR', W, 9.5) + t(65, 147, 'serap & pancar BAIK', LM, 8.5) + t(175, 135, 'PUTIH BERKILAT', W, 9.5) + t(175, 147, 'pantul haba', CY, 8.5)),
/* ---------------- T2 BAB 10 ---------------- */
gelombang: (m) => { const wv = (y, A, n, c) => { let d = `M15 ${y}`; for (let x = 0; x <= 210; x += 3) d += ` L${15 + x} ${(y - A * Math.sin(x / 210 * n * 2 * Math.PI)).toFixed(1)}`; return pa(d, c, 2.5); };
  return m === 'f' ? S(wv(40, 16, 2, CY) + wv(105, 16, 6, MG), t(120, 72, 'frekuensi RENDAH → nada rendah', CY, 9) + t(120, 140, 'frekuensi TINGGI → LANGSING', MG, 9))
    : S(wv(40, 8, 3, CY) + wv(105, 26, 3, MG), t(120, 66, 'amplitud kecil → perlahan', CY, 9) + t(120, 145, 'amplitud BESAR → NYARING', MG, 9)); },
sonar: () => S(rc(0, 40, 240, 100, op(BL, .2), 'none', 0, 0) + pa('M10 125 Q60 112 120 128 T230 120 V150 H10 Z', AM, 2, op(AM, .3)) + em(90, 30, '🚢', 30) + [12, 24, 36].map(r => pa(`M${90 - r} ${52 + r} Q90 ${60 + r * 1.4} ${90 + r} ${52 + r}`, CY, 1.8)).join('') + ar(110, 52, 125, 118, CY, 1.6) + ar(130, 118, 116, 54, LM, 1.6),
  t(205, 70, 'ultrabunyi', CY, 9) + t(205, 84, 'pantul (gema)', LM, 9) + t(120, 147, 'kedalaman = laju × masa ÷ 2', W, 9)),
dengar: () => S(rc(20, 50, 60, 30, op(DM, .3), DM, 1.5, 4) + rc(80, 50, 80, 30, op(LM, .3), LM, 2.5, 4) + rc(160, 50, 60, 30, op(MG, .3), MG, 1.5, 4) + em(120, 30, '👂', 20) + em(190, 30, '🦇', 20) + em(50, 30, '🐘', 20),
  t(80, 96, '20 Hz', W, 9) + t(160, 96, '20 000 Hz', W, 9) + t(120, 70, 'MANUSIA', '#0d1a00', 10) + t(190, 70, 'ultrabunyi', W, 8.5) + t(50, 70, 'infrabunyi', W, 8.5) + t(120, 128, 'had pendengaran manusia', AM, 10)),
/* ---------------- T2 BAB 11 ---------------- */
hayatBintang: (m) => { const big = m === 'besar', med = m === 'sederhana';
  const N = (x, y, s, c, on, fz = 8) => rc(x - 27, y - 11, 54, 22, op(hl(on, c), on ? .18 : .04), hl(on, c), on ? 2 : 1, 11) + t(x, y + 3.5, s, on ? W : DM, fz);
  return S(ar(57, 75, 64, 75, W, 1.4) + ar(119, 68, 128, 48, hl(!big, AM), 1.4) + ar(119, 82, 128, 102, hl(!med, RD), 1.4) + ar(179, 40, 186, 40, hl(!big, AM), 1.2) + ar(179, 106, 186, 98, hl(!med, RD), 1.2) + ar(179, 114, 186, 126, hl(!med, RD), 1.2),
    N(30, 75, 'Nebula', VI, true) + N(92, 75, 'Bintang', AM, true) + N(152, 40, 'Raksasa merah', RD, !big, 6.6) + N(152, 110, 'Supernova', MG, !med) + t(189, 43, 'kerdil putih', hl(!big, W), 7.5, 'start') + t(189, 101, 'b. neutron', hl(!med, W), 7.5, 'start') + t(189, 131, 'lohong hitam', hl(!med, W), 7.5, 'start') + t(120, 16, med ? 'Bintang sederhana (cth. Matahari)' : big ? 'Bintang sangat besar' : 'Kitaran hidup bintang', W, 10)); },
galaksi: () => S(ci(120, 75, 8, op(AM, .9), AM, 1) + [0, 180].map(r => pa('M120 75 C150 60 170 90 150 110 C120 135 80 110 80 80 C80 45 130 30 165 45', VI, 3, 'none', `transform="rotate(${r} 120 75)" opacity=".9"`)).join('') + Array.from({ length: 40 }, (_, i) => ci(20 + (i * 53) % 200, 10 + (i * 37) % 130, .9 + (i % 3) * .5, W, 'none', 0)).join('') + ci(152, 104, 3, LM, 'none'),
  t(166, 108, 'Sistem Suria kita', LM, 8.5, 'start') + t(120, 146, 'Bima Sakti – galaksi BERPILIN', W, 9.5)),
warnaBintang: () => S(['#6aa8ff', '#cfe0ff', '#fff4b0', '#ffb36b', '#ff6b5b'].map((c, i) => ci(28 + i * 46, 62, 14 + (i === 0 ? 4 : 0), op(c, .9), c, 0)).join('') + ar(200, 100, 40, 100, RD, 2.5),
  t(28, 92, 'biru', W, 9) + t(74, 92, 'putih', W, 9) + t(120, 92, 'kuning', W, 9) + t(166, 92, 'jingga', W, 9) + t(212, 92, 'merah', W, 9) + t(120, 122, 'semakin PANAS ⬅', RD, 10) + t(120, 140, 'Matahari = bintang kuning', AM, 9)),
buruj: () => { const P = [[80, 25], [160, 30], [104, 72], [120, 75], [136, 78], [70, 125], [170, 128]]; return S(pa('M80 25 L104 72 L120 75 L136 78 L160 30 M104 72 L70 125 M136 78 L170 128', CY, 1.2, 'none', 'opacity=".6"') + P.map(([x, y], i) => ci(x, y, i > 1 && i < 5 ? 4 : 5, W, 'none')).join(''), t(120, 100, 'tali pinggang Orion', AM, 9) + t(225, 146, 'Buruj Orion (Belantik)', W, 9, 'end')); },
/* ---------------- T2 BAB 12 ---------------- */
suria: (m) => { const pl = [['U', 3, '#b3b3b3'], ['Z', 4.5, '#ffcf87'], ['B', 4.8, '#4fa8ff'], ['M', 3.8, '#ff6b4a'], ['Mu', 11, '#ffb070'], ['Zu', 9, '#ffd98a'], ['Ur', 6.5, '#7fe8ff'], ['N', 6.3, '#4f6bff']];
  return S(`<circle cx="-12" cy="75" r="34" fill="${op(AM, .9)}"/>` + pl.map(([n, r, c], i) => { const x = 36 + i * 27, on = !m || (m === 'dalam' ? i < 4 : i >= 4); return ci(x, 75, r, on ? c : op(c, .25), on ? c : DM, i === 5 ? 0 : 1) + (i === 5 ? el(x, 75, 15, 4, 'none', on ? c : DM, 1.5) : ''); }).join(''),
    pl.map(([n], i) => t(36 + i * 27, 102, n, (!m || (m === 'dalam' ? i < 4 : i >= 4)) ? W : DM, 9)).join('') + t(120, 30, m === 'dalam' ? 'Planet DALAMAN – berbatu' : m === 'luar' ? 'Planet LUARAN – gergasi gas' : 'Utarid → Neptun', m ? AM : W, 10) + t(120, 140, 'Musytari terbesar • Zuhrah paling panas', W, 8.5)); },
orbit: () => S(el(120, 78, 92, 50, 'none', DM, 1.5, 'stroke-dasharray="4 4"') + ci(120, 78, 16, op(AM, .9), AM, 1) + ci(212, 78, 9, op(BL, .9), BL, 1) + pa('M200 62 A16 16 0 1 1 224 66', LM, 1.8) + `<polygon points="224,66 218,58 228,60" fill="${LM}"/>` + ar(120, 28, 108, 28, CY, 2),
  t(120, 18, 'PEREDARAN = 365¼ hari (1 tahun)', CY, 9) + t(236, 136, 'PUTARAN = 24 jam', LM, 9, 'end') + t(236, 147, '(siang & malam)', LM, 8.5, 'end')),
/* ---------------- T2 BAB 13 ---------------- */
meteor: () => S(pa('M10 140 Q120 95 230 140', CY, 2, op(CY, .1)) + pa('M10 125 Q120 75 230 125', CY, 1, 'none', 'stroke-dasharray="3 4"') + ci(30, 22, 5, op(DM, .9), W, 1.5) + pa('M60 50 L120 88', AM, 4) + pa('M60 50 L120 88', RD, 9, 'none', 'opacity=".35"') + ci(150, 118, 5, op(DM, .9), AM, 2),
  t(42, 22, 'meteoroid (angkasa)', W, 9, 'start') + t(135, 76, 'METEOR – terbakar', AM, 9, 'start') + t(162, 140, 'METEORIT – sampai ke Bumi', W, 8.5, 'start').replace('x="162"', 'x="100"') + t(220, 110, 'atmosfera', CY, 8, 'end')),
lingkaran: () => S(ci(120, 75, 10, op(AM, .9), AM, 1) + ci(120, 75, 34, 'none', DM, 1) + el(120, 75, 88, 62, 'none', DM, 1) + Array.from({ length: 60 }, (_, i) => { const a = i / 60 * 2 * Math.PI, r = 52 + (i * 7) % 18; return ci((120 + r * Math.cos(a)).toFixed(1), (75 + r * Math.sin(a) * .9).toFixed(1), 1.2, '#c9b38a', 'none', 0); }).join('') + ci(154, 75, 4, '#ff6b4a', 'none', 0) + ci(208, 75, 8, '#ffb070', 'none', 0),
  t(154, 66, 'Marikh', '#ff6b4a', 8) + t(208, 64, 'Musytari', '#ffb070', 8) + t(120, 147, 'Lingkaran Asteroid', W, 10).replace('y="147"', 'y="146"')),
komet: () => S(ci(25, 75, 14, op(AM, .9), AM, 1) + `<path d="M150 75 L235 40 L235 110 Z" fill="${op(CY, .18)}"/>` + pa('M150 75 L235 52 M150 75 L235 75 M150 75 L235 98', CY, 1.2, 'none', 'opacity=".7"') + ci(150, 75, 14, op(W, .2), W, 1.5) + ci(150, 75, 5, W, 'none'),
  t(25, 100, 'Matahari', AM, 9) + t(150, 104, 'koma', W, 9) + t(150, 58, 'nukleus', W, 9).replace('y="58"', 'y="56"') + t(212, 130, 'ekor JAUH dari Matahari', CY, 9, 'end').replace('x="212"', 'x="236"'))
};

/* ---------- peta kad → gambar ---------- */
const G = {
'1-1': ['🔬🧪🔭', '🧬⚗️🌍', 'svg:hazard', '🥼🥽🚫🍔', '📏⚖️⏱️🌡️⚡', '🔢✖️🔟', '📏📐🔩', '⚖️⏱️🌡️🧪', 'svg:parallax', '🎯✅', '🎯🎯🎯', '🔍🌡️', '⚠️📉🔁', 'svg:density', 'svg:displace', 'svg:langkah', '🎚️📊🔒', '🤝🧐💡'],
'1-2': ['🔬🧫', 'svg:selH:mem', 'svg:selH:sito', 'svg:selH:nuk', 'svg:selH:mito', 'svg:selT:dind', 'svg:selT:klo', 'svg:selT:vak', 'svg:selBand', '🦠1️⃣', '🧍🌳🍄', '🩸🧠💪', '🌱🍃💧', 'svg:organisasi', 'svg:respirasi', 'svg:foto', 'svg:duaProses'],
'1-3': ['⚖️🌡️💧', '🧬⚙️🌡️', '🔄🧠✅', 'svg:kulit:panas', 'svg:kulit:sejuk', '🫘🧠💧', '🥤🥤🚽', '☀️🥵🏜️', '🏃‍♀️🫁💨', '🌿⚖️', 'svg:transpirasi', '🐘🐻‍❄️🐪🐕'],
'1-4': ['👫🧬👶', '🦠➗🦠', 'svg:dedua', 'svg:tunas', '🍄💨', '⭐✂️⭐', '🥔🫚🧅🍓', '♂️🧬', '♀️🧬', 'svg:gamet', 'svg:kitarHaid', 'svg:senyawa', '🤰🔗👶', '🥗🚭🚫🍺', '🩺🧪🧫', 'svg:bunga', '🐝🌸🌬️', '🌸➜🍎', 'svg:biji', '💧💨🌡️🌱'],
'1-5': ['⚖️📦🪨💧', '💡🔊🔥', '🌱🐣🐾', '📏🌡️💧', '🔥🧲🍂', 'svg:keadaan', 'svg:keadaan:p', 'svg:keadaan:c', 'svg:keadaan:g', 'svg:resapan', 'svg:ubahKeadaan:serap', 'svg:ubahKeadaan:bebas', 'svg:ubahKeadaan:sub', '💧♨️🫧', 'svg:lengkung', '⚖️🧊💧'],
'1-6': ['svg:atom', 'svg:atom', '🧱⚛️', '💧🫧⚛️', 'svg:jadual', 'svg:jadual', '✨🔩⚡', '🪨🪵🫥', '🔩🥇🧪🟡', 'svg:campurSebat', 'svg:turas', 'svg:campurSebat', '🧂💧🫧', '🆚🧪'],
'1-7': ['svg:pai', '🌬️🧪', '🫁🏥🤿', '🌾🥫❄️', '🌿🧯🥤', '🎈💡🔦', '🪵🔥🥛', 'svg:kitarKarbon', 'svg:kitarKarbon', '🔥💡', 'svg:apiTiga', '🔵🔥🟡💨', '🏭🚗🌫️', '☔🌍🌡️😷', '🚌☀️🌳'],
'1-8': ['svg:cerminSatah', 'svg:cekung', 'svg:cembung', '💡➡️⚡', 'svg:bayang', 'svg:pantulan', 'svg:biasan', 'svg:pensel', 'svg:prisma', 'svg:langit', 'svg:rgb', '🎨🔴🟢🔵', 'svg:periskop', '🏍️🦺✨'],
'1-9': ['🌍💧🌬️🌳', 'svg:lapisBumi', 'svg:atmos', '🌋🪨', '🏖️🐚🪨', '💎🪨🔥', 'svg:kitarBatu', '☀️🌧️🏞️', '🌋🌐💥', '🌊🌋⛰️', '⏳🌍', '🦖🐚🦴', '💧⛽⛏️', '♨️🛢️🚇'],
'2-1': ['🦋🌺🐯🍄', '🍚💊🌲🏝️', '🪓🔫🏭', '🌳🛡️🐢', '🗂️🔍', '🐟🐦🐸🦎🐒', '🐛🕷️🐌🪼', '🐄🐋🦇', '🦜🥚', '🐊🐍🐢', '🐸💧', '🐠🌊', 'svg:daun', '🌿🍄🌲', 'svg:dikotomi'],
'2-2': ['svg:hierarki', '🏞️🌳🐸', '🌿☀️', '🐇🦁🐻', '🍄🦠🍂', 'svg:rantai', '🕸️🐍🦅🐸', 'svg:piramid', 'svg:piramid', 'svg:kitarKarbon', 'svg:kitarAir', '🦉🐭', '🐝🌸', '🦈🐟', '🦟🩸', '🦌⚔️🦌', '☀️🌡️💧🪨', '🦉🌴🐀', '🪓🌧️♻️'],
'2-3': ['🍚🍗🧈🥕🧂🥦💧', '🍚🍞🥔', '🐟🥚🥩', '🧈🥑🫒', '🥕🍊☀️', '🥛🥬🧂', '🥦🌾💧', 'svg:pinggan', '👶🏋️👵🌡️', '🔥📊', '⚠️🍔🍬', 'svg:usus', 'svg:usus:perut', 'svg:usus:hati', 'svg:usus:kecil', 'svg:vilus', 'svg:usus:besar'],
'2-4': ['🤧🦠➡️👥', '🫀🩸🍬', '🦠🧫🍄', '🤧🍽️🤝🦟', '🦟🪰🐀', '🧼💉🗑️', 'svg:perisai:1', 'svg:perisai:2', 'svg:perisai:3', 'svg:imun', 'svg:imun:as', 'svg:imun:ab', 'svg:imun:ps', 'svg:imun:pb', '💊🦠🚫'],
'2-5': ['💧🌡️🧊', 'svg:aisApung', '🧂💧🌡️', '🍲⛰️', 'svg:elektrolisis', '💥🔥🪵', '☀️🌬️👕', 'svg:larutan', 'svg:larutan', '🟤💧', '⚖️🥄💧', '♨️🥄🧂', '🧴💅🎨', '🔥🧪♨️', 'svg:loji', '🦷✨', '🏭🛢️🐟'],
'2-6': ['🍋🧪', '🔩🫧🧪', '🍋🍎🥛', '🧼🪥', '🧼🥚🧽', '💧🧪', 'svg:ph', 'svg:litmus', '🥬🌺🟣', 'svg:neutral', '💊🪥', '🐝🌾🧂'],
'2-7': ['🎈⚡💇', 'svg:cas', '⚡🌐', '🌩️⚡🏢', '🔋➡️💡', '🔋⚡', '🧵⛔', 'svg:ohm', 'svg:litar:siri', 'svg:litar:selari', '🔌🧤', 'svg:magnet', 'svg:magnet', 'svg:elektromagnet', 'svg:elektromagnet', '🔔🏗️🚄🔊'],
'2-8': ['👐⬅️➡️', '⚽💥🏏', 'svg:dayaBlok', '⚖️🌍🌕', 'svg:dayaBlok', '👟🧊🛞', '🛢️⚙️🚀', 'svg:apungan', '🚢🎈🦺', '🪛⚖️', 'svg:tuasKelas', 'svg:momen', 'svg:tekanan', '🎈🔥', '🥤🪀💉', 'svg:tekCecair'],
'2-9': ['🌡️🔥', '🔥➡️🧊', '☕🥛⚖️', 'svg:pindahHaba:k', 'svg:pindahHaba:p', 'svg:pindahHaba:s', 'svg:bayu:laut', 'svg:bayu:darat', '🔥↔️❄️', '🌡️🛤️🌉', 'svg:permukaan', '👕☀️🧊', '🍵🫖🔒'],
'2-10': ['🥁🎸🔊', '🔔🌑', '🚀⚡🌩️', '🧱🪟🛋️', 'svg:gelombang:a', 'svg:gelombang:f', 'svg:dengar', '🦇🐬🐕', '⛰️🗣️🔁', 'svg:sonar', '🤰🩻💍', '🔇🎧'],
'2-11': ['⭐☀️', '☁️✨🌫️', 'svg:hayatBintang', 'svg:hayatBintang:sederhana', 'svg:hayatBintang:besar', '🕳️⚫', '⭐🌟💫', 'svg:warnaBintang', 'svg:buruj', 'svg:galaksi', 'svg:galaksi', '🌌✨🪐', '💡📏🌌'],
'2-12': ['svg:suria', 'svg:suria', 'svg:suria:dalam', 'svg:suria:luar', '🪐🔥💍', '🌍💧🌳', '🪨❄️', 'svg:orbit', '☀️🧲🪐', '🌍↔️☀️', '☀️🔥', '🌕🌑'],
'2-13': ['svg:meteor', 'svg:meteor', 'svg:meteor', 'svg:lingkaran', 'svg:komet', 'svg:komet', '☄️🔭', '💥🦖🌊', '🌕🕳️', '🔭🛰️']
};

window.gambarKad = function (t, b, i, fallback) {
  const k = (G[t + '-' + b] || [])[i];
  if (k && k.indexOf('svg:') === 0) {
    const [, nm, arg] = k.split(':');
    if (L[nm]) { try { return { svg: true, html: L[nm](arg) }; } catch (e) { /* jatuh ke emoji */ } }
  }
  const e = k && k.indexOf('svg:') !== 0 ? k : (fallback || '✨');
  const list = Array.from(e.matchAll(/\p{Extended_Pictographic}(️|‍\p{Extended_Pictographic}️?|[\u{1F3FB}-\u{1F3FF}])*|[0-9]️⃣|[➜➡⬅↔✖]️?/gu)).map(m => m[0]).slice(0, 5);
  return { svg: false, html: `<div class="emo n${list.length}">${list.map((x, j) => `<span style="--d:${j * .35}s">${x}</span>`).join('')}</div>` };
};
window.GAMBAR_DIAG = L;
})();

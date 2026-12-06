/* =========================================================
   SAINS MATRIKS F3 2027 - Frontend
   Murid: nota flipcard, arena permainan, papan juara, sijil
   Ibu bapa: pemantauan anak | Guru: urus murid & tetapan
   ========================================================= */
'use strict';
const K = window.KANDUNGAN || {};
const API = window.API_URL || '';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const app = $('#app'), nav = $('#nav');

/* ---------- storan ---------- */
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* abaikan */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } }
};
const S = {
  sesi: LS.get('sm_sesi', null),
  info: LS.get('sm_info', { nama_app: 'Sains Matriks F3 2027', markah_lulus: 60 }),
  kem: LS.get('sm_kem', null),
  t: LS.get('sm_t', 1),
  bunyi: LS.get('sm_bunyi', true),
  gtab: 'murid', gdata: null, gfilter: { q: '', kelas: '' },
  stop: null, ip: null
};

/* ---------- utiliti ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function getBab(t, b) { return (K[t] || []).find(x => x.no === Number(b)); }
function shortB(s, max = 110) {
  s = String(s); const m = s.match(/^(.+?[.!?])(\s|$)/);
  let r = m && m[1].length >= 25 ? m[1] : s;
  if (r.length > max) r = r.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
  return r;
}
function tarikhBM(s) {
  if (!s) return '-';
  const bln = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
  const m = String(s).match(/(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/);
  if (!m) return esc(s);
  return `${Number(m[3])} ${bln[Number(m[2]) - 1]} ${m[1]}${m[4] ? ', ' + m[4] + ':' + m[5] : ''}`;
}
function jumlahBab() { return (K[1] || []).length + (K[2] || []).length; }
function minLulus() { return Number(S.info.markah_lulus) || 60; }
function toast(msg, bad) {
  const t = $('#toast'); t.textContent = msg; t.className = 'on' + (bad ? ' bad' : '');
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.className = ''; }, 2800);
}

/* ---------- pangkat XP ---------- */
const RANK = [
  { n: 'Perunggu', xp: 0, c: '#ff9f43', i: '🥉' }, { n: 'Perak', xp: 300, c: '#d6e2f0', i: '🥈' },
  { n: 'Emas', xp: 800, c: '#ffd60a', i: '🥇' }, { n: 'Platinum', xp: 1500, c: '#5eead4', i: '💠' },
  { n: 'Berlian', xp: 2500, c: '#60a5fa', i: '💎' }, { n: 'Legenda', xp: 4000, c: '#e879f9', i: '👑' },
  { n: 'Mitos Sains', xp: 6000, c: '#ff4d6d', i: '🔥' }
];
function rank(xp) {
  xp = Number(xp) || 0; let i = 0;
  RANK.forEach((r, j) => { if (xp >= r.xp) i = j; });
  const cur = RANK[i], nxt = RANK[i + 1];
  return { cur, nxt, i, pct: nxt ? Math.round((xp - cur.xp) / (nxt.xp - cur.xp) * 100) : 100 };
}
function rankChip(xp) { const r = rank(xp).cur; return `<span class="rank" style="color:${r.c}">${r.i} ${r.n}</span>`; }

/* ---------- bunyi & kesan ---------- */
let AC;
function beep(type) {
  if (!S.bunyi) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [[660, .07], [990, .12]], no: [[220, .16], [150, .22]], win: [[523, .1], [659, .1], [784, .1], [1047, .28]], tap: [[880, .035]], lose: [[392, .15], [330, .15], [262, .3]] }[type] || [];
    let tt = AC.currentTime;
    seq.forEach(([f, d]) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type === 'no' || type === 'lose' ? 'sawtooth' : 'square'; o.frequency.value = f;
      g.gain.setValueAtTime(.06, tt); g.gain.exponentialRampToValueAtTime(.001, tt + d);
      o.connect(g); g.connect(AC.destination); o.start(tt); o.stop(tt + d); tt += d;
    });
  } catch (e) { /* tiada bunyi */ }
}
function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* */ } }
function confetti() {
  const cv = $('#confetti'), ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#22e5ff', '#ff3df2', '#b6ff3b', '#ffc93c', '#8b5cf6', '#2bff9a'];
  const P = Array.from({ length: 140 }, () => ({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .5, r: 4 + Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)], vy: 2 + Math.random() * 4, vx: -2 + Math.random() * 4, a: Math.random() * 6 }));
  let f = 0;
  (function loop() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    P.forEach(p => { p.y += p.vy; p.x += p.vx; p.a += .1; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 8; ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); ctx.restore(); });
    if (++f < 180) requestAnimationFrame(loop); else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* ---------- API ---------- */
async function api(action, data = {}, opt = {}) {
  if (!API || API.indexOf('https://') !== 0) throw new Error('URL backend belum ditetapkan dalam fail config.js.');
  const body = JSON.stringify(Object.assign({ action, token: S.sesi && S.sesi.token }, data));
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), opt.timeout || 30000);
  let res;
  try {
    res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, signal: ctl.signal });
  } catch (e) {
    const er = new Error(navigator.onLine ? 'Tidak dapat menghubungi pelayan. Cuba lagi sebentar.' : 'Tiada sambungan internet.');
    er.net = true; throw er;
  } finally { clearTimeout(tm); }
  let j;
  try { j = await res.json(); } catch (e) { throw new Error('Jawapan pelayan tidak sah. Pastikan Web App di-deploy dengan akses "Anyone".'); }
  if (!j.ok) {
    if (j.error === 'SESI_TAMAT') { logout(true); throw new Error('Sesi tamat. Sila log masuk semula.'); }
    throw new Error(j.error || 'Ralat tidak diketahui.');
  }
  return j.data;
}
function busy(btn, on, label) {
  if (!btn) return;
  if (on) { btn.dataset.l = btn.innerHTML; btn.disabled = true; btn.innerHTML = '⏳ ' + (label || 'Sebentar…'); }
  else { btn.disabled = false; if (btn.dataset.l) btn.innerHTML = btn.dataset.l; }
}

/* ---------- sesi ---------- */
function setSesi(s) { S.sesi = s; LS.set('sm_sesi', s); }
function logout(silent) {
  S.sesi = null; S.kem = null; S.gdata = null;
  LS.del('sm_sesi'); LS.del('sm_kem');
  if (!silent) toast('Anda telah log keluar.');
  go('#/login');
}
function homeOf(role) { return role === 'murid' ? '#/lobi' : role === 'ibubapa' ? '#/ibubapa' : role === 'guru' ? '#/guru' : '#/login'; }

async function refreshKem() {
  const d = await api('kemajuan');
  S.kem = d; LS.set('sm_kem', d);
  if (d.markah_lulus) { S.info.markah_lulus = d.markah_lulus; LS.set('sm_info', S.info); }
  return d;
}
function kemBab(t, b) { return (S.kem && S.kem.bab && S.kem.bab[t + '-' + b]) || { nota: false, terbaik: 0, percubaan: 0, lulus: false, masa: 0 }; }
function babSiap(kem, t, b) { const x = kem && kem.bab && kem.bab[t + '-' + b]; return !!(x && x.nota && x.lulus); }
function kiraSiap(kem, t) {
  let n = 0; const ts = t ? [t] : [1, 2];
  ts.forEach(tt => (K[tt] || []).forEach(b => { if (babSiap(kem, tt, b.no)) n++; }));
  return n;
}

/* ---------- rekod aktiviti (dengan baris gilir luar talian) ---------- */
function applyLocal(r, xpDapat) {
  if (!S.kem) return;
  const key = r.t + '-' + r.bab, min = minLulus();
  const x = S.kem.bab[key] || { nota: false, terbaik: 0, percubaan: 0, lulus: false, masa: 0 };
  if (r.bab > 0) {
    if (r.mod === 'nota') x.nota = true;
    if (r.mod === 'boss') { const p = Math.round(r.skor / r.jumlah * 100); x.percubaan++; x.terbaik = Math.max(x.terbaik, p); if (x.terbaik >= min) x.lulus = true; }
    x.masa += r.masa; S.kem.bab[key] = x;
  }
  if (xpDapat) S.kem.profil.xp = (Number(S.kem.profil.xp) || 0) + xpDapat;
  S.kem.sejarah = [{ masa: new Date().toISOString().slice(0, 16).replace('T', ' '), t: r.t, bab: r.bab, mod: r.mod, skor: r.skor, jumlah: r.jumlah, peratus: r.jumlah ? Math.round(r.skor / r.jumlah * 100) : 0, xp: xpDapat || 0 }].concat(S.kem.sejarah || []).slice(0, 40);
  S.kem.statistik.bab_selesai = kiraSiap(S.kem);
  LS.set('sm_kem', S.kem);
}
async function simpanAktiviti(r) {
  try {
    const d = await api('simpan', r);
    applyLocal(r, d.xp_dapat);
    if (S.kem) { S.kem.profil.xp = d.xp; LS.set('sm_kem', S.kem); }
    return d;
  } catch (e) {
    if (e.net) {
      const q = LS.get('sm_antrian', []); q.push(r); LS.set('sm_antrian', q);
      applyLocal(r, 0);
      return { offline: true, xp_dapat: 0 };
    }
    throw e;
  }
}
async function flushQueue() {
  const q = LS.get('sm_antrian', []);
  if (!q.length || !S.sesi || S.sesi.role !== 'murid' || !navigator.onLine) return;
  const baki = [];
  for (const r of q) { try { await api('simpan', r); } catch (e) { if (e.net) baki.push(r); } }
  LS.set('sm_antrian', baki);
  if (baki.length < q.length) { toast('✅ ' + (q.length - baki.length) + ' rekod luar talian telah dihantar.'); refreshKem().catch(() => {}); }
}
window.addEventListener('online', flushQueue);

/* ---------- modal (butang Back Android menutup modal) ---------- */
function openModal(html) {
  const m = $('#modal'); m.innerHTML = `<div class="box">${html}</div>`; m.classList.remove('hide');
  history.pushState({ modal: 1 }, '');
  m.onclick = e => { if (e.target === m) closeModal(); };
  return $('.box', m);
}
function closeModal() { if (!$('#modal').classList.contains('hide')) history.back(); }
window.addEventListener('popstate', () => { const m = $('#modal'); if (!m.classList.contains('hide')) { m.classList.add('hide'); m.innerHTML = ''; } });

/* ---------- nav ---------- */
function setNav(active) {
  if (!active) { nav.classList.add('hide'); app.classList.add('nonav'); return; }
  app.classList.remove('nonav'); nav.classList.remove('hide');
  const items = [['lobi', '🏠', 'Lobi'], ['nota', '📚', 'Nota'], ['arena', '🎮', 'Arena'], ['juara', '🏆', 'Juara'], ['sijil', '📜', 'Sijil']];
  nav.innerHTML = `<div class="in">${items.map(([k, i, l]) => `<a href="#/${k}" class="${active === k ? 'on' : ''}" ${active === k ? 'aria-current="page"' : ''}><span>${i}</span>${l}</a>`).join('')}</div>`;
}
function layout(opt = {}) { app.classList.toggle('wide', !!opt.wide); setNav(opt.nav || null); window.scrollTo(0, 0); }
function segT(t) {
  return `<div class="seg ${t === 2 ? 't2' : ''}" role="tablist">
    <button role="tab" data-t="1" class="${t === 1 ? 'on' : ''}" aria-selected="${t === 1}">🔷 Tingkatan 1</button>
    <button role="tab" data-t="2" class="${t === 2 ? 'on' : ''}" aria-selected="${t === 2}">💗 Tingkatan 2</button></div>`;
}
function bindSeg(cb) { $$('.seg [data-t]').forEach(b => b.onclick = () => { S.t = Number(b.dataset.t); LS.set('sm_t', S.t); beep('tap'); cb(); }); }

/* ======================================================
   ROUTER
   ====================================================== */
const ROUTES = [
  [/^#\/login$/, vLogin, null], [/^#\/semak\/([A-Za-z0-9-]+)$/, vSemak, null],
  [/^#\/lobi$/, vLobi, 'murid'], [/^#\/nota$/, vNotaList, 'murid'], [/^#\/nota\/([12])\/(\d+)$/, vFlip, 'murid'],
  [/^#\/arena$/, vArena, 'murid'], [/^#\/arena\/([12])\/(\d+)$/, vMode, 'murid'],
  [/^#\/main\/(boss|kilat|padan|campur)\/([12])\/(\d+)$/, vGame, 'murid'],
  [/^#\/juara$/, vJuara, 'murid'], [/^#\/profil$/, vProfil, 'murid'],
  [/^#\/sijil$/, vSijilList, 'murid|ibubapa'], [/^#\/sijil\/(t1|t2|penuh)$/, vSijil, 'murid|ibubapa'],
  [/^#\/ibubapa$/, vIbubapa, 'ibubapa'],
  [/^#\/guru$/, vGuru, 'guru'], [/^#\/guru\/m\/([A-Za-z0-9]+)$/, vGuruMurid, 'guru']
];
function route() {
  if (S.stop) { try { S.stop(); } catch (e) { /* */ } S.stop = null; }
  const h = location.hash || '';
  const role = S.sesi && S.sesi.role;
  for (const [re, fn, need] of ROUTES) {
    const m = h.match(re);
    if (!m) continue;
    if (need && (!role || need.split('|').indexOf(role) < 0)) return go(role ? homeOf(role) : '#/login');
    if (!need && re.source.indexOf('login') >= 0 && role) return go(homeOf(role));
    return fn(...m.slice(1));
  }
  go(role ? homeOf(role) : '#/login');
}
window.addEventListener('hashchange', route);

/* ======================================================
   LOG MASUK
   ====================================================== */
function vLogin() {
  layout();
  let role = LS.get('sm_lastrole', 'murid');
  const draw = () => {
    app.innerHTML = `
    <div class="login-hero">
      <div class="logo-ring">⚛️</div>
      <span class="tag">ULANGKAJI SAINS T1 &amp; T2</span>
      <h1 class="title mt">${esc(S.info.nama_app || 'Sains Matriks F3 2027')}</h1>
      <p class="mut">Nota flipcard • Arena kuiz • Sijil digital</p>
    </div>
    <div class="card neon">
      <div class="seg" role="tablist" id="rsel">
        <button data-r="murid" class="${role === 'murid' ? 'on' : ''}">🎒 Murid</button>
        <button data-r="ibubapa" class="${role === 'ibubapa' ? 'on' : ''}">👪 Ibu Bapa</button>
        <button data-r="guru" class="${role === 'guru' ? 'on' : ''}">🧑‍🏫 Guru</button>
      </div>
      <form id="lf" autocomplete="on" novalidate>
        ${role !== 'guru' ? `<label class="f" for="lid">ID Murid</label>
        <input class="inp" id="lid" name="username" placeholder="cth. SM0001" autocapitalize="characters" autocomplete="username" required value="${esc(LS.get('sm_lastid', ''))}">` : ''}
        <label class="f" for="lpin">${role === 'murid' ? 'PIN Murid' : role === 'ibubapa' ? 'Kod Ibu Bapa' : 'Kata Laluan Guru'}</label>
        <div class="row"><input class="inp" id="lpin" name="password" type="password" autocomplete="current-password" autocapitalize="characters" placeholder="${role === 'guru' ? 'Kata laluan' : '6 aksara'}" required>
        <button type="button" class="ibtn" id="eye" aria-label="Tunjuk/sembunyi">👁️</button></div>
        <div class="err" id="lerr"></div>
        <button class="btn block mt" id="lbtn" type="submit">🚀 Log Masuk</button>
      </form>
      <p class="xs mut c mt">${role === 'ibubapa' ? 'ID Murid &amp; Kod Ibu Bapa diberi oleh guru dalam slip log masuk.' : role === 'murid' ? 'Lupa PIN? Minta guru set semula.' : 'Akses guru untuk urus murid &amp; tetapan.'}</p>
    </div>
    <div id="inst" class="mt c"></div>`;
    $$('#rsel button').forEach(b => b.onclick = () => { role = b.dataset.r; LS.set('sm_lastrole', role); draw(); });
    $('#eye').onclick = () => { const p = $('#lpin'); p.type = p.type === 'password' ? 'text' : 'password'; };
    $('#lf').onsubmit = async e => {
      e.preventDefault();
      const id = role !== 'guru' ? $('#lid').value.trim().toUpperCase() : '';
      const pin = $('#lpin').value.trim();
      const err = $('#lerr'); err.textContent = '';
      if (role !== 'guru' && !id) { err.textContent = 'Sila isi ID Murid.'; return; }
      if (!pin) { err.textContent = 'Sila isi ' + (role === 'guru' ? 'kata laluan.' : role === 'murid' ? 'PIN.' : 'Kod Ibu Bapa.'); return; }
      const btn = $('#lbtn'); busy(btn, true, 'Menyemak…');
      try {
        const d = await api('login', { role, id, pin: role === 'guru' ? pin : pin.toUpperCase() });
        if (id) LS.set('sm_lastid', id);
        setSesi(d);
        toast('Selamat datang, ' + String(d.nama || 'Guru').split(' ')[0] + '! 👋');
        go(homeOf(d.role));
      } catch (er) { err.textContent = er.message; busy(btn, false); buzz(120); }
    };
    showInstall($('#inst'));
  };
  draw();
}

/* ---------- pasang app (PWA) ---------- */
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.ip = e; const el = $('#inst'); if (el) showInstall(el); });
function showInstall(el) {
  if (!el || matchMedia('(display-mode: standalone)').matches) return;
  if (S.ip) {
    el.innerHTML = `<button class="btn am sm" id="ibtn">📲 Pasang sebagai App</button>`;
    $('#ibtn').onclick = async () => { S.ip.prompt(); await S.ip.userChoice.catch(() => {}); S.ip = null; el.innerHTML = ''; };
  } else if (/iphone|ipad/i.test(navigator.userAgent)) {
    el.innerHTML = `<p class="xs mut">📲 iPhone: tekan butang Kongsi ⬆️ kemudian "Add to Home Screen".</p>`;
  }
}

/* ======================================================
   MURID: LOBI
   ====================================================== */
function vLobi() {
  layout({ nav: 'lobi' });
  const draw = () => {
    const k = S.kem, p = (k && k.profil) || { nama: S.sesi.nama, kelas: S.sesi.kelas, xp: 0 };
    const r = rank(p.xp), siap = k ? kiraSiap(k) : 0, tot = jumlahBab(), pct = Math.round(siap / tot * 100);
    const st = (k && k.statistik) || { streak: 0, minit_minggu: 0 };
    // cadangan seterusnya
    let next = null;
    [1, 2].some(t => (K[t] || []).some(b => { if (!babSiap(k, t, b.no)) { next = { t, b }; return true; } return false; }));
    let nextHtml = '';
    if (next) {
      const x = kemBab(next.t, next.b.no);
      const link = x.nota ? `#/main/boss/${next.t}/${next.b.no}` : `#/nota/${next.t}/${next.b.no}`;
      nextHtml = `<a class="bab mt ${next.t === 2 ? 't2c' : ''}" href="${link}" style="text-decoration:none">
        <div class="ic">${next.b.ikon}</div><div class="nm"><small>MISI SETERUSNYA • T${next.t} Bab ${next.b.no}</small><b>${esc(next.b.tajuk)}</b>
        <small>${x.nota ? '⚔️ Tewaskan Boss Battle untuk siapkan bab ini' : '📚 Baca nota flipcard dahulu'}</small></div><span class="chip am">MULA ▶</span></a>`;
    } else nextHtml = `<div class="card neon-lm mt c"><b>🎉 Semua modul siap!</b><p class="mut sm">Tuntut sijil anda di tab Sijil.</p><a class="btn lm sm" href="#/sijil">📜 Lihat Sijil</a></div>`;

    app.innerHTML = `
    <div class="top">
      <a class="ava" href="#/profil" aria-label="Profil">${esc((p.nama || '?').charAt(0))}</a>
      <div class="sp" style="min-width:0"><div class="bold" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.nama)}</div>
      <div class="row xs mut">${esc(p.kelas || '')} ${rankChip(p.xp)}</div></div>
      <button class="ibtn" id="snd" aria-label="Bunyi">${S.bunyi ? '🔊' : '🔇'}</button>
    </div>
    <div class="card neon">
      <div class="row">
        <div class="ring" style="--p:${pct}"><div><div><b>${siap}</b><span class="xs mut">/ ${tot} bab</span></div></div></div>
        <div class="sp">
          <div class="disp xs mut">PANGKAT</div>
          <div class="bold" style="color:${r.cur.c};text-shadow:0 0 10px ${r.cur.c}">${r.cur.i} ${r.cur.n}</div>
          <div class="bar mt" style="margin-top:8px"><i style="width:${r.pct}%"></i></div>
          <div class="xs mut" style="margin-top:4px">${p.xp} XP ${r.nxt ? '• ' + (r.nxt.xp - p.xp) + ' XP lagi ke ' + r.nxt.n : '• Pangkat tertinggi!'}</div>
        </div>
      </div>
      <div class="g3 mt">
        <div class="stat card" style="padding:10px 4px"><b style="color:var(--am)">🔥${st.streak}</b><small>hari berturut</small></div>
        <div class="stat card" style="padding:10px 4px"><b style="color:var(--cy)">${st.minit_minggu}</b><small>minit minggu ini</small></div>
        <div class="stat card" style="padding:10px 4px"><b style="color:var(--lm)">${pct}%</b><small>kemajuan</small></div>
      </div>
    </div>
    ${nextHtml}
    <div class="sec">Pilih Aktiviti</div>
    <div class="g2">
      <a class="tile" href="#/nota" style="--tc:var(--cy)"><span class="em">📚</span><b>Nota Flipcard</b><small>${K[1].length + K[2].length} bab • ${[1, 2].reduce((a, t) => a + K[t].reduce((s, b) => s + b.kad.length, 0), 0)} kad</small></a>
      <a class="tile" href="#/arena" style="--tc:var(--rd)"><span class="em">🎮</span><b>Arena Kuiz</b><small>Boss Battle • Kilat • Padan</small></a>
      <a class="tile" href="#/juara" style="--tc:var(--am)"><span class="em">🏆</span><b>Papan Juara</b><small>Siapa raja XP?</small></a>
      <a class="tile" href="#/sijil" style="--tc:var(--lm)"><span class="em">📜</span><b>Sijil Saya</b><small>Siapkan semua modul</small></a>
    </div>
    <div id="inst" class="mt c"></div>`;
    $('#snd').onclick = () => { S.bunyi = !S.bunyi; LS.set('sm_bunyi', S.bunyi); beep('tap'); draw(); };
    showInstall($('#inst'));
  };
  draw();
  refreshKem().then(() => { if (location.hash === '#/lobi') draw(); }).catch(e => { if (!S.kem) toast(e.message, true); });
  flushQueue();
}

/* ======================================================
   MURID: NOTA
   ====================================================== */
function vNotaList() {
  layout({ nav: 'nota' });
  const draw = () => {
    const t = S.t;
    app.innerHTML = `<h1 class="title">📚 Nota Flipcard</h1><p class="sub">Ketik kad untuk terbalikkan. Leret kiri/kanan untuk kad seterusnya.</p>
    ${segT(t)}
    <div class="col mt ${t === 2 ? 't2c' : ''}">
      ${K[t].map(b => { const x = kemBab(t, b.no); return `
      <a class="bab ${x.nota ? 'done' : ''}" href="#/nota/${t}/${b.no}">
        <div class="ic">${b.ikon}</div>
        <div class="nm"><small>BAB ${b.no} • ${b.kad.length} kad</small><b>${esc(b.tajuk)}</b></div>
        ${x.nota ? '<span class="chip ok">✓ Dibaca</span>' : '<span class="chip">Baru</span>'}
      </a>`; }).join('')}
    </div>`;
    bindSeg(draw);
  };
  draw();
}

function vFlip(t, b) {
  t = Number(t); b = Number(b);
  const bab = getBab(t, b); if (!bab) return go('#/nota');
  layout();
  let order = bab.kad.map((_, i) => i), i = 0, flipped = false;
  const seen = new Set([0]); const t0 = Date.now(); let saved = false;
  const draw = () => {
    const kad = bab.kad[order[i]], n = bab.kad.length, x = kemBab(t, b);
    const gk = window.gambarKad || (() => ({ svg: false, html: '' }));
    const g1 = gk(t, b, order[i], bab.ikon), g2 = gk(t, b, order[i], bab.ikon);
    const semua = seen.size >= n;
    app.innerHTML = `
    <div class="row"><a class="back" href="#/nota">← Nota</a><span class="sp"></span>
      <button class="ibtn" id="shuf" aria-label="Kocok kad">🔀</button></div>
    <div class="xs mut disp">TINGKATAN ${t} • BAB ${b}</div>
    <h2 style="font-size:1.15rem">${bab.ikon} ${esc(bab.tajuk)}</h2>
    <div class="flip-wrap" id="fw">
      <div class="flip ${flipped ? 'on' : ''}" id="fc" role="button" tabindex="0" aria-label="Kad ${i + 1}. Ketik untuk terbalikkan">
        <div class="face"><span class="lbl">KONSEP</span><span class="no">${i + 1}/${n}</span><div class="pic ${g1.svg ? 'is-svg' : ''}">${g1.html}</div><h2>${esc(kad[0])}</h2><span class="hint">👆 Ketik untuk lihat penerangan</span></div>
        <div class="face bk"><span class="lbl">PENERANGAN</span><span class="no">${i + 1}/${n}</span><div class="mini ${g2.svg ? 'is-svg' : ''}">${g2.html}</div><p>${esc(kad[1])}</p><span class="hint">👆 Ketik untuk kembali</span></div>
      </div>
    </div>
    <div class="dots">${order.map((o, j) => `<i class="${j === i ? 'on' : seen.has(j) ? 'seen' : ''}"></i>`).join('')}</div>
    <div class="row mt"><button class="btn ghost" id="prev" ${i === 0 ? 'disabled' : ''} aria-label="Sebelum">◀</button>
      <button class="btn sp" id="nxt">${i < n - 1 ? 'Kad Seterusnya ▶' : 'Kad Pertama ↺'}</button></div>
    <div class="card mt ${semua ? 'neon-lm' : ''}">
      ${x.nota && !semua ? `<p class="sm" style="margin:0">✅ Nota bab ini sudah ditanda selesai. Ulang kaji bila-bila masa!</p>` : ''}
      ${!semua ? `<p class="sm mut" style="margin:${x.nota ? '8px' : '0'} 0 0">Baca semua kad (${seen.size}/${n}) untuk tandakan bab ini selesai.</p>
        <div class="bar lm" style="margin-top:8px"><i style="width:${Math.round(seen.size / n * 100)}%"></i></div>` :
        `<p style="margin:0 0 10px" class="bold">🎉 Semua kad telah dibaca!</p>
         <div class="col"><button class="btn lm block" id="done" ${saved ? 'disabled' : ''}>${saved ? '✓ Disimpan' : '✅ Tandakan Selesai (+XP)'}</button>
         <a class="btn mg block" href="#/main/boss/${t}/${b}">⚔️ Lawan Boss Bab ${b}</a></div>`}
    </div>`;
    const fc = $('#fc');
    const flip = () => { flipped = !flipped; fc.classList.toggle('on', flipped); beep('tap'); };
    fc.onclick = flip;
    fc.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    $('#prev').onclick = () => move(-1);
    $('#nxt').onclick = () => move(1);
    $('#shuf').onclick = () => { order = shuffle(order); i = 0; flipped = false; toast('🔀 Kad dikocok'); draw(); };
    let sx = null, sy = null;
    const fw = $('#fw');
    fw.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    fw.addEventListener('touchend', e => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); move(dx < 0 ? 1 : -1); }
    });
    const d = $('#done');
    if (d) d.onclick = async () => {
      busy(d, true, 'Menyimpan…');
      try {
        const r = await simpanAktiviti({ t, bab: b, mod: 'nota', skor: seen.size, jumlah: n, masa: Math.round((Date.now() - t0) / 1000) });
        saved = true; beep('win');
        toast(r.offline ? '📴 Disimpan luar talian – akan dihantar bila online.' : `✅ Nota Bab ${b} selesai! +${r.xp_dapat} XP`);
        draw();
      } catch (e) { toast(e.message, true); busy(d, false); }
    };
  };
  const move = dir => {
    const n = bab.kad.length;
    i = (i + dir + n) % n; flipped = false; seen.add(i); draw();
  };
  const key = e => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };
  document.addEventListener('keydown', key);
  S.stop = () => document.removeEventListener('keydown', key);
  draw();
}

/* ======================================================
   MURID: ARENA
   ====================================================== */
function vArena() {
  layout({ nav: 'arena' });
  const draw = () => {
    const t = S.t, min = minLulus();
    app.innerHTML = `<h1 class="title">🎮 Arena Kuiz</h1><p class="sub">Tewaskan Bos setiap bab (skor ≥ ${min}%) untuk siapkan modul.</p>
    ${segT(t)}
    <a class="card neon-mg mt row" href="#/main/campur/${t}/0" style="text-decoration:none;color:var(--tx)">
      <span style="font-size:2.4rem">🐉</span><div class="sp"><b>Cabaran Raja Bos T${t}</b><div class="xs mut">15 soalan rawak dari semua bab • 3 nyawa</div></div><span class="chip mg">MAIN ▶</span></a>
    <div class="col mt ${t === 2 ? 't2c' : ''}">
      ${K[t].map(b => { const x = kemBab(t, b.no); return `
      <a class="bab ${x.lulus ? 'done' : ''}" href="#/arena/${t}/${b.no}">
        <div class="ic">${b.ikon}</div>
        <div class="nm"><small>BAB ${b.no} • ${b.mcq.length} soalan</small><b>${esc(b.tajuk)}</b>
        ${x.percubaan ? `<div class="bar ${x.lulus ? 'lm' : 'am'}" style="height:6px;margin-top:6px"><i style="width:${x.terbaik}%"></i></div>` : ''}</div>
        ${x.lulus ? `<span class="chip ok">👑 ${x.terbaik}%</span>` : x.percubaan ? `<span class="chip am">${x.terbaik}%</span>` : '<span class="chip rd">⚔️ Bos</span>'}
      </a>`; }).join('')}
    </div>`;
    bindSeg(draw);
  };
  draw();
}

function vMode(t, b) {
  t = Number(t); b = Number(b);
  const bab = getBab(t, b); if (!bab) return go('#/arena');
  layout();
  const x = kemBab(t, b);
  app.innerHTML = `<a class="back" href="#/arena">← Arena</a>
  <div class="c mt"><div style="font-size:3.2rem;filter:drop-shadow(0 0 16px var(--mg))">${bab.ikon}</div>
  <div class="xs mut disp">TINGKATAN ${t} • BAB ${b}</div><h1 style="font-size:1.35rem">${esc(bab.tajuk)}</h1>
  <div class="row wrap" style="justify-content:center">${x.nota ? '<span class="chip ok">📚 Nota ✓</span>' : '<span class="chip">📚 Nota belum</span>'}
  ${x.lulus ? `<span class="chip ok">👑 Bos tewas (${x.terbaik}%)</span>` : `<span class="chip rd">⚔️ Bos belum tewas</span>`}</div></div>
  <div class="sec">Pilih Mod Permainan</div>
  <div class="col">
    <a class="mode boss" href="#/main/boss/${t}/${b}"><span class="em">👾</span><div><b>Boss Battle</b> <span class="chip rd">WAJIB</span><div class="sm mut">10 soalan • 4 nyawa • 20 saat setiap soalan. Combo = damage lebih!</div></div></a>
    <a class="mode kilat" href="#/main/kilat/${t}/${b}"><span class="em">⚡</span><div><b>Kilat 60 Saat</b><div class="sm mut">Betul atau Salah? Jawab sebanyak mungkin dalam 60 saat.</div></div></a>
    <a class="mode padan" href="#/main/padan/${t}/${b}"><span class="em">🧩</span><div><b>Padan Kad</b><div class="sm mut">Padankan konsep dengan maksudnya secepat mungkin.</div></div></a>
    <a class="btn ghost block" href="#/nota/${t}/${b}">📚 Ulang kaji nota dahulu</a>
  </div>`;
}

/* ======================================================
   PERMAINAN
   ====================================================== */
function vGame(mod, t, b) {
  t = Number(t); b = Number(b);
  if (mod !== 'campur' && !getBab(t, b)) return go('#/arena');
  layout();
  if (mod === 'boss' || mod === 'campur') return gameMCQ(mod, t, b);
  if (mod === 'kilat') return gameKilat(t, b);
  if (mod === 'padan') return gamePadan(t, b);
}

function gameMCQ(mod, t, b) {
  const bab = getBab(t, b);
  const pool = mod === 'campur' ? K[t].flatMap(x => x.mcq) : bab.mcq;
  const N = Math.min(mod === 'campur' ? 15 : 10, pool.length);
  const qs = shuffle(pool).slice(0, N).map(q => ({ soalan: q[0], betul: q[1][0], opts: shuffle(q[1]), ex: q[2] }));
  const need = Math.ceil(N * minLulus() / 100);
  const G = { i: 0, hearts: mod === 'campur' ? 3 : 4, maxH: mod === 'campur' ? 3 : 4, combo: 0, best: 0, ok: 0, log: [], t0: Date.now(), timer: null, left: 20, locked: false };
  const bossNm = mod === 'campur' ? `Raja Bos T${t}` : `Bos Bab ${b}`;
  const bossIc = mod === 'campur' ? '🐉' : (bab.ikon);
  const SECS = 20;
  S.stop = () => clearInterval(G.timer);

  const drawQ = () => {
    const q = qs[G.i], hpLeft = Math.max(0, need - G.ok);
    app.innerHTML = `
    <div class="hud"><a class="back" href="#/arena${mod === 'campur' ? '' : '/' + t + '/' + b}" aria-label="Keluar">✕</a>
      <span class="hearts" aria-label="Nyawa">${'❤️'.repeat(G.hearts)}${'🖤'.repeat(G.maxH - G.hearts)}</span><span class="sp"></span>
      ${G.combo >= 2 ? `<span class="combo">COMBO x${G.combo}</span>` : ''}<span class="chip cy">${G.i + 1}/${N}</span></div>
    <div class="boss-box" id="bb">
      <div class="boss-av" id="bav">${bossIc}</div>
      <div class="sp"><div class="row"><b class="disp" style="font-size:.85rem">${esc(bossNm)}</b><span class="sp"></span><span class="xs mut">HP ${hpLeft}/${need}</span></div>
      <div class="hp mt" style="margin-top:6px"><i id="hpb" style="width:${hpLeft / need * 100}%"></i></div>
      <div class="xs mut" style="margin-top:4px">${hpLeft ? 'Jawab betul untuk serang!' : '💀 Bos tewas! Kumpul bonus XP!'}</div></div>
    </div>
    <div class="timer"><i id="tb" style="width:100%"></i></div>
    <div class="q">${esc(q.soalan)}</div>
    <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-o="${j}"><span class="k">${'ABCD'[j]}</span><span>${esc(o)}</span></button>`).join('')}</div>
    <div id="ex"></div>`;
    $$('.opt').forEach(btn => btn.onclick = () => answer(Number(btn.dataset.o)));
    G.left = SECS; G.locked = false;
    clearInterval(G.timer);
    G.timer = setInterval(() => {
      G.left -= .25; const tb = $('#tb'); if (tb) tb.style.width = Math.max(0, G.left / SECS * 100) + '%';
      if (G.left <= 0) { clearInterval(G.timer); answer(-1); }
    }, 250);
  };

  const answer = j => {
    if (G.locked) return; G.locked = true; clearInterval(G.timer);
    const q = qs[G.i], btns = $$('.opt');
    const pilih = j >= 0 ? q.opts[j] : null, betul = pilih === q.betul;
    btns.forEach((bt, k) => { bt.disabled = true; if (q.opts[k] === q.betul) bt.classList.add('ok'); });
    G.log.push({ q, pilih, betul });
    if (betul) {
      G.ok++; G.combo++; G.best = Math.max(G.best, G.combo); beep('ok');
      const bav = $('#bav'); bav.classList.remove('hit'); void bav.offsetWidth; bav.classList.add('hit');
      const dm = document.createElement('div'); dm.className = 'dmg'; dm.textContent = G.combo >= 3 ? `CRIT x${G.combo}!` : '-1 HP'; $('#bb').appendChild(dm);
      const hpLeft = Math.max(0, need - G.ok); $('#hpb').style.width = (hpLeft / need * 100) + '%';
      $('#ex').innerHTML = `<div class="expl">✅ <b>Tepat!</b> ${esc(q.ex)}</div>`;
      setTimeout(nextQ, 1300);
    } else {
      G.combo = 0; G.hearts--; beep('no'); buzz([80, 40, 80]);
      if (j >= 0) btns[j].classList.add('no');
      $('.hearts').innerHTML = '❤️'.repeat(G.hearts) + '💔' + '🖤'.repeat(Math.max(0, G.maxH - G.hearts - 1));
      $('#ex').innerHTML = `<div class="expl">${j < 0 ? '⏰ <b>Masa tamat!</b>' : '❌ <b>Kurang tepat.</b>'} Jawapan: <b style="color:var(--gr)">${esc(q.betul)}</b><br><span class="mut">${esc(q.ex)}</span></div>
        <button class="btn block mt" id="cont">${G.hearts <= 0 ? '💀 Lihat Keputusan' : 'Teruskan ▶'}</button>`;
      $('#cont').onclick = nextQ; $('#cont').focus();
    }
  };
  const nextQ = () => {
    if (G.hearts <= 0 || G.i >= N - 1) return finish();
    G.i++; drawQ();
  };
  const finish = async () => {
    clearInterval(G.timer);
    const masa = Math.round((Date.now() - G.t0) / 1000), pct = Math.round(G.ok / N * 100), menang = G.ok >= need;
    menang ? (beep('win'), confetti()) : beep('lose');
    const stars = pct >= 90 ? 3 : menang ? 2 : pct >= 40 ? 1 : 0;
    const salah = G.log.filter(l => !l.betul);
    const xpAsal = rank(S.kem ? S.kem.profil.xp : 0).i;
    app.innerHTML = `
    <div class="card ${menang ? 'neon-lm' : 'neon-mg'} res">
      <div style="font-size:3.4rem">${menang ? '🏆' : '💀'}</div>
      <div class="big ${menang ? 'win' : 'lose'}">${menang ? 'MENANG!' : G.hearts <= 0 ? 'KALAH!' : 'HAMPIR!'}</div>
      <div class="mut">${menang ? esc(bossNm) + ' berjaya ditewaskan!' : 'Perlu ' + need + ' jawapan betul. Cuba lagi!'}</div>
      <div class="stars">${[1, 2, 3].map(s => `<span class="${s <= stars ? '' : 'off'}">⭐</span>`).join('')}</div>
      <div class="g3"><div class="stat"><b>${G.ok}/${N}</b><small>betul</small></div><div class="stat"><b>${pct}%</b><small>skor</small></div><div class="stat"><b>x${G.best}</b><small>combo terbaik</small></div></div>
      <div id="xpbox"><div class="xp-pop">⏳ Menyimpan…</div></div>
      <div class="col mt">
        <button class="btn ${menang ? 'lm' : 'mg'} block" id="again">🔁 Main Lagi</button>
        ${salah.length ? `<button class="btn ghost block" id="rev">📝 Semak ${salah.length} jawapan salah</button>` : ''}
        <a class="btn ghost block" href="#/arena">← Kembali ke Arena</a>
      </div>
    </div>`;
    $('#again').onclick = () => gameMCQ(mod, t, b);
    if ($('#rev')) $('#rev').onclick = () => reviewModal(salah);
    try {
      const r = await simpanAktiviti({ t, bab: mod === 'campur' ? 0 : b, mod, skor: G.ok, jumlah: N, masa });
      const xb = $('#xpbox'); if (!xb) return;
      if (r.offline) { xb.innerHTML = `<div class="xp-pop" style="font-size:1rem">📴 Disimpan luar talian</div>`; return; }
      const naik = rank(r.xp).i > xpAsal;
      xb.innerHTML = `<div class="xp-pop">+${r.xp_dapat} XP</div>${r.baru_lulus ? '<div class="chip ok">👑 Bab ini kini SIAP!</div>' : ''}
        ${naik ? `<div class="mt bold" style="color:${rank(r.xp).cur.c}">⬆️ NAIK PANGKAT: ${rank(r.xp).cur.i} ${rank(r.xp).cur.n}!</div>` : ''}`;
      if (naik) confetti();
    } catch (e) { const xb = $('#xpbox'); if (xb) xb.innerHTML = `<div class="err">Gagal simpan: ${esc(e.message)}</div>`; }
  };
  drawQ();
}

function reviewModal(salah) {
  const box = openModal(`<h2>📝 Semak Jawapan</h2>
    ${salah.map(l => `<div class="rv"><div class="bold">${esc(l.q.soalan)}</div>
      ${l.pilih ? `<div class="w">✗ Jawapan anda: ${esc(l.pilih)}</div>` : '<div class="w">✗ Tidak dijawab (masa tamat)</div>'}
      <div class="a">✓ ${esc(l.q.betul)}</div><div class="sm mut">${esc(l.q.ex)}</div></div>`).join('')}
    <button class="btn block" id="cls">Tutup</button>`);
  $('#cls', box).onclick = closeModal;
}

function gameKilat(t, b) {
  const bab = getBab(t, b), DUR = 60;
  const gen = () => {
    const items = bab.bs.map(x => ({ html: esc(x[0]), v: x[1], ex: x[2] }));
    bab.kad.forEach((k, i) => {
      if (Math.random() < .5) items.push({ html: `<b style="color:var(--cy)">${esc(k[0])}</b><br>${esc(shortB(k[1]))}`, v: true, ex: 'Padanan konsep dan maksud adalah betul.' });
      else {
        const lain = bab.kad[(i + 1 + Math.floor(Math.random() * (bab.kad.length - 1))) % bab.kad.length];
        items.push({ html: `<b style="color:var(--cy)">${esc(k[0])}</b><br>${esc(shortB(lain[1]))}`, v: false, ex: `${k[0]}: ${shortB(k[1])}` });
      }
    });
    return shuffle(items);
  };
  let list = gen(), idx = 0;
  const G = { ok: 0, n: 0, streak: 0, best: 0, left: DUR, t0: Date.now(), timer: null, mula: false, wrong: [] };
  S.stop = () => clearInterval(G.timer);
  const intro = () => {
    app.innerHTML = `<a class="back" href="#/arena/${t}/${b}">← Kembali</a>
    <div class="card neon res mt"><div style="font-size:3.5rem">⚡</div><div class="big disp" style="color:var(--am);text-shadow:0 0 16px var(--am)">KILAT 60s</div>
    <p class="mut">Bab ${b}: ${esc(bab.tajuk)}</p><p>Baca pernyataan dan tekan <b style="color:var(--gr)">BETUL</b> atau <b style="color:var(--rd)">SALAH</b> secepat mungkin. Streak memberi semangat!</p>
    <button class="btn am block mt" id="go">⚡ MULA!</button></div>`;
    $('#go').onclick = () => { G.t0 = Date.now(); start(); };
  };
  const start = () => {
    G.mula = true; drawS();
    G.timer = setInterval(() => {
      G.left = Math.max(0, DUR - (Date.now() - G.t0) / 1000);
      const el = $('#tm'); if (el) el.textContent = Math.ceil(G.left);
      const tb = $('#tb'); if (tb) tb.style.width = (G.left / DUR * 100) + '%';
      if (G.left <= 0) { clearInterval(G.timer); finish(); }
    }, 200);
  };
  const drawS = () => {
    if (idx >= list.length) { list = gen(); idx = 0; }
    const it = list[idx];
    app.innerHTML = `
    <div class="hud"><a class="back" href="#/arena/${t}/${b}" aria-label="Keluar">✕</a><span class="big-time" id="tm">${Math.ceil(G.left)}</span><span class="sp"></span>
      ${G.streak >= 3 ? `<span class="combo">🔥 x${G.streak}</span>` : ''}<span class="chip lm">✓ ${G.ok}</span></div>
    <div class="timer"><i id="tb" style="width:${G.left / DUR * 100}%"></i></div>
    <div class="card neon stmt" id="sc"><div>${it.html}</div></div>
    <div class="tf"><button class="y" data-v="1">✔ BETUL</button><button class="n" data-v="0">✘ SALAH</button></div>
    <p class="xs mut c mt">Pernyataan ${G.n + 1}</p>`;
    $$('.tf button').forEach(bt => bt.onclick = () => jawab(bt.dataset.v === '1'));
  };
  const jawab = v => {
    if (G.left <= 0) return;
    const it = list[idx]; G.n++;
    const sc = $('#sc');
    if (v === it.v) { G.ok++; G.streak++; G.best = Math.max(G.best, G.streak); beep('ok'); sc.classList.add('flash-ok'); }
    else { G.streak = 0; beep('no'); buzz(60); sc.classList.add('flash-no'); G.wrong.push(it); }
    idx++; setTimeout(() => { if (G.left > 0) drawS(); }, 230);
  };
  const finish = async () => {
    beep('win'); if (G.ok >= 10) confetti();
    const pct = G.n ? Math.round(G.ok / G.n * 100) : 0;
    app.innerHTML = `<div class="card neon res"><div style="font-size:3.2rem">⚡</div><div class="big disp" style="color:var(--am)">MASA TAMAT!</div>
      <div class="g3 mt"><div class="stat"><b>${G.ok}</b><small>betul</small></div><div class="stat"><b>${pct}%</b><small>ketepatan</small></div><div class="stat"><b>🔥${G.best}</b><small>streak</small></div></div>
      <div id="xpbox"><div class="xp-pop">⏳ Menyimpan…</div></div>
      ${G.wrong.length ? `<div class="sec" style="text-align:left">Yang perlu diingat</div>${G.wrong.slice(0, 6).map(w => `<div class="rv" style="text-align:left">${w.html}<div class="sm ${w.v ? 'a' : 'w'}">Jawapan: ${w.v ? 'BETUL' : 'SALAH'}</div><div class="sm mut">${esc(w.ex)}</div></div>`).join('')}` : ''}
      <div class="col mt"><button class="btn am block" id="again">🔁 Main Lagi</button><a class="btn ghost block" href="#/arena/${t}/${b}">← Kembali</a></div></div>`;
    $('#again').onclick = () => gameKilat(t, b);
    try {
      const r = await simpanAktiviti({ t, bab: b, mod: 'kilat', skor: G.ok, jumlah: Math.max(G.n, 1), masa: DUR });
      const xb = $('#xpbox'); if (xb) xb.innerHTML = r.offline ? '<div class="xp-pop" style="font-size:1rem">📴 Disimpan luar talian</div>' : `<div class="xp-pop">+${r.xp_dapat} XP</div>`;
    } catch (e) { const xb = $('#xpbox'); if (xb) xb.innerHTML = `<div class="err">Gagal simpan: ${esc(e.message)}</div>`; }
  };
  intro();
}

function gamePadan(t, b) {
  const bab = getBab(t, b), PAIRS = Math.min(6, bab.kad.length);
  const pick = shuffle(bab.kad.map((k, i) => ({ id: i, f: k[0], b: shortB(k[1], 90) }))).slice(0, PAIRS);
  const left = shuffle(pick), right = shuffle(pick);
  const G = { sel: null, done: 0, salah: 0, t0: Date.now(), timer: null };
  S.stop = () => clearInterval(G.timer);
  app.innerHTML = `
  <div class="hud"><a class="back" href="#/arena/${t}/${b}" aria-label="Keluar">✕</a><span class="big-time" id="tm" style="color:var(--lm);text-shadow:0 0 14px var(--lm)">0s</span><span class="sp"></span>
  <span class="chip rd" id="sl">✗ 0</span><span class="chip lm" id="dn">0/${PAIRS}</span></div>
  <p class="sm mut">Ketik satu <b style="color:var(--cy)">konsep</b> (kiri), kemudian ketik <b>maksudnya</b> (kanan).</p>
  <div class="match">
    <div class="col" style="gap:10px">${left.map(p => `<button class="mt-i term" data-id="${p.id}" data-s="L">${esc(p.f)}</button>`).join('')}</div>
    <div class="col" style="gap:10px">${right.map(p => `<button class="mt-i" data-id="${p.id}" data-s="R">${esc(p.b)}</button>`).join('')}</div>
  </div>`;
  G.timer = setInterval(() => { const el = $('#tm'); if (el) el.textContent = Math.round((Date.now() - G.t0) / 1000) + 's'; }, 500);
  $$('.mt-i').forEach(el => el.onclick = () => {
    if (el.classList.contains('done')) return;
    beep('tap');
    if (!G.sel) { G.sel = el; el.classList.add('sel'); return; }
    if (G.sel === el) { el.classList.remove('sel'); G.sel = null; return; }
    if (G.sel.dataset.s === el.dataset.s) { G.sel.classList.remove('sel'); G.sel = el; el.classList.add('sel'); return; }
    const a = G.sel; G.sel = null; a.classList.remove('sel');
    if (a.dataset.id === el.dataset.id) {
      beep('ok'); a.classList.add('done'); el.classList.add('done'); G.done++;
      $('#dn').textContent = G.done + '/' + PAIRS;
      if (G.done === PAIRS) setTimeout(finish, 450);
    } else {
      beep('no'); buzz(60); G.salah++; $('#sl').textContent = '✗ ' + G.salah;
      [a, el].forEach(x => { x.classList.remove('bad'); void x.offsetWidth; x.classList.add('bad'); });
    }
  });
  const finish = async () => {
    clearInterval(G.timer);
    const masa = Math.round((Date.now() - G.t0) / 1000);
    const skor = Math.max(10, 100 - G.salah * 10 - Math.max(0, masa - 45));
    beep('win'); if (skor >= 70) confetti();
    const stars = skor >= 90 ? 3 : skor >= 60 ? 2 : 1;
    app.innerHTML = `<div class="card neon-lm res"><div style="font-size:3.2rem">🧩</div><div class="big disp win">SEMPURNA!</div>
      <div class="stars">${[1, 2, 3].map(s => `<span class="${s <= stars ? '' : 'off'}">⭐</span>`).join('')}</div>
      <div class="g3"><div class="stat"><b>${masa}s</b><small>masa</small></div><div class="stat"><b>${G.salah}</b><small>kesilapan</small></div><div class="stat"><b>${skor}</b><small>mata</small></div></div>
      <div id="xpbox"><div class="xp-pop">⏳ Menyimpan…</div></div>
      <div class="col mt"><button class="btn lm block" id="again">🔁 Main Lagi</button><a class="btn ghost block" href="#/arena/${t}/${b}">← Kembali</a></div></div>`;
    $('#again').onclick = () => gamePadan(t, b);
    try {
      const r = await simpanAktiviti({ t, bab: b, mod: 'padan', skor, jumlah: 100, masa });
      const xb = $('#xpbox'); if (xb) xb.innerHTML = r.offline ? '<div class="xp-pop" style="font-size:1rem">📴 Disimpan luar talian</div>' : `<div class="xp-pop">+${r.xp_dapat} XP</div>`;
    } catch (e) { const xb = $('#xpbox'); if (xb) xb.innerHTML = `<div class="err">Gagal simpan: ${esc(e.message)}</div>`; }
  };
}

/* ======================================================
   MURID: PAPAN JUARA & PROFIL
   ====================================================== */
async function vJuara() {
  layout({ nav: 'juara' });
  app.innerHTML = `<h1 class="title">🏆 Papan Juara</h1><p class="sub">20 pengumpul XP tertinggi.</p><div id="lbx"><p class="mut">⏳ Memuatkan…</p></div>`;
  try {
    const d = await api('papanJuara');
    if (location.hash !== '#/juara') return;
    if (d.tutup) { $('#lbx').innerHTML = `<div class="card c">🔒 Papan juara ditutup oleh guru.</div>`; return; }
    const med = ['🥇', '🥈', '🥉'];
    $('#lbx').innerHTML = (d.kedudukan ? `<div class="card neon row mb"><span style="font-size:1.8rem">🎯</span><div>Kedudukan anda: <b class="disp" style="color:var(--cy)">#${d.kedudukan}</b> daripada ${d.jumlah} murid</div></div>` : '') +
      (d.senarai.length ? d.senarai.map((r, i) => `<div class="lb ${r.saya ? 'me' : ''} ${i === 0 ? 'p1' : ''}">
        <span class="pos">${med[i] || '#' + (i + 1)}</span><div class="sp" style="min-width:0"><b>${esc(r.nama)}</b><div class="xs mut">${esc(r.kelas)} • ${rank(r.xp).cur.i} ${rank(r.xp).cur.n}</div></div><span class="xp">${r.xp} XP</span></div>`).join('')
        : '<div class="card c mut">Belum ada data.</div>');
  } catch (e) { $('#lbx').innerHTML = `<div class="card err">${esc(e.message)}</div>`; }
}

function vProfil() {
  layout({ nav: 'lobi' });
  const k = S.kem;
  app.innerHTML = `<a class="back" href="#/lobi">← Lobi</a><h1 class="title mt">👤 Profil &amp; Kemajuan</h1>
  <div id="pv">${k ? renderPantau(k, { murid: true }) : '<p class="mut">⏳ Memuatkan…</p>'}</div>
  <div class="card mt"><div class="row"><span>🔊 Kesan bunyi</span><span class="sp"></span><button class="btn sm ghost" id="snd">${S.bunyi ? 'HIDUP' : 'MATI'}</button></div></div>
  <button class="btn rd block mt" id="out">🚪 Log Keluar</button>`;
  $('#snd').onclick = () => { S.bunyi = !S.bunyi; LS.set('sm_bunyi', S.bunyi); $('#snd').textContent = S.bunyi ? 'HIDUP' : 'MATI'; };
  $('#out').onclick = () => logout();
  refreshKem().then(d => { if (location.hash === '#/profil') $('#pv').innerHTML = renderPantau(d, { murid: true }); }).catch(() => {});
}

/* ======================================================
   PAPARAN PEMANTAUAN (ibu bapa / guru / profil murid)
   ====================================================== */
const MODNAMA = { nota: ['📚', 'Baca nota'], boss: ['👾', 'Boss Battle'], kilat: ['⚡', 'Kilat 60s'], padan: ['🧩', 'Padan Kad'], campur: ['🐉', 'Cabaran Raja Bos'] };
function renderPantau(k, opt = {}) {
  const p = k.profil, st = k.statistik, tot = jumlahBab(), siap = kiraSiap(k), r = rank(p.xp);
  let jumlahSkor = 0, n = 0;
  Object.values(k.bab).forEach(x => { if (x.percubaan) { jumlahSkor += x.terbaik; n++; } });
  const purata = n ? Math.round(jumlahSkor / n) : 0;
  const akhir = (k.sejarah && k.sejarah[0]) ? k.sejarah[0].masa : '';
  const had7 = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const aktif7 = (k.sejarah || []).filter(h => String(h.masa).slice(0, 10) >= had7).length;
  let mesej;
  if (!k.sejarah || !k.sejarah.length) mesej = ['💤', 'Belum ada aktiviti ulangkaji direkodkan.', 'am'];
  else if (st.minit_minggu >= 60) mesej = ['🌟', 'Sangat aktif minggu ini (' + aktif7 + ' aktiviti)! Teruskan sokongan.', 'lm'];
  else if (aktif7 > 0) mesej = ['👍', aktif7 + ' aktiviti minggu ini. Galakkan sekurang-kurangnya 15 minit sehari.', 'cy'];
  else mesej = ['⏰', 'Tiada aktiviti dalam 7 hari lepas. Ingatkan anak untuk mengulang kaji.', 'rd'];
  const babList = t => (K[t] || []).map(b => {
    const x = (k.bab || {})[t + '-' + b.no] || { nota: false, terbaik: 0, percubaan: 0, lulus: false };
    return `<div class="bc"><span class="lbl2">B${b.no} ${x.nota ? '📚' : ''}</span>
      <div><div class="xs" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(b.tajuk)}</div>
      <div class="bar ${x.lulus ? 'lm' : 'am'}" style="height:8px"><i style="width:${x.terbaik}%"></i></div></div>
      <span class="v" style="color:${x.lulus ? 'var(--lm)' : x.percubaan ? 'var(--am)' : 'var(--dim)'}">${x.percubaan ? x.terbaik + '%' : '–'}</span></div>`;
  }).join('');
  const sj = { t1: 'Sijil Tingkatan 1', t2: 'Sijil Tingkatan 2', penuh: 'Sijil Penuh T1 & T2' };
  return `
  <div class="card neon">
    <div class="row"><div class="ava">${esc((p.nama || '?').charAt(0))}</div><div class="sp" style="min-width:0">
      <b>${esc(p.nama)}</b><div class="xs mut">${esc(p.kelas)} • ID ${esc(p.id_murid)}</div><div style="margin-top:4px">${rankChip(p.xp)}</div></div></div>
    <div class="row mt"><div class="ring" style="--p:${Math.round(siap / tot * 100)};--c:var(--lm)"><div><div><b>${siap}</b><span class="xs mut">/${tot} bab</span></div></div></div>
      <div class="sp"><div class="g2" style="gap:8px">
        <div class="stat card" style="padding:8px"><b style="color:var(--am);font-size:1.15rem">${p.xp}</b><small>XP</small></div>
        <div class="stat card" style="padding:8px"><b style="color:var(--cy);font-size:1.15rem">${purata}%</b><small>purata kuiz</small></div>
        <div class="stat card" style="padding:8px"><b style="font-size:1.15rem">🔥${st.streak}</b><small>hari berturut</small></div>
        <div class="stat card" style="padding:8px"><b style="color:var(--mg);font-size:1.15rem">${st.minit_minggu}</b><small>minit/7 hari</small></div>
      </div></div></div>
    <div class="chip ${mesej[2]} mt" style="white-space:normal;padding:8px 12px;font-size:.82rem;display:flex">${mesej[0]} ${mesej[1]}</div>
    <div class="xs mut mt">Aktiviti terakhir: ${tarikhBM(akhir)} • Jumlah masa belajar: ${st.minit_jumlah} minit</div>
  </div>
  <div class="sec">Sains Tingkatan 1 (${kiraSiap(k, 1)}/${K[1].length} siap)</div>
  <div class="card bchart">${babList(1)}</div>
  <div class="sec">Sains Tingkatan 2 (${kiraSiap(k, 2)}/${K[2].length} siap)</div>
  <div class="card bchart">${babList(2)}</div>
  <p class="xs mut">📚 = nota dibaca • Bar hijau = Boss Battle lulus (≥${k.markah_lulus || minLulus()}%). Bab dikira SIAP bila kedua-duanya selesai.</p>
  <div class="sec">Sijil</div>
  <div class="card">${(k.sijil && k.sijil.length) ? k.sijil.map(s => `<div class="hist"><span class="em">📜</span><div class="sp"><b>${sj[s.jenis] || esc(s.jenis)}</b><div class="xs mut">${esc(s.no_sijil)} • ${tarikhBM(s.tarikh)}</div></div>
      ${opt.guru ? '' : `<a class="btn sm lm" href="#/sijil/${esc(s.jenis)}">Lihat</a>`}</div>`).join('') : '<p class="mut sm" style="margin:0">Belum ada sijil. Sijil dibuka selepas semua bab dalam tingkatan itu siap.</p>'}</div>
  <div class="sec">Aktiviti Terkini</div>
  <div class="card">${(k.sejarah && k.sejarah.length) ? k.sejarah.slice(0, 15).map(h => {
    const m = MODNAMA[h.mod] || ['•', h.mod]; const b = Number(h.bab) ? getBab(h.t, h.bab) : null;
    return `<div class="hist"><span class="em">${m[0]}</span><div class="sp" style="min-width:0"><b class="sm">${m[1]} • T${esc(h.t)}${b ? ' Bab ' + b.no : ''}</b>
      <div class="xs mut" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${b ? esc(b.tajuk) : 'Semua bab'} • ${tarikhBM(h.masa)}</div></div>
      <div style="text-align:right">${h.mod === 'nota' ? '<span class="chip ok">✓</span>' : `<b class="sm">${h.mod === 'padan' ? esc(h.skor) + ' mata' : esc(h.skor) + '/' + esc(h.jumlah)}</b>`}<div class="xs" style="color:var(--am)">+${esc(h.xp)} XP</div></div></div>`;
  }).join('') : '<p class="mut sm" style="margin:0">Tiada aktiviti lagi.</p>'}</div>`;
}

/* ======================================================
   IBU BAPA
   ====================================================== */
function vIbubapa() {
  layout();
  const draw = k => {
    app.innerHTML = `<div class="top"><div class="sp"><div class="xs mut disp">PEMANTAUAN IBU BAPA</div><h1 class="title" style="font-size:1.3rem;margin:0">${esc(S.info.nama_app || 'Sains Matriks')}</h1></div>
      <button class="ibtn" id="rf" aria-label="Muat semula">🔄</button><button class="ibtn" id="out" aria-label="Log keluar">🚪</button></div>
      <div id="pv">${k ? renderPantau(k) : '<p class="mut">⏳ Memuatkan kemajuan anak…</p>'}</div>
      <div class="card mt"><b>💡 Tip untuk ibu bapa</b><ul class="sm mut" style="margin:8px 0 0;padding-left:18px">
        <li>Galakkan anak membaca nota flipcard sebelum bermain Boss Battle.</li>
        <li>15–20 minit sehari lebih berkesan daripada belajar lama sekali seminggu.</li>
        <li>Puji usaha anak apabila streak harian bertambah 🔥.</li></ul></div>
      <div id="inst" class="mt c"></div>`;
    $('#rf').onclick = load; $('#out').onclick = () => logout();
    showInstall($('#inst'));
  };
  const load = async () => {
    const rf = $('#rf'); if (rf) rf.disabled = true;
    try { const d = await refreshKem(); if (location.hash === '#/ibubapa') draw(d); }
    catch (e) { toast(e.message, true); if (rf) rf.disabled = false; }
  };
  draw(S.kem); load();
}

/* ======================================================
   SIJIL
   ====================================================== */
const SIJIL_JENIS = {
  t1: { nm: 'Sains Tingkatan 1', ts: [1], ic: '🔷' },
  t2: { nm: 'Sains Tingkatan 2', ts: [2], ic: '💗' },
  penuh: { nm: 'Sains Tingkatan 1 & 2', ts: [1, 2], ic: '👑' }
};
function vSijilList() {
  const ib = S.sesi.role === 'ibubapa';
  layout({ nav: ib ? null : 'sijil' });
  const k = S.kem;
  const card = j => {
    const J = SIJIL_JENIS[j];
    const tot = J.ts.reduce((a, t) => a + K[t].length, 0), siap = k ? J.ts.reduce((a, t) => a + kiraSiap(k, t), 0) : 0;
    const ok = siap >= tot, ada = k && k.sijil && k.sijil.find(s => s.jenis === j);
    return `<div class="card ${ok ? 'neon-lm' : ''} mt"><div class="row"><span style="font-size:2rem">${J.ic}</span><div class="sp"><b>Sijil ${J.nm}</b><div class="xs mut">${siap}/${tot} bab siap</div></div>
      ${ok ? '<span class="chip ok">LAYAK</span>' : '<span class="chip">🔒</span>'}</div>
      <div class="bar ${ok ? 'lm' : ''} mt"><i style="width:${Math.round(siap / tot * 100)}%"></i></div>
      ${ok ? `<a class="btn lm block mt" href="#/sijil/${j}">${ada ? '📜 Lihat Sijil' : '✨ Jana Sijil Saya'}</a>` : `<p class="xs mut" style="margin:8px 0 0">Siapkan ${tot - siap} bab lagi: baca nota + tewaskan Boss Battle.</p>`}</div>`;
  };
  app.innerHTML = `${ib ? '<a class="back" href="#/ibubapa">← Kembali</a>' : ''}<h1 class="title">📜 Sijil Digital</h1>
  <p class="sub">Sijil dibuka secara automatik selepas semua modul ulangkaji siap.</p>
  ${card('t1')}${card('t2')}${card('penuh')}`;
}

async function vSijil(jenis) {
  const ib = S.sesi.role === 'ibubapa';
  layout();
  app.innerHTML = `<a class="back" href="#/${ib ? 'ibubapa' : 'sijil'}">← Kembali</a><div id="cx" class="mt"><p class="mut">⏳ Menyediakan sijil…</p></div>`;
  try {
    const d = await api('sijil', { jenis });
    if (!location.hash.startsWith('#/sijil/')) return;
    if (d.baru) { confetti(); beep('win'); refreshKem().catch(() => {}); }
    const svg = certSVG(d);
    $('#cx').innerHTML = `<h1 class="title" style="font-size:1.3rem">🎓 Tahniah, ${esc(d.nama.split(' ')[0])}!</h1>
      <div class="cert-wrap">${svg}</div>
      <div class="col mt"><button class="btn am block" id="pr">🖨️ Cetak / Simpan PDF</button>
      <button class="btn block" id="png">🖼️ Muat Turun Gambar (PNG)</button>
      ${navigator.share ? '<button class="btn ghost block" id="sh">📤 Kongsi Pautan Semakan</button>' : ''}</div>
      <p class="xs mut c mt">No. Sijil: ${esc(d.no_sijil)} • Boleh disemak di pautan pada sijil.</p>`;
    $('#pr').onclick = () => printSVG(svg, true);
    $('#png').onclick = () => svgToPng(svg, 'Sijil-' + d.no_sijil + '.png');
    if ($('#sh')) $('#sh').onclick = () => navigator.share({ title: 'Sijil ' + d.no_sijil, url: semakURL(d.no_sijil) }).catch(() => {});
  } catch (e) { $('#cx').innerHTML = `<div class="card"><p class="err">${esc(e.message)}</p><a class="btn ghost" href="#/${ib ? 'ibubapa' : 'arena'}">${ib ? 'Kembali' : '🎮 Ke Arena'}</a></div>`; }
}
function semakURL(no) { return location.origin + location.pathname + '#/semak/' + encodeURIComponent(no); }
function certSVG(d) {
  const J = SIJIL_JENIS[d.jenis] || SIJIL_JENIS.penuh, I = d.info || {};
  const nama = String(d.nama || '');
  const fs = Math.max(30, Math.min(58, Math.floor(1500 / Math.max(nama.length, 10))));
  const e = esc;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1123 794" font-family="Lexend, Arial, sans-serif">
  <defs>
    <linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00c2e0"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#ff2bd6"/></linearGradient>
    <linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd84d"/><stop offset="1" stop-color="#e09a00"/></linearGradient>
    <radialGradient id="bgc" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef3ff"/></radialGradient>
    <pattern id="hex" width="28" height="48" patternUnits="userSpaceOnUse"><path d="M14 0l14 8v16l-14 8L0 24V8z M14 32l14 8v16" fill="none" stroke="#8b5cf6" stroke-opacity=".06"/></pattern>
  </defs>
  <rect width="1123" height="794" fill="url(#bgc)"/><rect width="1123" height="794" fill="url(#hex)"/>
  <rect x="18" y="18" width="1087" height="758" rx="26" fill="none" stroke="url(#gf)" stroke-width="10"/>
  <rect x="38" y="38" width="1047" height="718" rx="18" fill="none" stroke="#8b5cf6" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 6"/>
  ${[[70, 70], [1053, 70], [70, 724], [1053, 724]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="22" fill="none" stroke="url(#gf)" stroke-width="3"/><ellipse rx="22" ry="8" fill="none" stroke="#00c2e0" stroke-width="2"/><ellipse rx="22" ry="8" fill="none" stroke="#ff2bd6" stroke-width="2" transform="rotate(60)"/><ellipse rx="22" ry="8" fill="none" stroke="#8b5cf6" stroke-width="2" transform="rotate(-60)"/><circle r="4" fill="#ff2bd6"/></g>`).join('')}
  ${I.nama_sekolah ? `<text x="561" y="92" text-anchor="middle" font-size="20" font-weight="700" fill="#3b3b6b" letter-spacing="2">${e(String(I.nama_sekolah).toUpperCase())}</text>` : ''}
  <text x="561" y="${I.nama_sekolah ? 158 : 140}" text-anchor="middle" font-family="Orbitron, Arial Black, sans-serif" font-size="56" font-weight="900" fill="url(#gf)" letter-spacing="6">SIJIL PENCAPAIAN</text>
  <text x="561" y="${I.nama_sekolah ? 196 : 180}" text-anchor="middle" font-size="20" fill="#6b5bd6" letter-spacing="5" font-weight="600">${e(String(I.nama_app || 'Sains Matriks F3 2027').toUpperCase())}</text>
  <text x="561" y="262" text-anchor="middle" font-size="21" fill="#4b4b72">Dengan ini disahkan bahawa</text>
  <text x="561" y="${262 + 30 + fs}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#14123a">${e(nama)}</text>
  <line x1="231" y1="${262 + 48 + fs}" x2="892" y2="${262 + 48 + fs}" stroke="url(#gf)" stroke-width="3"/>
  <text x="561" y="${262 + 80 + fs}" text-anchor="middle" font-size="19" fill="#4b4b72">${e(d.kelas || '')}</text>
  <text x="561" y="${262 + 124 + fs}" text-anchor="middle" font-size="21" fill="#2b2b55">telah berjaya menamatkan SEMUA modul ulangkaji</text>
  <text x="561" y="${262 + 162 + fs}" text-anchor="middle" font-family="Orbitron, Arial Black, sans-serif" font-size="32" font-weight="800" fill="#8b5cf6">${e(J.nm.toUpperCase())}</text>
  <text x="561" y="${262 + 198 + fs}" text-anchor="middle" font-size="18" fill="#4b4b72">dengan purata skor kuiz ${e(d.purata)}% • ${tarikhBM(d.tarikh)}</text>
  <g transform="translate(170 650)"><circle r="62" fill="url(#gg)"/><circle r="52" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>
    <text y="-8" text-anchor="middle" font-size="30">⚛️</text><text y="22" text-anchor="middle" font-family="Orbitron, Arial Black" font-size="15" font-weight="900" fill="#5a3a00">LULUS</text><text y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#5a3a00">${e(I.tahun || '')}</text></g>
  <line x1="720" y1="660" x2="980" y2="660" stroke="#14123a" stroke-width="1.5"/>
  <text x="850" y="686" text-anchor="middle" font-size="17" font-weight="700" fill="#14123a">${e(I.nama_guru || 'Guru Sains')}</text>
  <text x="850" y="708" text-anchor="middle" font-size="14" fill="#4b4b72">${e(I.jawatan_guru || '')}</text>
  <text x="561" y="742" text-anchor="middle" font-size="12.5" fill="#6b6b90">No. Sijil: ${e(d.no_sijil)} • Semak ketulenan: ${e(semakURL(d.no_sijil))}</text>
</svg>`;
}
function printSVG(svg, landscape) {
  const pa = $('#print-area'); pa.innerHTML = `<div class="print-cert">${svg}</div>`;
  const st = document.createElement('style'); st.id = 'pstyle';
  st.textContent = landscape ? '@page{size:A4 landscape;margin:6mm}' : '';
  document.head.appendChild(st);
  setTimeout(() => { window.print(); setTimeout(() => { st.remove(); pa.innerHTML = ''; }, 800); }, 100);
}
function svgToPng(svg, nama) {
  const img = new Image();
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = 2246; c.height = 1588;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    c.toBlob(bl => { const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = nama; document.body.appendChild(a); a.click(); a.remove(); toast('🖼️ Gambar sijil dimuat turun.'); }, 'image/png');
  };
  img.onerror = () => toast('Gagal menjana gambar. Guna Cetak / Simpan PDF.', true);
  img.src = url;
}
async function vSemak(no) {
  layout();
  app.innerHTML = `<div class="login-hero"><div class="logo-ring">📜</div><h1 class="title">Semakan Sijil</h1></div><div id="sx" class="card"><p class="mut">⏳ Menyemak ${esc(decodeURIComponent(no))}…</p></div>`;
  try {
    const d = await api('semakSijil', { no: decodeURIComponent(no) });
    $('#sx').className = 'card ' + (d.sah ? 'neon-lm' : 'neon-mg');
    $('#sx').innerHTML = d.sah ? `<div class="c"><div style="font-size:3rem">✅</div><h2>Sijil SAH</h2></div>
      <p><b>Nama:</b> ${esc(d.nama)}<br><b>Kelas:</b> ${esc(d.kelas)}<br><b>Sijil:</b> ${esc((SIJIL_JENIS[d.jenis] || {}).nm || d.jenis)}<br><b>No.:</b> ${esc(d.no_sijil)}<br><b>Tarikh:</b> ${tarikhBM(d.tarikh)}</p>`
      : `<div class="c"><div style="font-size:3rem">❌</div><h2>Sijil tidak dijumpai</h2><p class="mut">Nombor sijil ini tiada dalam rekod.</p></div>`;
  } catch (e) { $('#sx').innerHTML = `<p class="err">${esc(e.message)}</p>`; }
  $('#sx').insertAdjacentHTML('afterend', `<a class="btn ghost block mt" href="#/login">Ke halaman log masuk</a>`);
}

/* ======================================================
   GURU
   ====================================================== */
async function loadGuru(force) {
  if (S.gdata && !force) return S.gdata;
  S.gdata = await api('adminSenarai');
  return S.gdata;
}
function vGuru() {
  layout({ wide: true });
  const tabs = [['murid', '👥 Murid'], ['tambah', '➕ Tambah Murid'], ['tetapan', '⚙️ Tetapan']];
  app.innerHTML = `<div class="top"><div class="sp"><div class="xs mut disp">PANEL GURU</div><h1 class="title" style="font-size:1.35rem;margin:0">${esc(S.info.nama_app || 'Sains Matriks')}</h1></div>
    <button class="ibtn" id="out" aria-label="Log keluar">🚪</button></div>
    <div class="seg" role="tablist">${tabs.map(([k, l]) => `<button data-g="${k}" class="${S.gtab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div id="gb" class="mt"></div>`;
  $('#out').onclick = () => logout();
  $$('[data-g]').forEach(b => b.onclick = () => { S.gtab = b.dataset.g; vGuru(); });
  ({ murid: gMurid, tambah: gTambah, tetapan: gTetapan })[S.gtab]();
}

async function gMurid(force) {
  const gb = $('#gb');
  if (!S.gdata || force) gb.innerHTML = '<p class="mut">⏳ Memuatkan senarai murid…</p>';
  let d;
  try { d = await loadGuru(force); } catch (e) { gb.innerHTML = `<div class="card err">${esc(e.message)}</div>`; return; }
  if (S.gtab !== 'murid' || location.hash !== '#/guru') return;
  const kelasList = Array.from(new Set(d.murid.map(m => m.kelas).filter(Boolean))).sort();
  const draw = () => {
    const f = S.gfilter, q = f.q.toLowerCase();
    const list = d.murid.filter(m => (!f.kelas || m.kelas === f.kelas) && (!q || (m.nama + ' ' + m.id_murid).toLowerCase().includes(q)));
    const aktif = list.filter(m => m.aktif);
    const semingguLalu = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
    const aktifMinggu = aktif.filter(m => m.aktiviti_akhir && m.aktiviti_akhir.slice(0, 10) >= semingguLalu).length;
    const purataSiap = aktif.length ? Math.round(aktif.reduce((a, m) => a + m.bab_selesai, 0) / aktif.length * 10) / 10 : 0;
    const tamat = aktif.filter(m => m.bab_selesai >= d.jumlah_bab).length;
    $('#gl').innerHTML = `
      <div class="g3 g-lg-4 mb">
        <div class="stat card"><b style="color:var(--cy)">${aktif.length}</b><small>murid aktif</small></div>
        <div class="stat card"><b style="color:var(--lm)">${aktifMinggu}</b><small>belajar 7 hari ini</small></div>
        <div class="stat card"><b style="color:var(--am)">${purataSiap}</b><small>purata bab siap /${d.jumlah_bab}</small></div>
        <div class="stat card"><b style="color:var(--mg)">${tamat}</b><small>tamat semua modul</small></div>
      </div>
      ${list.length ? `<div class="scroll-x"><table class="tbl"><thead><tr><th>Murid</th><th>Kelas</th><th>Bab siap</th><th>Purata</th><th>XP</th><th>Aktiviti akhir</th></tr></thead><tbody>
      ${list.map(m => `<tr class="click" data-id="${esc(m.id_murid)}" style="${m.aktif ? '' : 'opacity:.45'}"><td><b>${esc(m.nama)}</b><div class="xs mut">${esc(m.id_murid)}${m.aktif ? '' : ' • TIDAK AKTIF'}</div></td>
        <td>${esc(m.kelas)}</td><td><div class="xs">${m.bab_selesai}/${d.jumlah_bab}</div><div class="mini-bar"><i style="width:${Math.round(m.bab_selesai / d.jumlah_bab * 100)}%"></i></div></td>
        <td>${m.purata}%</td><td>${m.xp}</td><td class="xs">${m.aktiviti_akhir ? tarikhBM(m.aktiviti_akhir) : '<span class="dim">tiada</span>'}</td></tr>`).join('')}
      </tbody></table></div>` : '<div class="card c mut">Tiada murid. Tambah murid di tab "Tambah Murid".</div>'}`;
    $$('#gl tr.click').forEach(tr => tr.onclick = () => go('#/guru/m/' + tr.dataset.id));
  };
  gb.innerHTML = `
    <div class="row wrap mb"><input class="inp sp" id="gq" placeholder="🔍 Cari nama / ID" value="${esc(S.gfilter.q)}" style="min-width:180px">
      <select class="inp" id="gk" style="width:auto;min-width:140px"><option value="">Semua kelas</option>${kelasList.map(k => `<option ${S.gfilter.kelas === k ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></div>
    <div class="row wrap mb"><button class="btn sm" id="gr">🔄 Muat Semula</button><button class="btn sm am" id="gcsv">⬇️ Eksport Excel (CSV)</button><button class="btn sm mg" id="gslip">🖨️ Cetak Slip Log Masuk</button></div>
    <div id="gl"></div>`;
  $('#gq').oninput = e => { S.gfilter.q = e.target.value; draw(); };
  $('#gk').onchange = e => { S.gfilter.kelas = e.target.value; draw(); };
  $('#gr').onclick = () => gMurid(true);
  $('#gcsv').onclick = () => exportCSV(d);
  $('#gslip').onclick = () => {
    const list = d.murid.filter(m => m.aktif && (!S.gfilter.kelas || m.kelas === S.gfilter.kelas));
    if (!list.length) return toast('Tiada murid untuk dicetak.', true);
    printSlips(list);
  };
  draw();
}
function exportCSV(d) {
  const head = ['ID Murid', 'Nama', 'Kelas', 'PIN Murid', 'Kod Ibu Bapa', 'Bab Siap', 'Jumlah Bab', 'Nota Dibaca', 'Kuiz Lulus', 'Purata Kuiz %', 'XP', 'Minit Belajar', 'Aktiviti Akhir', 'Aktif'];
  const rows = d.murid.map(m => [m.id_murid, m.nama, m.kelas, m.pin, m.kod_ibubapa, m.bab_selesai, d.jumlah_bab, m.nota, m.lulus, m.purata, m.xp, m.minit, m.aktiviti_akhir, m.aktif ? 'YA' : 'TIDAK']);
  const csv = [head].concat(rows).map(r => r.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
  a.download = 'Kemajuan-Murid-' + new Date().toISOString().slice(0, 10) + '.csv';
  document.body.appendChild(a); a.click(); a.remove();
}
function printSlips(list) {
  const url = location.origin + location.pathname, nm = esc(S.info.nama_app || 'Sains Matriks');
  $('#print-area').innerHTML = `<div class="slips">${list.map(m => `<div class="slip">
    <h4>🎒 ${nm} – SLIP MURID</h4>
    <div>Nama: <b>${esc(m.nama)}</b> (${esc(m.kelas)})</div>
    <div>ID Murid: <span class="k">${esc(m.id_murid)}</span> &nbsp; PIN: <span class="k">${esc(m.pin)}</span></div>
    <div style="font-size:8.5pt">Laman: ${esc(url)}</div>
    <div class="cut"><h4>👨‍👩‍👧 SLIP IBU BAPA</h4>
    <div>Anak: <b>${esc(m.nama)}</b></div>
    <div>ID Murid: <span class="k">${esc(m.id_murid)}</span> &nbsp; Kod Ibu Bapa: <span class="k">${esc(m.kod_ibubapa)}</span></div>
    <div style="font-size:8.5pt">Log masuk sebagai "Ibu Bapa" di: ${esc(url)}</div></div></div>`).join('')}</div>`;
  setTimeout(() => { window.print(); setTimeout(() => { $('#print-area').innerHTML = ''; }, 800); }, 100);
}

function gTambah() {
  const gb = $('#gb');
  gb.innerHTML = `<div class="card">
    <h3>➕ Tambah Murid Sekali Gus</h3>
    <p class="sm mut">Salin dari Excel (lajur <b>Nama</b> dan <b>Kelas</b>) dan tampal di bawah – satu murid satu baris. Jika semua sekelas, isi kelas di kotak bawah dan tampal nama sahaja.</p>
    <label class="f" for="tk">Kelas (jika semua murid sama kelas)</label>
    <input class="inp" id="tk" placeholder="cth. 3 BESTARI">
    <label class="f" for="tn">Senarai murid</label>
    <textarea class="inp" id="tn" placeholder="AHMAD BIN ALI&#9;3 BESTARI&#10;SITI NUR AISYAH&#9;3 BESTARI&#10;atau: NAMA, KELAS"></textarea>
    <div class="xs mut" id="tc">0 murid dikesan</div>
    <div class="err" id="te"></div>
    <button class="btn lm block mt" id="tb">✅ Tambah &amp; Jana ID/PIN</button>
  </div><div id="tr"></div>`;
  const parse = () => {
    const def = $('#tk').value.trim();
    return $('#tn').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => {
      const p = l.split(/\t|,|;/).map(x => x.trim());
      return { nama: p[0], kelas: p[1] || def };
    }).filter(x => x.nama && x.nama.length >= 2);
  };
  const upd = () => { $('#tc').textContent = parse().length + ' murid dikesan'; };
  $('#tn').oninput = upd; $('#tk').oninput = upd;
  $('#tb').onclick = async () => {
    const list = parse(), err = $('#te'); err.textContent = '';
    if (!list.length) { err.textContent = 'Sila tampal sekurang-kurangnya satu nama.'; return; }
    if (list.some(x => !x.kelas)) { err.textContent = 'Ada murid tanpa kelas. Isi kotak Kelas atau tambah kelas pada setiap baris.'; return; }
    const btn = $('#tb'); busy(btn, true, 'Menambah ' + list.length + ' murid…');
    try {
      const d = await api('adminTambah', { senarai: list });
      S.gdata = null; busy(btn, false); $('#tn').value = ''; upd();
      $('#tr').innerHTML = `<div class="card neon-lm mt"><h3>✅ ${d.baru.length} murid ditambah</h3>
        <button class="btn am sm mb" id="tp">🖨️ Cetak Slip Log Masuk</button>
        <div class="scroll-x"><table class="tbl"><thead><tr><th>ID</th><th>Nama</th><th>Kelas</th><th>PIN Murid</th><th>Kod Ibu Bapa</th></tr></thead><tbody>
        ${d.baru.map(m => `<tr><td><b>${esc(m.id_murid)}</b></td><td>${esc(m.nama)}</td><td>${esc(m.kelas)}</td><td class="disp">${esc(m.pin)}</td><td class="disp">${esc(m.kod_ibubapa)}</td></tr>`).join('')}
        </tbody></table></div></div>`;
      $('#tp').onclick = () => printSlips(d.baru);
      toast('✅ ' + d.baru.length + ' murid berjaya ditambah');
    } catch (e) { err.textContent = e.message; busy(btn, false); }
  };
}

async function gTetapan() {
  const gb = $('#gb');
  gb.innerHTML = '<p class="mut">⏳ Memuatkan tetapan…</p>';
  let t;
  try { t = await api('adminTetapan'); } catch (e) { gb.innerHTML = `<div class="card err">${esc(e.message)}</div>`; return; }
  const F = [['nama_app', 'Nama aplikasi'], ['nama_sekolah', 'Nama sekolah (pada sijil)'], ['nama_guru', 'Nama guru (tandatangan sijil)'], ['jawatan_guru', 'Jawatan guru'], ['tahun', 'Tahun'], ['markah_lulus', 'Markah lulus Boss Battle (%)'], ['prefix_id', 'Awalan ID murid baharu']];
  gb.innerHTML = `<div class="g2" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
  <div class="card"><h3>⚙️ Tetapan Aplikasi</h3>
    ${F.map(([k, l]) => `<label class="f" for="s_${k}">${l}</label><input class="inp" id="s_${k}" value="${esc(t[k] || '')}">`).join('')}
    <label class="f" for="s_papan_juara">Papan juara untuk murid</label>
    <select class="inp" id="s_papan_juara"><option value="YA" ${t.papan_juara === 'YA' ? 'selected' : ''}>YA – papar</option><option value="TIDAK" ${t.papan_juara !== 'YA' ? 'selected' : ''}>TIDAK – sembunyi</option></select>
    <div class="err" id="se"></div><button class="btn block mt" id="sb">💾 Simpan Tetapan</button></div>
  <div class="card"><h3>🔑 Tukar Kata Laluan Guru</h3>
    <p class="sm mut">Kata laluan asal ialah <b>CBA2010</b>. Sila tukar selepas log masuk pertama.</p>
    <label class="f" for="pl">Kata laluan lama</label><input class="inp" id="pl" type="password" autocomplete="current-password">
    <label class="f" for="pb">Kata laluan baharu (min. 6 aksara)</label><input class="inp" id="pb" type="password" autocomplete="new-password">
    <div class="err" id="pe"></div><button class="btn mg block mt" id="pbtn">🔑 Tukar Kata Laluan</button>
    <p class="xs mut mt">Selepas ditukar, semua guru yang sedang log masuk perlu log masuk semula.</p></div></div>`;
  $('#sb').onclick = async () => {
    const data = {}; F.concat([['papan_juara']]).forEach(([k]) => { data[k] = $('#s_' + k).value.trim(); });
    const btn = $('#sb'); busy(btn, true, 'Menyimpan…'); $('#se').textContent = '';
    try { const r = await api('adminSimpanTetapan', { tetapan: data }); S.info.nama_app = r.nama_app; S.info.markah_lulus = Number(r.markah_lulus) || 60; LS.set('sm_info', S.info); toast('✅ Tetapan disimpan'); }
    catch (e) { $('#se').textContent = e.message; }
    busy(btn, false);
  };
  $('#pbtn').onclick = async () => {
    const btn = $('#pbtn'); busy(btn, true, 'Menukar…'); $('#pe').textContent = '';
    try { await api('adminTukarKata', { lama: $('#pl').value, baru: $('#pb').value }); toast('✅ Kata laluan ditukar. Sila log masuk semula.'); setTimeout(() => logout(true), 1200); }
    catch (e) { $('#pe').textContent = e.message; busy(btn, false); }
  };
}

async function vGuruMurid(id) {
  layout({ wide: true });
  app.innerHTML = `<a class="back" href="#/guru">← Senarai murid</a><div id="gm" class="mt"><p class="mut">⏳ Memuatkan…</p></div>`;
  let d, m;
  try { d = await loadGuru(); m = d.murid.find(x => x.id_murid === id); } catch (e) { $('#gm').innerHTML = `<p class="err">${esc(e.message)}</p>`; return; }
  if (!m) { $('#gm').innerHTML = '<p class="err">Murid tidak dijumpai.</p>'; return; }
  const draw = k => {
    $('#gm').innerHTML = `<div class="g2" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr));align-items:start">
      <div>${k ? renderPantau(k, { guru: true }) : '<p class="mut">⏳ Memuatkan kemajuan…</p>'}</div>
      <div class="col">
        <div class="card"><h3>🔐 Maklumat Log Masuk</h3>
          <p style="margin:0">ID Murid: <b class="disp">${esc(m.id_murid)}</b><br>PIN Murid: <b class="disp">${esc(m.pin)}</b><br>Kod Ibu Bapa: <b class="disp">${esc(m.kod_ibubapa)}</b></p>
          <div class="row wrap mt"><button class="btn sm" id="rp">🔄 Set Semula PIN</button><button class="btn sm mg" id="rk">🔄 Set Semula Kod Ibu Bapa</button><button class="btn sm am" id="sl">🖨️ Cetak Slip</button></div>
          <p class="xs mut mt">Set semula akan log keluar peranti lama murid/ibu bapa.</p></div>
        <div class="card"><h3>✏️ Kemas Kini Murid</h3>
          <label class="f" for="en">Nama</label><input class="inp" id="en" value="${esc(m.nama)}">
          <label class="f" for="ek">Kelas</label><input class="inp" id="ek" value="${esc(m.kelas)}">
          <div class="err" id="ee"></div>
          <div class="row wrap mt"><button class="btn sm lm" id="es">💾 Simpan</button>
          <button class="btn sm ${m.aktif ? 'rd' : ''}" id="ea">${m.aktif ? '⛔ Nyahaktif' : '✅ Aktifkan semula'}</button></div></div>
      </div></div>`;
    const reset = async jenis => {
      if (!confirm('Set semula ' + (jenis === 'pin' ? 'PIN murid' : 'Kod Ibu Bapa') + ' untuk ' + m.nama + '?')) return;
      try { const r = await api('adminReset', { id_murid: m.id_murid, jenis }); if (jenis === 'pin') m.pin = r.nilai; else m.kod_ibubapa = r.nilai; toast('✅ Kod baharu: ' + r.nilai); draw(k); }
      catch (e) { toast(e.message, true); }
    };
    $('#rp').onclick = () => reset('pin'); $('#rk').onclick = () => reset('kod');
    $('#sl').onclick = () => printSlips([m]);
    $('#es').onclick = async () => {
      const btn = $('#es'); busy(btn, true, 'Menyimpan…');
      try { const r = await api('adminKemaskini', { id_murid: m.id_murid, nama: $('#en').value, kelas: $('#ek').value }); m.nama = r.nama; m.kelas = r.kelas; toast('✅ Disimpan'); }
      catch (e) { $('#ee').textContent = e.message; }
      busy(btn, false);
    };
    $('#ea').onclick = async () => {
      if (m.aktif && !confirm('Nyahaktifkan ' + m.nama + '? Murid & ibu bapa tidak boleh log masuk (data kekal).')) return;
      try { const r = await api('adminStatus', { id_murid: m.id_murid, aktif: !m.aktif }); m.aktif = r.aktif; toast(r.aktif ? '✅ Diaktifkan' : '⛔ Dinyahaktifkan'); draw(k); }
      catch (e) { toast(e.message, true); }
    };
  };
  draw(null);
  try { const k = await api('kemajuan', { id_murid: id }); if (location.hash === '#/guru/m/' + id) draw(k); }
  catch (e) { toast(e.message, true); }
}

/* ======================================================
   MULA
   ====================================================== */
(function boot() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  route();
  if (API.indexOf('https://') === 0) {
    api('info').then(d => { S.info = Object.assign(S.info, d); LS.set('sm_info', S.info); document.title = d.nama_app || document.title; }).catch(() => {});
  } else {
    setTimeout(() => toast('⚠️ Sila tampal URL Web App dalam config.js', true), 600);
  }
})();

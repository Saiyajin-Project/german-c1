'use strict';
// ---------- helpers ----------
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = () => iso(new Date());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return iso(new Date(y, m - 1, d + n, 12)); };
const dow = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12).getDay(); };
const diff = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 2600); }
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LOCAL = false, PUBLIC = true;

// ---------- course ----------
const UNITS = window.UNITS, UNIT = {}, DW = (window.DW || []), LONG = DW.filter(d => d.feed === 'alltagsdeutsch');
const CARD = {}, DECK = { c1: [], b1: [], b2: [] };
const split = l => l.split('|').map(x => x.trim());
function gender(h) { const m = /^(der|die|das) /.exec(h); return m ? m[1] : ''; }
UNITS.forEach((u, n) => {
  UNIT[u.id] = u; u.n = n + 1;
  u.W = u.words.trim().split('\n').map((l, i) => { const p = split(l), id = 'c1:' + u.id + ':' + i; CARD[id] = { id, de: p[0], en: p[1], ar: p[2], ex: p[3], au: u.id + '_w' + i, u: u.id }; DECK.c1.push(id); return id; });
  u.R = u.rm.trim().split('\n').map((l, i) => { const p = split(l), id = 'c1:' + u.id + ':r' + i; CARD[id] = { id, de: p[0], en: p[1], u: u.id, rm: 1 }; DECK.c1.push(id); return id; });
  u.dw = LONG.length ? LONG[n % LONG.length] : null;
});
for (const d of ['b1', 'b2']) (window['DECK_' + d.toUpperCase()] || []).forEach((c, i) => { const id = d + ':' + c[0]; if (CARD[id]) return; CARD[id] = { id, de: c[0], en: c[1], info: c[2], ex: c[3], exen: c[4], au: c[5] || d + '_' + i, d }; DECK[d].push(id); });
const KINDS = {
  words: ['🃏', 'Words', 10], gram: ['📘', 'Grammar', 12], drill: ['✍️', 'Grammar practice', 10], read: ['📖', 'Lesen', 12], listen: ['🎧', 'Hören', 10],
  dw: ['📻', 'Real German radio', 12], write: ['📝', 'Schreiben', 20], speak: ['🗣️', 'Sprechen', 10], revise: ['🔍', 'Improve your text', 10], check: ['🏁', 'Unit test', 10]
};
const EXAMS = [
  { id: 'telc', t: 'telc C1 practice (halfway check)', dir: '2 telc practice', after: 'u12', parts: [['read', 'Reading and language', 60, 'telc_C1_Uebungstest_1.pdf']], note: 'A different exam, used here only to measure your reading halfway.' },
  { id: 'osd', t: 'ÖSD C1 model exam', dir: '3 OESD practice', after: 'u18', parts: [['read', 'Lesen', 60, 'ZC1 Modellsatz HP.pdf'], ['listen', 'Hören', 45, 'ZC1 Modellsatz HP.pdf', ['ZC1_MS_A1_05122017.mp3', 'ZC1_MS_A2_04122017.mp3']]], note: 'Austrian exam at the same level: extra listening practice.' },
  { id: 'goethe', t: 'Goethe-Zertifikat C1 (official, modular)', dir: '1 Goethe C1 exam', after: 'u24', goethe: 1, parts: [['read', 'Lesen', 65, 'c1-modular_modellsatz.pdf'], ['listen', 'Hören', 40, 'c1-modular_modellsatz.pdf', ['c1_modellsatz_hoeren.mp3']], ['write', 'Schreiben', 75, 'c1-modular_modellsatz.pdf'], ['speak', 'Sprechen', 40, 'c1-modular_modellsatz.pdf']], note: 'Keep this one unseen until the end: it is the only official current model exam.' }
];
const STEPS = [], STEP = {};
const addStep = s => { STEPS.push(s); STEP[s.id] = s; };
UNITS.forEach(u => {
  for (const k in KINDS) if (k !== 'dw' || u.dw) addStep({ id: u.id + ':' + k, u: u.id, k, min: KINDS[k][2], t: KINDS[k][0] + ' ' + KINDS[k][1] + ': ' + u.t });
  EXAMS.filter(e => e.after === u.id).forEach(e => e.parts.forEach(p => addStep({ id: 'x:' + e.id + ':' + p[0], x: e.id, p: p[0], min: p[2], t: '🎓 ' + e.t + ': ' + p[1] })));
});

// ---------- state ----------
const KEY = 'german_c1_v1';
const DEF = { examDate: '', weekday: [30, 30, 30, 30, 30, 30, 30], newC1: 6, newSide: 5, side: 'b1', sideOn: true, theme: 'auto', zoom: 1 };
let S;
function norm() { S.settings = Object.assign({}, DEF, S.settings || {}); for (const k of ['units', 'cards', 'mcq', 'days', 'notes', 'noteTs', 'skip', 'read']) S[k] = S[k] || {}; }
function load() { try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} S = S || {}; norm(); }
function save() { S._ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save. Export a backup in Settings.'); } eyeSoon(); clearTimeout(syncT); syncT = setTimeout(syncNow, 1200); }
const rec = d => (S.days[d] = S.days[d] || { done: {} });
const isDone = id => !!(S.units[id] && S.units[id].st === 'done');
// history only grows, so when PC and tablet are merged the newer decision (done or undone) wins
function setStep(id, on, score) {
  const u = S.units[id] = S.units[id] || { hist: [] };
  if (on && u.st === 'done' && score == null) return;
  u.st = on ? 'done' : 'open'; if (score != null) u.score = score;
  u.hist.push([today(), on ? 'done' : 'undone']);
  if (on && /:check$/.test(id)) u.next = addDays(today(), u.hist.length > 1 ? 21 : 7);
}
function finish(id, score) {
  setStep(id, true, score); const d = rec(today()); d.done['s:' + id] = 1; xp(STEP[id] ? STEP[id].min : 10); save();
}
function xp(n) { const d = rec(today()); d.xp = (d.xp || 0) + n; }

// ---------- spaced repetition ----------
function grade(id, q) {
  const c = S.cards[id] || { ease: 2.5, ivl: 0, reps: 0, lapses: 0, first: today() };
  if (q === 1) { c.lapses++; c.streak = 0; c.ivl = 0; c.ease = Math.max(1.3, c.ease - .2); }
  else {
    c.streak = (c.streak || 0) + 1;
    c.ivl = c.streak === 1 ? (q === 4 ? 3 : 1) : c.streak === 2 ? (q === 2 ? 3 : 6) : Math.max(c.ivl + 1, Math.round(c.ivl * (q === 2 ? 1.2 : q === 4 ? c.ease * 1.3 : c.ease)));
    c.ease = Math.max(1.3, c.ease + (q === 2 ? -.15 : q === 4 ? .15 : 0));
  }
  c.reps++;                                      // grows with every review: lets the newest review win when devices merge
  c.due = addDays(today(), c.ivl); c.last = today(); S.cards[id] = c; xp(1); save();
}
const openC1 = () => DECK.c1.filter(id => isDone(CARD[id].u + ':words'));
function queue(deck) {
  const t = today(), ids = deck === 'c1' ? openC1() : DECK[deck];
  const due = ids.filter(i => S.cards[i] && S.cards[i].due <= t), fresh = ids.filter(i => !S.cards[i]);
  const seen = ids.filter(i => S.cards[i] && S.cards[i].first === t).length;
  const room = Math.max(0, (deck === 'c1' ? S.settings.newC1 : S.settings.newSide) - seen);
  return { due: due.slice(0, deck === 'c1' ? 60 : 25), fresh: fresh.slice(0, room), left: fresh.length, known: ids.length - fresh.length };
}
const sideDeck = () => { const s = S.settings.side; return s === 'both' ? (dow(today()) % 2 ? 'b1' : 'b2') : s; };

// ---------- planner: fits whatever time you have; nothing is ever "late" ----------
const capOf = d => (S.days[d] && S.days[d].cap != null) ? S.days[d].cap : S.settings.weekday[dow(d)];
const nextSteps = () => STEPS.filter(s => !isDone(s.id) && !S.skip[s.id]);
const reviewsDue = () => UNITS.filter(u => { const r = S.units[u.id + ':check']; return r && r.st === 'done' && r.next && r.next <= today(); });
function buildPlan() {
  const t = today(), d = rec(t), old = d.plan ? d.plan.tasks.filter(x => d.done[x.k]) : [], tasks = old.slice();
  let left = capOf(t) - old.reduce((a, x) => a + x.min, 0);
  const has = k => tasks.some(x => x.k === k), add = x => { if (!has(x.k)) { tasks.push(x); left -= x.min; } };
  if (left > 0) {
    const c = queue('c1'); if (c.due.length + c.fresh.length) add({ k: 'cards:c1', type: 'cards', deck: 'c1', min: Math.min(8, Math.max(3, Math.ceil((c.due.length + c.fresh.length) / 4))), t: '🃏 C1 flashcards' });
    if (S.settings.sideOn && capOf(t) >= 10) { const k = sideDeck(), q = queue(k); if (q.due.length + q.fresh.length) add({ k: 'cards:' + k, type: 'cards', deck: k, min: 5, t: '🧺 Side task: ' + k.toUpperCase() + ' flashcards' }); }
    const r = reviewsDue()[0]; if (r && left >= 8) add({ k: 'rev:' + r.id, type: 'rev', id: r.id, min: 8, t: '🔁 Quick review: ' + r.t });
    let got = 0;
    for (const s of nextSteps()) {
      if (has('s:' + s.id)) continue;
      if (left >= s.min * .6 || (!got && left >= 8)) { add({ k: 's:' + s.id, type: 'step', id: s.id, min: s.min, t: s.t }); got++; } else break;
      if (left < 5) break;
    }
  }
  d.plan = { tasks, cap: capOf(t) };
  return d.plan;
}
function plan() { const d = rec(today()); return d.plan && d.plan.cap === capOf(today()) ? d.plan : buildPlan(); }
function tick(x, on) {
  const d = rec(today());
  if (on) d.done[x.k] = 1; else d.done[x.k] = 0;
  if (x.type === 'step') setStep(x.id, on);
  if (x.type === 'rev' && on) { const u = S.units[x.id + ':check']; u.next = addDays(today(), 30); u.hist.push([today(), 'review']); }
  if (on) xp(x.min);
  save();
}
function streak() { let n = 0, d = today(); const act = k => S.days[k] && Object.values(S.days[k].done || {}).some(Boolean); if (!act(d)) d = addDays(d, -1); while (act(d) && n < 3000) { n++; d = addDays(d, -1); } return n; }
function forecast() {
  let mins = nextSteps().reduce((a, s) => a + s.min, 0), d = today(); const total = mins;
  for (let i = 0; i < 1500 && mins > 0; i++) { const c = S.settings.weekday[dow(d)]; mins -= c <= 0 ? 0 : Math.max(0, c - (S.settings.sideOn && c >= 10 ? 11 : 6)); d = addDays(d, 1); }
  return { total, end: mins > 0 ? null : d };
}

// ---------- sync with the PC helper ----------
let syncT = 0, syncBusy = false, syncStat = '';
const SYNC = (() => { return ''; })();
function dot(s) { syncStat = s; const e = $('#dot'); if (e) { e.style.background = { ok: '#3aae57', sync: '#e0a62e', off: '#c05b5b' }[s] || '#bbb'; e.title = { ok: 'Synced with PC', sync: 'Syncing…', off: 'PC not reachable' }[s] || 'Sync off'; } }
async function syncNow() {
  if (!SYNC || syncBusy) return; syncBusy = true; dot('sync');
  const sent = JSON.stringify(S);
  try {
    const r = await fetch(SYNC + '/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: sent });
    if (!r.ok) throw 0; const m = await r.json();
    if (JSON.stringify(S) === sent && JSON.stringify(m) !== sent) {       // nothing changed here meanwhile
      S = m; norm(); localStorage.setItem(KEY, JSON.stringify(S));
      if (['today', 'course', 'progress'].includes(view)) render();
    }
    dot('ok');
  } catch (e) { dot('off'); } finally { syncBusy = false; }
}
async function findPC() {
  const m = /^(https?:\/\/)(\d+\.\d+\.\d+)\.\d+:47823(\/.*)?$/.exec(SYNC || ''); if (!m) return toast('Type the PC address first.');
  toast('Searching your Wi-Fi…');
  for (let a = 1; a < 255; a += 32) {
    const f = (await Promise.all([...Array(32).keys()].map(i => { const u = m[1] + m[2] + '.' + (a + i) + ':47823', c = new AbortController(); setTimeout(() => c.abort(), 800); return fetch(u + '/hello', { signal: c.signal }).then(r => r.json()).then(j => j.app === 'german-c1' ? u : null).catch(() => null); }))).find(Boolean);
    if (f) { localStorage.setItem('german_sync', f + (m[3] || '')); return location.reload(); }
  }
  toast('PC not found. Open German C1 on the PC first.');
}
// ---------- Eye ----------
let eyeT = 0, eyeStat = '', eyeBusy = false;
function eyeSoon() { if (LOCAL) { clearTimeout(eyeT); eyeT = setTimeout(eye, 900); } }
async function eye() {
  if (!LOCAL || eyeBusy) return; eyeBusy = true;
  try {
    const t = today(), d = rec(t), p = plan();
    const r = await (await fetch('/sync', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date: t, tasks: p.tasks.map(x => ({ k: x.k, title: x.t, min: x.min, done: !!d.done[x.k] })) }) })).json();
    if (!r.ok) throw 0; let n = 0;
    for (const [ks, on] of [[r.done, true], [r.undone, false]]) for (const k of ks || []) { const x = p.tasks.find(y => y.k === k); if (x && !!d.done[k] !== on) { tick(x, on); n++; } }
    const was = eyeStat; eyeStat = 'ok'; if ((n || was !== 'ok') && view === 'today') render();
  } catch (e) { const was = eyeStat; eyeStat = 'off'; if (was !== 'off' && view === 'today') render(); } finally { eyeBusy = false; }
}

// ---------- audio ----------
let au = null;
function play(src) { if (au) au.pause(); au = new Audio(src); au.play().catch(() => toast('Audio not available here.')); }
function say(c) {
  if (c.au) return play('audio/' + c.au + '.mp3');
  if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(c.de); u.lang = 'de-DE'; speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const col = h => { const g = gender(h); return g ? `<span class="g-${g}">${esc(h)}</span>` : esc(h); };

// ---------- shell ----------
const VIEWS = { today: ['☀️', 'Today'], course: ['📚', 'Course'], cards: ['🃏', 'Flashcards'], games: ['🎮', 'Games'], radio: ['📻', 'Listening'], exam: ['🎓', 'Goethe exam'], search: ['🔎', 'Search'], progress: ['📈', 'Progress'], guide: ['💡', 'Guide & links'], settings: ['⚙️', 'Settings'] };
let view = 'today', arg = null, timers = [];
function go(v, a) { view = v; arg = a || null; try { history.pushState({ v, a: arg }, ''); } catch (e) {} render(); scrollTo(0, 0); }
window.addEventListener('popstate', e => { view = (e.state && e.state.v) || 'today'; arg = (e.state && e.state.a) || null; render(); });
function look() { const s = S.settings; if (s.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = s.theme; document.documentElement.style.setProperty('--zoom', s.zoom); }
function render() {
  timers.forEach(clearInterval); timers = []; if (au) { au.pause(); au = null; } if (recM) stopRec();
  look();
  const left = plan().tasks.filter(x => !rec(today()).done[x.k]).length;
  $('#nav').innerHTML = `<div class="brand"><div class="logo">🇩🇪</div><div><b>German C1</b><small>${streak() ? '🔥 ' + streak() + ' day streak' : 'Willkommen!'}</small></div></div>` +
    Object.entries(VIEWS).map(([k, v]) => `<button class="nav ${k === view || (view === 'unit' && k === 'course') ? 'active' : ''}" data-v="${k}"><span class="ic">${v[0]}</span><span>${v[1]}</span>${k === 'today' && left ? `<span class="pill">${left}</span>` : ''}</button>`).join('');
  $$('#nav [data-v]').forEach(b => b.onclick = () => go(b.dataset.v));
  $('#tb').innerHTML = `<div class="grp"><button data-z="-.1" aria-label="Smaller text">A−</button><button data-z=".1" aria-label="Larger text">A+</button></div><div class="grp"><button id="th" aria-label="Change theme">${{ auto: '🌓', light: '☀️', sepia: '📜', dark: '🌙' }[S.settings.theme]}</button></div><div class="grp" style="padding:.4rem .7rem"><span id="dot" style="width:.7rem;height:.7rem;border-radius:50%;background:#bbb"></span></div>`;
  $$('#tb [data-z]').forEach(b => b.onclick = () => { S.settings.zoom = Math.min(1.8, Math.max(.8, Math.round((S.settings.zoom + +b.dataset.z) * 10) / 10)); save(); look(); });
  $('#th').onclick = () => { const o = ['auto', 'light', 'sepia', 'dark']; S.settings.theme = o[(o.indexOf(S.settings.theme) + 1) % 4]; save(); render(); };
  dot(syncStat);
  const m = $('#main'); m.innerHTML = ''; ({ today: vToday, course: vCourse, unit: vUnit, cards: vCards, games: vGames, radio: vRadio, exam: vExam, search: vSearch, progress: vProgress, guide: vGuide, settings: vSettings }[view] || vToday)(m);
}
const on = (m, q, f) => $$(q, m).forEach(b => b.onclick = e => f(b, e));

// ---------- today ----------
function vToday(m) {
  const t = today(), d = rec(t), p = plan(), f = forecast(), cap = capOf(t), done = p.tasks.filter(x => d.done[x.k]).reduce((a, x) => a + x.min, 0);
  const doneSteps = STEPS.filter(s => isDone(s.id)).length, ex = S.settings.examDate;
  const warn = ex && f.end && f.end > addDays(ex, -14);
  m.innerHTML = `<h1>${new Date().getHours() < 11 ? 'Guten Morgen' : new Date().getHours() < 18 ? 'Guten Tag' : 'Guten Abend'}!</h1><p class="sub">How much time do you have today? The plan adjusts, and nothing becomes overdue.</p>
  <div class="row" style="margin-bottom:1rem">${[0, 10, 20, 30, 45, 60, 90].map(n => `<button class="btn ${cap === n ? 'primary' : ''}" data-cap="${n}">${n ? n + ' min' : 'Rest day'}</button>`).join('')}</div>
  ${warn ? `<div class="banner warn">At this pace you finish about ${f.end}. Your exam is ${ex}. Add a few minutes a day, or use Exam focus in Settings.</div>` : ''}
  <div class="card">${p.tasks.length ? p.tasks.map((x, i) => `<div class="task ${d.done[x.k] ? 'done' : ''}"><input type="checkbox" aria-label="Done" data-t="${i}" ${d.done[x.k] ? 'checked' : ''}><div class="t"><b>${esc(x.t)}</b><div class="muted small">about ${x.min} min${x.min > 35 ? ' · long session: you can pause and continue another day' : ''}</div></div><button class="btn small" data-o="${i}">Open</button></div>`).join('') : `<p>${cap ? 'Everything is done.' : 'Rest day. Enjoy it!'}</p>`}</div>
  <div class="row" style="margin-bottom:1rem"><button class="btn" data-more="10">+10 min</button><button class="btn" data-more="20">+20 min</button><span class="muted small">${done} of ${cap} min done ${eyeStat === 'ok' ? '· 🔗 Synced with Eye' : eyeStat === 'off' ? '· ⚠ Eye sync not available' : ''}</span></div>
  <div class="grid g4"><div class="card stat"><div class="ic">🔥</div><div><div class="n">${streak()}</div><div class="l">day streak</div></div></div><div class="card stat"><div class="ic">📚</div><div><div class="n">${doneSteps}/${STEPS.length}</div><div class="l">steps done</div></div></div><div class="card stat"><div class="ic">🃏</div><div><div class="n">${Object.keys(S.cards).length}</div><div class="l">words started</div></div></div><div class="card stat"><div class="ic">🏁</div><div><div class="n">${f.end ? f.end.slice(0, 7) : '–'}</div><div class="l">estimated finish</div></div></div></div>
  ${ex ? `<p class="muted">🎓 ${Math.max(0, diff(t, ex))} days until your exam.</p>` : ''}`;
  on(m, '[data-cap]', b => { d.cap = +b.dataset.cap; buildPlan(); save(); render(); });
  on(m, '[data-more]', b => { d.cap = cap + +b.dataset.more; buildPlan(); save(); render(); });
  $$('[data-t]', m).forEach(c => c.onchange = () => { tick(p.tasks[+c.dataset.t], c.checked); render(); });
  on(m, '[data-o]', b => openTask(p.tasks[+b.dataset.o]));
}
function openTask(x) { if (x.type === 'cards') go('cards', x.deck); else if (x.type === 'rev') go('unit', x.id + ':review'); else if (x.id.startsWith('x:')) go('exam', x.id); else go('unit', x.id); }

// ---------- course ----------
function vCourse(m) {
  m.innerHTML = `<h1>Course</h1><p class="sub">24 units, one Goethe C1 theme and one grammar point each.</p><div class="tiles">${UNITS.map(u => { const ks = STEPS.filter(s => s.u === u.id), n = ks.filter(s => isDone(s.id)).length; return `<button class="tile" data-u="${u.id}"><small>Unit ${u.n} · ${esc(u.en)}</small><b>${esc(u.t)}</b><small>${esc(u.gt)}</small><div class="bar" style="margin-top:.6rem"><i style="width:${n / ks.length * 100}%"></i></div></button>`; }).join('')}</div>`;
  on(m, '[data-u]', b => { const s = STEPS.find(x => x.u === b.dataset.u && !isDone(x.id)); go('unit', b.dataset.u + ':' + (s ? s.k : 'words')); });
}
function vUnit(m) {
  const [uid, k] = String(arg || 'u01:words').split(':'), u = UNIT[uid]; if (!u) return vCourse(m);
  m.innerHTML = `<p class="muted small">Unit ${u.n} · ${esc(u.en)}</p><h1>${esc(u.t)}</h1><div class="steps">${Object.keys(KINDS).filter(x => x !== 'dw' || u.dw).map(x => `<button class="btn small ${x === k ? 'on' : ''} ${isDone(uid + ':' + x) ? 'ok' : ''}" data-k="${x}">${KINDS[x][0]} ${KINDS[x][1]}</button>`).join('')}</div><div id="b"></div>`;
  on(m, '[data-k]', b => go('unit', uid + ':' + b.dataset.k));
  const b = $('#b', m), id = uid + ':' + k;
  const next = () => { const i = STEPS.findIndex(s => s.id === id), n = STEPS[i + 1]; if (!n) go('today'); else if (n.x) go('exam', n.id); else go('unit', n.id); };
  const foot = (label = 'Done, next step') => { const r = document.createElement('div'); r.className = 'row'; r.style.marginTop = '1rem'; r.innerHTML = `<button class="btn primary">${label}</button>`; r.firstChild.onclick = () => { finish(id); next(); }; b.append(r); };
  const quizThen = (qs, box) => quiz(box || b, qs, sc => { finish(id, sc); return next; });
  if (k === 'words') {
    b.innerHTML = `<p class="muted">Listen, say it aloud, and make your own sentence. They join your flashcards when you finish.</p><div class="card">${u.W.map(i => CARD[i]).map(c => `<div class="task"><button class="btn small" data-a="${c.id}" aria-label="Play">🔊</button><div class="t"><b>${col(c.de)}</b> · ${esc(c.en)} <span dir="rtl" class="muted">${esc(c.ar)}</span><div class="small" style="font-family:var(--read)">${esc(c.ex)}</div></div></div>`).join('')}</div><h2>Phrases for speaking and writing</h2><div class="card">${u.R.map(i => `<p><b>${esc(CARD[i].de)}</b><br><span class="muted small">${esc(CARD[i].en)}</span></p>`).join('')}</div>`;
    on(b, '[data-a]', x => say(CARD[x.dataset.a])); foot();
  } else if (k === 'gram') { b.innerHTML = `<h2>${esc(u.gt)}</h2><div class="card lesson">${u.g}</div>`; foot('Understood, practise it'); }
  else if (k === 'drill') quizThen(u.ex);
  else if (k === 'read') {
    b.innerHTML = `<h2>${esc(u.read.t)}</h2><div class="card lesson" id="tx">${u.read.x.split('\n\n').map(x => `<p>${esc(x)}</p>`).join('')}</div><p class="muted small">Click any word to look it up. After the questions, listen and read along.</p><audio controls preload="none" src="audio/${uid}_read.mp3"></audio><div id="q"></div>`;
    lookup($('#tx', b)); quizThen(u.read.q.map(q => ['m', q[0], q[1], q[2], '']), $('#q', b));
  } else if (k === 'listen') {
    b.innerHTML = `<h2>${esc(u.listen.t)}</h2><p class="muted">Listen first without the text. Parts 1 and 3 of the exam are heard only once, so try to answer after one listen.</p><audio controls preload="none" src="audio/${uid}_listen.mp3"></audio><details class="card"><summary>Show the text (after answering)</summary><p class="lesson">${esc(u.listen.x)}</p></details><div id="q"></div>`;
    quizThen(u.listen.q.map(q => ['m', q[0], q[1], q[2], '']), $('#q', b));
  } else if (k === 'dw') {
    b.innerHTML = `<h2>${esc(u.dw.t)}</h2><p>${esc(u.dw.desc)}</p><div id="dwp"></div><div class="card"><b>Do this</b><ol><li>Listen once without stopping. What is it about?</li><li>Open the manuscript and listen again while reading.</li><li>Write three new words and one sentence summary below.</li></ol></div><textarea aria-label="My notes" id="nt">${esc(S.notes['dw:' + uid] || '')}</textarea>`;
    dwPlayer($('#dwp', b), u.dw); note($('#nt', b), 'dw:' + uid); foot();
  } else if (k === 'write') writeBox(b, u, 'w:' + uid, foot);
  else if (k === 'revise') {
    b.innerHTML = `<h2>Improve your text</h2><div class="card"><b>Checklist (the official criteria)</b>${['All four points are answered', 'Register fits: neutral for the forum, Sie for the e-mail', 'Paragraphs and connectors (two from this unit)', 'At least one sentence uses: ' + esc(u.gt.split(':')[0]), 'Five words from this unit', 'Verb position, adjective endings and cases checked'].map(x => `<label style="display:block"><input type="checkbox"> ${x}</label>`).join('')}</div><textarea id="nt" rows="12" aria-label="My text">${esc(S.notes['w:' + uid] || '')}</textarea><div class="row"><button class="btn" id="cp">Copy for correction</button><span class="muted small">Paste it to Claude, a teacher or a tandem partner.</span></div>`;
    note($('#nt', b), 'w:' + uid);
    $('#cp', b).onclick = () => copy('Please correct my German C1 text. Task: ' + u.write.join(' / ') + '\nScore it by the Goethe C1 criteria (task, coherence, vocabulary, structures), list my mistakes with short explanations in simple English, and show an improved version.\n\n' + $('#nt', b).value); foot();
  } else if (k === 'speak') speakBox(b, u, foot);
  else if (k === 'check' || k === 'review') {
    const qs = k === 'check' ? shuffle(u.ex).slice(0, 5).concat(wordQs(u.W, 7)) : shuffle(u.ex).slice(0, 4).concat(wordQs(u.W, 4));
    b.innerHTML = `<h2>${k === 'check' ? 'Unit test' : 'Quick review'}</h2><div id="q"></div>`;
    if (k === 'check') quizThen(qs, $('#q', b)); else quiz($('#q', b), qs, () => { const x = { k: 'rev:' + uid, type: 'rev', id: uid, min: 8 }; if (S.units[uid + ':check'] && !rec(today()).done[x.k]) tick(x, true); return () => go('today'); });
  }
}
const note = (t, key) => { t.oninput = () => setNote(key, t.value); };
function setNote(key, v) { S.notes[key] = v; S.noteTs[key] = Date.now(); save(); }
async function copy(t) { try { await navigator.clipboard.writeText(t); toast('Copied'); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); toast('Copied'); } }
function wordQs(ids, n) {
  return pick(ids.filter(i => CARD[i].ar), n).map(i => { const c = CARD[i]; const wrong = pick(DECK.c1.filter(x => x !== i && !CARD[x].rm), 3).map(x => CARD[x].de); return ['m', 'Which word means “' + c.en + '”?', [c.de, ...wrong], 0, c.ex]; });
}
const nrm = s => String(s).trim().toLowerCase().replace(/[.!?,;:„“"]/g, '').replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/\s+/g, ' ');
const fit = (v, a) => a.some(x => nrm(x) === nrm(v) || nrm(x).replace(/ß/g, 'ss') === nrm(v).replace(/ß/g, 'ss'));
// done(score) saves the result and returns what the "Continue" button does
function quiz(box, qs, done) {
  let i = 0, right = 0;
  const show = () => {
    if (i >= qs.length) {
      const sc = Math.round(right / qs.length * 100), after = done(sc);
      box.innerHTML = `<div class="card"><div class="big">${sc}%</div><p style="text-align:center">${right} of ${qs.length} correct. ${sc >= 80 ? 'Sehr gut!' : sc >= 60 ? 'Passed. Look again at the ones you missed.' : 'Read the lesson once more and try again.'}</p><div class="row" style="justify-content:center"><button class="btn" id="ag">Try again</button><button class="btn primary" id="nx">Continue</button></div></div>`;
      $('#ag', box).onclick = () => { i = right = 0; show(); }; $('#nx', box).onclick = after; return;
    }
    const q = qs[i];
    box.innerHTML = `<div class="card"><p class="muted small">Question ${i + 1} of ${qs.length}</p><p style="font-size:1.15rem;font-weight:700">${esc(q[1])}</p><div id="a"></div><div id="f"></div></div>`;
    const a = $('#a', box), f = $('#f', box);
    const end = (ok, sol) => { if (ok) right++; f.innerHTML = `<div class="banner ${ok ? 'ok' : 'warn'}">${ok ? '✓ Richtig!' : '✗ Answer: <b>' + esc(sol) + '</b>'} ${q[4] || q[3] && q[0] === 'g' ? esc(q[0] === 'g' ? q[3] : q[4]) : ''}</div><button class="btn primary">Next</button>`; const n = $('button', f); n.onclick = () => { i++; show(); }; n.focus(); };
    if (q[0] === 'm') {
      shuffle(q[2].map((t, n) => [t, n])).forEach(([t, n]) => { const b = document.createElement('button'); b.className = 'opt'; b.textContent = t; b.dataset.n = n; b.onclick = () => { if (a.dataset.x) return; a.dataset.x = 1; $$('.opt', a).forEach(o => { if (+o.dataset.n === q[3]) o.classList.add('good'); }); if (n !== q[3]) b.classList.add('no'); end(n === q[3], q[2][q[3]]); }; a.append(b); });
    } else {
      a.innerHTML = `<form class="row"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="Your answer">${'äöüß'.split('').map(c => `<button type="button" class="btn small" data-c="${c}">${c}</button>`).join('')}<button class="btn primary">Check</button></form>`;
      const inp = $('input', a); on(a, '[data-c]', b => { inp.value += b.dataset.c; inp.focus(); });
      $('form', a).onsubmit = e => { e.preventDefault(); if (a.dataset.x || !inp.value.trim()) return; a.dataset.x = 1; end(fit(inp.value, q[2]), q[2][0]); };
      inp.focus({ preventScroll: true });
    }
  };
  show();
}
// click-to-look-up in reading texts
let LOOK = null;
function lookup(el) {
  if (!LOOK) { LOOK = {}; for (const c of Object.values(CARD)) { const w = c.de.replace(/^(der|die|das|sich) /, '').split(' ')[0].toLowerCase(); if (!LOOK[w] || c.u) LOOK[w] = c; } }
  el.innerHTML = el.innerHTML.replace(/(^|[\s„(>])([A-Za-zÄÖÜäöüß-]{3,})/g, '$1<span class="lk" style="cursor:pointer">$2</span>');
  on(el, '.lk', s => {
    const w = s.textContent.toLowerCase(); let c = null;
    for (const t of [w, w + 'n', w + 'en', ...['e', 'en', 'n', 'er', 'es', 'em', 's', 't', 'te', 'ten', 'st'].filter(x => w.endsWith(x)).flatMap(x => { const r = w.slice(0, -x.length); return [r, r + 'en', r + 'n', r + 'e']; })]) if (LOOK[t]) { c = LOOK[t]; break; }
    if (c) { toast(c.de + ' = ' + c.en); say(c); }
    else { const u = 'https://www.dwds.de/wb/' + encodeURIComponent(s.textContent); const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `${esc(s.textContent)}: not in your decks. <a href="${u}" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Open in DWDS</a>`; document.body.append(t); setTimeout(() => t.remove(), 5000); }
  });
}
function clock(box, secs, label) {
  let left = secs, run = null; const f = () => Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
  box.innerHTML = `<div class="row"><span class="timer">${f()}</span><button class="btn small">Start</button><span class="muted small">${label || ''}</span></div>`;
  const b = $('button', box), s = $('.timer', box);
  b.onclick = () => { if (run) { clearInterval(run); run = null; b.textContent = 'Continue'; return; } b.textContent = 'Pause'; run = setInterval(() => { left--; s.textContent = f(); if (left <= 0) { clearInterval(run); run = null; b.textContent = 'Time!'; toast('Time is up'); } }, 1000); timers.push(run); };
}
function writeBox(b, u, key, foot) {
  const mail = u.write[0].startsWith('E-Mail'), goal = mail ? 120 : 230;
  b.innerHTML = `<h2>Schreiben Teil ${mail ? 2 : 1}</h2><div class="card"><b>${esc(u.write[0])}</b><ul>${u.write.slice(1).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div id="ck"></div><p class="muted small">Useful: ${u.R.map(i => esc(CARD[i].de)).join(' · ')}</p><textarea id="nt" rows="14" spellcheck="false" aria-label="Write here">${esc(S.notes[key] || '')}</textarea><p><b id="wc"></b> <span class="muted">of about ${goal} words</span></p>`;
  clock($('#ck', b), (mail ? 25 : 50) * 60, 'Exam time for this part. Short on time? Write the outline and half today.');
  const t = $('#nt', b), c = () => $('#wc', b).textContent = (t.value.match(/\S+/g) || []).length; c(); t.oninput = () => { setNote(key, t.value); c(); }; foot();
}
let recM = null;
function stopRec() { try { recM.stop(); recM.stream.getTracks().forEach(t => t.stop()); } catch (e) {} recM = null; }
function speakBox(b, u, foot) {
  const can = navigator.mediaDevices && window.MediaRecorder && window.isSecureContext;
  b.innerHTML = `<h2>Sprechen</h2><div class="card"><b>${esc(u.speak)}</b><ol><li>Prepare with keywords only, no full sentences.</li><li>Speak until the time is up. Do not stop to correct yourself.</li><li>Listen back, note two mistakes, and speak once more.</li></ol></div><div id="ck"></div><p class="muted small">Useful: ${u.R.map(i => esc(CARD[i].de)).join(' · ')}</p>${can ? '<button class="btn" id="rc">🎙️ Record</button><div id="pl"></div>' : '<p class="muted small">Recording is not available in this browser. Use the timer and speak aloud.</p>'}<textarea id="nt" aria-label="Keywords" placeholder="Stichworte">${esc(S.notes['s:' + u.id] || '')}</textarea>`;
  clock($('#ck', b), 240, 'four minutes'); note($('#nt', b), 's:' + u.id);
  if (can) $('#rc', b).onclick = async () => {
    if (recM) { stopRec(); $('#rc', b).textContent = '🎙️ Record again'; return; }
    try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); if (!b.isConnected) return st.getTracks().forEach(t => t.stop()); const ch = []; recM = new MediaRecorder(st); recM.ondataavailable = e => ch.push(e.data); recM.onstop = () => { const p = $('#pl', b); if (p) p.innerHTML = `<audio controls src="${URL.createObjectURL(new Blob(ch))}"></audio>`; }; recM.start(); $('#rc', b).textContent = '⏹ Stop'; } catch (e) { toast('Microphone not available.'); }
  };
  foot();
}

// ---------- flashcards ----------
const DN = { c1: 'C1 (your units)', b1: 'B1 side deck', b2: 'B2 side deck' };
function vCards(m) {
  if (!arg) {
    m.innerHTML = `<h1>Flashcards</h1><p class="sub">C1 is the main deck. B1 and B2 repair gaps a few minutes a day.</p><div class="tiles">${['c1', 'b1', 'b2'].map(d => { const q = queue(d); return `<button class="tile" data-d="${d}"><b>${DN[d]}</b><small>${q.due.length} due · ${q.fresh.length} new today · ${q.known} of ${d === 'c1' ? openC1().length : DECK[d].length} started</small></button>`; }).join('')}</div>`;
    return on(m, '[data-d]', b => go('cards', b.dataset.d));
  }
  const deck = DECK[arg] ? arg : 'c1', q = queue(deck), list = q.due.concat(q.fresh), n0 = list.length; let i = 0;
  const show = () => {
    if (i >= list.length) {
      if (n0) { const x = plan().tasks.find(t => t.k === 'cards:' + deck); if (x && !rec(today()).done[x.k]) tick(x, true); }
      m.innerHTML = `<h1>${DN[deck]}</h1><div class="card"><p>${n0 ? 'Finished for today. Super!' : deck === 'c1' && !openC1().length ? 'C1 cards appear when you finish the Words step of a unit.' : 'Nothing is due today.'}</p><button class="btn primary" id="bk">Back to Today</button> ${deck !== 'c1' ? '<button class="btn" id="mr">5 more new words</button>' : ''}</div>`;
      $('#bk', m).onclick = () => go('today'); if ($('#mr', m)) $('#mr', m).onclick = () => { const more = DECK[deck].filter(x => !S.cards[x]).slice(0, 5); list.push(...more); if (more.length) show(); }; return;
    }
    const c = CARD[list[i]], fresh = !S.cards[c.id];
    m.innerHTML = `<h1>${DN[deck]}</h1><p class="muted">${Math.min(i + 1, list.length)} / ${list.length} ${fresh ? '<span class="tag new">new</span>' : ''}</p><div class="card flash" id="c" tabindex="0"><div class="de">${col(c.de)}</div><div id="back" hidden><div class="muted">${esc(c.info || '')}</div><div style="font-size:1.2rem">${esc(c.en)}</div>${c.ar ? `<div class="ar">${esc(c.ar)}</div>` : ''}${c.ex ? `<div class="exm">${esc(c.ex)}${c.exen ? `<div class="muted small">${esc(c.exen)}</div>` : ''}</div>` : ''}</div></div>
    <div class="row" style="justify-content:center"><button class="btn" id="sp">🔊</button><button class="btn primary" id="fl">Show answer (Space)</button><span id="gr" hidden><button class="btn bad" data-g="1">Again (1)</button> <button class="btn" data-g="2">Hard (2)</button> <button class="btn ok" data-g="3">Good (3)</button> <button class="btn" data-g="4">Easy (4)</button></span></div><p class="muted small" style="text-align:center">Colours: <span class="g-der">der</span> · <span class="g-die">die</span> · <span class="g-das">das</span></p>`;
    const flip = () => { $('#back', m).hidden = false; $('#gr', m).hidden = false; $('#fl', m).hidden = true; say(c); };
    $('#c', m).onclick = $('#fl', m).onclick = flip; $('#sp', m).onclick = e => { e.stopPropagation(); say(c); };
    on(m, '[data-g]', b => { const g = +b.dataset.g; grade(c.id, g); if (g === 1) list.push(c.id); i++; show(); });
  };
  show();
}
document.addEventListener('keydown', e => {
  if (view !== 'cards' || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const back = $('#back'); if (!back) return;
  if (e.code === 'Space') { e.preventDefault(); if (back.hidden) $('#fl').click(); }
  else if ('1234'.includes(e.key) && !back.hidden) $(`[data-g="${e.key}"]`).click();
});

// ---------- games ----------
const pool = () => { const k = Object.keys(S.cards).filter(i => CARD[i]); return k.length >= 30 ? k : DECK.c1.filter(i => CARD[i].ar).slice(0, 56).concat(DECK.b1.slice(0, 200)); };
function vGames(m) {
  const G = { art: ['⚡', 'Artikel-Sprint', '60 seconds of der, die, das'], order: ['🧩', 'Satzbau', 'Put the sentence in order'], pairs: ['🎴', 'Wortpaare', 'Match German and English'], dict: ['👂', 'Diktat', 'Hear it, write it'], speed: ['🚀', 'Wort-Blitz', '20 quick meanings'] };
  if (!arg) { m.innerHTML = `<h1>Games</h1><p class="sub">Two to five minutes each. They use the words you are learning.</p><div class="tiles">${Object.entries(G).map(([k, g]) => `<button class="tile" data-g="${k}"><b>${g[0]} ${g[1]}</b><small>${g[2]}${S.mcq['g:' + k] ? ' · best ' + S.mcq['g:' + k] : ''}</small></button>`).join('')}</div>`; return on(m, '[data-g]', b => go('games', b.dataset.g)); }
  m.innerHTML = `<h1>${G[arg][0]} ${G[arg][1]}</h1><div id="g"></div>`; const g = $('#g', m), kind = arg;
  const over = (n, msg) => { const best = Math.max(S.mcq['g:' + kind] || 0, n); S.mcq['g:' + kind] = best; xp(Math.min(10, n)); save(); g.innerHTML = `<div class="card"><div class="big">${n}</div><p style="text-align:center">${msg || 'points'} · best ${best}</p><div class="row" style="justify-content:center"><button class="btn primary" id="ag">Play again</button><button class="btn" id="bk">All games</button></div></div>`; $('#ag', g).onclick = () => render(); $('#bk', g).onclick = () => go('games'); };
  if (kind === 'art') {
    const N = shuffle([...new Set([...pool(), ...DECK.b1])].filter(i => gender(CARD[i].de) && !/ .* /.test(CARD[i].de))); let i = 0, pts = 0, left = 60;
    g.innerHTML = `<p class="timer" id="t">60</p><div class="card"><div class="big" id="w"></div><p class="muted" style="text-align:center" id="fb">&nbsp;</p></div><div class="row" style="justify-content:center">${['der', 'die', 'das'].map(a => `<button class="btn" data-a="${a}"><b class="g-${a}">${a}</b></button>`).join('')}</div>`;
    const w = () => $('#w', g).textContent = CARD[N[i % N.length]].de.replace(/^\w+ /, ''); w();
    on(g, '[data-a]', b => { const c = CARD[N[i % N.length]], ok = gender(c.de) === b.dataset.a; if (ok) pts++; $('#fb', g).innerHTML = (ok ? '✓ ' : '✗ ') + col(c.de); i++; w(); });
    const iv = setInterval(() => { if (!$('#t', g)) return clearInterval(iv); $('#t', g).textContent = --left; if (left <= 0) { clearInterval(iv); over(pts, 'correct articles'); } }, 1000); timers.push(iv);
  } else if (kind === 'order') {
    const L = pick(pool().filter(i => CARD[i].ex && CARD[i].ex.split(' ').length > 4 && CARD[i].ex.split(' ').length < 13), 6); let n = 0, pts = 0;
    const next = () => {
      if (n >= L.length) return over(pts, 'of ' + L.length + ' sentences'); const c = CARD[L[n++]], W = c.ex.split(' '); let sel = [];
      const bank = shuffle(W.map((t, i) => [t, i]));
      const draw = () => {
        g.innerHTML = `<p class="muted">${n} / ${L.length} · ${esc(c.exen || c.en)}</p><div class="chips">${sel.map((x, i) => `<button class="btn small" data-r="${i}">${esc(x[0])}</button>`).join('')}</div><div class="row">${bank.filter(x => !sel.includes(x)).map(x => `<button class="btn" data-i="${x[1]}">${esc(x[0])}</button>`).join('')}</div><p></p><button class="btn primary" id="ck" ${sel.length < W.length ? 'disabled' : ''}>Check</button><div id="f"></div>`;
        on(g, '[data-i]', b => { sel.push(bank.find(x => x[1] === +b.dataset.i)); draw(); }); on(g, '[data-r]', b => { sel.splice(+b.dataset.r, 1); draw(); });
        $('#ck', g).onclick = () => { const ok = sel.map(x => x[0]).join(' ') === c.ex; if (ok) pts++; say(c); $('#f', g).innerHTML = `<div class="banner ${ok ? 'ok' : 'warn'}">${ok ? '✓' : 'Model sentence:'} ${esc(c.ex)}${ok ? '' : '<br><span class="small">German often allows more than one order; compare yours.</span>'}</div><button class="btn primary">Next</button>`; $('#ck', g).disabled = true; $('#f button', g).onclick = next; };
      }; draw();
    }; next();
  } else if (kind === 'pairs') {
    const L = pick(pool(), 6); let a = null, ok = 0, miss = 0; const t0 = Date.now();
    g.innerHTML = `<div class="pairs"><div>${shuffle(L).map(i => `<button class="opt" data-s="d" data-i="${esc(i)}">${col(CARD[i].de)}</button>`).join('')}</div><div>${shuffle(L).map(i => `<button class="opt" data-s="e" data-i="${esc(i)}">${esc(CARD[i].en)}</button>`).join('')}</div></div>`;
    on(g, '.opt', b => { if (b.disabled) return; if (!a || a.dataset.s === b.dataset.s) { if (a) a.style.outline = ''; a = b; b.style.outline = '2px solid var(--accent)'; return; } a.style.outline = ''; if (a.dataset.i === b.dataset.i) { [a, b].forEach(x => { x.classList.add('good'); x.disabled = true; }); if (++ok === L.length) setTimeout(() => over(Math.max(1, 60 - miss * 5 - Math.round((Date.now() - t0) / 2000)), 'points'), 500); } else { miss++; const p = [a, b]; p.forEach(x => x.classList.add('no')); setTimeout(() => p.forEach(x => x.classList.remove('no')), 500); } a = null; });
  } else if (kind === 'dict') {
    const L = pick(pool().filter(i => CARD[i].au && CARD[i].ex), 6); let n = 0, pts = 0;
    const next = () => { if (n >= L.length) return over(pts, 'of ' + L.length); const c = CARD[L[n++]];
      g.innerHTML = `<p class="muted">${n} / ${L.length} · You hear the word, then a sentence. Write the sentence.</p><button class="btn" id="pl">🔊 Play</button><form><p><input type="text" style="width:100%" aria-label="Sentence" autocomplete="off" spellcheck="false"></p><button class="btn primary">Check</button></form><div id="f"></div>`;
      $('#pl', g).onclick = () => say(c); say(c);
      $('form', g).onsubmit = e => { e.preventDefault(); const A = nrm(c.ex).split(' '), V = nrm($('input', g).value).split(' '), ok = A.join(' ') === V.join(' '); if (ok) pts++; $('#f', g).innerHTML = `<div class="banner ${ok ? 'ok' : 'warn'}">${ok ? '✓ ' : ''}${c.ex.split(' ').map((w, i) => V.includes(A[i]) ? esc(w) : `<b class="g-die">${esc(w)}</b>`).join(' ')}</div><button class="btn primary">Next</button>`; $('#f button', g).onclick = next; $('form button', g).disabled = true; }; };
    next();
  } else {
    const L = pick(pool(), 20); quiz(g, L.map(i => ['m', CARD[i].de, [CARD[i].en, ...pick(pool().filter(x => CARD[x].en !== CARD[i].en), 3).map(x => CARD[x].en)], 0, CARD[i].ex || '']), sc => { S.mcq['g:speed'] = Math.max(S.mcq['g:speed'] || 0, sc); save(); return () => go('games'); });
  }
}

// ---------- listening ----------
const mat = (d, f) => '/materials/' + encodeURIComponent(d) + '/' + encodeURIComponent(f);
// PC: saved recording. Tablet and website: streamed from Deutsche Welle. Manuscripts exist only in the private apps.
const DWT = window.DWTEXT || {};
const dwTop = () => { const n = $('#nav'), b = n && n.offsetWidth > innerWidth * .8; $$('.dwbar').forEach(x => { x.style.top = b ? n.offsetHeight + 'px' : '0'; }); };
addEventListener('resize', dwTop);
function dwPlayer(p, d) {
  const x = DWT[d.f];
  p.innerHTML = `<div class="dwbar"><audio controls preload="none" src="${esc(LOCAL ? mat('4 DW listening', d.f) : d.au)}"></audio><div class="row">${x ? '<button class="btn small" data-m="p">📄 Manuscript</button>' + (x.g.length ? '<button class="btn small" data-m="g">📚 Word help</button>' : '') : ''}<button class="btn small" data-j="-10">⏪ 10 s</button><button class="btn small" data-j="10">10 s ⏩</button>${[.75, .9, 1].map(v => `<button class="btn small${v === 1 ? ' on' : ''}" data-v="${v}">${v}×</button>`).join('')}</div><p class="muted small" data-e hidden>The recording could not be loaded. Check your internet connection and press play again.</p></div>
  ${x ? `<div class="card lesson" data-t="p" hidden><p class="muted small">Click any word to look it up.</p><div data-x>${x.p.map(t => `<p>${esc(t).replace(/\n/g, '<br>')}</p>`).join('')}</div></div><div class="card lesson" data-t="g" hidden>${x.g.map(g => `<p><b>${esc(g[0])}</b><br>${esc(g[1])}</p>`).join('')}</div>` : `<p><a class="btn small" href="${esc(encodeURI(d.link) + (d.feed === 'lgn' ? '' : '/lm'))}" target="_blank" rel="noopener">Manuscript (dw.com)</a></p>`}<p class="muted small">© Deutsche Welle</p>`;
  const a = $('audio', p), err = $('[data-e]', p); let bad = false, ready = false;
  a.onerror = () => { err.hidden = false; bad = true; };
  a.onplay = () => { if (bad) { bad = false; a.load(); a.play().catch(() => {}); } $$('audio').forEach(o => { if (o !== a) o.pause(); }); };
  a.onplaying = () => { err.hidden = true; };
  dwTop();
  const tx = $('[data-x]', p); if (tx) tx.addEventListener('click', e => { if (e.target.classList.contains('lk')) a.pause(); }, true);
  on(p, '[data-j]', b => { if (a.duration) a.currentTime = Math.max(0, Math.min(a.duration, a.currentTime + +b.dataset.j)); });
  on(p, '[data-v]', b => { a.defaultPlaybackRate = a.playbackRate = +b.dataset.v; $$('[data-v]', p).forEach(o => o.classList.toggle('on', o === b)); });
  on(p, '[data-m]', b => {
    const k = b.dataset.m, t = $(`[data-t="${k}"]`, p);
    if (k === 'p' && !ready) { lookup($('[data-x]', p)); ready = true; }
    const show = t.hidden; $$('[data-t]', p).forEach(o => { o.hidden = o !== t || !show; }); $$('[data-m]', p).forEach(o => o.classList.toggle('on', o === b && show));
  });
}
function vRadio(m) {
  m.innerHTML = `<h1>Listening</h1><p class="sub">Real radio from Deutsche Welle, chosen at C1 level.${LOCAL ? '' : ' The recordings play here over the internet.'}</p>${DW.map((d, i) => `<details class="card"><summary><b>${S.read['dw' + d.f] ? '✓ ' : ''}${esc(d.t)}</b> <span class="muted small">${esc(d.dur)}</span></summary><p>${esc(d.desc)}</p><div class="pl" data-i="${i}"></div><button class="btn small" data-r="${i}">${S.read['dw' + d.f] ? 'Heard ✓' : 'Mark as heard'}</button></details>`).join('')}`;
  $$('details', m).forEach(x => x.ontoggle = () => { const p = $('.pl', x); if (x.open && !p.innerHTML) dwPlayer(p, DW[+p.dataset.i]); });
  on(m, '[data-r]', b => { S.read['dw' + DW[+b.dataset.r].f] = 1; xp(5); save(); b.textContent = 'Heard ✓'; });
}

// ---------- exam ----------
function vExam(m) {
  if (arg && arg.startsWith('x:')) {
    const [, e, p] = arg.split(':'), X = EXAMS.find(x => x.id === e), P = X.parts.find(x => x[0] === p), key = 'x:' + e + ':' + p, r = S.mcq[key];
    const scored = p === 'read' || p === 'listen';
    m.innerHTML = `<h1>${esc(P[1])}</h1><p class="sub">${esc(X.t)}. ${esc(X.note)}</p><div id="ck"></div><div class="card">${LOCAL ? `<p><a class="btn" target="_blank" href="${mat(X.dir, P[3])}">Open the exam paper (PDF)</a></p>${(P[4] || []).map(a => `<audio controls preload="none" src="${mat(X.dir, a)}"></audio>`).join('')}` : `<p>Open the official paper and audio: <a href="${{ goethe: 'https://www.goethe.de/de/spr/prf/ueb/pc1.html', osd: 'https://osd.at/downloads/', telc: 'https://www.telc.net/' }[X.id]}" target="_blank" rel="noopener">official site</a></p>`}${p === 'write' ? '<p>Write Teil 1 (about 230 words, 50 min) and Teil 2 (about 120 words, 25 min).</p><textarea id="nt" rows="16" aria-label="Exam text"></textarea>' : ''}${p === 'speak' ? '<p>Prepare 20 minutes, then speak about 15 to 20 minutes: presentation, questions, discussion.</p>' : ''}${scored && X.goethe ? `<p>Check your answers with the solutions in the same PDF.</p><label>Correct answers out of 30: <input type="number" id="sc" min="0" max="30" value="${r ? r.n : ''}"></label>` : ''}</div><button class="btn primary" id="sv">Save as done</button> <button class="btn" id="bk">Back</button><p id="res">${r && r.pts != null ? `<b>${r.pts} of 100 points</b> ${r.pts >= 60 ? '· passed' : '· 60 needed'}` : ''}</p>`;
    clock($('#ck', m), P[2] * 60, 'exam time'); $('#bk', m).onclick = () => go('exam');
    if ($('#nt', m)) { $('#nt', m).value = S.notes[key] || ''; note($('#nt', m), key); }
    $('#sv', m).onclick = () => { const i = $('#sc', m); if (i && i.value !== '') { const n = Math.min(30, Math.max(0, +i.value)); S.mcq[key] = { n, pts: Math.round(n / 30 * 100), on: today() }; } finish(key); toast('Saved'); render(); };
    return;
  }
  m.innerHTML = `<h1>Goethe-Zertifikat C1</h1><p class="sub">Format since January 2024: four modules, each can be taken alone. You need 60 of 100 points in each.</p>
  <div class="card lesson"><table><tr><th>Module</th><th>Time</th><th>What you do</th></tr><tr><td>Lesen</td><td>65 min</td><td>4 parts, 30 items: gap text (8), multiple choice (7), put sentences back (8), match opinions (7)</td></tr><tr><td>Hören</td><td>about 40 min</td><td>4 parts, 30 items. Parts 1 and 3 once, parts 2 and 4 twice</td></tr><tr><td>Schreiben</td><td>75 min</td><td>Forum post (about 230 words) and formal e-mail (about 120 words)</td></tr><tr><td>Sprechen</td><td>about 20 min + 20 min preparation</td><td>Usually in pairs: presentation and discussion</td></tr></table><p class="small muted">Source: Goethe-Institut, Handbuch C1 (2024) and Durchführungsbestimmungen (2025). Check goethe.de before you register.</p></div>
  ${EXAMS.map(X => `<h2>${esc(X.t)}</h2><p class="muted small">${esc(X.note)}</p><div class="tiles">${X.parts.map(p => { const k = 'x:' + X.id + ':' + p[0], r = S.mcq[k]; return `<button class="tile" data-x="${k}"><b>${isDone(k) ? '✓ ' : ''}${esc(p[1])}</b><small>${p[2]} min${r && r.pts != null ? ' · ' + r.pts + ' points' : ''}</small></button>`; }).join('')}</div>`).join('')}
  ${LOCAL ? `<h2>Documents</h2><div class="row">${[['1 Goethe C1 exam', 'Handbuch_C1.pdf', 'Goethe handbook'], ['1 Goethe C1 exam', 'Durchfuehrungsbestimmungen_C1.pdf', 'Exam rules'], ['2 telc practice', 'telc_C1_Beruf_1.pdf', 'telc C1 Beruf'], ['5 Books', 'Goethe_B1_Wortliste.pdf', 'B1 word list']].map(x => `<a class="btn" target="_blank" href="${mat(x[0], x[1])}">${x[2]}</a>`).join('')}</div>` : ''}`;
  on(m, '[data-x]', b => go('exam', b.dataset.x));
}

// ---------- search, progress, guide, settings ----------
function vSearch(m) {
  m.innerHTML = `<h1>Search</h1><input type="search" style="width:100%" placeholder="German, English or Arabic" aria-label="Search"><div id="r"></div>`;
  const i = $('input', m); i.focus(); i.oninput = () => { const q = i.value.trim().toLowerCase(); if (q.length < 2) return $('#r', m).innerHTML = '';
    const us = UNITS.filter(u => (u.t + u.gt + u.en + u.g).toLowerCase().includes(q)).slice(0, 6), cs = Object.values(CARD).filter(c => (c.de + ' ' + c.en + ' ' + (c.ar || '')).toLowerCase().includes(q)).sort((a, b) => a.de.length - b.de.length).slice(0, 40);
    $('#r', m).innerHTML = us.map(u => `<div class="card"><a href="#" data-u="${u.id}"><b>Unit ${u.n}: ${esc(u.t)}</b></a><br>${esc(u.gt)}</div>`).join('') + cs.map(c => `<div class="task"><button class="btn small" data-c="${esc(c.id)}">🔊</button><div class="t"><b>${col(c.de)}</b> ${esc(c.info || '')} · ${esc(c.en)} ${c.ar ? `<span dir="rtl">${esc(c.ar)}</span>` : ''}<div class="small muted">${esc(c.ex || '')}</div></div></div>`).join('') || '<p class="muted">Nothing found.</p>';
    on(m, '[data-u]', (b, e) => { e.preventDefault(); go('unit', b.dataset.u + ':gram'); }); on(m, '[data-c]', b => say(CARD[b.dataset.c])); };
}
function vProgress(m) {
  const sk = { read: 'Lesen', listen: 'Hören', write: 'Schreiben', speak: 'Sprechen', drill: 'Grammar', check: 'Unit tests' }, f = forecast();
  const days = [...Array(28).keys()].map(i => addDays(today(), i - 27));
  m.innerHTML = `<h1>Progress</h1><p class="sub">${Math.round(f.total / 60)} hours of course left${f.end ? `, about ${f.end} at your normal pace` : ''}.</p><div class="card">${Object.entries(sk).map(([k, n]) => { const d = UNITS.filter(u => isDone(u.id + ':' + k)), sc = d.map(u => S.units[u.id + ':' + k].score).filter(x => x != null); return `<p style="margin:.5rem 0">${n} <span class="muted small">${d.length}/24${sc.length ? ' · average ' + Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) + '%' : ''}</span></p><div class="bar"><i style="width:${d.length / 24 * 100}%"></i></div>`; }).join('')}</div>
  <h2>Last 28 days</h2><div class="row" style="gap:.25rem">${days.map(d => { const x = (S.days[d] || {}).xp || 0; return `<span title="${d}: ${x} points" style="width:1.5rem;height:1.5rem;border-radius:.35rem;background:${x ? 'var(--accent)' : 'var(--panel2)'};opacity:${x ? Math.min(1, .35 + x / 60) : 1}"></span>`; }).join('')}</div>
  <h2>Words</h2><div class="card">${['c1', 'b1', 'b2'].map(d => { const k = DECK[d].filter(i => S.cards[i]), s = k.filter(i => S.cards[i].ivl >= 21).length; return `<p>${DN[d]}: <b>${k.length}</b> started, <b>${s}</b> solid, of ${DECK[d].length}</p>`; }).join('')}</div>
  <h2>Your texts</h2>${Object.keys(S.notes).filter(k => k.startsWith('w:') && S.notes[k]).map(k => `<details class="card"><summary>${esc((UNIT[k.slice(2)] || {}).t)}</summary><p style="white-space:pre-wrap">${esc(S.notes[k])}</p></details>`).join('') || '<p class="muted">Texts you write appear here.</p>'}`;
}
const LINKS = [['Fun every day', [['Easy German', 'https://www.youtube.com/@EasyGerman', 'Street interviews with subtitles'], ['MrWissen2go', 'https://www.youtube.com/@MrWissen2go', 'Politics and history, clearly spoken'], ['Dinge Erklärt – Kurzgesagt', 'https://www.youtube.com/@KurzgesagtDE', 'Animated science'], ['Geschichten aus der Geschichte', 'https://www.geschichte.fm/', 'Two historians telling stories'], ['Fest & Flauschig', 'https://open.spotify.com/show/1OLcQdw2PFDPG1jo3s0wbp', 'Comedy talk, very colloquial (hard)']]],
  ['News', [['Langsam gesprochene Nachrichten', 'https://learngerman.dw.com/de/langsam-gesprochene-nachrichten/s-60040332', 'Daily slow news with text'], ['Tagesschau', 'https://www.tagesschau.de/', 'Standard German'], ['Deutschlandfunk', 'https://www.deutschlandfunk.de/', 'The closest to exam listening']]],
  ['Official exam', [['Goethe C1', 'https://www.goethe.de/de/spr/prf/ueb/pc1.html', 'Practice page and registration'], ['telc', 'https://www.telc.net/', 'Free practice tests'], ['ÖSD', 'https://osd.at/downloads/', 'Model exams']]],
  ['Reference', [['DWDS', 'https://www.dwds.de/', 'Best free dictionary'], ['Duden', 'https://www.duden.de/', 'Spelling and synonyms'], ['Grammis', 'https://grammis.ids-mannheim.de/', 'Grammar from the Leibniz Institute'], ['Linguee', 'https://www.linguee.de/', 'Words in real translations']]]];
function vGuide(m) {
  m.innerHTML = `<h1>Guide</h1><div class="card lesson"><h3>Your 30 minutes</h3><ol><li>C1 cards (about 5 min)</li><li>B1/B2 side cards (5 min)</li><li>The next course step (about 20 min)</li></ol><p>Have 10 minutes? Only cards. Have 90? The plan adds more steps. Miss a week? It continues where you stopped.</p><h3>The road</h3><table><tr><th>Phase</th><th>Units</th><th>Focus</th></tr><tr><td>1 Foundations of C1</td><td>1–8</td><td>Nominal style, participles, passive, reported speech</td></tr><tr><td>2 Precision</td><td>9–16</td><td>Modal meaning, Konjunktiv II, prepositions, particles. telc check after unit 12</td></tr><tr><td>3 Exam language</td><td>17–24</td><td>Register, cohesion, conditions, word formation. ÖSD check after unit 18</td></tr><tr><td>4 Goethe mock</td><td>after 24</td><td>The official model exam, all four modules</td></tr></table><h3>What the app cannot do alone</h3><ul><li><b>Speaking:</b> find a tandem partner or tutor for 30 minutes a week from unit 9.</li><li><b>Writing:</b> get at least one text per unit corrected (Copy for correction).</li><li><b>Hours:</b> the course alone is about ${Math.round(STEPS.reduce((a, s) => a + s.min, 0) / 60)} hours. C1 usually needs more contact than that, so add German you enjoy: one podcast or video most days.</li></ul><h3>Books worth buying or borrowing</h3><p>These are copyrighted, so they are not included: <b>Erkundungen C1</b> (Schubert), <b>C-Grammatik</b> (Schubert), <b>Mit Erfolg zum Goethe-Zertifikat C1</b> (Klett; make sure it is the edition for the exam since 2024).</p></div>${LINKS.map(([h, l]) => `<h2>${h}</h2><div class="card">${l.map(x => `<p style="margin:.4rem 0"><a href="${x[1]}" target="_blank" rel="noopener"><b>${x[0]}</b></a> <span class="muted">${x[2]}</span></p>`).join('')}</div>`).join('')}<p class="muted small">Sources and licences: B1/B2 cards: headwords from the Goethe B1 word list and frequency lists (FrequencyWords, CC BY-SA 4.0), meanings from Wiktionary via kaikki.org (CC BY-SA), examples from Tatoeba (CC BY 2.0 FR). Voices: Piper, Thorsten and Kerstin datasets (CC0). Radio is streamed from Deutsche Welle and exam papers are linked; neither is hosted here. The B1/B2 deck data and adaptations are shared under CC BY-SA 4.0. The units were written with AI help and have not been checked by a teacher. Independent project, not affiliated with Goethe-Institut, telc, ÖSD or Deutsche Welle.</p>`;
}
function vSettings(m) {
  const s = S.settings;
  m.innerHTML = `<h1>Settings</h1><div class="card"><label>Goethe exam date <input type="date" id="ex" value="${esc(s.examDate)}"></label><p>Normal minutes per day</p><div class="row">${DOW.map((d, i) => `<label>${d}<br><input type="number" min="0" max="300" step="5" style="width:5rem" data-w="${i}" value="${s.weekday[i]}"></label>`).join('')}</div></div>
  <div class="card"><label><input type="checkbox" id="so" ${s.sideOn ? 'checked' : ''}> B1/B2 side task each day</label><p><label>Deck <select id="sd">${[['b1', 'B1 first'], ['b2', 'B2'], ['both', 'Alternate B1 and B2']].map(x => `<option value="${x[0]}" ${s.side === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label> <label>New per day <input type="number" id="ns" min="0" max="50" style="width:5rem" value="${s.newSide}"></label></p><label>New C1 words per day <input type="number" id="nc" min="0" max="50" style="width:5rem" value="${s.newC1}"></label></div>
  <div class="card"><b>Exam focus</b><p class="muted small">Short on time before the exam? Skip the radio and revision steps. You can bring them back.</p><button class="btn" id="fo">${Object.keys(S.skip).some(k => S.skip[k]) ? 'Bring back skipped steps' : 'Turn on exam focus'}</button></div>
  ${PUBLIC ? '' : `<div class="card"><b>Sync with PC</b><p><input type="text" id="sy" style="width:100%" aria-label="PC address" value="${esc(SYNC)}" ></p><button class="btn" id="ss">Save & reconnect</button> <button class="btn" id="fp">Find my PC</button></div>`}
  <div class="card"><b>Backup</b><p class="row"><button class="btn" id="ep">Export backup</button><label class="btn">Import backup<input type="file" id="im" accept=".json" hidden></label></p></div>`;
  const ch = (q, f) => { const e = $(q, m); e.onchange = () => { f(e); rec(today()).plan = null; save(); }; };
  ch('#ex', e => s.examDate = e.value); ch('#so', e => s.sideOn = e.checked); ch('#sd', e => s.side = e.value); ch('#ns', e => s.newSide = Math.max(0, +e.value || 0)); ch('#nc', e => s.newC1 = Math.max(0, +e.value || 0));
  $$('[data-w]', m).forEach(e => e.onchange = () => { s.weekday[+e.dataset.w] = Math.min(300, Math.max(0, +e.value || 0)); rec(today()).plan = null; save(); });
  // 0 instead of delete, so the change also reaches the other device
  $('#fo', m).onclick = () => { const was = Object.keys(S.skip).some(k => S.skip[k]); STEPS.forEach(x => { if (x.k === 'dw' || x.k === 'revise') S.skip[x.id] = was ? 0 : 1; }); rec(today()).plan = null; save(); render(); };
  $('#ep', m).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'german-c1-backup-' + today() + '.json'; a.click(); };
  $('#im', m).onchange = async e => { try { const j = JSON.parse(await e.target.files[0].text()); if (!j.units || !j.settings) throw 0; if (!confirm('Replace the progress on this device with the backup?')) return; S = j; norm(); save(); render(); toast('Imported'); } catch (x) { toast('Not a German C1 backup.'); } };
  if (!PUBLIC) { $('#ss', m).onclick = () => { localStorage.setItem('german_sync', $('#sy', m).value.trim().replace(/\/+$/, '')); location.reload(); }; $('#fp', m).onclick = findPC; }
}

// ---------- start ----------
(async () => {
  load();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
  if (SYNC && !Object.keys(S.units).length && !Object.keys(S.cards).length && !Object.keys(S.days).length) try { const c = new AbortController(); setTimeout(() => c.abort(), 2500); const r = await fetch(SYNC + '/progress', { signal: c.signal }); const j = await r.json(); if (j && j.settings) { S = j; norm(); } } catch (e) {}
  try { history.replaceState({ v: 'today', a: null }, ''); } catch (e) {}
  render(); syncNow(); eyeSoon();
  setInterval(syncNow, 15000); setInterval(eye, 20000); addEventListener('focus', () => { syncNow(); eye(); });
  let day = today(); setInterval(() => { if (today() !== day) { day = today(); if (view === 'today') render(); } }, 60000);
})();

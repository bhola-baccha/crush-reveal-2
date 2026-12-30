(() => {
  const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const el = (parent, tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; parent?.append(e); return e; };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // ---- the phone follows her real time of day -----------------------------------
  function clock() { const d = new Date(), h = d.getHours(), t = `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; document.querySelectorAll('#bar time,.clock').forEach(e => e.textContent = t); $('.day').textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); document.documentElement.dataset.sky = h < 5 || h >= 19 ? 'night' : h < 9 ? 'dawn' : h < 17 ? 'day' : 'dusk'; }
  clock(); setInterval(clock, 5000);

  // ---- lock ----------------------------------------------------------------------
  // The passcode isn't written anywhere: the right one is whichever opens photos/1.bin. SALT and ROUNDS must match encrypt-photos.js.
  const SALT = '42354104c4c663cbe8296439af408e67', ROUNDS = 1000000, bytes = s => new TextEncoder().encode(s); let galleryKey;
  const photo = async n => { const r = await fetch(`photos/${n}.bin`); if (!r.ok) throw Error(r.status); return r.arrayBuffer(); };
  const unlock = (key, d) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, key, d.slice(12));
  async function opens(pass) {
    const d = await photo(1), raw = await crypto.subtle.importKey('raw', bytes(pass), 'PBKDF2', false, ['deriveKey']), key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(SALT), iterations: ROUNDS }, raw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    try { await unlock(key, d); galleryKey = key; return true; } catch { return false; }
  }
  async function face() { // the tab icon becomes her childhood photo, only after unlocking, so it is never a public file
    try { const m = await createImageBitmap(new Blob([await unlock(galleryKey, await photo(GALLERY.length + FAVES.length))]), 80, 0, 165, 165), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 96; g.arc(48, 48, 48, 0, 7); g.clip(); g.fillStyle = '#ffd76a'; g.fillRect(0, 0, 96, 96); g.drawImage(m, 0, 0, 96, 96); const l = document.createElement('link'); l.rel = 'icon'; l.href = c.toDataURL(); $('link[rel=icon]').replaceWith(l); } catch { /* the flower icon stays */ }
  }
  let code = '', tries = 0, busy = false; const dots = [...$('#dots').children], show = () => dots.forEach((d, i) => d.classList.toggle('on', i < code.length));
  async function press(k) {
    if (busy || $('#lock').classList.contains('open')) return; if (k === 'back') { code = code.slice(0, -1); return show(); } code += k; show(); if (code.length < 4) return; busy = true; $('#ask').textContent = 'Checking…'; await wait(160); let right;
    try { right = await opens(code); } catch { $('#ask').textContent = 'No internet. Try that again.'; code = ''; show(); busy = false; return; }
    if (right) { face(); $('#ask').textContent = 'Yes. Of course it’s you.'; await wait(1300); $('#lock').classList.add('open'); $('#home').inert = false; setTimeout(() => $('#lock').hidden = true, 700); return; }
    tries++; navigator.vibrate?.(60); $('#dots').classList.add('no'); $('#ask').textContent = tries === 1 ? 'Wrong. Hint: a day and a month. Not my birthday.' : tries === 2 ? 'Think. Who would I never forget?' : 'It’s yours, half plate. Day, then month, two digits each.'; await wait(420); $('#dots').classList.remove('no'); code = ''; show(); busy = false;
  }
  for (const k of ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'back']) { const b = el($('#keys'), k ? 'button' : 'span', k === 'back' ? '⌫' : k); if (k === 'back') b.setAttribute('aria-label', 'Delete'); if (k) b.onclick = () => press(k); }
  addEventListener('keydown', e => { if ($('#lock').hidden) return; if (/^\d$/.test(e.key)) press(e.key); if (e.key === 'Backspace') press('back'); });
  if (DRAFT) el($('#lock'), 'small', 'draft content').style.cssText = 'margin-top:8px;font-size:13px';

  // ---- apps ------------------------------------------------------------------------
  let alive = 0; // changes when an app closes, so its animations stop
  const APPS = {
    drafts: { name: 'Messages', c: '#3156d3', k: '#fff', a: '#dfe6fb', d: 'M4 6h24v16H15l-6 5v-5H4z', async run(b) {
      el(b, 'h2', 'Half Plate'); el(b, 'p', 'Everything I typed before I hit send.', 'intro'); const t = el(b, 'div', '', 'thread'), box = el($('#app'), 'div', '', 'compose'), p = el(box, 'p'), me = alive, ok = () => me === alive;
      for (const d of DRAFTS) {
        el(t, 'small', d.date); b.scrollTo({ top: 1e5, behavior: calm ? 'auto' : 'smooth' }); await wait(700);
        for (const line of d.typed) { for (const ch of line) { if (!ok()) return; p.textContent += ch; await wait(calm ? 0 : 34 + Math.random() * 46); } await wait(1300); while (p.textContent) { if (!ok()) return; p.textContent = [...p.textContent].slice(0, -1).join(''); await wait(calm ? 0 : 17); } await wait(420); }
        for (const ch of d.sent) { if (!ok()) return; p.textContent += ch; await wait(calm ? 0 : 42); } await wait(380); if (!ok()) return; p.textContent = ''; el(t, 'div', d.sent, 'bub me'); b.scrollTo({ top: 1e5, behavior: 'smooth' }); await wait(1000); if (!ok()) return; el(t, 'div', d.reply, 'bub'); b.scrollTo({ top: 1e5, behavior: 'smooth' }); await wait(1500); if (!ok()) return;
      } box.remove();
    } },
    search: { name: 'Searches', c: '#fff', k: '#1c1f3a', a: '#fff', d: 'M14 5a9 9 0 1 0 0 18a9 9 0 0 0 0-18M21 21l7 7', run(b) { el(b, 'h2', 'Search history'); el(b, 'p', 'I forgot to clear it. Tap one to see what it said.', 'intro'); for (const s of SEARCHES) { const r = el(b, 'button', '', 'row'); r.setAttribute('aria-expanded', false); el(r, 'small', s.time); el(r, 'span', s.q); el(el(r, 'em'), 'i', s.a); r.onclick = () => r.setAttribute('aria-expanded', r.getAttribute('aria-expanded') === 'false'); } } },
    alarms: { name: 'Alarms', c: '#ffb35c', k: '#1c1f3a', a: '#ffd9a8', d: 'M16 7a11 11 0 1 0 0 22a11 11 0 0 0 0-22M16 12v6l4 3M4 9l5-5M28 9l-5-5', run(b) { el(b, 'h2', 'Alarms'); el(b, 'p', 'Four of these are about you.', 'intro'); for (const a of ALARMS) { const r = el(b, 'div', '', 'row alarm'), l = el(r, 'div'), s = el(l, 'strong', a.time); el(s, 'sub', a.half); el(l, 'p', a.label); const w = el(r, 'button', '', 'sw'); w.setAttribute('role', 'switch'); w.setAttribute('aria-checked', a.on); w.setAttribute('aria-label', a.label); w.onclick = () => w.setAttribute('aria-checked', w.getAttribute('aria-checked') === 'false'); } } },
    todo: { name: 'Reminders', c: '#1f8a70', k: '#fff', a: '#bfe6d8', d: 'M4 9l3 3l5-6M4 22l3 3l5-6M17 9h11M17 22h11', run(b) { el(b, 'h2', 'Reminders'); el(b, 'p', 'You can tick them. Some won’t stay ticked.', 'intro'); for (const t of REMINDERS) { const r = el(b, 'button', '', 'row todo'), x = el(r, 'div'); r.setAttribute('role', 'checkbox'); r.setAttribute('aria-checked', false); el(x, 'span', t.text); r.onclick = async () => { const on = r.getAttribute('aria-checked') === 'false'; r.setAttribute('aria-checked', on); if (on && t.refuses) { await wait(750); r.setAttribute('aria-checked', false); if (!x.querySelector('small')) el(x, 'small', t.refuses); } }; } } },
    calls: { name: 'Calls', c: '#8f5bd6', k: '#fff', a: '#e2d2f7', d: 'M8 4l5 7l-4 3c2 5 5 7 9 9l3-4l7 5c-1 4-4 5-7 4C11 25 5 18 4 11C3 7 5 4 8 4z', run(b) { el(b, 'h2', 'Longest calls'); el(b, 'p', 'After four days of “kal karungi”, you called. Then we didn’t stop.', 'intro'); CALLS.forEach(([d, m, k], i) => { const c = el(b, 'div', '', 'call'); el(c, 'small', d); const x = el(c, 'div', m); x.style.width = `max(96px,${k * 100}%)`; x.style.animationDelay = 250 + i * 110 + 'ms'; }); } },
    kept: { name: 'Saved', c: '#e8536f', k: '#fff', a: '#ffd3d3', d: 'M8 4h16v24l-8-6l-8 6z', run(b) {
      el(b, 'h2', 'Saved messages'); el(b, 'p', 'Things you said that I went back to read. Tap one to see why.', 'intro');
      for (const [t, d, why] of KEPT) { const k = el(b, 'button', '', 'row kept'); k.setAttribute('aria-expanded', false); el(k, 'span', t); el(k, 'small', d); el(el(k, 'em'), 'i', why); k.onclick = () => k.setAttribute('aria-expanded', k.getAttribute('aria-expanded') === 'false'); }
      for (const l of [IDEALS.mine, IDEALS.yours]) { el(b, 'h3', l.title); el(b, 'p', l.note); const u = el(b, 'ul'); for (const [w, a] of l.items) { const i = el(u, 'li'); el(i, 'b', w); el(i, 'span', a); } }
      el(b, 'p', CUTEST, 'cutest');
    } },
    journal: { name: 'Notes+', c: '#000', k: '#c25cff', a: '#000', dark: 1, d: 'M8 4h13l4 4v20H8zM12 12h8M12 17h8M12 22h5', run(b) { el(b, 'h2', 'Journal'); el(b, 'p', 'I built this app. I didn’t expect to fill it with you.', 'intro'); for (const j of JOURNAL) { const a = el(b, 'article', '', 'entry'), t = el(a, 'div', '', 'date'); if (j.day) el(t, 'strong', j.day); const w = el(t, 'p'); el(w, 'b', j.week); if (j.month) el(w, 'span', j.month); el(t, 'i', j.mood); el(a, 'h3', j.title); j.lines.forEach(l => el(a, 'p', l)); if (j.foot) el(a, 'small', j.foot); } } },
    gallery: { name: 'Private', c: '#ffd76a', k: '#1c1f3a', a: '#fff1c4', d: 'M4 7h24v18H4zM4 21l7-7l6 6l4-4l7 7M21 12h.1', async run(b) {
      el(b, 'h2', 'Private gallery'); el(b, 'p', 'I open it more often than I’d like to admit.', 'intro'); const g = el(b, 'div', '', 'tiles'), me = alive, tiles = GALLERY.map(p => { const t = el(g, 'button'); t.style.setProperty('--t', p.c); el(t, 'span', p.text); el(t, 'small', p.date); t.onclick = () => { if (t.querySelector('img')) t.classList.toggle('big'); }; return t; });
      el(b, 'h3', 'My favourites'); const faves = FAVES.map(([text, small, ratio], i) => { const f = el(b, 'figure', '', 'fave'), t = el(f, 'div'); t.style.aspectRatio = ratio; t.style.background = GALLERY[i % GALLERY.length].c; const c = el(f, 'figcaption'); el(c, 'b', text); el(c, 'span', small); return t; });
      el(b, 'p', `You sent me ${GALLERY.length} photos. The other ${FAVES.length + STORIES} I had to take out myself, cuz u never sent me 😒😒`, 'joke');
      const g2 = el(b, 'div', '', 'tiles more'), more = Array.from({ length: STORIES }, (_, i) => { const t = el(g2, 'button'); t.setAttribute('aria-label', `Photo ${i + 1}`); t.style.setProperty('--t', GALLERY[i % GALLERY.length].c); t.onclick = () => { if (t.querySelector('img')) t.classList.toggle('big'); }; return t; });
      el(b, 'p', 'They’re yours. If you want any of them gone from my phone, tell me and they’re gone.', 'foot');
      const load = async (t, n) => { try { const url = URL.createObjectURL(new Blob([await unlock(galleryKey, await photo(n))], { type: 'image/webp' })); if (me !== alive) return URL.revokeObjectURL(url); const m = document.createElement('img'); m.alt = ''; m.onload = () => { URL.revokeObjectURL(url); t.classList.add('has'); }; m.src = url; t.prepend(m); } catch { /* no internet: the tile stays a colour */ } };
      const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); load(e.target, all.indexOf(e.target) + 1); } }), { root: b, rootMargin: '600px' }), all = [...tiles, ...faves, ...more]; all.forEach(t => near.observe(t));
    } },
    logins: { name: 'Logins', c: '#2b3a55', k: '#fff', a: '#cfdcf0', d: 'M9 4h14v24H9zM14 24h4', run(b) { el(b, 'h2', 'Who’s logged in'); el(b, 'p', 'You have my password. I keep checking if you’ve used it. Not to catch you. I just get happy when you have.', 'intro'); for (const [n, w, t] of LOGINS) { const r = el(b, 'div', '', 'row'); el(r, 'small', w); el(r, 'span', n); el(r, 'p', t); } const r = el(b, 'button', 'Log out Half Plate’s phone', 'out'); r.onclick = () => r.textContent = 'No. Never.'; } },
    note: { name: 'Hidden note', c: '#1c1f3a', k: '#ffd76a', a: '#ffe9a3', d: 'M8 14h16v13H8zM11 14v-4a5 5 0 0 1 10 0v4', run: note },
  };

  // ---- the note that rewrites itself -------------------------------------------------
  function note(b) {
    b.classList.add('note'); const when = el(b, 'p', '', 'when'), words = el(b, 'div', '', 'words'); words.setAttribute('aria-live', 'polite'); const after = el(b, 'div', '', 'after'); AFTER.forEach(t => el(after, 'p', t)); el(after, 'button', 'One last thing', 'next').onclick = () => ending(b); el(b, 'p', 'One note about you, edited all year. Drag.', 'tip');
    const track = el(b, 'div', '', 'track'), r = el(track, 'input'); r.type = 'range'; r.min = 0; r.max = NOTE.length - 1; r.value = 0; r.setAttribute('aria-label', 'Month'); let now = [], at = -1;
    function set(i) {
      if (i === at) return; at = i; const [m, text] = NOTE[i], next = text.split(' '), last = i === NOTE.length - 1; when.textContent = m; r.style.setProperty('--p', i / (NOTE.length - 1) * 100 + '%'); r.setAttribute('aria-valuetext', m);
      words.querySelectorAll('.gone').forEach(e => e.remove()); const L = Array.from({ length: now.length + 1 }, () => Array(next.length + 1).fill(0)); // longest run of words both versions share
      for (let a = now.length - 1; a >= 0; a--) for (let c = next.length - 1; c >= 0; c--) L[a][c] = now[a].t === next[c] ? L[a + 1][c + 1] + 1 : Math.max(L[a + 1][c], L[a][c + 1]);
      const box = words.getBoundingClientRect(), old = new Map(now.map(w => [w, w.e.getBoundingClientRect()])), keep = []; let a = 0, c = 0; const out = [];
      while (c < next.length) { if (a < now.length && now[a].t === next[c]) { out.push(now[a]); keep.push(now[a]); a++; c++; } else if (a < now.length && L[a + 1][c] >= L[a][c + 1]) a++; else { out.push({ t: next[c], e: el(null, 'span', next[c]) }); c++; } }
      for (const w of now) if (!keep.includes(w)) { const q = old.get(w), e = w.e; e.classList.add('gone'); e.setAttribute('aria-hidden', true); e.style.left = q.left - box.left + 'px'; e.style.top = q.top - box.top + 'px'; e.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(14px)' }], { duration: calm ? 1 : 420, fill: 'forwards' }).onfinish = () => e.remove(); }
      b.classList.toggle('fin', last); out.forEach(w => words.append(w.e)); let n = 0;
      for (const w of out) { const q = w.e.getBoundingClientRect(); if (calm) continue; if (keep.includes(w)) { const o = old.get(w); w.e.animate([{ transform: `translate(${o.left - q.left}px,${o.top - q.top}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' }); } else w.e.animate([{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 150 + n++ * 55, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' }); }
      now = out; after.classList.toggle('on', last); b.querySelector('.tip').hidden = i > 0; navigator.vibrate?.(last ? 25 : 6);
    }
    r.oninput = () => set(+r.value); set(0);
  }

  // ---- the last page: hold to grow a flower whose petals are her name (from variant 1) ----
  async function ending(b) {
    const me = alive; await document.fonts.load('800 100px Anybody'); if (me !== alive) return;
    b.textContent = ''; b.className = 'body end'; b.scrollTop = 0; $('#phone').style.setProperty('--a', '#171a3d'); document.body.classList.add('dark');
    const q = el(b, 'p', FLOWER.quote, 'quote'); el(q, 'small', FLOWER.said); const c = el(b, 'canvas'), hold = el(b, 'button', 'Press and hold', 'hold'), last = el(b, 'div', '', 'last'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'A flower whose petals are made of the name Rishika'); el(last, 'h2', 'RISHIKA'); FLOWER.last.forEach(t => el(last, 'p', t)); hold.focus({ preventScroll: true });
    const g = c.getContext('2d'), letters = 'RISHIKA', env = [.62, .74, .84, .9, .86, .72, .46], TAU = Math.PI * 2; g.font = '800 200px Anybody'; const cap = g.measureText('H').actualBoundingBoxAscent; let k = 0, held = false, prev = 0, size = 0;
    const rings = [[10, 1, 0, '#f0246e', '#ffd9e6', .56], [9, .7, .3, '#ff7a2e', '#fff0dd', .5], [7, .43, .1, '#ffc02e', '#8a3b00', .42], [5, .2, .4, '#6a3de8', '', 0]];
    const stop = () => held = false; for (const t of [hold, c]) { t.onpointerdown = e => { e.preventDefault(); t.setPointerCapture(e.pointerId); held = true; }; t.onlostpointercapture = stop; t.oncontextmenu = e => e.preventDefault(); }
    hold.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); held = true; } }; hold.onkeyup = hold.onblur = stop; hold.onclick = e => { if (e.detail === 0) held = true; }; // screen readers click without holding
    requestAnimationFrame(function draw(t) {
      if (me !== alive) return; requestAnimationFrame(draw); const want = Math.round(c.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (want !== size) c.width = c.height = size = want;
      const dt = Math.min(.05, (t - prev) / 1000 || 0); prev = t; if (held && k < 1) { k = Math.min(1, k + dt / 4.2); if (k === 1) { b.classList.add('done'); navigator.vibrate?.(18); } } else if (!held && k < 1 && k > .05) k = Math.max(.05, k - dt * .05);
      const show = Math.max(k, .05); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, size, size); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '800 100px Anybody';
      rings.forEach(([n, len, off, colour, ink, from], ri) => { for (let i = 0; i < n; i++) {
        const o = Math.min(1, Math.max(0, (show - ri * .16 - i / n * .2) / .32)), e = 1 - (1 - o) ** 3; if (!o) continue; const L = size * .485 * len * e, A = off + i / n * TAU + (1 - e) * .9 + (calm ? 0 : Math.sin(t / 1400 + i + ri) * .018), W = L * Math.min(.5, TAU / n * .62) * (.35 + .65 * e), co = Math.cos(A), si = Math.sin(A);
        g.setTransform(co, si, -si, co, size / 2, size / 2); g.shadowColor = 'rgba(60,0,30,.38)'; g.shadowBlur = size * .016; g.fillStyle = colour; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * .3, -W * .5, L * .55, -W * .98, L * .84, -W * .62); g.quadraticCurveTo(L * .97, -W * .34, L, 0); g.quadraticCurveTo(L * .97, W * .34, L * .84, W * .62); g.bezierCurveTo(L * .55, W * .98, L * .3, W * .5, 0, 0); g.fill(); g.shadowColor = 'transparent';
        g.fillStyle = 'rgba(50,0,40,.1)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.quadraticCurveTo(L * .97, W * .34, L * .84, W * .62); g.bezierCurveTo(L * .55, W * .98, L * .3, W * .5, 0, 0); g.fill(); // folded half
        if (!ink) continue; g.fillStyle = ink; const unit = L * (.95 - from) / (5 * .178 + 2 * .085); let r = L * from;
        for (let j = 0; j < 7; j++) { const step = unit * (letters[j] === 'I' ? .085 : .178), h = W * env[j], w = g.measureText(letters[j]).width; g.setTransform(co, si, -si, co, size / 2 + co * (r + step / 2), size / 2 + si * (r + step / 2)); g.transform(step * .97 / w, 0, 0, h / (cap / 2), 0, h / 2); g.fillText(letters[j], 0, 0); r += step; }
      } });
    });
  }

  // ---- opening and closing -------------------------------------------------------------
  const OPENS = 6, app = $('#app'), body = app.querySelector('.body'), seen = new Set(), need = Object.keys(APPS).filter(k => k !== 'note'), buttons = {}; let from = null, current = null;
  function tell() { const n = seen.size, all = n >= OPENS; $('#progress').textContent = !n ? 'Look anywhere you like.' : all ? (n === need.length ? 'You’ve seen everything except one note.' : 'The hidden note just unlocked.') : `You’ve opened ${n}. The note unlocks at ${OPENS}.`; const w = buttons.note; w.classList.toggle('ready', all); w.querySelector('small').textContent = all ? 'Unlocked. It’s about you.' : 'Opens after you’ve seen six apps'; }
  function rect() { const p = $('#phone').getBoundingClientRect(), q = from.querySelector('.ic').getBoundingClientRect(); return `inset(${q.top - p.top}px ${p.right - q.right}px ${p.bottom - q.bottom}px ${q.left - p.left}px round 22px)`; }
  function open(k) {
    if (current) return; if (k === 'note' && seen.size < OPENS) { buttons.note.animate([{ transform: 'none' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'none' }], 260); return; }
    current = k; from = buttons[k]; const a = APPS[k]; $('#phone').style.setProperty('--a', a.a); body.className = 'body'; body.textContent = ''; app.querySelector('.compose')?.remove(); app.hidden = false; body.scrollTop = 0; $('#home').inert = true; document.body.classList.add('inapp'); document.body.classList.toggle('dark', !!a.dark); if (!calm) app.animate([{ clipPath: rect() }, { clipPath: 'inset(0 0 0 0 round 0px)' }], { duration: 430, easing: 'cubic-bezier(.2,.85,.25,1)' }); a.run(body); history.pushState(k, ''); app.querySelector('.back').focus({ preventScroll: true });
  }
  async function shut() {
    if (!current) return; const k = current; alive++; if (k !== 'note') { seen.add(k); buttons[k].classList.add('seen'); tell(); } document.body.classList.remove('inapp', 'dark'); $('#home').inert = false; if (!calm) await app.animate([{ clipPath: 'inset(0 0 0 0 round 0px)', opacity: 1 }, { clipPath: rect(), opacity: 1, offset: .85 }, { clipPath: rect(), opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.5,0,.2,1)' }).finished; app.hidden = true; current = null; buttons[k].focus({ preventScroll: true });
  }
  app.querySelector('.back').onclick = () => history.back(); addEventListener('popstate', shut); // the phone's own back button closes an app too
  for (const k in APPS) { const a = APPS[k], b = el($('#icons'), 'button', '', k === 'note' ? 'wide' : ''), i = el(b, 'span', '', 'ic'); i.style.cssText = `--c:${a.c};--k:${a.k}`; i.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${a.d}"/></svg>`; const n = el(b, 'span', a.name); if (k === 'note') el(n, 'small'); b.onclick = () => open(k); buttons[k] = b; }
  tell();
  const title = document.title; $('#mummy').onclick = () => { document.title = 'Balance Sheet'; $('#sheet').hidden = false; $('#resume').focus(); }; $('#resume').onclick = () => { document.title = title; $('#sheet').hidden = true; };
})();

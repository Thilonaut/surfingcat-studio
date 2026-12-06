/* ENDBOSS page: world map, "Draw the arc" mini-game, trophy cards, Bongo */
{
const $ = id => document.getElementById(id);
const A = '../../assets/games/endboss/';

/* ---- world map: names, mission ranges and colours from the game's LEVELS data ---- */
const WORLDS = [
  ['meadow', 'Great Tree Meadow', 1, 5, '#5aa844'], ['vale', 'Blossom Vale', 6, 12, '#e88ab8'],
  ['market', 'Meadow Village', 13, 26, '#e0903a'],
  ['plateau', 'Mage Plateau', 27, 36, '#9a6ad8'], ['harbor', 'Lake Village', 37, 46, '#3a9ad8'],
  ['forest', 'Enchanted Forest', 47, 56, '#8a5ad0'], ['alpine', 'Mountain Lake', 57, 66, '#5ac8c8'],
  ['glade', 'Elven Glade', 67, 78, '#c060d0'], ['alley', 'Wizard Alley', 79, 88, '#9a5ad8'],
  ['arena', 'Jousting Arena', 89, 98, '#e0602a'], ['castle', 'Castle of Wonders', 99, 108, '#d84a7a'],
  ['sky', 'Sky Castles', 109, 119, '#8ab8ff'], ['fall', 'Witch Island', 120, 129, '#5ab8f0'],
  ['royal', 'Royal City', 130, 140, '#e8c050'], ['ship', 'Pirate Ship', 141, 150, '#c8862a'],
  ['abyss', 'The Abyss', 151, 160, '#6a3ad8'], ['deep', 'Deep Sea', 161, 170, '#2a6ad8']
];
const TOTAL = 170;
const PICK = ['meadow', 'alley', 'sky', 'ship', 'deep'];   /* the five worlds shown first */
const card = ([k, n, a, b, c], i) =>
  `<button class="wd" type="button" style="--wc:${c}" data-i="${i}" aria-label="${n}, missions ${a} to ${b}. Show big screenshot">
    <img src="${A}worlds/${k}.jpg" alt="" loading="lazy" width="450" height="900"><span class="n">${i + 1}</span>
    <span class="t"><b>${n}</b><small>Missions ${a}–${b}</small>
    <span class="bar"><i style="left:${((a - 1) / TOTAL * 100).toFixed(1)}%;width:${Math.max(2, (b - a + 1) / TOTAL * 100).toFixed(1)}%"></i></span></span></button>`;
if ($('map')) $('map').innerHTML = WORLDS.map((w, i) => PICK.includes(w[0]) ? card(w, i) : '').join('');
const lb = document.createElement('dialog'); lb.className = 'lb'; document.body.appendChild(lb);
document.addEventListener('click', e => {
  const w = e.target.closest('.wd'); if (!w) return;
  const [k, n, a, b] = WORLDS[+w.dataset.i];
  lb.innerHTML = `<button class="x" type="button" aria-label="Close">✕</button><img src="${A}worlds/${k}.jpg" alt="${n} in ENDBOSS"><p>${n} · ${a}–${b}</p>`;
  lb.querySelector('.x').onclick = () => lb.close();
  lb.showModal ? lb.showModal() : lb.setAttribute('open', '');
});
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

/* ---- trophy cards with tilt and glare ---- */
const CARDS = [[0, 'Sproutling, Great Tree Meadow'], [26, 'Rumblerock, Mage Plateau'], [80, 'Grand Sorcerer Vex, Wizard Alley'], [130, 'Lord & Lady Lumière, Royal City'], [142, 'Admiral Blackbarrel, Pirate Ship']];
if ($('deck')) {
  $('deck').innerHTML = CARDS.map(([i, n]) => `<div><div class="tc"><img src="${A}card${i}.jpg" alt="Trophy card: ${n}" loading="lazy" width="553" height="760"></div><p class="tcn">${n}</p></div>`).join('');
  document.querySelectorAll('.tc').forEach(c => {
    c.onpointermove = e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ry', ((x - .5) * 18).toFixed(1) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 14).toFixed(1) + 'deg');
      c.style.setProperty('--gx', (x * 100).toFixed(0) + '%'); c.style.setProperty('--gy', (y * 100).toFixed(0) + '%'); };
    c.onpointerleave = () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); };
  });
}

/* ---- tiny synth (starts on a tap) ---- */
let AC = null;
const ac = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; };
function drum(t, f, v) { [[1, 1], [1.59, .4], [2.14, .2]].forEach(([m, g0]) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(f * m * 1.3, t); o.frequency.exponentialRampToValueAtTime(f * m, t + .04); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * g0, t + .003); g.gain.exponentialRampToValueAtTime(.001, t + .3 / m); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .35); }); }
function roll() { if (!ac()) return; const t0 = AC.currentTime + .02; let t = 0; for (let i = 0; i < 4; i++, t += .18) drum(t0 + t, i % 2 ? 250 : 165, .5); for (let i = 0; i < 14; i++, t += .055) drum(t0 + t, i % 2 ? 260 : 170, .25 + .03 * i); drum(t0 + t, 95, .9); }
function ding(ok) { if (!ac()) return; const t = AC.currentTime; (ok ? [784, 1047, 1319] : [330, 247]).forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .07); g.gain.linearRampToValueAtTime(.18, t + i * .07 + .01); g.gain.exponentialRampToValueAtTime(.001, t + i * .07 + .4); o.connect(g).connect(AC.destination); o.start(t + i * .07); o.stop(t + i * .07 + .5); }); }

/* ---- Bongo ---- */
const TIPS = ['Psst. Bend it left of the tree, then wait for the heart.', 'Ba-dum! A curve is just a straight line that changed its mind.', 'Missed? The heart sways back. Count with me: one, two, now!', 'Beat them all and your binder sparkles like a disco.', 'Big boss ahead? Drum roll first. It helps. Probably.'];
let tip = 0;
if ($('bst')) $('bst').onclick = () => { roll(); const b = $('bst'); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); tip = (tip + 1) % TIPS.length; $('bub').textContent = TIPS[tip]; };

/* ---- mini game: bend the arc around the tree, hit the swaying heart ---- */
const cv = $('cv'), bd = $('field');
if (cv && bd) {
  const g = cv.getContext('2d'); let W = 0, H = 0, DPR = 1;
  const st = { hits: 0, shots: 0, best: 0, streak: 0 };
  let bend = -0.55, drag = null, shot = null, fx = null, T = 0, msg = null, last = 0;
  const size = () => { DPR = Math.min(2, window.devicePixelRatio || 1); W = bd.clientWidth; H = bd.clientHeight; cv.width = W * DPR; cv.height = H * DPR; g.setTransform(DPR, 0, 0, DPR, 0, 0); };
  const fieldRO = new ResizeObserver(size); fieldRO.observe(bd); size();
  const S = () => ({ x: W / 2, y: H - 70 }), E = () => ({ x: W / 2, y: 110 }), ctrl = () => ({ x: W / 2 + bend * W * 0.9, y: H * 0.5 });
  const Q = t => { const s = S(), c = ctrl(), e = E(), u = 1 - t; return { x: u * u * s.x + 2 * u * t * c.x + t * t * e.x, y: u * u * s.y + 2 * u * t * c.y + t * t * e.y }; };
  const tree = () => ({ x: W / 2 - 34, y: H * 0.43, w: 68, h: H * 0.16 });
  const heartX = t => W / 2 + Math.sin(t * 1.7) * W * 0.16;
  const blocked = () => { const r = tree(); for (let i = 0; i <= 40; i++) { const p = Q(i / 40); if (p.x > r.x - 6 && p.x < r.x + r.w + 6 && p.y > r.y - 40 && p.y < r.y + r.h) return i / 40; } return 0; };
  const box = (x, y, w, h, c, lt) => { g.fillStyle = c; g.fillRect(x, y, w, h); if (lt) { g.fillStyle = lt; g.fillRect(x, y, w, Math.max(3, h * .16)); } };
  const heart = (x, y, s) => { g.fillStyle = '#ff2d5a'; [[1,0],[2,0],[4,0],[5,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[1,3],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[3,5]].forEach(([a, b]) => g.fillRect(x + (a - 3.5) * s, y + (b - 3) * s, s + .5, s + .5)); };
  function end(ok, s) {
    shot = null; st.shots++;
    if (ok) { st.hits++; st.streak++; st.best = Math.max(st.best, st.streak); const hx = heartX(T); fx = { x: hx, t: 0, p: Array.from({ length: 40 }, (_, i) => ({ x: hx + ((i * 29) % 80) - 40, y: 60 + ((i * 17) % 90), vx: ((i * 13) % 11 - 5) * .9, vy: -((i * 7) % 9) - 2, s: 6 + (i % 3) * 4, c: ['#e7f6d2', '#9ad36a', '#ff2d5a', '#ffd21f', '#fff'][i % 5] })) }; }
    else st.streak = 0;
    msg = { s, ok, t: 0 }; ding(ok); $('hits').textContent = st.hits; $('shots').textContent = st.shots; $('best').textContent = st.best;
  }
  function draw(now) {
    const dt = Math.min(1 / 30, last ? (now - last) / 1000 : 1 / 60); last = now; T += dt; g.clearRect(0, 0, W, H);
    const sky = g.createLinearGradient(0, 0, 0, H * 0.45); sky.addColorStop(0, '#7fd3ff'); sky.addColorStop(1, '#c8ecff'); g.fillStyle = sky; g.fillRect(0, 0, W, H * 0.45);
    for (let i = 0; i < 7; i++) { const x = (i * W / 6) - 20, h = 50 + ((i * 37) % 30); box(x, H * 0.45 - h - 20, W / 5, h, '#3f9a3c', '#5ec455'); box(x + W / 12 - 6, H * 0.45 - 30, 12, 30, '#8a5a32'); }
    const gr = g.createLinearGradient(0, H * 0.42, 0, H); gr.addColorStop(0, '#78d45a'); gr.addColorStop(1, '#4fae3e'); g.fillStyle = gr; g.fillRect(0, H * 0.42, W, H);
    for (let i = 0; i < 26; i++) box((i * 97) % W, H * 0.5 + ((i * 53) % (H * 0.45)), 6, 6, i % 3 ? '#fff' : '#ffd21f');
    const hx = fx ? fx.x : heartX(T), by = 96;
    if (!fx) { box(hx - 40, by - 46, 80, 92, '#e7f6d2', '#ffffff'); box(hx - 40, by - 58, 80, 14, '#9ad36a'); box(hx - 24, by - 30, 12, 12, '#1a0636'); box(hx + 12, by - 30, 12, 12, '#1a0636'); box(hx - 14, by - 12, 28, 10, '#1a0636'); heart(hx, by + 18, 4); }
    const r = tree(); box(r.x + r.w / 2 - 12, r.y + r.h * 0.35, 24, r.h * 0.65, '#8a5a32', '#a8723f'); box(r.x - 24, r.y - 20, r.w + 48, r.h * 0.5, '#2f8a34', '#4cc04a'); box(r.x - 6, r.y - 48, r.w + 12, 40, '#3aa23c', '#5ed65a');
    if (!shot && !fx) { const b = blocked(); g.lineWidth = 5; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.95)'; g.setLineDash([2, 12]); g.beginPath(); const s = S(); g.moveTo(s.x, s.y); for (let i = 1; i <= 50; i++) { const p = Q(i / 50); if (b && i / 50 > b) break; g.lineTo(p.x, p.y); } g.stroke(); g.setLineDash([]);
      if (b) { const p = Q(b); g.fillStyle = '#ff3da5'; g.font = '20px Bangers'; g.textAlign = 'center'; g.fillText('BLOCKED', p.x, p.y - 14); } }
    const s = S(); let bp = s;
    if (shot) { shot.t += dt * 1.1; const tt = Math.min(1, shot.t); bp = Q(tt); if (shot.b && tt >= shot.b) end(false, 'BONK!'); else if (tt >= 1) { const hit = Math.abs(bp.x - heartX(T)) < 26; end(hit, hit ? 'BULLSEYE!' : 'MISS'); } }
    if (!fx) { g.save(); g.translate(bp.x, bp.y); g.fillStyle = '#ffd21f'; g.shadowColor = '#ffe680'; g.shadowBlur = 18; g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); g.restore(); box(s.x - 18, s.y + 16, 36, 10, '#8a3ad8'); }
    if (fx) { fx.t += dt; fx.p.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; box(p.x, p.y, p.s, p.s, p.c); }); if (fx.t > 1.4) fx = null; }
    if (msg) { msg.t += dt; const a = Math.min(1, (1.2 - msg.t) * 3); g.save(); g.globalAlpha = Math.max(0, a); g.font = `${42 + Math.min(1, msg.t * 6) * 10}px Bangers`; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#2b0b52'; g.strokeText(msg.s, W / 2, H * 0.36); g.fillStyle = msg.ok ? '#ffd21f' : '#ff3da5'; g.fillText(msg.s, W / 2, H * 0.36); g.restore(); if (msg.t > 1.2) msg = null; }
    requestAnimationFrame(draw);
  }
  const px = e => e.clientX - bd.getBoundingClientRect().left;
  bd.onpointerdown = e => { if (shot || fx) return; bd.setPointerCapture(e.pointerId); drag = { x: px(e), b: bend }; $('hint').style.opacity = 0; };
  bd.onpointermove = e => { if (drag) bend = Math.max(-.75, Math.min(.75, drag.b + (px(e) - drag.x) / W * 1.6)); };
  bd.onpointerup = () => { if (!drag) return; drag = null; shot = { t: 0, b: blocked() }; };
  bd.onpointercancel = () => { drag = null; };
  requestAnimationFrame(draw);
}
}

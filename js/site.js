/* Surfing Cat Studio: builds the shared parts of every page from games.js
   (top bar, game switcher, featured hero, board rack, footer, notify dialog). */
{
const ROOT = new URL('../', document.currentScript.src).href;
const S = window.STUDIO || {}, GAMES = window.GAMES || [];
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* pretty folder URLs on a real host; explicit index.html for local files and previews */
const PRETTY = /^https?:$/.test(location.protocol) && !/claude|localhost|127\.0\.0\.1/.test(location.hostname);
const page = p => ROOT + p + (PRETTY ? '' : 'index.html');
const gameUrl = g => page('games/' + g.slug + '/');
const privUrl = g => page('privacy/' + g.slug + '/');
const asset = p => ROOT + p;
const body = document.body, here = body.dataset.page || '', gSlug = body.dataset.game || '';
const featured = GAMES.find(g => g.featured) || GAMES[0];
const themeVars = t => t ? `--bg:${t.bg};--bg2:${t.bg2};--deep:${t.deep};--gink:${t.ink};--soft:${t.soft};--acc:${t.accent};--acc2:${t.accent2};--gfont:${t.font === 'Bangers' ? 'Bangers,Impact,sans-serif' : 'Fredoka,system-ui,sans-serif'}` : '';
const STAR = '<svg viewBox="0 0 40 40"><path fill="currentColor" d="M20 0Q23 17 40 20Q23 23 20 40Q17 23 0 20Q17 17 20 0Z"/></svg>';
const APPLE = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 .1-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4z"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24"><path fill="#33d17a" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2z"/><path fill="#ffcc33" d="m16.7 15.3-3.3-3.3 3.3-3.3 3.8 2.2c1.1.6 1.1 1.6 0 2.2z"/><path fill="#ff4b55" d="M16.7 15.3 13.4 12l-9.8 10.2c.4.2.9.2 1.4-.1z"/><path fill="#3da0ff" d="M16.7 8.7 5 1.9c-.5-.3-1-.3-1.4-.1L13.4 12z"/></svg>';

/* ---------- top bar + switcher ---------- */
const nav = [['games', 'Games', ROOT + (PRETTY ? '' : 'index.html') + '#games'], ['studio', 'Studio', ROOT + (PRETTY ? '' : 'index.html') + '#studio'], ['support', 'Support', page('support/')]];
const hdr = $('hdr');
const sub = GAMES.map(g => `<a class="sw" role="menuitem" href="${gameUrl(g)}"${g.slug === gSlug ? ' aria-current="page"' : ''} style="--c1:${g.theme.bg};--c2:${g.theme.accent}"><i></i><span>${esc(g.name)}<br><em>${esc(g.statusLabel)}</em></span></a>`).join('');
if (hdr) hdr.innerHTML = `<header class="top"><div class="wrap">
  <a class="brand" href="${ROOT + (PRETTY ? '' : 'index.html')}" aria-label="${esc(S.name)} home"><img src="${asset('assets/brand/logo-mark.png')}" alt="" width="51" height="42"><span>Surfing Cat<small>~ Studio ~</small></span></a>
  <nav class="navl" aria-label="Main">
    <div class="dd"><button class="ddb" type="button" id="ddb" aria-expanded="false" aria-controls="ddm"${here === 'game' ? ' data-on' : ''}>Games <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
      <div class="ddm" id="ddm" role="menu">${sub}<a class="ddall" role="menuitem" href="${nav[0][2]}">All games →</a></div></div>
    ${nav.slice(1).map(([k, t, h]) => `<a href="${h}"${here === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
</div></header>`;
{ const b = $('ddb'), m = $('ddm');
  if (b) { const set = o => { b.setAttribute('aria-expanded', o); m.classList.toggle('open', o); };
    b.onclick = e => { e.stopPropagation(); set(b.getAttribute('aria-expanded') !== 'true'); };
    document.addEventListener('click', e => { if (!e.target.closest('.dd')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); } }); } }

/* ---------- placeholder scenes (SVG) ---------- */
function scene(g) {
  if (g.scene === 'alps') {
    const rauten = `<pattern id="rt" width="36" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><rect width="36" height="20" fill="#3aa9ee"/><path d="M0 10 18 0 36 10 18 20Z" fill="#62c0f5"/></pattern>`;
    return `<div class="scene alps"><svg viewBox="0 0 600 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${rauten}
      <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d9be6"/><stop offset="1" stop-color="#bfe6ff"/></linearGradient>
      <linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fb8e8"/><stop offset="1" stop-color="#0b6fb0"/></linearGradient></defs>
      <rect width="600" height="560" fill="url(#sk)"/><rect width="600" height="150" fill="url(#rt)" opacity=".55"/>
      <g class="cloud" fill="#fff" opacity=".9"><rect x="70" y="170" width="90" height="22" rx="11"/><rect x="95" y="156" width="46" height="24" rx="12"/><rect x="420" y="128" width="110" height="24" rx="12"/><rect x="450" y="112" width="52" height="26" rx="13"/></g>
      <path d="M-20 400 120 210 200 300 300 150 420 320 500 240 640 400Z" fill="#7aa6c8"/>
      <path d="M120 210 95 244 120 236 140 252 158 236ZM300 150 268 196 296 186 318 204 338 192ZM500 240 478 270 500 262 520 276Z" fill="#fff"/>
      <path d="M-20 430 80 330 170 400 260 300 360 410 470 320 640 440V560H-20Z" fill="#4f8db8"/>
      <rect y="430" width="600" height="130" fill="#b9d84a"/><rect y="452" width="600" height="108" fill="url(#lk)"/>
      <g fill="#fff" opacity=".55"><rect x="60" y="480" width="40" height="4" rx="2"/><rect x="380" y="500" width="60" height="4" rx="2"/><rect x="210" y="530" width="34" height="4" rx="2"/></g></svg>
      <img class="hero-art" src="${asset(g.art)}" alt="${esc(g.name)}: a little voxel island with a tower, a snowy peak and a lake"></div>`;
  }
  if (g.scene === 'deep') {
    const bubbles = Array.from({length: 14}, (_, i) => `<span class="bub" style="left:${(i * 37) % 96 + 2}%;width:${8 + (i * 7) % 22}px;height:${8 + (i * 7) % 22}px;animation-duration:${6 + (i * 5) % 7}s;animation-delay:-${(i * 1.3).toFixed(1)}s;--dx:${(i % 3 - 1) * 24}px"></span>`).join('');
    return `<div class="scene deep"><svg viewBox="0 0 600 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
      <linearGradient id="oc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2bb3e6"/><stop offset=".55" stop-color="#0a5f92"/><stop offset="1" stop-color="#04263f"/></linearGradient>
      <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <rect width="600" height="560" fill="url(#oc)"/>
      <g fill="url(#ry)"><path d="M90 0h50L60 420H20Z"/><path d="M260 0h40l-30 460h-40Z"/><path d="M420 0h60l40 400h-50Z"/></g>
      <path d="M0 0h600v26c-50 14-100-10-150 0s-100 14-150 0-100-12-150 0-100 10-150 0Z" fill="#7fdcff" opacity=".5"/>
      <path d="M0 500c80-30 150 10 230-10s150-40 240-10 100 20 130 10V560H0Z" fill="#06324f"/>
      <g fill="#ff5a4a"><path d="M70 510c-4-40 10-60 4-90 14 22 6 50 12 66 6-30 22-40 20-64 10 30-2 60-8 88Z"/><path d="M500 500c-6-30 6-50 0-74 12 18 6 40 10 52 6-22 18-30 16-48 8 22 0 46-6 70Z" fill="#ffb03a"/></g>
      <g fill="#5fe0ff" opacity=".8"><path d="M150 150l22-10-22-10 6 10Z"/><path d="M440 210l-22-9 22-9-6 9Z"/><path d="M380 110l18-8-18-8 5 8Z"/></g></svg>
      ${bubbles}<img class="hero-art" src="${asset(g.art)}" alt="${esc(g.name)}: app icon with a little red submarine"></div>`;
  }
  return '';
}

/* ---------- hero (featured on home, the game's own on its page) ---------- */
function storeBtns(g) {
  const one = (url, icon, top, name) => url
    ? `<a class="store" href="${esc(url)}" rel="noopener">${icon}<span>${top}<b>${name}</b></span></a>`
    : `<span class="store" aria-disabled="true">${icon}<span><small>Coming soon</small><b>${name}</b></span></span>`;
  return one(g.stores.appStore, APPLE, 'Download on the', 'App Store') + one(g.stores.googlePlay, PLAY, 'Get it on', 'Google Play');
}
function hero(g, onHome) {
  const dev = g.status === 'in-development';
  const H = onHome ? 'h2' : 'h1';
  const logo = g.slug === 'bavarian-jumper'
    ? `<div class="plaque"><img src="${asset(g.logo)}" alt="${esc(g.name)}"><span>${esc(g.statusLabel)}</span></div>`
    : `<img class="glogo" src="${asset(g.logo)}" alt="${esc(g.name)}" ${g.slug === 'diving-for-compliments' ? 'style="width:min(460px,100%)"' : ''}>`;
  const tag = g.tagline ? `<p class="tag"><b>${esc(g.tagline[0])}</b> <i>${esc(g.tagline[1])}</i></p>` : `<p class="tag" style="font-size:clamp(24px,3vw,32px)">${esc(g.genre)}</p>`;
  const pic = g.trailer
    ? `<div class="stage" aria-label="${esc(g.name)} trailer">${(g.cards || []).map((c, i) => `<img class="fan ${'abcd'[i]}" src="${asset(c)}" alt="" loading="lazy">`).join('')}
        <div class="phone"><video id="vid" src="${asset(g.trailer)}" autoplay muted loop playsinline preload="metadata"></video></div>
        <button class="snd" id="snd" type="button" aria-label="Sound on"></button>
        <span class="spark" style="left:8%;top:6%">${STAR}</span><span class="spark" style="right:9%;top:12%;animation-delay:.8s">${STAR}</span><span class="spark" style="left:6%;bottom:10%;animation-delay:1.5s">${STAR}</span></div>`
    : scene(g);
  const more = onHome
    ? `<a class="btn" href="${gameUrl(g)}">Explore ${esc(g.name)}</a><button class="btn ghost" type="button" data-notify="${g.slug}">Get notified</button>`
    : `<button class="btn" type="button" data-notify="${g.slug}">${dev ? 'Notify me' : 'Get notified at launch'}</button>`;
  return `<section class="band feat g g-${g.slug}" style="${themeVars(g.theme)}" aria-labelledby="ft-${g.slug}"><div class="wrap">
    <div>
      <p class="kick${dev ? ' dev' : ''}">${onHome && g.featured ? 'Featured game · ' : ''}${esc(g.statusLabel)}</p>
      <${H} id="ft-${g.slug}" class="sr">${esc(g.name)}</${H}>
      ${logo}${tag}
      <p class="lede">${esc(g.lede || g.teaser)}</p>
      ${g.facts ? `<div class="facts">${g.facts.map(([n, l]) => `<div>${esc(n)}<span>${esc(l)}</span></div>`).join('')}</div>` : ''}
      <div class="ctas">${more}</div>
      <div class="ctas">${storeBtns(g)}</div>
      ${g.platforms ? `<p class="plat">${esc(g.platforms)}</p>` : ''}
    </div>${pic}</div></section>`;
}
/* ---------- the big poster: arrows move to the next game, sliding sideways ---------- */
const ORDER = [featured, ...GAMES.filter(g => g !== featured)];
const ARR = d => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="${d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
let heroAt = -1; // which game the big poster shows right now (index in ORDER)
const remember = d => { try { sessionStorage.setItem('sc-slide', d); } catch (e) {} };
const keepY = () => { try { sessionStorage.setItem('sc-y', Math.round(scrollY)); } catch (e) {} };
/* Games menu: picking a game slides the poster towards it, like the arrows do */
document.querySelectorAll('#ddm .sw').forEach((a, k) => a.addEventListener('click', () => {
  const t = ORDER.indexOf(GAMES[k]); if (heroAt >= 0 && t !== heroAt) remember(t > heroAt ? 1 : -1);
  if (heroAt >= 0) keepY();
}));
/* ...and the new game page (from the menu, the arrows, the dots or a swipe) opens at the same height instead of jumping back to the top */
{ let y = null; try { y = sessionStorage.getItem('sc-y'); sessionStorage.removeItem('sc-y'); } catch (e) {}
  if (y && GAMES.some(g => g.slug === gSlug)) {
    const go = () => scrollTo({ top: Math.min(+y, document.documentElement.scrollHeight - innerHeight), behavior: 'instant' });
    go(); addEventListener('DOMContentLoaded', go, { once: true }); addEventListener('pagereveal', go, { once: true });
    addEventListener('load', () => { if (Math.abs(scrollY - +y) < 400) go(); }, { once: true }); // images above can push the page down
  } }
/* home: all games in one carousel, featured first; arrows, dots, swipe and arrow keys */
if ($('feat')) {
  const F = $('feat');
  F.innerHTML = `<div class="car">${ORDER.map((g, i) => `<div class="slide" data-i="${i}">${hero(g, true)}</div>`).join('')}
    <button class="arr prev" type="button" aria-label="Previous game">${ARR(-1)}</button>
    <button class="arr next" type="button" aria-label="Next game">${ARR(1)}</button>
    <div class="dots">${ORDER.map((g, i) => `<button type="button" aria-label="Show ${esc(g.name)}" data-go="${i}"></button>`).join('')}</div></div>`;
  const car = F.querySelector('.car'), slides = [...F.querySelectorAll('.slide')], dots = [...F.querySelectorAll('.dots button')];
  let cur = -1, busy = false;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = (n, dir) => {
    n = (n + slides.length) % slides.length; if (n === cur || busy) return;
    const old = slides[cur], nw = slides[n];
    dir = dir || (n > cur ? 1 : -1);
    slides.forEach(s => { s.toggleAttribute('inert', s !== nw); s.setAttribute('aria-hidden', s !== nw); const v = s.querySelector('video'); if (v) s === nw ? v.play().catch(() => {}) : v.pause(); });
    if (old && !still) {
      busy = true;
      nw.style.transition = 'none'; nw.style.transform = `translateX(${dir * 100}%)`; nw.classList.add('on'); void nw.offsetWidth;
      nw.style.transition = old.style.transition = 'transform .55s cubic-bezier(.65,0,.35,1)';
      nw.style.transform = 'translateX(0)'; old.style.transform = `translateX(${-dir * 100}%)`;
      setTimeout(() => { old.classList.remove('on'); old.style.transition = old.style.transform = ''; nw.style.transition = ''; busy = false; }, 570);
    } else { if (old) old.classList.remove('on'); nw.classList.add('on'); }
    cur = n; heroAt = n;
    dots.forEach((d, i) => d.setAttribute('aria-current', i === cur)); car.style.setProperty('--dot', ORDER[cur].theme.accent);
  };
  F.querySelector('.prev').onclick = () => show(cur - 1, -1); F.querySelector('.next').onclick = () => show(cur + 1, 1);
  dots.forEach(d => d.onclick = () => show(+d.dataset.go));
  F.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1, -1); if (e.key === 'ArrowRight') show(cur + 1, 1); });
  let sx = null; F.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  F.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); sx = null; });
  show(0);
}
/* invisible copies of the other games' posters keep every game page's poster as tall as the tallest one,
   so arrows and dots sit at the same height on every page (as on the home carousel) */
const spacer = g => hero(g, true).replace(/ id="[^"]*"/g, '').replace(/<video[^>]*><\/video>/g, '')
  .replace(/<h1/g, '<p').replace(/<\/h1>/g, '</p>').replace(/ data-notify="[^"]*"/g, '');
/* game page: the same poster with arrows to the neighbouring game pages; the page slides in from that side */
const cur = GAMES.find(g => g.slug === gSlug);
if (cur && $('ghero')) {
  const i = ORDER.indexOf(cur); heroAt = i; const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length], next = ORDER[(i + 1) % ORDER.length];
  let from = ''; try { from = sessionStorage.getItem('sc-slide') || ''; sessionStorage.removeItem('sc-slide'); } catch (e) {}
  $('ghero').innerHTML = `<div class="car" style="--dot:${cur.theme.accent}"><div class="slide on${from === '1' ? ' in-r' : from === '-1' ? ' in-l' : ''}">${hero(cur, false)}</div>${ORDER.map(g => `<div class="slide" aria-hidden="true" inert>${spacer(g)}</div>`).join('')}
    <a class="arr prev" href="${gameUrl(prev)}" data-dir="-1" aria-label="Previous game: ${esc(prev.name)}">${ARR(-1)}</a>
    <a class="arr next" href="${gameUrl(next)}" data-dir="1" aria-label="Next game: ${esc(next.name)}">${ARR(1)}</a>
    <div class="dots">${ORDER.map((g, k) => `<a href="${gameUrl(g)}" data-dir="${k > i ? 1 : -1}" aria-label="${esc(g.name)}"${g === cur ? ' aria-current="true"' : ''}></a>`).join('')}</div></div>`;
  $('ghero').querySelectorAll('[data-dir]').forEach(a => a.addEventListener('click', () => { remember(a.dataset.dir); keepY(); }));
  let sx = null; $('ghero').addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  $('ghero').addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 70) { remember(dx < 0 ? 1 : -1); keepY(); location.href = gameUrl(dx < 0 ? next : prev); } });
  /* where the browser supports cross-page view transitions, the old poster stays on screen and slides out while the
     new one slides in, and only the rest of the page fades over; elsewhere the in-r/in-l entry animation above plays */
  addEventListener('pagereveal', e => {
    if (!e.viewTransition) return;
    e.viewTransition.ready.catch(() => {});
    if (!from) { e.viewTransition.skipTransition(); return; }
    const s = $('ghero').querySelector('.slide'); s.classList.remove('in-r', 'in-l');
    document.documentElement.dataset.slide = from === '1' ? 'r' : 'l';
    e.viewTransition.finished.finally(() => { delete document.documentElement.dataset.slide; });
  }, { once: true });
}

/* ---------- board rack ---------- */
if ($('boards')) $('boards').innerHTML = GAMES.map(g => {
  const dev = g.status === 'in-development';
  const img = g.slug === 'endboss' ? `<img class="shot" src="${asset('assets/games/endboss/card80.jpg')}" alt="" loading="lazy">`
    : `<img${g.scene === 'deep' ? ' class="round"' : ''} src="${asset(g.art)}" alt="" loading="lazy">`;
  return `<a class="board" href="${gameUrl(g)}" style="${themeVars(g.theme)}">
    ${g.featured ? '<span class="badge feat">Featured</span>' : ''}
    <div class="pic">${img}</div>
    <div class="txt"><span class="badge${dev ? ' dev' : ''}">${esc(g.statusLabel)}</span><h3>${esc(g.name)}</h3><p>${esc(g.teaser)}</p><span class="go">${dev ? 'Peek inside' : 'Open game page'} →</span></div></a>`;
}).join('');

/* ---------- footer ---------- */
const soc = Object.entries(S.social || {}).filter(([, u]) => u);
const ftr = $('ftr');
if (ftr) ftr.innerHTML = `<footer class="band"><div class="wrap">
  <div><img class="fmark" src="${asset('assets/brand/logo-full.png')}" alt="Surfing Cat Studio" loading="lazy"><p>Indie mobile games full of tiny details.</p>
    ${soc.length ? `<p>${soc.map(([k, u]) => `<a href="${esc(u)}" rel="noopener">${k[0].toUpperCase() + k.slice(1)}</a>`).join(' · ')}</p>` : ''}</div>
  <div><h3>Games</h3><ul>${GAMES.map(g => `<li><a href="${gameUrl(g)}">${esc(g.name)}</a></li>`).join('')}</ul></div>
  <div><h3>Privacy</h3><ul>${GAMES.map(g => `<li><a href="${privUrl(g)}">${esc(g.name)} privacy</a></li>`).join('')}<li><a href="${page('privacy/')}">Website privacy</a></li></ul></div>
  <div><h3>Studio</h3><ul><li><a href="${page('support/')}">Support &amp; contact</a></li><li><a href="${page('impressum/')}">Impressum</a></li><li><a href="${page('privacy/')}">Datenschutz</a></li></ul></div>
</div><div class="copy"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><span>No cookies, no trackers on this website.</span></div></footer>`;

/* ---------- trailer sound ---------- */
const vid = $('vid'), snd = $('snd');
if (vid && snd) {
  const ic = on => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/>${on ? '<path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 5.5a9 9 0 0 1 0 13"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`;
  snd.innerHTML = ic(false);
  snd.onclick = () => { vid.muted = !vid.muted; snd.innerHTML = ic(!vid.muted); snd.setAttribute('aria-label', vid.muted ? 'Sound on' : 'Sound off'); if (!vid.muted) { vid.currentTime = 0; vid.play().catch(() => {}); } };
}

/* ---------- notify dialog: e-mail when an address is set, otherwise an honest "soon" ---------- */
const dlg = document.createElement('dialog'); dlg.className = 'dlg'; body.appendChild(dlg);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-notify]'); if (!b) return;
  const g = GAMES.find(x => x.slug === b.dataset.notify) || featured;
  const subj = encodeURIComponent('Notify me: ' + g.name);
  dlg.innerHTML = `<div class="in"><h3>Hear about ${esc(g.name)} first</h3>
    ${S.email
      ? `<p>Send us a one-line e-mail and we write back once, when ${esc(g.name)} is out. Nothing else.</p><p><b>${esc(S.email)}</b></p><div class="row"><a class="btn" href="mailto:${esc(S.email)}?subject=${subj}">Write the e-mail</a><button class="btn ghost" type="button" value="x">Close</button></div>`
      : `<p>The launch list opens soon. Until then, check back here: this page is where ${esc(g.name)} will appear first.</p><div class="row"><button class="btn" type="button" value="x">Got it</button></div>`}</div>`;
  dlg.querySelectorAll('button').forEach(x => x.onclick = () => dlg.close());
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
});
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ---------- home: Evolve stage (tap to change form, pick another boss; evolves once by itself when it comes into view) ---------- */
if ($('evoStage')) {
  const st = $('evoStage'), go = $('evoGo'), bs = [...st.querySelectorAll('.evo-b')], ps = [...$('evoPick').children]; let t = 0;
  const set = up => { clearTimeout(t); st.classList.toggle('up', up); go.textContent = up ? 'Calm down' : 'Evolve!';
    bs.forEach(b => { b.querySelector('.n').setAttribute('aria-hidden', up); b.querySelector('.e').setAttribute('aria-hidden', !up); }); };
  set(false);
  go.onclick = () => set(!st.classList.contains('up'));
  ps.forEach((p, i) => p.onclick = () => { set(false); bs.forEach((b, k) => b.classList.toggle('on', k === i));
    ps.forEach((q, k) => q.setAttribute('aria-pressed', k === i)); t = setTimeout(() => set(true), 700); });
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); t = setTimeout(() => set(true), 900); } }, { threshold: .6 }); io.observe(st); }
}

/* ---------- fill marked blanks from STUDIO ---------- */
document.querySelectorAll('[data-fill]').forEach(el => { const v = S[el.dataset.fill]; if (v) { el.textContent = v; el.classList.remove('blank'); if (el.tagName === 'A') el.href = 'mailto:' + v; } });
document.querySelectorAll('[data-href]').forEach(a => { a.href = page(a.dataset.href); });
}

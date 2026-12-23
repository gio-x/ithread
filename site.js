// iThread, the site. Without this file every section is simply there, one after the other, with the light already on.
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  if (!$('.hero')) return;
  try { page(); } catch (e) { root.classList.remove('js', 'reel'); throw e; }                                   // if something breaks, the page without the script is whole

  function page() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), tall = matchMedia('screen and (max-aspect-ratio: 1249/1000), screen and (max-width: 639.9px)'), low = matchMedia('(max-height: 479px)');
  const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, seg = (t, a, b) => clamp((t - a) / (b - a)), smooth = x => (x = clamp(x), x * x * x * (x * (x * 6 - 15) + 10)), rad = Math.PI / 180;
  const top = $('.top');

  // ------------------------------------------------------------------ the first screen
  // The room is a picture; the windows, the letters and the sheet are flat things of this page, put into the same room by the same camera. Units, places and times are those of the film.
  const SETS = {wide:{W:2040,H:1240,K:2215.932,eye:[-4.4602,-32.6491,8.4525],r:[0.991445,-0.130526,0.0],u:[0.019293,0.146545,0.989016],f:[0.129092,0.980555,-0.147809],key:[300.0,215.0,1440,810],win:[{n:'file',w:5,h:6.5,x:-8.05,y:0.85,z:2.14,s:0.955,lean:2,at:0.25,tilt:3.0,nod:2.6,hz:3.1,m:0.9,cut:23.0},{n:'site',w:8.6,h:5.8,x:-0.72,y:0.85,z:2.14,s:1.105,lean:2,at:0.75,tilt:2.2,nod:2.2,hz:2.6,m:1.4,cut:19.9},{n:'folder',w:7,h:4.7,x:7.05,y:0.25,z:2.14,s:1.02,lean:2,at:0.5,tilt:-3.0,nod:2.8,hz:3.5,m:0.9,cut:21.6},{n:'app',w:5.8,h:4,x:3.55,y:-0.85,z:2.14,s:0.9,lean:2,at:1.0,tilt:-2.6,nod:3.0,hz:4.1,m:0.8,cut:24.4}],stay:{box:[1.0101,8.9574,-0.1942,0.7717],o:[-9.5188,-1.512,0.6]},EM:2.0,let:{w:{box:[-0.4856,0.4856,-0.3643,0.3643],o:[-8.5314,-1.512,1.3046]},hook:{box:[-0.2598,0.2598,-0.251,0.251],o:[8.9831,-1.512,1.5442]},dot:{box:[-0.1045,0.1045,-0.0997,0.0997],o:[8.9507,-1.512,0.7626]}},stop:-0.2576,sheet:{w:4.4,h:3.18,x:0.0,y:-0.1,z:2.31,s:2.1093,lean:2.0,W:440.0,H:318.0},line:[722.41,673.37]},tall:{W:860,H:960,K:1063.5,eye:[0.0,-30.0,0.0],r:[1.0,0.0,0.0],u:[0.0,0.0,1.0],f:[0.0,1.0,0.0],key:[235.0,128,390,664],win:[{n:'file',w:5,h:6.5,x:-3.408,y:0.1,z:-0.909,s:0.765,lean:1.5,at:0.25,tilt:3.0,nod:2.6,hz:3.1,m:0.9,cut:17.3},{n:'site',w:8.6,h:5.8,x:2.03,y:0.0,z:-0.909,s:0.8,lean:1.5,at:0.75,tilt:2.2,nod:2.2,hz:2.6,m:1.4,cut:16.5},{n:'folder',w:7,h:4.7,x:2.652,y:0.0,z:-4.967,s:0.79,lean:1.5,at:0.5,tilt:-3.0,nod:2.8,hz:3.5,m:0.9,cut:16.7},{n:'app',w:5.8,h:4,x:-2.763,y:-0.1,z:-4.967,s:0.87,lean:1.5,at:1.0,tilt:-2.6,nod:3.0,hz:4.1,m:0.8,cut:15.2}],stay:{box:[0.0081,4.9937,-1.1416,0.7166],o:[-4.8807,-1.212,6.3883]},EM:1.7572,let:{w:{box:[-0.4856,0.4856,-0.3643,0.3643],o:[-4.0131,-1.212,7.0074]},hook:{box:[-0.2598,0.2598,-0.251,0.251],o:[4.41,-1.212,5.5531]},dot:{box:[-0.1045,0.1045,-0.0997,0.0997],o:[4.3815,-1.212,4.8664]}},stop:-0.2263,sheet:{w:9.8731,h:8.4626,x:0.0,y:0.0,z:-4.8547,s:1.0,lean:0.0,W:350.0,H:300.0},line:[651.39,651.39]}};
  const hero = $('.hero'), stage = $('.stage'), el = { file: $('.w-file'), site: $('.w-site'), folder: $('.w-folder'), app: $('.w-app'), w: $('.l-w'), hook: $('.l-hook'), dot: $('.l-dot'), sheet: $('.sheet'), slot: $('.slot'), shade: $('.shade'), night: $('.night') };
  const said = $('#said'), lead = $('.lead'), go = $('#resume'), no = $('#not-now'), again = $('#again'), words = lead.textContent, card = $('.card');
  const G = 205, HANG = 7;                                   // one gravity for everything; how high the windows hang before they let go
  let S = null, state = 'dark', turn = 0, opened = -1e9;
  const grow = () => { const k = Math.min(innerWidth / 1440, innerHeight / 800); return tall.matches || low.matches ? 1 : clamp((.4 * innerHeight + 162 * k - 58) / (451 * k), 1, 1.3); };      // --g of the style sheet: in a window that has room above the beam the sheet is larger
  // browsers that cannot divide the window by a number in the style sheet: the room is measured here
  if (!CSS.supports('scale', 'tan(atan2(1vw, 1px))')) { const fit = () => { const [w, h, k] = tall.matches ? [390, 664, .95] : [1440, 800, 1]; stage.style.setProperty('--k', k * Math.min(innerWidth / w, low.matches ? 1e9 : innerHeight / h)); stage.style.setProperty('--g', grow()); }; fit(); addEventListener('resize', fit); }

  /** Puts a flat thing in the room. X, Y: where its right and its top look (length = one of its units), O: where its own 0,0 stands, box: x0 x1 y0 y1. */
  function put(e, X, Y, O, box, W, H) {
    const { r, u, f, eye, K, W: PW, H: PH } = S, a = (box[1] - box[0]) / W, b = (box[2] - box[3]) / H, dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const T = [0, 1, 2].map(i => O[i] + X[i] * box[0] + Y[i] * box[3] - eye[i]), col = (v, k) => { const z = dot(v, f) * k; return [K * dot(v, r) * k + PW / 2 * z, -K * dot(v, u) * k + PH / 2 * z, z]; };
    const p = col(X, a), q = col(Y, b), t = col(T, 1), w = t[2]; if (w < .2) { e.style.opacity = 0; return; }
    e.style.transform = `matrix3d(${p[0] / w},${p[1] / w},0,${p[2] / w},${q[0] / w},${q[1] / w},0,${q[2] / w},0,0,1,0,${t[0] / w},${t[1] / w},0,1)`;
  }
  /** a thing that stands on its lower edge: s size, lean and nod tip it, tilt rocks it in its own plane (degrees) */
  function stand(e, x, y, z, s, lean, tilt, w, h, W, H) { const a = (90 - lean) * rad, c = Math.cos(a), i = Math.sin(a), t = tilt * rad, p = Math.cos(t) * s, q = Math.sin(t) * s; put(e, [p, q * c, q * i], [-q, p * c, p * i], [x, y, z], [-w / 2, w / 2, 0, h], W, H); }
  /** a letter: turned by `d` degrees around `axis`, moved to O */
  function letter(e, L, O, axis, d = 0) {
    let X = [1, 0, 0], Y = [0, 0, 1];
    if (d) { const n = Math.hypot(...axis), [x, y, z] = axis.map(v => v / n), c = Math.cos(d * rad), s = Math.sin(d * rad), k = 1 - c; X = [c + x * x * k, y * x * k + z * s, z * x * k - y * s]; Y = [x * z * k + y * s, y * z * k - x * s, c + z * z * k]; }
    put(e, X.map(v => v * S.EM), Y.map(v => v * S.EM), O, L.box, (L.box[1] - L.box[0]) * 200, (L.box[3] - L.box[2]) * 200);
  }
  const sheet = (down = 0, lean = S.sheet.lean) => { const q = S.sheet; stand(el.sheet, q.x, q.y, q.z - down, q.s * grow(), lean, 0, q.w, q.h, q.W, q.H); };

  /** a window `q` seconds after it has touched the wood (before: negative) */
  function drop(w, q) {
    const e = el[w.n], first = w.n === 'file'; let h, tilt = w.tilt, nod = 0;
    if (q <= 0) {
      h = .5 * G * q * q;
      if (first) { h *= 1.1; if (h > 7.35) h = 99; }
      else { const wait = -q - Math.sqrt(2 * HANG / G); if (wait > .3) h = 99; else if (wait > 0) h = HANG + .9 * (1 - smooth(seg(.3 - wait, 0, .14))) + .22 * Math.sin(Math.PI * seg(.3 - wait, .17, .3)); }
      if (tall.matches) h *= 1.6;
    } else {
      const v = Math.sqrt(2 * G * .3 / (.7 + .5 * w.m)), d = 2 * v / G; h = q < d ? v * q - .5 * G * q * q : Math.max(0, .42 * v * (q - d) - .5 * G * (q - d) ** 2);
      tilt *= Math.exp(-q / .16) * Math.cos(2 * Math.PI * w.hz * q); nod = -w.nod * Math.exp(-q / .24) * Math.sin(2 * Math.PI * w.hz * 1.13 * q);
    }
    e.style.opacity = h > 90 ? 0 : 1; if (h < 90) stand(e, w.x, w.y, w.z + h, w.s, w.lean + nod, tilt, w.w, w.h, w.w * 100, w.h * 100);
  }
  /** the whole room gets every blow */
  function shake(t) { let z = 0; for (const [at, m] of [[0, .55], ...S.win.map(w => [w.at, w.m])]) { const q = t - at; if (q > 0) z += m * Math.exp(-q / .075) * Math.sin(2 * Math.PI * 7 * q); } return z; }

  function play(length, step, end) {
    const my = ++turn; let t0 = 0;
    const tick = t => { if (my !== turn) return; t0 = t0 || t - 8; t = Math.max(0, (t - t0) / 1000); if (t >= length) { end(); return; } step(t); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  function rest() { for (const e of Object.values(el)) e.style.cssText = ''; stage.style.translate = ''; hero.classList.remove('going'); $('.sky')?.remove(); }
  const say = text => { said.textContent = text; };
  const reply = text => { lead.textContent = text ?? words; };
  function finish(focus) {
    state = 'lit'; rest(); hero.classList.add('lit'); card.inert = true; ink(); reply();
    say('Here’s everything. Four windows are open: a quote, the folder Rossi, the Rossi Woodworks website and a mail inbox.'); if (focus) again.focus({ preventScroll: true });
  }
  function resume(focus) {
    if (state === 'lit' || state === 'opening') return; const held = document.activeElement === go || document.activeElement === no; focus = focus && held;
    S = SETS[tall.matches ? 'tall' : 'wide']; state = 'opening'; opened = performance.now(); rest(); hero.classList.add('lit'); ink(); reply(); ahead(0, 5);
    if (calm.matches) { ++turn; finish(focus); return; }
    hero.classList.add('going');
    const { w, hook, dot } = S.let, E = S.eye, F = S.f, U = S.u, R = S.r, life = .235, aim = [0, 1, 2].map(i => E[i] + F[i] * 1.6 + U[i] * .95 - R[i] * .15), vw = aim.map((a, i) => (a - w.o[i]) / life + (i === 2 ? .175 * G * life : 0)), vh = [9, -34, 47], full = S.sheet.h * S.sheet.s * grow() + .3, big = S.EM / 2;
    const step = t => {
      for (const q of S.win) drop(q, t - q.at);
      if (t < .236) letter(el.w, w, [0, 1, 2].map(i => w.o[i] + vw[i] * t - (i === 2 ? .175 * G * t * t : 0)), [.55, -.35, .75], 1050 * t); else el.w.style.opacity = 0;                    // the W comes at us, turning
      if (t < .3) letter(el.hook, hook, [0, 1, 2].map(i => hook.o[i] + vh[i] * t * big - (i === 2 ? .175 * G * t * t : 0)), [.35, .9, -.3], 900 * t); else el.hook.style.opacity = 0;
      const k = seg(t, .045, .145); letter(el.dot, dot, [dot.o[0] + S.stop * k, dot.o[1], dot.o[2] + 1.2 * big * k * (1 - k)]);                                                          // the dot hops to its place: it is the full stop
      if (t < .25) sheet(full * (t / .25) ** 2); else el.slot.style.opacity = 0;                                                                                                           // the sheet goes down into the wood
      el.shade.style.opacity = S.win.reduce((s, q) => s + .25 * smooth(seg(t, q.at - .1, q.at + .02)), 0);
      stage.style.translate = `0 ${(shake(t) * 5).toFixed(2)}px`;
    };
    step(0); play(2, step, () => finish(focus));
  }
  /** Not now: the sheet faints, the letters hop, it looks up again, and stands. */
  const REPLIES = ['No hurry. Press Resume tomorrow or in three months: it all opens again, and your note is waiting.', 'Still here.', 'Take your time.']; let times = 0;
  function notNow() {
    if (state !== 'dark') return; S = SETS[tall.matches ? 'tall' : 'wide']; state = 'faint'; const text = REPLIES[times++ % 3]; say(text); reply(text);
    const back = () => { state = 'dark'; rest(); const my = turn; setTimeout(() => { if (state === 'dark' && my === turn) reply(); }, text.length > 40 ? 4200 : 1500); };
    if (calm.matches) { ++turn; back(); return; }
    let hit = false; const L0 = S.sheet.lean;
    play(2.35, t => {
      let a;
      if (t < .4) a = L0 + (89 - L0) * (t / .4) ** 2.6; else if (t < .56) a = 89 - 5 * Math.sin(Math.PI * (t - .4) / .16); else if (t < 1.3) a = 89; else if (t < 1.75) a = 89 - 33 * smooth(seg(t, 1.3, 1.52)) + 3 * Math.sin((t - 1.52) * 14) * seg(t, 1.52, 1.6);
      else { const q = t - 1.75; a = L0 + (56 - L0) * Math.exp(-7 * q) * Math.cos(11 * q); }
      sheet(0, a);
      if (t >= .4 && !hit) { hit = true; hop(); }
      if (t >= .4) stage.style.translate = `0 ${(7 * Math.exp(-(t - .4) / .07) * Math.sin(44 * (t - .4))).toFixed(2)}px`;
    }, back);
  }
  function hop(from) {
    const all = [...$$('.l-stay use').filter(e => e.getBoundingClientRect().width), el.hook, el.dot], n = all.length, c = from ?? n * .55;
    all.forEach((e, i) => { const u = e.tagName === 'use'; e.animate([{ translate: '0 0', easing: 'cubic-bezier(.2,.7,.4,1)' }, { translate: u ? '0 -110px' : '0 -13px', easing: 'cubic-bezier(.6,0,.8,.3)', offset: .45 }, { translate: '0 0', easing: 'ease-out' }, { translate: u ? '0 -18px' : '0 -2px', offset: .85 }, { translate: '0 0' }], { duration: 330, delay: Math.abs(i - c) * 16 }); });
    if (from === undefined) el.w.animate([{ translate: '0 0' }, { translate: '0 -13px', offset: .45 }, { translate: '0 0' }], { duration: 260, delay: c * 16 });
  }
  /** Put the W back: it jumps out of the button that has just been pressed, flies over the picture, and when it touches the others the light goes off and the question is whole again. */
  function dark(focus) { ++turn; state = 'dark'; rest(); hero.classList.remove('lit'); card.inert = false; reply(); say('Where’s everything?'); ink(); if (focus) go.focus({ preventScroll: true }); }
  function putBack(focus) {
    if (state !== 'lit') return; if (calm.matches) { dark(focus); return; }
    S = SETS[tall.matches ? 'tall' : 'wide']; state = 'closing'; const { w } = S.let, { eye: E, r: R, u: U, f: F, K, W: PW, H: PH } = S, T = .5;
    const sky = stage.cloneNode(false), fly = el.w.cloneNode(true); sky.classList.add('sky'); sky.append(fly); stage.after(sky);                                   // the same room once more, empty, in front of everything: only the W is in it
    const a = again.getBoundingClientRect(), b = stage.getBoundingClientRect(), k = b.width / PW, far = [0, 1, 2].reduce((s, i) => s + (w.o[i] - E[i]) * F[i], 0), z = far / .62;                       // where the button is, a little farther than the letters
    const x = ((a.left + a.width / 2 - b.left) / k - PW / 2) * z / K, y = (PH / 2 - (a.top + a.height / 2 - b.top) / k) * z / K, from = [0, 1, 2].map(i => E[i] + F[i] * z + R[i] * x + U[i] * y), high = (tall.matches ? 150 : 440) / k * far / K * Math.min(1, innerHeight / 800);
    const step = t => { const q = clamp(t / T), s = .8 * q + .2 * q * q, up = high * 4 * q * (1 - q); letter(fly, w, [0, 1, 2].map(i => from[i] + (w.o[i] - from[i]) * s + U[i] * up - F[i] * up * .5), [.3, 1, .2], -430 * (1 - q)); };
    step(0); play(T, step, () => { dark(focus); hop(0); stage.animate([{ translate: '6px 0' }, { translate: '-3px 0' }, { translate: '1px 0' }, { translate: '0 0' }], { duration: 170 }); });
  }
  go.addEventListener('click', () => resume(true)); no.addEventListener('click', notNow); again.addEventListener('click', () => putBack(true));
  tall.addEventListener('change', () => { if (state === 'opening') { ++turn; finish(false); } else if (state === 'closing') { ++turn; dark(false); } else if (state === 'faint') { ++turn; state = 'dark'; rest(); reply(); } });

  // with a mouse: a little light goes where the pointer goes. One looks for one's things in the dark
  const torch = $('.torch');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const inside = $('.torch div'); let x = 0, y = 0, tx = 0, ty = 0, run = false;
    const follow = () => { x += (tx - x) * .22; y += (ty - y) * .22; torch.style.transform = `translate3d(${x}px,${y}px,0)`; inside.style.transform = `translate3d(${380 - x}px,${380 - y}px,0)`; if (Math.abs(tx - x) + Math.abs(ty - y) > .4) requestAnimationFrame(follow); else run = false; };
    hero.addEventListener('pointermove', e => { if (state !== 'dark' || calm.matches) return; const b = stage.getBoundingClientRect(), k = b.width / 2040; tx = (e.clientX - b.left) / k; ty = (e.clientY - b.top) / k; if (!torch.classList.contains('seen')) { x = tx; y = ty; torch.classList.add('seen'); } if (!run) { run = true; requestAnimationFrame(follow); } });
    hero.addEventListener('pointerleave', () => torch.classList.remove('seen'));
  }

  // ------------------------------------------------------------------ the reel: which frame is in the picture, and how far the page has gone in it
  const shots = $$('.shot'), frames = shots.map(s => $('.frame', s)), N = shots.length, by = id => shots.findIndex(s => s.id === id);
  const ruler = document.createElement('div'); ruler.className = 'ruler'; ruler.style.cssText = 'position:absolute;height:100lvh;width:0;visibility:hidden'; document.body.append(ruler);
  const strip = document.createElement('div'), bits = shots.map(() => strip.appendChild(document.createElement('i'))); strip.className = 'strip'; strip.setAttribute('aria-hidden', 'true'); document.body.append(strip);
  const GROUND = { how: '#f5f5f7', thesis: '#000000', 'thesis-here': '#070b24', taxes: '#e9e9ed', 'taxes-not-now': '#dfdfe4', dinner: '#000000', 'dinner-here': '#7fe3de', lisbon: '#0b0620', 'lisbon-here': '#ff9500', film: '#9a3fd6', opens: '#ffffff', doesnt: '#000000', private: '#000000', price: '#34c759', questions: '#c08f5c', end: '#000000' };
  const INK = ['how', 'taxes', 'taxes-not-now', 'dinner-here', 'lisbon-here', 'opens', 'price', 'questions'];
  const GAP = 380, SLOW = 900, FAST = 5;                     // a picture stays at least 380 ms: never more than three cuts in a second. While the page runs faster than five windows a second, the picture waits
  const GROW = () => tall.matches ? .02 : .03;                // how much a picture comes nearer while one scrolls. The words in it are as wide as the window: they may touch neither its edges nor the name on top
  let reel = false, at = [], over = [], now = 0, V = innerHeight, asked = false, cutAt = -1e9, y0 = 0, t0 = 0, speed = 0, held = -1, direct = false;

  /** the frame of the browser, the name on top and the line at the foot take the colour of the place */
  const meta = $('meta[name="theme-color"]'), paint = c => { meta.content = c; root.style.background = c; };
  function ink() {
    const id = shots[now].id, lit = state === 'lit' || state === 'opening' || state === 'closing', dark_ = now ? INK.includes(id) || (id === 'film' && tall.matches && !read.open) : lit; top.classList.toggle('ink', dark_); strip.classList.toggle('ink', dark_ && id !== 'film'); top.classList.toggle('far', now > 0);
    if (reel) paint(now ? GROUND[id] : lit ? '#ff2d55' : '#000000');
  }
  /** the pictures that come next are asked for before they are needed */
  function ahead(i, n) { for (const s of shots.slice(i + 1, i + 1 + n)) for (const p of $$('img[loading]', s)) { p.loading = 'eager'; if (p.decode) p.decode().catch(() => {}); } }

  /** the name on top stands on the colour of the place when the page runs under it */
  function ground(solid) { const id = shots[now].id; top.classList.toggle('solid', solid); top.dataset.at = id; top.style.setProperty('--ground', now ? (id === 'film' && read.open ? '#000' : GROUND[id]) : state === 'dark' || state === 'faint' ? '#000' : '#ff2d55'); ink(); }

  const turning = () => reel === (low.matches || calm.matches);                                                       // the window has just changed kind: start() is about to be called
  function measure() {
    if (turning()) return; if (!reel) { look(); return; }
    const was = at[now], end_ = i => i + 1 < N ? at[i + 1] : at[i] + 1, share = at.length ? clamp((scrollY - was) / Math.max(1, end_(now) - was)) : 0;
    V = ruler.offsetHeight || innerHeight;
    shots.forEach((s, i) => { over[i] = Math.max(0, frames[i].offsetHeight - V); s.style.setProperty('--over', over[i] + 'px'); });
    at = shots.map(s => s.getBoundingClientRect().top + scrollY); const foot = root.scrollHeight - innerHeight;
    if (now && was !== undefined && Math.abs(at[now] - was) > 2) { scrollTo(0, Math.ceil(at[now] + share * (end_(now) - at[now]))); y0 = scrollY + 1; }      // the window has changed: the same picture stays
    bits.forEach((b, i) => b.style.setProperty('--w', Math.max(1, Math.round((i + 1 < N ? at[i + 1] : Math.max(at[i] + 200, foot)) - at[i])))); look();
  }
  /** the cut: one frame out, another one in */
  function cut(i, t = performance.now()) {
    cutAt = t; if (held >= 0) { frames[held].classList.remove('held'); held = -1; } if (now === 0 && i !== 0 && state !== 'lit') { ++turn; finish(false); say(''); }
    now = i; shots.forEach((s, k) => { s.classList.toggle('on', k <= i); s.classList.toggle('now', k === i); });
    strip.classList.toggle('off', over[i] > 40 && shots[i].id !== 'end'); strip.classList.toggle('first', i === 0); ground(over[i] > 40); ahead(i, 4);
    if (shots[i].id !== 'film') { read.open = false; if (!cinema.hidden) leave(PLAY); }
  }
  function look(t = performance.now()) {
    asked = false; if (turning()) return; const y = scrollY + 1;
    if (!reel) { const line = 50; let n = 0; for (let i = 0; i < N; i++) if (shots[i].getBoundingClientRect().top <= line) n = i; if (n !== now) { now = n; ahead(n, 3); } ground(scrollY > 8); return; }
    const dt = Math.max(8, t - t0), v = Math.abs(y - y0) / V / dt * 1000; speed = t - t0 > 200 ? 0 : Math.max(v, speed * .55); y0 = y; t0 = t;
    let n = 0; for (let i = 0; i < N; i++) if (y >= at[i]) n = i;
    let wait = false; const d = n - now;
    if (d) {
      const show = !direct && now === 0 && state === 'opening' && t - opened < 1450;                                             // who only scrolls sees the whole joke before the next picture
      if (!show && t - cutAt >= (speed < FAST ? GAP : SLOW)) { cut(direct || Math.abs(d) > 3 ? n : now + Math.sign(d), t); wait = now !== n; } else wait = true;
      if (wait && held !== now) { if (held >= 0) frames[held].classList.remove('held'); held = now; frames[now].classList.add('held'); }
    } else { direct = false; if (held >= 0) { frames[held].classList.remove('held'); held = -1; } }
    const end = i => i + 1 < N ? at[i + 1] : Math.max(at[i] + 1, root.scrollHeight - innerHeight), part = i => clamp((y - at[i]) / Math.max(1, end(i) - at[i]));
    bits.forEach((b, i) => b.style.setProperty('--p', i < n ? 1 : i > n ? 0 : part(i).toFixed(3)));
    const p = now < n ? 1 : now > n ? 0 : part(now), f = frames[now], pic = $('.pic', f); f.style.setProperty('--p', p.toFixed(4));
    if (pic) pic.style.scale = 1 + p * GROW();                                                                         // the camera goes on, very slowly, as long as the page moves
    if (now === 0 && state === 'dark' && p > .22) resume(false);                                                       // who only scrolls sees it happen too
    if (shots[now].id === 'private') { lid.set(p); }
    if (wait) ask();
  }
  function ask() { if (!asked) { asked = true; requestAnimationFrame(look); } }
  const spot = (i, part) => { speed = 0; scrollTo(0, Math.ceil(at[i] + part * ((at[i + 1] ?? at[i]) - at[i]))); y0 = scrollY + 1; t0 = performance.now(); };
  /** keys: the page goes there at once, the picture as soon as the last cut is old enough. A key that is held down does not make the page flash */
  function glide(i, part = 0) { if (i < 0 || i >= N) return; spot(i, part); direct = true; look(); }
  for (const e of ['wheel', 'touchstart']) addEventListener(e, () => { direct = false; }, { passive: true });
  /** links: a cut, now */
  function jump(i, part = 0) { if (i < 0 || i >= N) return; if (!reel) { shots[i].scrollIntoView(); return; } spot(i, part); if (i !== now) cut(i); look(); }

  function start() {
    const keep = now;
    reel = !calm.matches && !low.matches; root.classList.toggle('reel', reel); lid.live(reel);
    if (!reel) { shots.forEach((s, i) => { s.classList.remove('on', 'now'); s.style.removeProperty('--over'); frames[i].classList.remove('held'); frames[i].style.removeProperty('--p'); }); held = -1; root.style.background = ''; if (keep) shots[keep].scrollIntoView(); look(); return; }
    now = keep; shots.forEach((s, i) => { s.classList.toggle('on', i <= keep); s.classList.toggle('now', i === keep); }); strip.classList.toggle('first', !keep); cutAt = keep ? performance.now() : -1e9; at = shots.map(s => s.getBoundingClientRect().top + scrollY); if (keep) spot(keep, 0); measure(); if (keep) jump(keep);
  }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', measure); new ResizeObserver(() => { if (reel) measure(); }).observe($('#main')); calm.addEventListener('change', start); low.addEventListener('change', start);
  let touched = false; for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, () => { touched = true; }, { passive: true, once: true });
  const back_ = ['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type);              // a reload, or a return from another page: the browser itself puts the page where it was
  addEventListener('load', () => { measure(); if (location.hash && !touched && !back_) jump(by(location.hash.slice(1))); });

  // the keyboard: a link in a frame that is not in the picture brings its frame there
  document.addEventListener('focusin', e => {
    const s = e.target.closest('.shot'); if (!s || e.target === s || !reel) return; const i = shots.indexOf(s), facts = !!e.target.closest('.facts');
    if (i !== now || facts) glide(i, facts ? .8 : 0); const b = e.target.getBoundingClientRect(); if (b.bottom > innerHeight || b.top < 0) e.target.scrollIntoView({ block: 'center' });
  });
  // a link to another frame is a cut too. The menu and the arrows make a step in the history of the browser: Back returns where one was. The buttons of the roll call do not
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (a.id === 'taxes-go') { e.preventDefault(); brave(); return; }
    const i = by(a.hash.slice(1)), step = !!a.closest('.top, .up'); if (i < 0 || !reel) return; e.preventDefault();
    if (step) { history.replaceState({ i: now, p: clamp((scrollY - at[now]) / Math.max(1, (at[now + 1] ?? root.scrollHeight) - at[now])) }, ''); history.pushState(null, '', a.hash); } else history.replaceState(null, '', a.hash);       // before the jump: the browser keeps with each step the place where the page is at that moment
    jump(i); shots[i].tabIndex = -1; shots[i].focus({ preventScroll: true });
  });
  addEventListener('popstate', e => { if (!reel) return; const s = e.state, i = s ? s.i : Math.max(0, by(location.hash.slice(1))); jump(i, s ? s.p : 0); });
  // space bar and page keys: one press, one cut. On the first screen the space bar presses the button
  addEventListener('keydown', e => {
    if (e.key === ' ' && e.target.matches('a.btn')) { e.preventDefault(); e.target.click(); return; }                 // they look like buttons: the space bar presses them too
    if (!reel || e.metaKey || e.ctrlKey || e.altKey || ![' ', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key) || e.target.closest('video, input') || (e.key === ' ' && e.target.closest('a, button, summary'))) return;
    const back = e.key === 'PageUp' || (e.key === ' ' && e.shiftKey), y = scrollY; let i = 0; while (i + 1 < N && y + 1 >= at[i + 1]) i++;
    if (e.key === 'Home') { e.preventDefault(); glide(0); return; } if (e.key === 'End') { e.preventDefault(); glide(N - 1); return; }
    if (back) {                                                                                                        // up inside a long frame, then to its beginning, then to the foot of the one before: nothing is skipped
      if (over[i] && y > at[i] + V) return; e.preventDefault(); if (y > at[i] + 2) { glide(i); return; }
      const j = Math.max(0, i - 1); glide(j, over[j] > 40 && j < i ? over[j] / (at[j + 1] - at[j]) : 0); return;
    }
    if (i === 0 && (state === 'dark' || state === 'faint')) { e.preventDefault(); resume(false); return; }
    if (y < at[i] + over[i] - 2 || i + 1 >= N) return; e.preventDefault();
    if (shots[i].id === 'private' && y < at[i] + (at[i + 1] - at[i]) * .74 - 2) scrollTo({ top: at[i] + (at[i + 1] - at[i]) * .76, behavior: 'smooth' }); else glide(i + 1);
  });

  // find in the page: the browser scrolls to a word of a frame that is not in the picture yet. Its frame comes (2.14)
  document.addEventListener('selectionchange', () => { const s = getSelection(); if (!reel || s.isCollapsed || !s.rangeCount) return; const r = s.getRangeAt(0), f = n => (n.nodeType === 1 ? n : n.parentElement)?.closest('.shot'), a = f(r.startContainer), i = shots.indexOf(a); if (i < 0 || i === now || f(r.endContainer) !== a) return; const b = r.getBoundingClientRect(); glide(i, a.id === 'private' ? .8 : 0); if (over[i] > 40 && b.height) r.startContainer.parentElement.scrollIntoView({ block: 'center' }); });

  // ------------------------------------------------------------------ Taxes? Resume. The card leans back, thinks, and stays up
  const line = $('#taxes-empty'), truth = [...line.childNodes], face = $('.taxes .face'); line.replaceChildren();
  function brave() { line.replaceChildren(...truth); line.classList.add('told'); if (calm.matches) return; face.classList.remove('nods'); void face.offsetWidth; face.classList.add('nods'); }

  // ------------------------------------------------------------------ the lid: twenty-eight pictures, and the page turns them
  const lid = (() => {
    const box = $('.lid'), can = $('canvas', box), c = can.getContext('2d'), M = 28, pics = [], open = $('.open', box), facts = $$('.facts > p', box), WHEN = { wide: [0, .15, .36, .5], tall: [0, 0, .2, .56] }; let shown = -1, ready = false, on = false;      // the first fact is there from the beginning; the others come out where the lid has already passed
    const draw = i => { let k = i; while (k >= 0 && !(pics[k] && pics[k].complete && pics[k].naturalWidth)) k--; if (k < 0 || k === shown) return; shown = k; const p = pics[k]; if (can.width !== p.naturalWidth) { can.width = p.naturalWidth; can.height = p.naturalHeight; } c.drawImage(p, 0, 0); if (on) box.classList.add('live'); };      // the canvas takes the size of the picture: each of its points is one point of the picture
    const load = () => { if (ready || !('IntersectionObserver' in window)) return; ready = true; const see = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; see.disconnect(); const set = matchMedia('(min-width: 1200px) and (min-height: 660px) and (min-aspect-ratio: 5/4) and (min-resolution: 1.5dppx)').matches ? 'lid-2x' : 'lid'; for (let i = 0; i < M; i++) { const p = pics[i] = new Image(); p.decoding = 'async'; p.onload = () => { if (reel && shots[now].id === 'private') ask(); }; p.src = `media/${set}/${String(i).padStart(2, '0')}.avif`; } }, { rootMargin: '250% 0px' }); see.observe(box); };
    return { live(yes) { on = yes; shown = -1; if (yes) load(); else { box.classList.remove('live', 'shut'); open.style.opacity = ''; } }, set(p) { const q = seg(p, .06, .6), w = WHEN[tall.matches ? 'tall' : 'wide']; draw(Math.round(q * (M - 1))); facts.forEach((f, i) => f.classList.toggle('told', q >= w[i])); open.style.opacity = 1 - .92 * q; box.classList.toggle('shut', p > .62); } };
  })();

  // ------------------------------------------------------------------ the film: it starts only when somebody asks for it, with its sound
  const film = $('.film'), movie = $('#movie'), cinema = $('.cinema'), play_ = $('#play'), deck = $('.deck'), label = $('span', play_), read = $('.read'), PLAY = 'Play the film'; let quiet = 0, late = 0, gone = 0, asleep = false; movie.controls = false; cinema.hidden = true;
  const behind = $$('.start, .screen, .read, .note, .sorry', film), hide = yes => { for (const e of behind) e.inert = yes; };                                    // while the film is open, nothing that is under it can be reached
  const key = n => $(`[data-do="${n}"]`, deck);
  const names = () => { key('pause').textContent = movie.ended ? 'Replay' : movie.paused ? 'Play' : 'Pause'; key('sound').textContent = movie.muted ? 'Sound on' : 'Sound off'; };
  const wake = () => { cinema.classList.remove('quiet'); clearTimeout(quiet); quiet = setTimeout(() => { if (!movie.paused) cinema.classList.add('quiet'); }, 2200); };
  function leave(word, focus) { if (cinema.hidden) return; clearTimeout(late); clearTimeout(gone); cinema.hidden = true; cinema.classList.remove('slow'); root.classList.remove('playing'); movie.pause(); hide(false); label.textContent = word; play_.setAttribute('aria-label', word + ', 20 seconds, with sound'); if (focus) play_.focus({ preventScroll: true }); }
  const failed = () => { leave('Try again', true); $('#sorry').textContent = 'The film didn’t load.'; };
  const patience = () => { clearTimeout(late); late = setTimeout(() => { if (movie.readyState < 3) { cinema.classList.add('slow'); late = setTimeout(() => { if (movie.readyState < 3) failed(); }, 14000); } }, 900); };
  const roll = () => { clearTimeout(gone); patience(); const p = movie.play(); if (p) p.catch(e => { if (e.name !== 'AbortError' && !cinema.hidden) { if (e.name === 'NotAllowedError' && !movie.error) { clearTimeout(late); cinema.classList.remove('slow'); names(); } else failed(); } }); };
  play_.addEventListener('click', () => { $('#sorry').textContent = ''; const i = by('film'); if (reel) jump(i); else film.scrollIntoView(); cinema.hidden = false; root.classList.add('playing'); read.open = false; hide(true); movie.muted = false; if (movie.networkState === 3 || movie.error) movie.load(); try { movie.currentTime = 0; } catch {} roll(); names(); wake(); key('pause').focus({ preventScroll: true }); });
  $('.screen').addEventListener('click', () => play_.click());
  for (const e of [movie, ...$$('source', movie)]) e.addEventListener('error', () => { if (movie.networkState === 3 || movie.error) failed(); });
  movie.addEventListener('playing', () => { clearTimeout(late); cinema.classList.remove('slow'); }); movie.addEventListener('waiting', patience);
  movie.addEventListener('ended', () => { wake(); clearTimeout(gone); gone = setTimeout(() => leave('Play it again', cinema.contains(document.activeElement)), 3200); });                  // the last picture stays a moment, then the curtain
  for (const e of ['play', 'pause', 'volumechange', 'ended']) movie.addEventListener(e, names); movie.addEventListener('click', () => { movie.paused ? roll() : movie.pause(); });
  cinema.addEventListener('pointerdown', e => { asleep = e.pointerType !== 'mouse' && cinema.classList.contains('quiet'); });                                 // a finger on the film while the buttons are away only brings them back, wherever it falls
  cinema.addEventListener('click', e => { if (asleep) { asleep = false; e.stopPropagation(); e.preventDefault(); } }, true);
  for (const e of ['pointermove', 'focusin', 'pointerdown']) cinema.addEventListener(e, wake);
  const full = movie.requestFullscreen || movie.webkitEnterFullscreen; key('full').hidden = !full;
  deck.addEventListener('click', e => { const d = e.target.dataset.do; if (d === 'pause') movie.paused || movie.ended ? roll() : movie.pause(); else if (d === 'sound') movie.muted = !movie.muted; else if (d === 'full') full.call(movie); else if (d === 'close') leave(PLAY, true); });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape' || document.fullscreenElement) return; if (!cinema.hidden) leave(PLAY, true); else if (read.open) { read.open = false; $('summary', read).focus({ preventScroll: true }); } });
  read.addEventListener('toggle', () => ground(top.classList.contains('solid')));
  // the film is as large as the window: the Tab key goes round its buttons and does not get lost behind it
  cinema.setAttribute('role', 'dialog'); cinema.setAttribute('aria-modal', 'true'); cinema.setAttribute('aria-label', 'The film');
  deck.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const b = $$('.btn', deck).filter(x => !x.hidden), j = b.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1); if (j < 0 || j >= b.length) { e.preventDefault(); b[(j + b.length) % b.length].focus({ preventScroll: true }); } });

  // ------------------------------------------------------------------ the end of the page: the W, and the way to the Mac
  const lost = $('.lost');
  $('#put-back').addEventListener('click', () => {
    const home = () => { jump(0); if (state === 'dark') return; if (calm.matches || !reel) { dark(true); return; } go.focus({ preventScroll: true }); putBack(true); };
    if (calm.matches) { home(); return; } lost.classList.add('gone'); setTimeout(() => { home(); setTimeout(() => lost.classList.remove('gone'), 600); }, 330);
  });
  const send = $('#send'), link = 'https://gio-x.github.io/ithread/';
  if (matchMedia('(hover: none) and (pointer: coarse)').matches && (navigator.share || navigator.clipboard)) {
    send.hidden = false; send.addEventListener('click', async () => {
      if (navigator.share) { try { await navigator.share({ title: 'iThread for Mac', url: link }); } catch {} return; }
      try { await navigator.clipboard.writeText(link); send.textContent = 'Link copied'; } catch { send.textContent = 'gio-x.github.io/ithread'; }
    });
  }

  // on paper the light of the first screen is on
  addEventListener('beforeprint', () => { if (state === 'dark') hero.classList.add('lit', 'on-paper'); }); addEventListener('afterprint', () => { if (hero.classList.contains('on-paper')) { hero.classList.remove('on-paper'); if (state === 'dark') hero.classList.remove('lit'); } });

  start(); for (const i of $$('.hero img')) if (i.decode) i.decode().catch(() => {});
  }
});

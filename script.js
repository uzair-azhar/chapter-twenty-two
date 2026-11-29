/* UNZELA — Chapter 22 · behaviour only. Personal text lives in content.js. */
(function () {
'use strict';
var C = window.scrapbookContent || {};
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var get = function (p) { return p.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, C); };
var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var pad = function (n) { return (n < 10 ? '0' : '') + n; };
function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
function fillParas(node, text) {
  node.textContent = '';
  String(text || '').trim().split(/\n\s*\n/).forEach(function (t) { if (t.trim()) node.appendChild(el('p', null, t.trim())); });
}

/* ---------- fill text from content.js (textContent only) ---------- */
$$('[data-t]').forEach(function (n) { var v = get(n.dataset.t); n.textContent = v == null ? '' : v; });
$$('[data-paras]').forEach(function (n) { fillParas(n, get(n.dataset.paras)); });
$$('[data-list]').forEach(function (n) { (get(n.dataset.list) || []).forEach(function (t) { n.appendChild(el('li', null, t)); }); });
$$('[data-aria]').forEach(function (n) { n.setAttribute('aria-label', get(n.dataset.aria) || ''); });
if (C.recipient) document.title = String(C.recipient).toUpperCase() + ' — Chapter ' + (C.age || '');

/* ---------- audio ---------- */
var music = new Audio('assets/audio/music.mp3');
music.loop = true; music.volume = 0.45; music.preload = 'metadata';
var musicOK = true, wantMusic = true;
var paperSnd = new Audio('assets/audio/paper.mp3'); paperSnd.volume = 0.6; paperSnd.preload = 'auto';
var paperOK = true, lastPaper = 0;
var ctl = $('#ctl'), playBtn = $('#playBtn'), muteBtn = $('#muteBtn');
music.addEventListener('error', function () { musicOK = false; ctl.classList.add('nomusic'); });
paperSnd.addEventListener('error', function () { paperOK = false; });
function syncAudio() {
  var playing = musicOK && !music.paused;
  playBtn.textContent = playing ? '❚❚' : '▶';
  playBtn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
  playBtn.setAttribute('aria-pressed', String(playing));
  muteBtn.setAttribute('aria-pressed', String(music.muted));
  muteBtn.setAttribute('aria-label', music.muted ? 'Unmute music' : 'Mute music');
  muteBtn.textContent = music.muted ? '×' : '♪';
}
function startMusic() {
  if (!musicOK || !wantMusic) return;
  try { var p = music.play(); if (p && p.then) p.then(syncAudio, syncAudio); } catch (e) {}
}
function paper(force) {
  var now = Date.now();
  if (!paperOK || (!force && now - lastPaper < 1500)) return;
  lastPaper = now;
  try { paperSnd.currentTime = 0; var p = paperSnd.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
}
music.addEventListener('play', syncAudio); music.addEventListener('pause', syncAudio);
playBtn.addEventListener('click', function () {
  if (!musicOK) return;
  if (music.paused) { wantMusic = true; startMusic(); } else { wantMusic = false; music.pause(); }
  syncAudio();
});
muteBtn.addEventListener('click', function () { music.muted = !music.muted; syncAudio(); });
try { var ap = music.play(); if (ap && ap.catch) ap.catch(function () {}); } catch (e) {} // autoplay attempt only; never bypassed
syncAudio();

/* ---------- photos + lightbox ---------- */
var lb = $('#lb'), lbImg = $('img', lb), lbCap = $('p', lb), lastFocus = null;
function openLb(src, alt, cap) {
  lastFocus = document.activeElement; lbImg.src = src; lbImg.alt = alt || ''; lbCap.textContent = cap || '';
  lb.hidden = false; $('#lbx').focus();
}
function closeLb() { if (lb.hidden) return; lb.hidden = true; lbImg.removeAttribute('src'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
$('#lbx').addEventListener('click', closeLb);
lb.addEventListener('click', function (e) { if (e.target !== lbImg) closeLb(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
$$('[data-photo]').forEach(function (f) {
  var i = +f.dataset.photo, p = (C.photos || [])[i] || {};
  var box = el('div', 'img'); box.appendChild(el('div', 'ph', 'Photo ' + pad(i + 1) + ' goes here'));
  var img = new Image(); img.alt = p.alt || ''; img.decoding = 'async';
  img.loading = 'eager';
  img.fetchPriority = i === 0 ? 'high' : 'auto';
  img.addEventListener('load', function () {
    box.classList.add('ok'); f.tabIndex = 0; f.setAttribute('role', 'button');
    f.setAttribute('aria-label', 'View full screen: ' + (p.alt || 'photograph ' + pad(i + 1)));
  });
  img.addEventListener('error', function () { img.remove(); });
  box.appendChild(img); f.appendChild(box);
  if (p.caption) f.appendChild(el('figcaption', 'hand', p.caption));
  if (p.src) img.src = p.src;
  function go() { if (box.classList.contains('ok')) openLb(img.currentSrc || img.src, p.alt, p.caption); }
  f.addEventListener('click', go);
  f.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && box.classList.contains('ok')) { e.preventDefault(); go(); } });
});

/* ---------- cover: untie ribbon & open ---------- */
var cover = $('#cover'), opened = false;
function openBook() {
  if (opened) return; opened = true;
  paper(true); startMusic();
  cover.classList.add('untied');
  var t1 = rm ? 50 : 900, t2 = rm ? 150 : 2300, t3 = rm ? 400 : 3200;
  setTimeout(function () { cover.classList.add('opening'); }, t1);
  setTimeout(function () {
    document.body.classList.remove('locked'); cover.classList.add('gone');
    window.scrollTo(0, 0); startPetals();
  }, t2);
  setTimeout(function () { cover.hidden = true; }, t3);
}
$('#ribbonBtn').addEventListener('click', openBook);
$('.scene').addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.book')) openBook(); });

/* ---------- reveal on scroll ---------- */
var targets = $$('.rv, .hw');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(function (t) { io.observe(t); });
} else { targets.forEach(function (t) { t.classList.add('in'); }); }
clearTimeout(window.__f);

/* ---------- progress ---------- */
var bar = $('#progress'), tick = false;
function prog() {
  tick = false;
  var h = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0) + ')';
}
window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(prog); } }, { passive: true });
window.addEventListener('resize', prog);

/* ---------- 22 envelopes ---------- */
var items = (C.reasons && C.reasons.items) || [], seen = {}, nSeen = 0;
var tints = ['#f4ead2', '#efe0c4', '#f1e4d6', '#e9dcc0', '#f2e9dc'];
var grid = $('#egrid'), rnote = $('#rnote'), rnum = $('#rnum'), rtxt = $('#rtxt'), counter = $('#counter');
rtxt.textContent = (C.reasons && C.reasons.hint) || '';
function updCounter() { counter.textContent = nSeen + ' / 22 ' + ((C.reasons && C.reasons.counterLabel) || ''); }
updCounter();
for (var k = 0; k < 22; k++) (function (i) {
  var b = el('button', 'env'); b.type = 'button';
  b.style.setProperty('--r', (((i * 37) % 7) - 3) * 0.9 + 'deg');
  b.style.setProperty('--p', tints[(i * 3) % tints.length]);
  b.appendChild(el('span', 'fp')); b.appendChild(el('span', 'n', pad(i + 1)));
  b.setAttribute('aria-label', 'Reason ' + (i + 1) + ', unopened');
  b.addEventListener('click', function () {
    if (!seen[i]) { seen[i] = 1; nSeen++; updCounter(); paper(); }
    b.classList.add('open'); b.setAttribute('aria-label', 'Reason ' + (i + 1) + ', opened');
    rnum.textContent = 'Reason ' + pad(i + 1); rtxt.textContent = items[i] || '';
    rnote.classList.remove('pop'); void rnote.offsetWidth; rnote.classList.add('pop');
  });
  grid.appendChild(b);
})(k);

/* ---------- folded note ---------- */
var foldBtn = $('#foldBtn'); fillParas($('#foldText'), get('firstMemories.foldedNote'));
foldBtn.addEventListener('click', function () {
  var o = foldBtn.classList.toggle('open'); foldBtn.setAttribute('aria-expanded', String(o)); if (o) paper();
});

/* ---------- hidden hearts ---------- */
var toast = $('#toast'), toastT;
$$('[data-heart]').forEach(function (h) {
  h.addEventListener('click', function () {
    h.classList.add('found');
    toast.textContent = (C.hiddenHearts || [])[+h.dataset.heart] || '♡';
    toast.classList.add('show'); clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove('show'); }, 4200);
  });
});

/* ---------- birthday cake ---------- */
var cake = $('#cake'), blow = $('#blowBtn'), relight = $('#relightBtn'), wish = $('#wish'), conf = $('#confetti');
var cc = ['#E8DCC5', '#A67B5B', '#C9A3A0', '#FFFFF0', '#634832', '#D9B8B0'];
for (var q = 0; q < 40; q++) {
  var s = document.createElement('i'), big = 5 + Math.random() * 7, heart = q % 7 === 0;
  s.style.cssText = '--l:' + (10 + Math.random() * 80) + '%;--w:' + big + 'px;--h:' + (heart ? big : big * (1.2 + Math.random())) + 'px;--c:' + cc[q % cc.length] +
    ';--d:' + (Math.random() * .5).toFixed(2) + 's;--dx:' + Math.round(Math.random() * 120 - 60) + 'px;--rot:' + Math.round(Math.random() * 720 - 360) + 'deg;--br:' + (heart || q % 3 === 0 ? '50% 50% 50% 0' : '1px');
  conf.appendChild(s);
}
var confT;
blow.addEventListener('click', function () {
  cake.classList.add('out'); wish.hidden = false; blow.hidden = true; relight.hidden = false;
  conf.classList.remove('go'); void conf.offsetWidth; if (!rm) conf.classList.add('go');
  clearTimeout(confT); confT = setTimeout(function () { conf.classList.remove('go'); }, 4200);
  burstPetals(); relight.focus({ preventScroll: true });
});
relight.addEventListener('click', function () {
  cake.classList.remove('out'); wish.hidden = true; relight.hidden = true; blow.hidden = false; blow.focus({ preventScroll: true });
});

/* ---------- secret envelope ---------- */
var ew = $('#envwrap'), seal = $('#sealBtn');
function toggleEnv(open) {
  ew.classList.toggle('open', open); seal.setAttribute('aria-expanded', String(open)); paper(true);
  if (open) setTimeout(function () { var u = $('#unfold'); if (u && u.getBoundingClientRect().bottom > window.innerHeight) u.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'center' }); }, 500);
}
seal.addEventListener('click', function () { toggleEnv(!ew.classList.contains('open')); });
$('#closeEnv').addEventListener('click', function () { toggleEnv(false); seal.focus({ preventScroll: true }); });

/* ---------- back to start ---------- */
$('#toTop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' }); });

/* ---------- petals (one canvas, fixed pool) ---------- */
var cv = $('#petals'), cx = cv.getContext && cv.getContext('2d'), W = 0, H = 0, run = false, started = false, P = [];
var pc = ['rgba(255,255,240,.85)', 'rgba(232,220,197,.9)', 'rgba(201,163,160,.8)', 'rgba(214,190,160,.85)'];
function size() { var d = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight; cv.width = W * d; cv.height = H * d; if (cx) cx.setTransform(d, 0, 0, d, 0, 0); }
function mk(p, top) {
  p.x = Math.random() * W; p.y = top ? -20 - Math.random() * H : Math.random() * H; p.s = 5 + Math.random() * 5;
  p.vy = 0.25 + Math.random() * 0.4; p.vx = Math.random() * 0.3 - 0.1; p.a = Math.random() * 6; p.va = (Math.random() - 0.5) * 0.02;
  p.ph = Math.random() * 6; p.c = pc[(Math.random() * pc.length) | 0]; return p;
}
function frame() {
  if (!run) return;
  cx.clearRect(0, 0, W, H);
  for (var i = 0; i < P.length; i++) {
    var p = P[i]; p.y += p.vy; p.x += p.vx + Math.sin(p.y / 60 + p.ph) * 0.3; p.a += p.va;
    if (p.y > H + 20) mk(p, true);
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, 6.283); cx.fill(); cx.restore();
  }
  requestAnimationFrame(frame);
}
function startPetals() {
  if (rm || !cx || started) return; started = true; size();
  for (var i = 0; i < 12; i++) P.push(mk({}, false));
  run = true; requestAnimationFrame(frame);
}
function burstPetals() { if (!started) return; P.forEach(function (p, i) { if (i % 2) { p.y = -10; p.vy = 0.7 + Math.random() * 0.5; } }); }
window.addEventListener('resize', function () { if (started) size(); });
document.addEventListener('visibilitychange', function () {
  if (!started) return;
  if (document.hidden) run = false; else if (!run) { run = true; requestAnimationFrame(frame); }
});
})();

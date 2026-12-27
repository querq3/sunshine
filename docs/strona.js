'use strict';
const $ = s => document.querySelector(s), NS = 'http://www.w3.org/2000/svg';
const DZIALY = ['Gra i obraz', 'Opóźnienia', 'Sieć', 'Zasilanie', 'Karta graficzna', 'Porządki', 'Windows', 'Na własne ryzyko'];
const DOWODY = ['pomiar własny', 'zmierzone przez innych', 'zalecenie producenta', 'bez pomiaru FPS'], DL = [1, .78, .58, .3];

// ---------- korona: jeden promien = jedna optymalizacja, przerwy miedzy dzialami ----------
const PRZERWA = .9, KROK = 360 / (OPCJE.length + DZIALY.length * PRZERWA);
const katy = OPCJE.map((o, i) => (i + .5 + (o[2] + .5) * PRZERWA) * KROK);
function el(n, a, ojciec) { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); ojciec.append(e); return e; }
function promien(svg, kat, dowod, i) {
  const k = 184 + 110 * DL[dowod], p = el('path', { d: `M-4.6-184H4.6L5.4-${k - 5}Q0-${k + 1}-5.4-${k - 5}Z`, class: 'pr m' + dowod }, svg);
  p.style.transformOrigin = '0 0'; p.style.setProperty('--k', kat + 'deg'); p.style.setProperty('--i', i);
  return p;
}
const korona = $('#korona'), pr = OPCJE.map((o, i) => promien(korona, katy[i], o[3], i));
el('circle', { r: 180, class: 'ksiezyc' }, korona); el('circle', { r: 180, class: 'brzeg' }, korona);
korona.classList.add('zaplon'); setTimeout(() => korona.classList.remove('zaplon'), 1700);

let wyb = -1;
function pokaz(i) {
  i = (i + OPCJE.length) % OPCJE.length; if (i === wyb) return; if (wyb >= 0) pr[wyb].classList.remove('on'); wyb = i; pr[i].classList.add('on');
  const [n, o, d, m] = OPCJE[i]; $('#kdzial').textContent = DZIALY[d]; $('#knazwa').textContent = n; const k = $('#kdowod'); k.textContent = DOWODY[m]; k.className = 'm' + m; $('#kopis').textContent = o;
  korona.setAttribute('aria-valuenow', i + 1); korona.setAttribute('aria-valuetext', `${n}. ${DOWODY[m]}. ${o}`);
}
function zWskaznika(e) {
  const b = korona.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, r = Math.hypot(x, y) / b.width * 600; if (r < 150 || r > 305) return;
  const a = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360; let n = 0, naj = 999; katy.forEach((k, i) => { const q = Math.abs((k - a + 540) % 360 - 180); if (q < naj) { naj = q; n = i; } }); pokaz(n);
}
korona.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') zWskaznika(e); });
korona.addEventListener('click', zWskaznika);
korona.addEventListener('keydown', e => { const k = { ArrowRight: wyb + 1, ArrowUp: wyb + 1, ArrowLeft: wyb - 1, ArrowDown: wyb - 1, Home: 0, End: OPCJE.length - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); pokaz(k); });
$('#wstecz').addEventListener('click', () => pokaz(wyb - 1)); $('#dalej').addEventListener('click', () => pokaz(wyb + 1));
pokaz(OPCJE.findIndex(o => o[0].endsWith('od rdzenia 0')));

// ---------- ekrany programu ----------
const taby = [...document.querySelectorAll('[role=tab]')], zrzut = $('#zrzut'); let zmiana;
function tab(i, fokus) {
  i = (i + taby.length) % taby.length; taby.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; }); if (fokus) taby[i].focus(); $('#ekran').setAttribute('aria-labelledby', 't' + i);
  document.querySelectorAll('[data-op]').forEach(p => p.hidden = +p.dataset.op !== i);
  const nowy = new Image(), moj = zmiana = {}; nowy.src = `img/${taby[i].dataset.img}.webp`; zrzut.classList.add('znika');
  Promise.all([nowy.decode().catch(() => { }), new Promise(r => setTimeout(r, 120))]).then(() => { if (moj !== zmiana) return; zrzut.src = nowy.src; zrzut.alt = taby[i].dataset.alt; zrzut.classList.remove('znika'); });
}
taby.forEach((t, i) => { t.addEventListener('click', () => tab(i)); t.addEventListener('keydown', e => { const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: taby.length - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); tab(k, true); }); });

// ---------- dziennik ----------
const wpisy = [...document.querySelectorAll('#wpisy li')], cofnij = $('#cofnij'); let cofniete = false, zegary = [];
cofnij.addEventListener('click', () => {
  cofniete = !cofniete; zegary.forEach(clearTimeout); const l = cofniete ? [...wpisy].reverse() : wpisy;
  zegary = l.map((w, i) => setTimeout(() => w.classList.toggle('bylo', cofniete), i * 70));
  $('#stan').textContent = cofniete ? 'Wszystko wróciło, Dziennik jest pusty' : '5 zmian w Dzienniku'; cofnij.textContent = cofniete ? 'Włącz jeszcze raz' : 'Cofnij wszystko';
});

// ---------- swit: ta sama korona, tylko odslonieta ----------
const wschod = $('.wschod'); OPCJE.forEach((o, i) => { if (katy[i] < 88 || katy[i] > 272) promien(wschod, katy[i], o[3], i); }); el('circle', { r: 172, class: 'dysk' }, wschod);

// numer wersji prosto z wydan; bez sieci zostaje "Najnowsza wersja"
fetch('https://api.github.com/repos/querq3/sunshine/releases/latest').then(r => r.ok ? r.json() : null).then(w => {
  const p = w && w.assets.find(a => a.name === 'Sunshine.exe'); if (!p) return;
  document.querySelectorAll('[data-wersja]').forEach(e => e.textContent = `Wersja ${w.tag_name.replace(/^v/, '')}, ${(p.size / 1048576).toFixed(1).replace('.', ',')} MB`);
}).catch(() => { });

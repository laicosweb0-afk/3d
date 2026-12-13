/* ==========================================================================
   Spicchio d'Oro — il codice del sito. I dati sono in dati.js.
   ========================================================================== */
(function () {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const GIORNI_BREVI = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const MESI_BREVI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const riduci = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const oggi0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const giornoDa = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const esteso = (d) => `${GIORNI[d.getDay()]} ${d.getDate()} ${MESI[d.getMonth()]}`;
const tocco = () => { try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} };
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'");

const SVG = {
  freccia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chiudi: '<svg viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  mappa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>',
  piu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg>',
  cerca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
};

/* ---------- indice dei piatti ---------- */
const PIATTI = new Map();
MENU.forEach((s) => s.sezioni.forEach((z) => z.piatti.forEach((p) => {
  if (!PIATTI.has(p[0])) PIATTI.set(p[0], { p, scheda: s, sezione: z.titolo || s.nome });
})));
const prezzoDi = (p) => (p[2] ? `€${p[2]}` : p[3] && p[3].t ? `da €${p[3].t[p[3].t.length - 1][1]}` : '');

/* ---------- aperto ora ---------- */
function stato(now = new Date()) {
  const g = now.getDay(), h = now.getHours(), apertoOggi = INFO.giorniAperti.includes(g);
  if (apertoOggi && h >= INFO.apre && h < INFO.chiude) return { aperto: true, testo: `Aperto ora · fino alle ${INFO.chiude}` };
  if (apertoOggi && h < INFO.apre) return { aperto: false, testo: `Oggi dalle ${INFO.apre} alle ${INFO.chiude}` };
  for (let i = 1; i <= 7; i++) {
    const n = (g + i) % 7;
    if (INFO.giorniAperti.includes(n)) return { aperto: false, testo: i === 1 ? `Chiuso · domani dalle ${INFO.apre}` : `Chiuso · riapre ${GIORNI[n]} alle ${INFO.apre}` };
  }
}

/* ---------- il foglio (bottom sheet) ---------- */
let aperti = 0;
function foglio(html, etichetta) {
  const velo = document.createElement('div');
  velo.className = 'velo';
  velo.innerHTML = `<section class="foglio" role="dialog" aria-modal="true" aria-label="${esc(etichetta)}" tabindex="-1">
    <div class="maniglia" aria-hidden="true"></div>
    <button type="button" class="chiudi" aria-label="Chiudi">${SVG.chiudi}</button>
    <div class="foglio-dentro">${html}</div></section>`;
  document.body.appendChild(velo);
  const f = $('.foglio', velo), prima = document.activeElement;
  aperti++; document.documentElement.classList.add('bloccato');
  requestAnimationFrame(() => velo.classList.add('su'));
  f.focus({ preventScroll: true });
  const chiudi = () => {
    if (velo.dataset.via) return; velo.dataset.via = '1';
    velo.classList.remove('su');
    document.removeEventListener('keydown', esc_);
    setTimeout(() => {
      velo.remove();
      if (--aperti === 0) document.documentElement.classList.remove('bloccato');
      prima && prima.focus && prima.focus({ preventScroll: true });
    }, riduci() ? 0 : 300);
  };
  const esc_ = (e) => { if (e.key === 'Escape') chiudi(); };
  document.addEventListener('keydown', esc_);
  velo.addEventListener('click', (e) => { if (e.target === velo) chiudi(); });
  $('.chiudi', f).addEventListener('click', chiudi);
  // trascina giù per chiudere, dalla maniglia o quando il foglio è in cima
  let y0 = null, dy = 0;
  f.addEventListener('touchstart', (e) => { if (f.scrollTop <= 0) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
  f.addEventListener('touchmove', (e) => {
    if (y0 === null) return;
    dy = e.touches[0].clientY - y0;
    if (dy > 0) { f.style.transition = 'none'; f.style.transform = `translateY(${dy}px)`; } else { y0 = null; f.style.transform = ''; }
  }, { passive: true });
  f.addEventListener('touchend', () => {
    if (y0 === null) return;
    f.style.transition = ''; f.style.transform = '';
    if (dy > 110) chiudi();
    y0 = null;
  });
  return { foglio: f, chiudi };
}

/* ---------- righe del menù ---------- */
function riga([n, d, p, x = {}]) {
  const formati = x.t ? `<div class="formati">${x.t.map(([fm, pr]) => `<span>${esc(fm)} <b>€${esc(pr)}</b></span>`).join('')}</div>` : '';
  return `<li class="piatto">
    <div class="p-testa"><span class="p-nome">${esc(n)}${x.q ? ` <small>${esc(x.q)}</small>` : ''}${x.c ? ' <span class="casa">Della casa</span>' : ''}</span>${p ? `<span class="p-prezzo">€${esc(p)}</span>` : ''}</div>
    ${d ? `<p class="p-desc">${esc(d)}</p>` : ''}${formati}</li>`;
}
const impastiHtml = () => `<div class="impasti"><p class="micro">Impasti speciali</p>${IMPASTI.map(([n, pr, d]) => `<div class="impasto"><div class="p-testa"><span class="p-nome">${esc(n)}</span><span class="p-prezzo">${esc(pr)}</span></div>${d ? `<p class="p-desc">${esc(d)}</p>` : ''}</div>`).join('')}</div>`;

function pannello(s) {
  return `${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ''}
    ${s.sezioni.map((z) => `${z.titolo ? `<h3 class="sez">${esc(z.titolo)}</h3>` : ''}${z.nota ? `<p class="sez-nota">${esc(z.nota)}</p>` : ''}<ul class="piatti">${z.piatti.map(riga).join('')}</ul>`).join('')}
    ${s.impasti ? impastiHtml() : ''}`;
}

/* ---------- il menù, in pagina ---------- */
function montaMenu() {
  const seg = $('[data-seg]'), corpo = $('[data-menu-corpo]'), cerca = $('[data-cerca]');
  seg.innerHTML = MENU.map((s, i) => `<button type="button" role="tab" data-tab="${s.id}" aria-selected="${i === 0}">${esc(s.nome)}</button>`).join('') + '<span class="seg-pollice" aria-hidden="true"></span>';
  let attiva = MENU[0].id;
  const pollice = $('.seg-pollice', seg);
  const sposta = () => {
    const b = $(`[data-tab="${attiva}"]`, seg);
    pollice.style.width = b.offsetWidth + 'px';
    pollice.style.transform = `translateX(${b.offsetLeft}px)`;
    pollice.style.opacity = cerca.value.trim() ? '0' : '1';
  };
  const mostra = () => {
    const q = norm(cerca.value.trim());
    if (q) {
      const trovati = MENU.map((s) => ({ s, p: s.sezioni.flatMap((z) => z.piatti).filter((p) => norm(p[0] + ' ' + p[1]).includes(q)) })).filter((x) => x.p.length);
      corpo.innerHTML = trovati.length
        ? trovati.map(({ s, p }) => `<h3 class="sez">${esc(s.nome)}</h3><ul class="piatti">${p.map(riga).join('')}</ul>`).join('')
        : `<p class="vuoto">Nessun piatto con «${esc(cerca.value.trim())}». Prova con un ingrediente: burrata, porcini, tartufo…</p>`;
      $$('[role=tab]', seg).forEach((b) => b.setAttribute('aria-selected', 'false'));
    } else {
      corpo.innerHTML = pannello(MENU.find((s) => s.id === attiva));
      $$('[role=tab]', seg).forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === attiva));
    }
    sposta();
  };
  seg.addEventListener('click', (e) => {
    const b = e.target.closest('[role=tab]'); if (!b) return;
    tocco(); attiva = b.dataset.tab; cerca.value = '';
    mostra();
    const top = $('#menu').getBoundingClientRect().top + scrollY - 68;
    if (scrollY > top + 40) scrollTo({ top, behavior: riduci() ? 'auto' : 'smooth' });
  });
  cerca.addEventListener('input', mostra);
  addEventListener('resize', sposta);
  mostra();
  return (id) => { attiva = id; cerca.value = ''; mostra(); };
}

/* ---------- le nostre pizze ---------- */
function montaPizze() {
  const el = $('[data-pizze]');
  el.innerHTML = PIZZE_FIRMA.map(({ nome, foto }, i) => {
    const v = PIATTI.get(nome); if (!v) return '';
    const [n, d, p, x = {}] = v.p;
    return `<li class="pizza${foto ? ' con-foto' : ''}">
      ${foto ? `<img src="img/${foto[0]}" alt="${esc(foto[1])}" style="object-position:${foto[2]}" loading="lazy" decoding="async">` : `<span class="pizza-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>`}
      <div class="pizza-testo">
        ${x.c ? '<p class="micro oro">La pizza della casa</p>' : `<p class="micro">${esc(v.sezione)}</p>`}
        <h3>${esc(n)}</h3>
        <p class="p-desc">${esc(d)}</p>
        <div class="pizza-piede"><span class="p-prezzo">€${esc(p)}</span><button type="button" class="tondo" data-pizza="${esc(n)}" aria-label="${esc(n)}: impasti e prenotazione">${SVG.piu}</button></div>
      </div></li>`;
  }).join('');
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pizza]'); if (!b) return;
    tocco(); apriPizza(b.dataset.pizza);
  });
}
function apriPizza(nome) {
  const [n, d, p] = PIATTI.get(nome).p;
  const f = foglio(`<p class="micro oro">Le nostre pizze</p><h2 class="f-titolo">${esc(n)}</h2>
    <p class="f-desc">${esc(d)}</p><p class="f-prezzo">€${esc(p)}</p>
    ${impastiHtml()}
    <button type="button" class="btn oro largo" data-da-pizza>Prenota un tavolo</button>`, n);
  $('[data-da-pizza]', f.foglio).addEventListener('click', () => { f.chiudi(); setTimeout(() => apriPrenota(), 320); });
}

/* ---------- cucina ---------- */
function montaCucina() {
  $('[data-cucina]').innerHTML = CUCINA_SCELTA.map((n) => PIATTI.get(n)).filter(Boolean).map((v) => riga(v.p)).join('');
}

/* ---------- il locale ---------- */
function montaLocale() {
  const el = $('[data-locale]');
  el.innerHTML = LOCALE.map(([f, t, pos], i) => `<li><button type="button" data-foto="${i}" aria-label="Apri la foto: ${esc(t)}">
    <img src="img/${f}" alt="${esc(t)}" style="object-position:${pos}" loading="lazy" decoding="async"><span>${esc(t)}</span></button></li>`).join('');
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-foto]'); if (!b) return;
    tocco(); apriFoto(Number(b.dataset.foto));
  });
}
function apriFoto(i) {
  const v = document.createElement('div');
  v.className = 'visore'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Foto del locale');
  v.innerHTML = `<button type="button" class="chiudi" aria-label="Chiudi">${SVG.chiudi}</button>
    <div class="visore-binario">${LOCALE.map(([f, t]) => `<figure><img src="img/${f}" alt="${esc(t)}"><figcaption>${esc(t)}</figcaption></figure>`).join('')}</div>
    <p class="visore-conta" aria-live="polite"></p>`;
  document.body.appendChild(v);
  document.documentElement.classList.add('bloccato');
  const bin = $('.visore-binario', v), conta = $('.visore-conta', v);
  const aggiorna = () => { conta.textContent = `${Math.round(bin.scrollLeft / bin.clientWidth) + 1} di ${LOCALE.length}`; };
  requestAnimationFrame(() => { bin.scrollLeft = i * bin.clientWidth; aggiorna(); v.classList.add('su'); });
  bin.addEventListener('scroll', aggiorna, { passive: true });
  const chiudi = () => { v.classList.remove('su'); document.removeEventListener('keydown', k); setTimeout(() => { v.remove(); if (!aperti) document.documentElement.classList.remove('bloccato'); }, riduci() ? 0 : 250); };
  const k = (e) => { if (e.key === 'Escape') chiudi(); };
  document.addEventListener('keydown', k);
  $('.chiudi', v).addEventListener('click', chiudi);
  $('.chiudi', v).focus();
}

/* ---------- serate ---------- */
function montaSerate() {
  const oggi = oggi0();
  const prossime = SERATE.map((s) => ({ ...s, giorno: giornoDa(s.data) })).filter((s) => s.giorno >= oggi).sort((a, b) => a.giorno - b.giorno);
  const el = $('[data-serate]');
  if (!prossime.length) {
    el.innerHTML = `<p class="testo">Le prossime serate le annunciamo su Instagram.</p>
      <a class="btn vetro" href="https://www.instagram.com/${INFO.instagram}/" target="_blank" rel="noopener">${SVG.ig} @${INFO.instagram}</a>`;
    return;
  }
  el.innerHTML = `<ul class="serate">${prossime.map((s, i) => `<li>
      <div class="data"><b>${s.giorno.getDate()}</b><span>${MESI_BREVI[s.giorno.getMonth()]}</span></div>
      <div class="serata-testo"><h3>${esc(s.titolo)}</h3><p>${esc(GIORNI[s.giorno.getDay()])}${s.dettagli ? ` · ${esc(s.dettagli)}` : ''}</p></div>
      <button type="button" class="btn oro piccolo" data-serata="${i}">Prenota</button></li>`).join('')}</ul>`;
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-serata]'); if (!b) return;
    tocco(); apriPrenota({ serata: prossime[Number(b.dataset.serata)] });
  });
}

/* ---------- dove siamo ---------- */
function montaDove() {
  const g = new Date().getDay();
  const ordine = [1, 2, 3, 4, 5, 6, 0];
  $('[data-orari]').innerHTML = ordine.map((d) => `<li${d === g ? ' class="oggi"' : ''}><span>${GIORNI[d][0].toUpperCase() + GIORNI[d].slice(1)}${d === g ? ' <em>oggi</em>' : ''}</span><span>${INFO.giorniAperti.includes(d) ? `${INFO.apre}–${INFO.chiude}` : 'Chiuso'}</span></li>`).join('');
}

/* ---------- prenotazione su WhatsApp ---------- */
function prossimiGiorni(n = 14) {
  const out = [], d = oggi0(), ora = new Date().getHours();
  for (let i = 0; out.length < n && i < 40; i++) {
    const g = new Date(d); g.setDate(d.getDate() + i);
    if (!INFO.giorniAperti.includes(g.getDay()) || (i === 0 && ora >= 22)) continue;
    out.push(g);
  }
  return out;
}
function apriPrenota({ serata = null } = {}) {
  const giorni = prossimiGiorni();
  if (serata && !giorni.some((g) => +g === +serata.giorno)) { giorni.push(serata.giorno); giorni.sort((a, b) => a - b); }
  const st = { giorno: serata ? serata.giorno : giorni[0], ora: '20:30', persone: '2', serata };
  const oggi = oggi0(), domani = new Date(oggi); domani.setDate(oggi.getDate() + 1);
  const f = foglio(`<p class="micro oro">Su WhatsApp</p>
    <h2 class="f-titolo">Prenota un tavolo</h2>
    <p class="f-desc">Scegli giorno, ora e persone: il messaggio parte già scritto, ti rispondiamo per confermare.</p>
    <div class="gruppo"><span class="etichetta">Giorno</span><div class="fila scorre" data-f="giorno">${giorni.map((g) => `<button type="button" class="opt giorno" data-v="${+g}" aria-pressed="${+g === +st.giorno}"><span>${+g === +oggi ? 'Oggi' : +g === +domani ? 'Domani' : GIORNI_BREVI[g.getDay()]}</span><b>${g.getDate()} ${MESI_BREVI[g.getMonth()]}</b></button>`).join('')}</div></div>
    <div class="gruppo"><span class="etichetta">Ora</span><div class="fila griglia3" data-f="ora">${INFO.orariPrenota.map((o) => `<button type="button" class="opt" data-v="${o}" aria-pressed="${o === st.ora}">${o}</button>`).join('')}</div></div>
    <div class="gruppo"><span class="etichetta">Persone</span><div class="fila scorre" data-f="persone">${INFO.persone.map((p) => `<button type="button" class="opt tondo-opt" data-v="${p}" aria-pressed="${p === st.persone}">${p}</button>`).join('')}</div></div>
    <div class="gruppo"><label class="etichetta" for="nome">Nome · facoltativo</label><input class="campo" id="nome" placeholder="A nome di…" autocomplete="name" maxlength="60"></div>
    <p class="riepilogo" aria-live="polite" data-riepilogo></p>
    <a class="btn oro largo" data-wa target="_blank" rel="noopener">${SVG.wa} Invia su WhatsApp</a>
    <p class="f-nota">Nessun dato viene salvato: il messaggio parte dal tuo WhatsApp. Preferisci chiamare? <a href="tel:${INFO.tel}">${INFO.telVisibile}</a></p>`, 'Prenota un tavolo');
  const nome = $('#nome', f.foglio);
  const aggiorna = () => {
    const pers = st.persone === '1' ? '1 persona' : st.persone === '9+' ? 'più di 8 persone' : `${st.persone} persone`;
    $('[data-riepilogo]', f.foglio).innerHTML = `Un tavolo per <b>${pers}</b>, <b>${esteso(st.giorno)}</b> alle <b>${st.ora}</b>${st.serata ? `, per la serata <b>«${esc(st.serata.titolo)}»</b>` : ''}.`;
    const n = nome.value.trim();
    const msg = `Ciao Spicchio d'Oro! Vorrei prenotare un tavolo per ${pers}, ${esteso(st.giorno)} alle ${st.ora}${st.serata ? `, per la serata "${st.serata.titolo}"` : ''}.${n ? ` A nome ${n}.` : ''} Grazie!`;
    $('[data-wa]', f.foglio).href = `https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
  };
  f.foglio.addEventListener('click', (e) => {
    const b = e.target.closest('.opt'); if (!b) return;
    const campo = b.parentElement.dataset.f; tocco();
    st[campo] = campo === 'giorno' ? new Date(Number(b.dataset.v)) : b.dataset.v;
    if (campo === 'giorno' && st.serata && +st.serata.giorno !== +st.giorno) st.serata = null;
    $$('.opt', b.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === b));
    aggiorna();
  });
  nome.addEventListener('input', aggiorna);
  aggiorna();
}

/* ---------- avvio ---------- */
const s = stato();
$$('[data-stato]').forEach((el) => { el.textContent = s.testo; el.classList.toggle('aperto', s.aperto); });
$('[data-anno]').textContent = new Date().getFullYear();
$('[data-coperto]').textContent = INFO.coperto;
$$('[data-icona-wa]').forEach((a) => a.insertAdjacentHTML('afterbegin', SVG.wa));
montaPizze(); montaCucina(); montaLocale(); montaSerate(); montaDove();
const vaiMenu = montaMenu();

document.addEventListener('click', (e) => {
  const p = e.target.closest('[data-prenota]');
  if (p) { e.preventDefault(); tocco(); apriPrenota(); return; }
  const m = e.target.closest('[data-vai-menu]');
  if (m && m.dataset.vaiMenu) vaiMenu(m.dataset.vaiMenu);
});

// testata: diventa vetro appena si scende; barra in basso: compare dopo la hero
const testata = $('.testata'), barra = $('.barra'), ctaHero = $('.hero-cta');
const suScroll = () => testata.classList.toggle('piena', scrollY > 24);
addEventListener('scroll', suScroll, { passive: true }); suScroll();
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => barra.classList.toggle('su', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(ctaHero);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.appare').forEach((el) => io.observe(el));
} else {
  barra.classList.add('su'); $$('.appare').forEach((el) => el.classList.add('visto'));
}

// link diretti, per Instagram o un QR: #prenota apre la prenotazione
if (location.hash === '#prenota') apriPrenota();
})();

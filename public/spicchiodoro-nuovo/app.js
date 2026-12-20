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
  borsa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  meno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 12h12"/></svg>',
  cestino: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
};

/* ---------- indice dei prodotti ----------
   Ogni piatto ha un id stabile: categoria-sezione-posizione (due voci del menù
   possono avere lo stesso nome, es. Erdinger alla spina e in bottiglia). */
const PRODOTTI = new Map();
const PIATTI = new Map();               // per nome: la prima voce con quel nome
const FOTO = new Map([...PIZZE_FIRMA, ...(typeof FOTO_PIATTI !== 'undefined' ? FOTO_PIATTI : [])].filter((x) => x.foto).map((x) => [x.nome, x.foto]));
MENU.forEach((s) => s.sezioni.forEach((z, zi) => z.piatti.forEach((p, pi) => {
  const v = { id: `${s.id}-${zi}-${pi}`, p, cat: s, sezione: z.titolo || s.nome };
  PRODOTTI.set(v.id, v);
  if (!PIATTI.has(p[0])) PIATTI.set(p[0], v);
})));

/* ---------- prezzi in centesimi ---------- */
const cent = (s) => Math.round(parseFloat(String(s).replace(/[^\d,.-]/g, '').replace(',', '.')) * 100) || 0;
const euro = (c) => `€${c % 100 ? (c / 100).toFixed(2).replace('.', ',') : c / 100}`;
const prezzoBase = (v, formato) => {
  const x = v.p[3] || {};
  if (x.t) return cent(x.t[formato == null ? 0 : formato][1]);
  return cent(v.p[2]);
};
const prezzoDa = (v) => {
  const x = v.p[3] || {};
  return x.t ? `da ${euro(Math.min(...x.t.map((t) => cent(t[1]))))}` : euro(cent(v.p[2]));
};
const conImpasti = (v) => !!v.cat.impasti;
const ingredienti = (v) => (v.cat.rimozioni && v.p[1]
  ? v.p[1].split(/,\s*/).map((i) => i.replace(/^in uscita:\s*/i, '').trim()).filter(Boolean)
  : []);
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


/* ---------- righe del menù: ogni piatto si tocca e apre la sua scheda ---------- */
function inCarrello(id) { return CARRELLO.filter((r) => r.id === id).reduce((t, r) => t + r.q, 0); }
function riga(v) {
  const [n, d, , x = {}] = v.p, q = inCarrello(v.id);
  const formati = x.t ? `<span class="formati">${x.t.map(([fm, pr]) => `<span>${esc(fm)} <b>€${esc(pr)}</b></span>`).join('')}</span>` : '';
  return `<li class="piatto"><button type="button" class="p-apri" data-prodotto="${v.id}">
    <span class="p-testa"><span class="p-nome">${esc(n)}${x.q ? ` <small>${esc(x.q)}</small>` : ''}${x.c ? ' <span class="casa">Della casa</span>' : ''}</span>${v.p[2] ? `<span class="p-prezzo">€${esc(v.p[2])}</span>` : ''}</span>
    ${d ? `<span class="p-desc">${esc(d)}</span>` : ''}${formati}
    <span class="p-piede"><span class="p-q" data-q-di="${v.id}"${q ? '' : ' hidden'}>${q} nel carrello</span><span class="p-add" aria-hidden="true">${SVG.piu}</span></span>
  </button></li>`;
}
const impastiHtml = () => `<div class="impasti"><p class="micro">Impasti speciali</p>${IMPASTI.map(([n, pr, d]) => `<div class="impasto"><div class="p-testa"><span class="p-nome">${esc(n)}</span><span class="p-prezzo">${esc(pr)}</span></div>${d ? `<p class="p-desc">${esc(d)}</p>` : ''}</div>`).join('')}<p class="scelta-nota senza-margine">Si scelgono nella scheda di ogni pizza.</p></div>`;
const prodottiDi = (s, zi) => s.sezioni[zi].piatti.map((p, pi) => PRODOTTI.get(`${s.id}-${zi}-${pi}`));
function pannello(s) {
  return `${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ''}
    ${s.sezioni.map((z, zi) => `${z.titolo ? `<h3 class="sez">${esc(z.titolo)}</h3>` : ''}${z.nota ? `<p class="sez-nota">${esc(z.nota)}</p>` : ''}<ul class="piatti">${prodottiDi(s, zi).map(riga).join('')}</ul>`).join('')}
    ${s.impasti ? impastiHtml() : ''}`;
}
function aggiornaQuantitaRighe() {
  $$('[data-q-di]').forEach((el) => { const q = inCarrello(el.dataset.qDi); el.hidden = !q; el.textContent = `${q} nel carrello`; });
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
      const tutti = [...PRODOTTI.values()];
      const trovati = MENU.map((s) => ({ s, p: tutti.filter((v) => v.cat === s && norm(v.p[0] + ' ' + v.p[1]).includes(q)) })).filter((x) => x.p.length);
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
/* ---------- ingresso e parata ---------- */
// tutte le pizze vere dello Spicchio (anche quelle ancora senza nome: qui si vedono soltanto, senza nome né prezzo)
const PARATA = ['nocina', 'delizia', 'oasi', 'fico-doro', 'regina', 'vegetariana', 'sbricioloro',
  'altra-01', 'altra-02', 'altra-03', 'altra-04', 'altra-05', 'altra-06', 'altra-07', 'altra-08'].map((n) => `img/pizze-giro/${n}.webp`);
function precaricaParata() { PARATA.forEach((src) => { const im = new Image(); im.decoding = 'async'; im.src = src; }); }
let entrato = false;
function fineIngresso() {
  const ing = $('[data-hero]'); if (ing) ing.remove();
  document.documentElement.classList.remove('in-ingresso');
  dopoHero = true; aggiornaCarrelloUI();
}
function entra() {
  if (entrato) return; entrato = true;
  const ing = $('[data-hero]');
  document.documentElement.classList.remove('in-ingresso');
  const g = $('#ordina'); if (g) scrollTo({ top: g.getBoundingClientRect().top + scrollY - 56, behavior: 'auto' });
  document.documentElement.classList.add('in-ingresso'); // fermo finché gira la parata
  if (!ing || riduci() || !Element.prototype.animate) { fineIngresso(); return; }
  const W = innerWidth, H = innerHeight, S = Math.min(W, H * .62);
  const par = document.createElement('div'); par.className = 'parata'; par.setAttribute('aria-hidden', 'true');
  const logo = `<img class="p-logo" src="img/logo-oro-hd.png" alt="" width="396" height="488">`;
  par.innerHTML = logo + PARATA.map((src) => `<img src="${src}" alt="" width="560" height="560" decoding="async">`).join('');
  document.body.appendChild(par);
  ing.classList.add('via');
  const imgs = $$('img:not(.p-logo)', par), pl = $('.p-logo', par);
  const D = 3600, anim = [];
  // due anelli: dentro le 7 con il nome, fuori le altre 8, girano in versi opposti
  imgs.forEach((im, i) => {
    const dentro = i < 7, n = dentro ? 7 : 8, k = dentro ? i : i - 7;
    const P = S * (dentro ? .3 : .24), R = S * (dentro ? .5 : .86), v = dentro ? 1 : -1;
    const a = (k / n) * 360 + (dentro ? 0 : 22), giro = 150 * v;
    im.style.width = im.style.height = `${P}px`; im.style.margin = `${-P / 2}px 0 0 ${-P / 2}px`;
    const t = (ang, r, sp, sc) => `rotate(${ang}deg) translateY(${-r}px) rotate(${-ang + sp}deg) scale(${sc})`;
    const primo = i === 0, fin = primo ? Math.min(W * .82, 420) / P : .3;
    anim.push(im.animate([
      { transform: t(a - 40 * v, R * 1.5, -90, .6), opacity: 0, offset: 0 },
      { transform: t(a, R, 0, 1), opacity: 1, offset: .26 + k * .012 },
      { transform: t(a + giro, R, 200 * v, 1), opacity: 1, offset: .72 },
      { transform: t(a + giro * 1.25, primo ? 0 : R * .2, 320 * v, fin), opacity: primo ? 1 : 0, offset: 1 },
    ], { duration: D, easing: 'cubic-bezier(.55,.05,.35,1)', fill: 'forwards', delay: 250 }));
  });
  anim.push(pl.animate([{ opacity: 0, scale: .8 }, { opacity: 1, scale: 1, offset: .16 }, { opacity: 1, scale: 1, offset: .7 }, { opacity: 0, scale: .9 }],
    { duration: D, easing: 'ease-in-out', fill: 'forwards', delay: 250 }));
  let finito = false;
  const chiudi = () => {
    if (finito) return; finito = true;
    fineIngresso(); par.classList.add('via'); setTimeout(() => par.remove(), 520);
  };
  anim[0].finished.then(chiudi).catch(chiudi);
  par.addEventListener('click', () => { anim.forEach((x) => x.finish()); chiudi(); });
  setTimeout(() => { if (ing.isConnected) ing.remove(); }, 700);
}
function vaiAllaGiostra() {
  const el = $('#ordina'); if (!el) return vaiAlMenu();
  scrollTo({ top: el.getBoundingClientRect().top + scrollY - 56, behavior: riduci() ? 'auto' : 'smooth' });
}
function vaiAlMenu() {
  const top = $('#menu').getBoundingClientRect().top + scrollY - 68;
  scrollTo({ top, behavior: riduci() ? 'auto' : 'smooth' });
}

/* ---------- le nostre pizze ---------- */
function montaPizze() {
  const el = $('[data-pizze]');
  const inVetrina = new Set((typeof TONDI !== 'undefined' ? TONDI : []).map((t) => t.nome));
  el.innerHTML = PIZZE_FIRMA.filter(({ nome }) => !inVetrina.has(nome)).map(({ nome, foto }, i) => {
    const v = PIATTI.get(nome); if (!v) return '';
    const [n, d, p, x = {}] = v.p;
    return `<li class="pizza${foto ? ' con-foto' : ''}"><button type="button" class="pizza-apri" data-prodotto="${v.id}" aria-label="${esc(n)}, €${esc(p)}: apri la scheda">
      ${foto ? `<img src="img/${foto[0]}" alt="${esc(foto[1])}" style="object-position:${foto[2]}" loading="lazy" decoding="async">` : `<span class="pizza-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>`}
      <span class="pizza-testo">
        <span class="micro${x.c ? ' oro' : ''}">${x.c ? 'La pizza della casa' : esc(v.sezione)}</span>
        <span class="pizza-nome">${esc(n)}</span>
        <span class="p-desc">${esc(d)}</span>
        <span class="pizza-piede"><span class="p-prezzo">€${esc(p)}</span><span class="tondo" aria-hidden="true">${SVG.piu}</span></span>
      </span></button></li>`;
  }).join('');
}

/* ---------- cucina ---------- */
function montaCucina() {
  $('[data-cucina]').innerHTML = CUCINA_SCELTA.map((n) => PIATTI.get(n)).filter(Boolean).map(riga).join('');
}

/* ==========================================================================
   CARRELLO — vive in localStorage, i prezzi si ricalcolano sempre dal menù.
   Riga: { k, id, q, formato, variante, impasto, senza: [], nota }
   ========================================================================== */
const CHIAVE = 'sdo-carrello-v1';
let CARRELLO = [];
try {
  CARRELLO = (JSON.parse(localStorage.getItem(CHIAVE) || '[]') || []).filter((r) => {
    const v = PRODOTTI.get(r.id);
    return v && v.p[0] === r.nome && r.q > 0 && r.q < 100;
  });
} catch (e) { CARRELLO = []; }
const nuovaChiave = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(CARRELLO)); } catch (e) {} };

function prezzoUnitario(r) {
  const v = PRODOTTI.get(r.id);
  let c = prezzoBase(v, r.formato);
  if (r.impasto != null && IMPASTI[r.impasto]) c += cent(IMPASTI[r.impasto][1]);
  return c;
}
const totale = () => CARRELLO.reduce((t, r) => t + prezzoUnitario(r) * r.q, 0);
const pezzi = () => CARRELLO.reduce((t, r) => t + r.q, 0);
function dettagli(r) {
  const v = PRODOTTI.get(r.id), x = v.p[3] || {}, out = [];
  if (x.t && r.formato != null) out.push(x.t[r.formato][0]);
  if (r.variante) out.push(r.variante);
  if (r.impasto != null && IMPASTI[r.impasto]) out.push(`Impasto ${IMPASTI[r.impasto][0].toLowerCase()} (${IMPASTI[r.impasto][1]})`);
  if (r.senza && r.senza.length) out.push(`Senza ${r.senza.join(', ')}`);
  if (r.nota) out.push(`Nota: ${r.nota}`);
  return out;
}
const uguali = (a, b) => a.id === b.id && a.formato === b.formato && a.variante === b.variante && a.impasto === b.impasto
  && (a.senza || []).join('|') === (b.senza || []).join('|') && (a.nota || '') === (b.nota || '');

const ascoltatori = [];
function cambiato() { salva(); ascoltatori.forEach((f) => f()); }
function metti(riga, chiaveDaSostituire) {
  if (chiaveDaSostituire) {
    const i = CARRELLO.findIndex((r) => r.k === chiaveDaSostituire);
    if (i >= 0) CARRELLO[i] = { ...riga, k: chiaveDaSostituire };
  } else {
    const gia = CARRELLO.find((r) => uguali(r, riga));
    if (gia) gia.q = Math.min(99, gia.q + riga.q); else CARRELLO.push({ ...riga, k: nuovaChiave() });
  }
  cambiato();
}
function quantita(k, delta) {
  const r = CARRELLO.find((x) => x.k === k); if (!r) return;
  r.q = Math.max(0, Math.min(99, r.q + delta));
  if (!r.q) CARRELLO = CARRELLO.filter((x) => x.k !== k);
  cambiato();
}

/* avviso discreto in basso */
let timerAvviso;
function avviso(testo) {
  let el = $('.avviso');
  if (!el) { el = document.createElement('div'); el.className = 'avviso'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = testo; el.classList.add('su');
  clearTimeout(timerAvviso); timerAvviso = setTimeout(() => el.classList.remove('su'), 2200);
}

/* ---------- scheda prodotto ---------- */
function apriProdotto(id, rigaEsistente = null) {
  const v = PRODOTTI.get(id); if (!v) return;
  const [n, d, , x = {}] = v.p;
  const r0 = rigaEsistente || {};
  const st = {
    formato: x.t ? (r0.formato ?? x.t.length - 1) : null,
    variante: x.v ? (r0.variante || x.v[0]) : null,
    impasto: r0.impasto ?? null,
    senza: [...(r0.senza || [])],
    nota: r0.nota || '',
    q: r0.q || 1,
  };
  const foto = FOTO.get(n);
  const ingr = ingredienti(v);
  const radio = (nome, voci) => `<div class="scelte" role="radiogroup">${voci.map(([val, etichetta, extra, sel]) => `<label class="scelta"><input type="radio" name="${nome}" value="${esc(val)}"${sel ? ' checked' : ''}><span class="scelta-testo">${esc(etichetta)}</span>${extra ? `<span class="scelta-extra">${esc(extra)}</span>` : ''}</label>`).join('')}</div>`;
  const f = foglio(`
    ${foto ? `<img class="f-foto" src="img/${foto[0]}" alt="${esc(foto[1])}" style="object-position:${foto[2]}">` : ''}
    <p class="micro oro">${esc(v.sezione)}</p>
    <h2 class="f-titolo">${esc(n)}${x.q ? ` <small>${esc(x.q)}</small>` : ''}</h2>
    ${d ? `<p class="f-desc">${esc(d)}</p>` : ''}
    <p class="f-prezzo">${esc(prezzoDa(v))}</p>
    ${x.t ? `<div class="gruppo"><span class="etichetta">Formato</span>${radio('formato', x.t.map(([fm, pr], i) => [i, fm, euro(cent(pr)), i === st.formato]))}</div>` : ''}
    ${x.v ? `<div class="gruppo"><span class="etichetta">Scegli</span>${radio('variante', x.v.map((o) => [o, o, '', o === st.variante]))}</div>` : ''}
    ${conImpasti(v) ? `<div class="gruppo"><span class="etichetta">Impasto</span>${radio('impasto', [['', 'Normale', 'incluso', st.impasto == null], ...IMPASTI.map(([im, pr], i) => [i, im, pr, i === st.impasto])])}${IMPASTI.filter((i) => i[2]).map(([im, , ds]) => `<p class="scelta-nota"><b>${esc(im)}</b> · ${esc(ds)}</p>`).join('')}</div>` : ''}
    ${ingr.length > 1 ? `<div class="gruppo"><span class="etichetta">Togli ingredienti</span><div class="togli">${ingr.map((i) => `<button type="button" class="chip" data-togli="${esc(i)}" aria-pressed="${st.senza.includes(i)}">${esc(i)}</button>`).join('')}</div><p class="scelta-nota">Gratis. Tocca per toglierlo.</p></div>` : ''}
    <div class="gruppo"><label class="etichetta" for="nota-p">Nota per la cucina · facoltativa</label><input class="campo" id="nota-p" maxlength="120" placeholder="Es. ben cotta" value="${esc(st.nota)}"></div>
    <div class="aggiungi-barra">
      <div class="passo" aria-label="Quantità"><button type="button" data-q="-1" aria-label="Diminuisci">${SVG.meno}</button><output data-qv>${st.q}</output><button type="button" data-q="1" aria-label="Aumenta">${SVG.piu}</button></div>
      <button type="button" class="btn oro" data-aggiungi></button>
    </div>`, n);
  const fe = f.foglio;
  const aggiorna = () => {
    const unit = prezzoUnitario({ id, formato: st.formato, impasto: st.impasto });
    $('[data-qv]', fe).textContent = st.q;
    $('[data-q="-1"]', fe).disabled = st.q <= 1;
    $('[data-aggiungi]', fe).innerHTML = `${rigaEsistente ? 'Aggiorna' : 'Aggiungi'} <span class="btn-prezzo">${euro(unit * st.q)}</span>`;
  };
  fe.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'formato') st.formato = Number(t.value);
    if (t.name === 'variante') st.variante = t.value;
    if (t.name === 'impasto') st.impasto = t.value === '' ? null : Number(t.value);
    aggiorna();
  });
  fe.addEventListener('click', (e) => {
    const c = e.target.closest('[data-togli]');
    if (c) {
      tocco(); const i = c.dataset.togli;
      st.senza = st.senza.includes(i) ? st.senza.filter((x) => x !== i) : [...st.senza, i];
      c.setAttribute('aria-pressed', st.senza.includes(i));
      return;
    }
    const q = e.target.closest('[data-q]');
    if (q) { tocco(); st.q = Math.max(1, Math.min(99, st.q + Number(q.dataset.q))); aggiorna(); return; }
    if (e.target.closest('[data-aggiungi]')) {
      tocco();
      st.nota = $('#nota-p', fe).value.trim();
      const ordinati = ingr.filter((i) => st.senza.includes(i));
      metti({ id, nome: n, q: st.q, formato: st.formato, variante: st.variante, impasto: st.impasto, senza: ordinati, nota: st.nota }, rigaEsistente && rigaEsistente.k);
      f.chiudi();
      if (!rigaEsistente) avviso(`${st.q > 1 ? `${st.q} × ` : ''}${n} nel carrello`);
    }
  });
  aggiorna();
}

/* ---------- l'ordine: carrello, dati, invio ---------- */
const MODI = { ritiro: 'Ritiro al locale', consegna: 'Consegna a domicilio' };
const ordine = { modo: ORDINI.ritiro ? 'ritiro' : 'consegna', giorno: null, ora: null, nome: '', via: '', comune: '', citofono: '', note: '', pagamento: null };
try { Object.assign(ordine, JSON.parse(localStorage.getItem('sdo-dati-ordine') || '{}'), { giorno: null, ora: null }); } catch (e) {}
const salvaDati = () => { try { const { nome, via, comune, citofono, modo } = ordine; localStorage.setItem('sdo-dati-ordine', JSON.stringify({ nome, via, comune, citofono, modo })); } catch (e) {} };

function orariPer(g) {
  const ora = new Date(), oggi = +g === +oggi0();
  return ORDINI.orari.filter((o) => {
    if (!oggi) return true;
    const [h, m] = o.split(':').map(Number);
    return h * 60 + m >= ora.getHours() * 60 + ora.getMinutes() + 20;
  });
}
function giorniPer(modo, n = 10) {
  const out = [], d = oggi0();
  for (let i = 0; out.length < n && i < 40; i++) {
    const g = new Date(d); g.setDate(d.getDate() + i);
    if (!INFO.giorniAperti.includes(g.getDay())) continue;
    if (modo === 'consegna' && !ORDINI.consegna.includes(g.getDay())) continue;
    if (!orariPer(g).length) continue;
    out.push(g);
  }
  return out;
}
const giorniConsegna = () => ORDINI.consegna.map((g) => GIORNI[g]).join(', ').replace(/, ([^,]*)$/, ' e $1');

function messaggio() {
  const righe = [`*Ordine Spicchio d'Oro*`, `${MODI[ordine.modo]} · ${esteso(ordine.giorno)}, ore ${ordine.ora}`, `Nome: ${ordine.nome}`];
  if (ordine.modo === 'consegna') {
    righe.push(`Indirizzo: ${ordine.via}, ${ordine.comune}${ordine.citofono ? ` (${ordine.citofono})` : ''}`);
  }
  righe.push('');
  CARRELLO.forEach((r) => {
    righe.push(`${r.q} × ${r.nome} — ${euro(prezzoUnitario(r) * r.q)}`);
    dettagli(r).forEach((d) => righe.push(`   · ${d}`));
  });
  righe.push('', `*Totale prodotti: ${euro(totale())}*`);
  if (ordine.modo === 'consegna') righe.push(ORDINI.costoConsegna != null ? `Consegna: ${euro(cent(ORDINI.costoConsegna))}` : 'Costo di consegna: da confermare');
  if (ordine.pagamento) righe.push(`Pagamento: ${ordine.pagamento}`);
  if (ordine.note) righe.push(`Note: ${ordine.note}`);
  righe.push('', 'Attendo la vostra conferma. Grazie!');
  return righe.join('\n');
}

function apriCarrello(vista = 'carrello') {
  let f = null;
  const disegna = () => {
    const fe = f.foglio, dentro = $('.foglio-dentro', fe);
    if (vista === 'carrello') dentro.innerHTML = vistaCarrello();
    else if (vista === 'dati') dentro.innerHTML = vistaDati();
    else dentro.innerHTML = vistaInviato();
    fe.scrollTop = 0;
    if (vista === 'dati') aggiornaDati();
  };
  f = foglio('', 'Il tuo ordine');
  const fe = f.foglio;
  const ridisegnaSeCarrello = () => { if (vista === 'carrello' && document.body.contains(fe)) disegna(); };
  ascoltatori.push(ridisegnaSeCarrello);
  const origChiudi = f.chiudi;
  f.chiudi = () => { const i = ascoltatori.indexOf(ridisegnaSeCarrello); if (i >= 0) ascoltatori.splice(i, 1); origChiudi(); };

  function vistaCarrello() {
    if (!CARRELLO.length) {
      return `<h2 class="f-titolo">Il tuo ordine</h2>
        <p class="f-desc">Il carrello è vuoto. Scegli dal menù: tocca un piatto per aggiungerlo.</p>
        <button type="button" class="btn oro largo spazio-su" data-vai="menu">Vai al menù</button>`;
    }
    return `<h2 class="f-titolo">Il tuo ordine</h2>
      <p class="f-desc">${pezzi()} ${pezzi() === 1 ? 'prodotto' : 'prodotti'} · ritiro al locale${ORDINI.consegna.length ? ` o consegna (${giorniConsegna()})` : ''}.</p>
      <ul class="righe-carrello">${CARRELLO.map((r) => `<li>
        <div class="rc-testa"><span class="rc-nome">${esc(r.nome)}</span><span class="rc-prezzo">${euro(prezzoUnitario(r) * r.q)}</span></div>
        ${dettagli(r).length ? `<p class="rc-dett">${dettagli(r).map(esc).join(' · ')}</p>` : ''}
        <div class="rc-azioni">
          <div class="passo piccolo" aria-label="Quantità di ${esc(r.nome)}"><button type="button" data-meno="${r.k}" aria-label="${r.q === 1 ? 'Rimuovi' : 'Diminuisci'}">${r.q === 1 ? SVG.cestino : SVG.meno}</button><output>${r.q}</output><button type="button" data-piu="${r.k}" aria-label="Aumenta">${SVG.piu}</button></div>
          <button type="button" class="link-btn" data-modifica="${r.k}">Modifica</button>
        </div></li>`).join('')}</ul>
      <div class="totale"><span>Totale prodotti</span><b>${euro(totale())}</b></div>
      <button type="button" class="btn oro largo" data-avanti>Continua</button>
      <button type="button" class="link-btn centro" data-svuota>Svuota il carrello</button>`;
  }

  function vistaDati() {
    const giorni = giorniPer(ordine.modo);
    if (!ordine.giorno || !giorni.some((g) => +g === +ordine.giorno)) ordine.giorno = giorni[0] || null;
    const orari = ordine.giorno ? orariPer(ordine.giorno) : [];
    if (!orari.includes(ordine.ora)) ordine.ora = orari[0] || null;
    const oggi = oggi0(), domani = new Date(oggi); domani.setDate(oggi.getDate() + 1);
    const modi = [ORDINI.ritiro && 'ritiro', ORDINI.consegna.length && 'consegna'].filter(Boolean);
    return `<button type="button" class="link-btn indietro" data-vista="carrello">${SVG.chev} Carrello</button>
      <h2 class="f-titolo">Ritiro o consegna</h2>
      ${modi.length > 1 ? `<div class="seg seg-foglio" role="radiogroup">${modi.map((m) => `<button type="button" role="radio" data-modo="${m}" aria-checked="${ordine.modo === m}">${m === 'ritiro' ? 'Ritiro' : 'Consegna'}</button>`).join('')}</div>` : ''}
      <p class="scelta-nota">${ordine.modo === 'consegna' ? `Consegna a domicilio ${giorniConsegna()}. ${ORDINI.zona ? esc(ORDINI.zona) + '. ' : ''}${ORDINI.costoConsegna != null ? `Costo ${euro(cent(ORDINI.costoConsegna))}.` : 'Zona e costo li conferma il locale.'}` : `Passi tu in ${esc(INFO.indirizzo)}, ${esc(INFO.citta)}.`}</p>
      <div class="gruppo"><span class="etichetta">Giorno</span><div class="fila scorre" data-f="giorno">${giorni.map((g) => `<button type="button" class="opt giorno" data-v="${+g}" aria-pressed="${+g === +ordine.giorno}"><span>${+g === +oggi ? 'Oggi' : +g === +domani ? 'Domani' : GIORNI_BREVI[g.getDay()]}</span><b>${g.getDate()} ${MESI_BREVI[g.getMonth()]}</b></button>`).join('')}</div></div>
      <div class="gruppo"><span class="etichetta">${ordine.modo === 'consegna' ? 'Ora di consegna' : 'Ora di ritiro'}</span><div class="fila griglia3" data-f="ora">${orari.map((o) => `<button type="button" class="opt" data-v="${o}" aria-pressed="${o === ordine.ora}">${o}</button>`).join('')}</div></div>
      <div class="gruppo"><label class="etichetta" for="o-nome">Nome</label><input class="campo" id="o-nome" data-campo="nome" autocomplete="name" maxlength="60" placeholder="A nome di…" value="${esc(ordine.nome)}"></div>
      ${ordine.modo === 'consegna' ? `
      <div class="gruppo"><label class="etichetta" for="o-via">Indirizzo</label><input class="campo" id="o-via" data-campo="via" autocomplete="street-address" maxlength="90" placeholder="Via e numero civico" value="${esc(ordine.via)}">
        <input class="campo spazio-su-s" id="o-comune" data-campo="comune" autocomplete="address-level2" maxlength="50" placeholder="Comune" aria-label="Comune" value="${esc(ordine.comune)}">
        <input class="campo spazio-su-s" id="o-cit" data-campo="citofono" maxlength="60" placeholder="Citofono, scala, piano · facoltativo" aria-label="Citofono, scala, piano" value="${esc(ordine.citofono)}"></div>` : ''}
      <div class="gruppo"><label class="etichetta" for="o-note">Note per l'ordine · facoltative</label><input class="campo" id="o-note" data-campo="note" maxlength="140" placeholder="Allergie, richieste…" value="${esc(ordine.note)}"></div>
      <div class="gruppo"><span class="etichetta">Pagamento</span>${ORDINI.pagamenti.length
        ? `<div class="scelte" role="radiogroup">${ORDINI.pagamenti.map((p) => `<label class="scelta"><input type="radio" name="pagamento" value="${esc(p)}"${ordine.pagamento === p ? ' checked' : ''}><span class="scelta-testo">${esc(p)}</span></label>`).join('')}</div>`
        : '<p class="scelta-nota senza-margine">Il pagamento si concorda con il locale quando conferma l’ordine. Nessun pagamento online.</p>'}</div>
      <div class="riepilogo-ordine">
        ${CARRELLO.map((r) => `<div class="ro-riga"><span>${r.q} × ${esc(r.nome)}</span><span>${euro(prezzoUnitario(r) * r.q)}</span></div>`).join('')}
        ${ordine.modo === 'consegna' ? `<div class="ro-riga sec"><span>Consegna</span><span>${ORDINI.costoConsegna != null ? euro(cent(ORDINI.costoConsegna)) : 'da confermare'}</span></div>` : ''}
        <div class="ro-riga tot"><span>Totale prodotti</span><span>${euro(totale())}</span></div>
      </div>
      <p class="mancano" data-mancano aria-live="polite"></p>
      <a class="btn oro largo" data-invia target="_blank" rel="noopener">${SVG.wa} Invia l’ordine su WhatsApp</a>
      <p class="f-nota">Si apre WhatsApp con l’ordine già scritto: lo invii tu. Il locale risponde per confermare.</p>`;
  }

  function mancanti() {
    const m = [];
    if (!CARRELLO.length) m.push('almeno un prodotto');
    if (!ordine.giorno || !ordine.ora) m.push('giorno e ora');
    if (!ordine.nome.trim()) m.push('il nome');
    if (ordine.modo === 'consegna' && !ordine.via.trim()) m.push('l’indirizzo');
    if (ordine.modo === 'consegna' && !ordine.comune.trim()) m.push('il comune');
    if (ORDINI.pagamenti.length && !ordine.pagamento) m.push('il pagamento');
    if (ordine.modo === 'consegna' && ORDINI.minimoConsegna != null && totale() < cent(ORDINI.minimoConsegna)) m.push(`un ordine minimo di ${euro(cent(ORDINI.minimoConsegna))}`);
    return m;
  }
  function aggiornaDati() {
    const m = mancanti(), a = $('[data-invia]', fe);
    $('[data-mancano]', fe).textContent = m.length ? `Manca ${m.join(', ')}.` : '';
    a.setAttribute('aria-disabled', m.length ? 'true' : 'false');
    if (m.length) a.removeAttribute('href');
    else a.href = `https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(messaggio())}`;
  }

  function vistaInviato() {
    return `<h2 class="f-titolo">Completa l’invio su WhatsApp</h2>
      <p class="f-desc">Abbiamo aperto WhatsApp con l’ordine già scritto. <b>L’ordine arriva al locale solo quando premi Invia</b>; poi ti rispondono per confermare.</p>
      <a class="btn vetro largo spazio-su" data-riapri target="_blank" rel="noopener" href="https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(messaggio())}">${SVG.wa} Riapri WhatsApp</a>
      <button type="button" class="btn oro largo spazio-su-s" data-fatto>Ho inviato l’ordine</button>
      <button type="button" class="link-btn centro" data-vista="carrello">Torna al carrello</button>
      <p class="f-nota">«Ho inviato l’ordine» svuota il carrello su questo telefono.</p>`;
  }

  fe.addEventListener('input', (e) => {
    const c = e.target.dataset.campo; if (!c) return;
    ordine[c] = e.target.value; salvaDati(); aggiornaDati();
  });
  fe.addEventListener('change', (e) => { if (e.target.name === 'pagamento') { ordine.pagamento = e.target.value; aggiornaDati(); } });
  fe.addEventListener('click', (e) => {
    const t = e.target.closest('button, a'); if (!t) return;
    const ds = t.dataset;
    if (ds.meno) { tocco(); quantita(ds.meno, -1); }
    else if (ds.piu) { tocco(); quantita(ds.piu, 1); }
    else if (ds.modifica) { tocco(); const r = CARRELLO.find((x) => x.k === ds.modifica); if (r) apriProdotto(r.id, r); }
    else if ('svuota' in ds) { CARRELLO = []; cambiato(); }
    else if ('avanti' in ds) { tocco(); vista = 'dati'; disegna(); }
    else if (ds.vista) { tocco(); vista = ds.vista; disegna(); }
    else if (ds.vai === 'menu') { f.chiudi(); setTimeout(() => vaiAlMenu(), 320); }
    else if (ds.modo) { tocco(); ordine.modo = ds.modo; salvaDati(); disegna(); }
    else if (t.classList.contains('opt')) {
      tocco(); const campo = t.parentElement.dataset.f;
      if (campo === 'giorno') { ordine.giorno = new Date(Number(ds.v)); disegna(); }
      else { ordine.ora = ds.v; $$('.opt', t.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === t)); aggiornaDati(); }
    } else if ('invia' in ds) {
      const m = mancanti();
      if (m.length) { e.preventDefault(); const p = $('[data-mancano]', fe); p.classList.remove('scuoti'); void p.offsetWidth; p.classList.add('scuoti'); return; }
      tocco(); salvaDati();
      setTimeout(() => { vista = 'inviato'; disegna(); }, 400);
    } else if ('fatto' in ds) {
      CARRELLO = []; cambiato(); f.chiudi(); setTimeout(() => avviso('Carrello svuotato. Buon appetito!'), 350);
    }
  });
  disegna();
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
const WA_PRENOTA = (typeof PRENOTAZIONI !== 'undefined' && String(PRENOTAZIONI.whatsapp || '').replace(/\D/g, '')) || INFO.whatsapp;
const INDIETRO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
// orari ancora prenotabili per quel giorno (oggi: solo quelli non ancora passati)
function orariTavolo(giorno) {
  if (+giorno !== +oggi0()) return INFO.orariPrenota;
  const ora = new Date(), adesso = ora.getHours() * 60 + ora.getMinutes();
  return INFO.orariPrenota.filter((o) => { const [h, m] = o.split(':').map(Number); return h * 60 + m > adesso; });
}
function apriPrenota({ serata = null } = {}) {
  const giorni = prossimiGiorni(12).filter((g) => orariTavolo(g).length);
  if (serata && !giorni.some((g) => +g === +serata.giorno)) { giorni.push(serata.giorno); giorni.sort((a, b) => a - b); }
  const st = { persone: null, giorno: serata ? serata.giorno : null, ora: null, nome: '', nota: '', serata };
  const oggi = oggi0(), domani = new Date(oggi); domani.setDate(oggi.getDate() + 1);
  const PASSI = 4; // giorno, ora, persone, nome — poi il riepilogo
  let passo = 0;
  const f = foglio(`<div class="pr-testa">
      <button type="button" class="pr-indietro" data-indietro aria-label="Passo precedente" hidden>${INDIETRO}</button>
      <ol class="pr-punti" aria-hidden="true">${'<li></li>'.repeat(PASSI)}</ol>
    </div>
    <div data-corpo></div>`, 'Prenota un tavolo');
  const corpo = $('[data-corpo]', f.foglio), indietro = $('[data-indietro]', f.foglio);
  const persTesto = () => st.persone === '1' ? '1 persona' : st.persone === '9+' ? 'più di 8 persone' : `${st.persone} persone`;
  const giornoBreve = (g) => +g === +oggi ? 'Oggi' : +g === +domani ? 'Domani' : GIORNI_BREVI[g.getDay()];
  const testa = (n, titolo) => `<p class="micro oro">Prenota un tavolo · ${n} di ${PASSI}</p><h2 class="f-titolo" tabindex="-1">${titolo}</h2>`;
  const bottone = (campo, v, dentro, scelto) => `<button type="button" class="opt" data-campo="${campo}" data-v="${v}" aria-pressed="${scelto}">${dentro}</button>`;

  const viste = [
    () => `${testa(1, 'Che giorno?')}
      <div class="pr-griglia" role="group" aria-label="Giorno">${giorni.map((g) => {
        const sr = st.serata && +st.serata.giorno === +g;
        return `<button type="button" class="opt giorno" data-campo="giorno" data-v="${+g}" aria-pressed="${!!st.giorno && +g === +st.giorno}"><span>${giornoBreve(g)}</span><b>${g.getDate()} ${MESI_BREVI[g.getMonth()]}</b>${sr ? '<small>Serata</small>' : ''}</button>`;
      }).join('')}</div>
      <p class="f-nota">Siamo aperti ${INFO.giorniAperti.length === 5 ? 'dal mercoledì alla domenica' : 'nei giorni indicati'}, dalle ${INFO.apre} alle ${INFO.chiude}.</p>`,
    () => `${testa(2, 'A che ora?')}
      <p class="f-desc" style="margin:-12px 0 20px">${esc(esteso(st.giorno))}</p>
      <div class="pr-griglia" role="group" aria-label="Ora">${orariTavolo(st.giorno).map((o) => bottone('ora', o, o, o === st.ora)).join('')}</div>`,
    () => `${testa(3, 'Quanti siete?')}
      <div class="pr-griglia" role="group" aria-label="Persone">${INFO.persone.map((p) => bottone('persone', p, p, p === st.persone)).join('')}</div>
      <p class="f-nota">Per gruppi più numerosi o feste, scrivici pure: ci organizziamo.</p>`,
    () => `${testa(4, 'A nome di chi?')}
      <div class="pr-campi">
        <div><label class="etichetta" for="pr-nome">Nome</label><input class="campo" id="pr-nome" value="${esc(st.nome)}" placeholder="Nome e cognome" autocomplete="name" maxlength="60" enterkeyhint="next"></div>
        <div><label class="etichetta" for="pr-nota">Note · facoltativo</label><textarea class="campo" id="pr-nota" maxlength="200" placeholder="Seggiolone, intolleranze, un compleanno…">${esc(st.nota)}</textarea></div>
      </div>
      <button type="button" class="btn oro largo pr-avanti" data-avanti${st.nome.trim() ? '' : ' disabled'}>Continua</button>`,
    () => `<p class="micro oro">Prenota un tavolo</p><h2 class="f-titolo" tabindex="-1">Tutto giusto?</h2>
      <ul class="pr-righe">
        <li><button type="button" data-vai="0"><span>Giorno</span><b>${esc(esteso(st.giorno))}</b><em>Modifica</em></button></li>
        <li><button type="button" data-vai="1"><span>Ora</span><b>${st.ora}</b><em>Modifica</em></button></li>
        <li><button type="button" data-vai="2"><span>Persone</span><b>${persTesto()}</b><em>Modifica</em></button></li>
        <li><button type="button" data-vai="3"><span>Nome</span><b>${esc(st.nome.trim())}</b><em>Modifica</em></button></li>
        ${st.nota.trim() ? `<li><button type="button" data-vai="3"><span>Note</span><b>${esc(st.nota.trim())}</b><em>Modifica</em></button></li>` : ''}
        ${st.serata ? `<li><button type="button" data-vai="0"><span>Serata</span><b>${esc(st.serata.titolo)}</b><em>Modifica</em></button></li>` : ''}
      </ul>
      <a class="btn oro largo" data-wa href="${linkWa()}" target="_blank" rel="noopener">${SVG.wa} Invia su WhatsApp</a>
      <p class="f-nota">Si apre WhatsApp con il messaggio già scritto: premi invia. Il tavolo è confermato quando ti rispondiamo. Nessun dato viene salvato sul sito.<br>Preferisci chiamare? <a href="tel:${INFO.tel}">${INFO.telVisibile}</a></p>`,
  ];
  function linkWa() {
    const righe = [`Ciao Spicchio d'Oro! Vorrei prenotare un tavolo.`, '',
      `Persone: ${st.persone === '9+' ? 'più di 8' : st.persone}`,
      `Giorno: ${esteso(st.giorno)}`,
      `Ora: ${st.ora}`,
      `Nome: ${st.nome.trim()}`];
    if (st.serata) righe.push(`Serata: ${st.serata.titolo}`);
    if (st.nota.trim()) righe.push(`Note: ${st.nota.trim()}`);
    righe.push('', 'Grazie!');
    return `https://wa.me/${WA_PRENOTA}?text=${encodeURIComponent(righe.join('\n'))}`;
  }
  function mostra(n) {
    passo = n;
    corpo.className = ''; void corpo.offsetWidth; corpo.className = 'pr-corpo';
    corpo.innerHTML = viste[n]();
    indietro.hidden = n === 0;
    $$('.pr-punti li', f.foglio).forEach((li, i) => li.classList.toggle('fatto', i <= Math.min(n, PASSI - 1)));
    f.foglio.scrollTop = 0;
    if (n === 3) {
      const nome = $('#pr-nome', corpo), nota = $('#pr-nota', corpo), av = $('[data-avanti]', corpo);
      nome.addEventListener('input', () => { st.nome = nome.value; av.disabled = !st.nome.trim(); });
      nota.addEventListener('input', () => { st.nota = nota.value; });
      nome.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); nota.focus(); } });
      if (!st.nome) setTimeout(() => nome.focus({ preventScroll: true }), riduci() ? 0 : 350);
    } else {
      const t = $('.f-titolo', corpo); t && t.focus({ preventScroll: true });
    }
  }
  f.foglio.addEventListener('click', (e) => {
    const o = e.target.closest('[data-campo]');
    if (o) {
      tocco();
      const campo = o.dataset.campo;
      if (campo === 'giorno') {
        st.giorno = new Date(Number(o.dataset.v));
        if (st.serata && +st.serata.giorno !== +st.giorno) st.serata = null;
        if (st.ora && !orariTavolo(st.giorno).includes(st.ora)) st.ora = null;
      } else st[campo] = o.dataset.v;
      $$('[data-campo]', o.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === o));
      // un attimo per vedere la scelta, poi avanti (dritti al riepilogo se è tutto compilato)
      const pronto = st.persone && st.giorno && st.ora && st.nome.trim();
      setTimeout(() => mostra(pronto ? 4 : passo + 1), riduci() ? 0 : 220);
      return;
    }
    if (e.target.closest('[data-avanti]')) { tocco(); mostra(4); return; }
    const v = e.target.closest('[data-vai]');
    if (v) { tocco(); mostra(Number(v.dataset.vai)); return; }
    if (e.target.closest('[data-indietro]')) { tocco(); mostra(Math.max(0, passo - 1)); }
  });
  mostra(0);
}


/* ==========================================================================
   STILE NUOVO — giostra in apertura, vetrina che gira, testo che si scrive
   ========================================================================== */
const VOCI_TONDI = (typeof TONDI !== 'undefined' ? TONDI : []).map((t) => ({ ...t, v: PIATTI.get(t.nome) })).filter((t) => t.v);
const pillola = (v) => `<button type="button" class="pillola" data-prodotto="${v.id}" aria-label="Aggiungi ${esc(v.p[0])}: apri la scheda">Aggiungi<i aria-hidden="true">${SVG.piu}</i></button>`;

function montaGiostra() {
  const el = $('[data-giostra]'); if (!el || !VOCI_TONDI.length) return;
  const sez = $('[data-giro-sez]'), info = $('[data-hero-info]'), punti = $('[data-punti]');
  el.innerHTML = VOCI_TONDI.map((t, i) => {
    const n = t.v.p[0];
    return `<div class="giro" data-i="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} di ${VOCI_TONDI.length}: ${esc(n)}">
      <svg viewBox="0 0 400 408" aria-hidden="true"><defs><path id="arco${i}" d="M 42 228 A 158 158 0 0 1 358 228"/></defs>
        <g class="nome-arco"><text text-anchor="middle"><textPath href="#arco${i}" startOffset="50%">${esc(n.toUpperCase())}</textPath></text></g></svg>
      <div class="disco"><img src="img/${t.img}" alt="La ${esc(n)} vista dall’alto" width="1400" height="1400"${i ? ' loading="lazy"' : ''} decoding="async" draggable="false">
        <button type="button" data-prodotto="${t.v.id}" aria-label="${esc(n)}: apri la scheda"></button></div></div>`;
  }).join('');
  punti.innerHTML = VOCI_TONDI.map((t, i) => `<button type="button" role="tab" data-punto="${i}" aria-label="${esc(t.v.p[0])}"></button>`).join('');
  const giri = $$('.giro', el), bottoni = $$('[data-punto]', punti), conta = $('[data-giro-conta]');
  let ora = -1, timer = null, visibile = true;
  // cambio pizza: quella vecchia rotola fuori da un lato, la nuova entra rotolando dall'altro; non si incrociano mai
  function vai(i, dir) {
    i = (i + VOCI_TONDI.length) % VOCI_TONDI.length; if (i === ora) return;
    if (!dir) dir = i > ora ? 1 : -1;
    const vecchia = giri[ora], nuova = giri[i]; ora = i;
    const t = VOCI_TONDI[i], [n, d, p] = t.v.p;
    if (vecchia) { vecchia.style.setProperty('--da', `${-dir * 115}vw`); vecchia.style.setProperty('--rot', `${-dir * 240}deg`); }
    nuova.classList.add('fermo');
    nuova.style.setProperty('--da', `${dir * 115}vw`); nuova.style.setProperty('--rot', `${dir * 240}deg`);
    void nuova.offsetWidth; nuova.classList.remove('fermo');
    giri.forEach((g, k) => { g.classList.toggle('attivo', k === i); g.setAttribute('aria-hidden', k !== i); g.inert = k !== i; });
    if (vecchia && info.animate && !riduci()) info.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: 300, easing: 'ease-out', fill: 'backwards' });
    bottoni.forEach((b, k) => b.setAttribute('aria-selected', k === i));
    if (conta) conta.textContent = `${i + 1} / ${VOCI_TONDI.length}`;
    info.innerHTML = `<p>${esc(d)}</p><div class="riga-prezzo"><b>€${esc(p)}</b>${pillola(t.v)}</div>`;
  }
  const ferma = () => { clearInterval(timer); timer = null; };
  const parti = () => { ferma(); if (!riduci() && visibile && !document.hidden) timer = setInterval(() => vai(ora + 1, 1), 5200); };
  punti.addEventListener('click', (e) => { const b = e.target.closest('[data-punto]'); if (!b) return; tocco(); vai(Number(b.dataset.punto)); parti(); });
  // frecce ai lati: si vede subito che ci sono altre pizze
  const chev = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  el.insertAdjacentHTML('beforeend', `<button type="button" class="giro-freccia sx" data-giro="-1" aria-label="Pizza precedente">${chev('M15 5l-7 7 7 7')}</button>
    <button type="button" class="giro-freccia dx" data-giro="1" aria-label="Pizza successiva">${chev('M9 5l7 7-7 7')}</button>`);
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-giro]'); if (!b) return; tocco(); vai(ora + Number(b.dataset.giro), Number(b.dataset.giro)); parti(); });
  // scorri col dito per cambiare pizza
  let x0 = null, y0 = 0;
  el.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { vai(ora + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); parti(); }
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visibile = e.isIntersecting; visibile ? parti() : ferma(); }).observe(el);
  document.addEventListener('visibilitychange', () => (document.hidden ? ferma() : parti()));
  vai(0); parti();
}

function montaVetrina() {
  const el = $('[data-vetrina]'); if (!el) return;
  const tot = String(VOCI_TONDI.length).padStart(2, '0');
  el.innerHTML = VOCI_TONDI.map((t, i) => {
    const [n, d, p] = t.v.p, num = String(i + 1).padStart(2, '0');
    // il nome scritto tutto attorno al tondo, due volte, con la sezione in mezzo
    const giro = `<tspan>${esc(n)}</tspan><tspan class="tenue"> · ${esc(t.v.sezione)} · </tspan>`;
    return `<li><div class="disco-v">
        <svg class="anello" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="anello${i}" d="M 50 50 m -46.5 0 a 46.5 46.5 0 1 1 93 0 a 46.5 46.5 0 1 1 -93 0"/></defs>
          <text><textPath href="#anello${i}" textLength="290" lengthAdjust="spacing">${giro}${giro}</textPath></text></svg>
        <img src="img/${t.img}" alt="La ${esc(n)} vista dall’alto" width="1400" height="1400" loading="lazy" decoding="async"></div>
      <div class="v-testo"><span class="v-num" aria-hidden="true">${num}/${tot}</span>
        <div class="v-corpo"><span class="v-sez">${esc(t.v.sezione)}</span><h3>${esc(n)}</h3><p class="p-desc">${esc(d)}</p>
        <div class="riga-prezzo"><b>€${esc(p)}</b>${pillola(t.v)}</div></div></div></li>`;
  }).join('');
  if (riduci()) return;
  // mentre si scorre la pizza gira in un verso e la scritta attorno nell'altro
  const dischi = $$('.disco-v', el); let inCorso = false;
  const gira = () => {
    inCorso = false; const h = innerHeight;
    dischi.forEach((dv, i) => {
      const r = dv.getBoundingClientRect(); if (r.bottom < -50 || r.top > h + 50) return;
      const k = (r.top + r.height / 2 - h / 2) / h, v = i % 2 ? -1 : 1;
      dv.style.setProperty('--giro', `${k * 140 * v}deg`);
      dv.style.setProperty('--anello', `${k * -60 * v}deg`);
    });
  };
  addEventListener('scroll', () => { if (!inCorso) { inCorso = true; requestAnimationFrame(gira); } }, { passive: true });
  gira();
}

function montaScrivi() {
  const el = $('[data-scrivi]'); if (!el || riduci() || !('IntersectionObserver' in window)) return;
  const testo = el.textContent.trim();
  el.style.minHeight = `${el.offsetHeight}px`;
  el.innerHTML = `<span class="sr">${esc(testo)}</span><span aria-hidden="true" data-out></span><span class="cursore" aria-hidden="true"></span>`;
  const out = $('[data-out]', el);
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; io.disconnect();
    let i = 0; const t = setInterval(() => { out.textContent = testo.slice(0, ++i); if (i >= testo.length) clearInterval(t); }, 34);
  }, { threshold: .5 });
  io.observe(el);
}


/* ---------- avvio ---------- */
const s = stato();
$$('[data-stato]').forEach((el) => { el.textContent = s.testo; el.classList.toggle('aperto', s.aperto); });
$('[data-anno]').textContent = new Date().getFullYear();
$('[data-coperto]').textContent = INFO.coperto;
const servizio = $('[data-servizio]');
if (servizio) servizio.textContent = ORDINI.attivo ? `Ordini online: ritiro tutte le sere${ORDINI.consegna.length ? `, consegna ${giorniConsegna()}` : ''}` : '';
$$('[data-icona-wa]').forEach((a) => a.insertAdjacentHTML('afterbegin', SVG.wa));
$$('[data-icona-borsa]').forEach((a) => a.insertAdjacentHTML('afterbegin', SVG.borsa));
// «Ordina la tua pizza» in apertura: si entra sempre; la consegna si sceglie solo nei giorni del domicilio
const ctaOrdina = $('[data-ordina-hero]');
if (ctaOrdina && !ORDINI.attivo) {
  const spento = document.createElement('button');
  spento.type = 'button'; spento.className = 'btn spento'; spento.disabled = true;
  spento.innerHTML = ctaOrdina.innerHTML;
  $('.cta-testo', spento).insertAdjacentHTML('beforeend', '<small>Ordini online non attivi</small>');
  ctaOrdina.replaceWith(spento);
} else if (ctaOrdina && ORDINI.consegna.length && !ORDINI.consegna.includes(new Date().getDay())) {
  $('.cta-testo', ctaOrdina).insertAdjacentHTML('beforeend', `<small>A domicilio ${giorniConsegna()}</small>`);
}
montaGiostra(); montaVetrina(); montaScrivi(); montaPizze(); montaCucina(); montaLocale(); montaSerate(); montaDove();
const vaiMenu = montaMenu();

/* carrello sempre raggiungibile: icona in alto, barra in basso */
const barra = $('.barra'), testata = $('.testata');
let dopoHero = !document.documentElement.classList.contains('in-ingresso');
function aggiornaCarrelloUI() {
  const n = pezzi();
  $$('[data-conta]').forEach((el) => { el.textContent = n; el.hidden = !n; });
  $$('[data-apri-carrello]').forEach((b) => b.setAttribute('aria-label', n ? `Carrello: ${n} ${n === 1 ? 'prodotto' : 'prodotti'}, ${euro(totale())}` : 'Carrello vuoto'));
  const principale = $('[data-barra-principale]');
  if (n) { principale.innerHTML = `<span>Vedi ordine (${n})</span><span class="btn-prezzo">${euro(totale())}</span>`; principale.dataset.azione = 'carrello'; }
  else { principale.textContent = 'Ordina online'; principale.dataset.azione = 'ordina'; }
  barra.classList.toggle('su', dopoHero || n > 0);
  aggiornaQuantitaRighe();
}
ascoltatori.push(aggiornaCarrelloUI);
aggiornaCarrelloUI();

document.addEventListener('click', (e) => {
  const p = e.target.closest('[data-prenota]');
  if (p) { e.preventDefault(); tocco(); apriPrenota(); return; }
  const pr = e.target.closest('[data-prodotto]');
  if (pr) { tocco(); apriProdotto(pr.dataset.prodotto); return; }
  const c = e.target.closest('[data-apri-carrello]');
  if (c) { e.preventDefault(); tocco(); apriCarrello(); return; }
  const b = e.target.closest('[data-barra-principale]');
  if (b) { e.preventDefault(); tocco(); if (b.dataset.azione === 'carrello') apriCarrello(); else vaiAlMenu(); return; }
  const en = e.target.closest('[data-entra]');
  if (en) { e.preventDefault(); tocco(); entra(); return; }
  const g = e.target.closest('[data-vai-giostra]');
  if (g) { e.preventDefault(); tocco(); vaiAllaGiostra(); return; }
  const o = e.target.closest('[data-ordina]');
  if (o) { e.preventDefault(); tocco(); vaiAlMenu(); return; }
  const m = e.target.closest('[data-vai-menu]');
  if (m && m.dataset.vaiMenu) vaiMenu(m.dataset.vaiMenu);
});

// testata: diventa vetro appena si scende; barra in basso: dopo la hero o con il carrello pieno
const suScroll = () => testata.classList.toggle('piena', scrollY > 24);
addEventListener('scroll', suScroll, { passive: true }); suScroll();
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.appare').forEach((el) => io.observe(el));
} else {
  aggiornaCarrelloUI(); $$('.appare').forEach((el) => el.classList.add('visto'));
}

// il carrello si aggiorna anche se cambia in un'altra scheda del browser
addEventListener('storage', (e) => {
  if (e.key !== CHIAVE) return;
  try { CARRELLO = JSON.parse(e.newValue || '[]').filter((r) => PRODOTTI.has(r.id)); } catch (er) { CARRELLO = []; }
  ascoltatori.forEach((f) => f());
});

// link diretti, per Instagram o un QR: #prenota, #ordina, #carrello
const ing = $('[data-hero]');
if (ing && !document.documentElement.classList.contains('in-ingresso')) ing.remove();
else if (ing) addEventListener('load', () => setTimeout(precaricaParata, 400));
if (location.hash === '#prenota') apriPrenota();
if (location.hash === '#carrello') apriCarrello();
if (location.hash === '#ordina') setTimeout(vaiAllaGiostra, 100);
})();

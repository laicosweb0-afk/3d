/* =========================================================================
   BAZAR MARRAKECH — hero della home
   Solo due cose: l'header diventa nero caldo (e mostra il logo piccolo)
   quando la hero col marchio è passata, e «Scorri» sparisce al primo scroll.
   ========================================================================= */
(() => {
  'use strict';
  const hero = document.querySelector('[data-hero]');
  const header = document.querySelector('[data-header]');
  if (!hero || !header) return;
  const io = new IntersectionObserver(([e]) => header.classList.toggle('is-solid', !e.isIntersecting), { rootMargin: '-72px 0px 0px 0px' });
  io.observe(hero);
  const hint = hero.querySelector('.hero-logo__hint');
  const via = () => { if (scrollY > 8) { hint && hint.classList.add('is-hidden'); removeEventListener('scroll', via); } };
  addEventListener('scroll', via, { passive: true });
  // i salotti nuovi si alternano nell'apertura (fermi con «riduci movimento»)
  const slides = [...document.querySelectorAll('.hero-slide')];
  if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let i = 0;
    setInterval(() => { slides[i].classList.remove('is-on'); i = (i + 1) % slides.length; slides[i].classList.add('is-on'); }, 4000);
  }

  // PRIMA SCHERMATA: la grafica resta ferma finché non si sceglie
  const root = document.documentElement;
  const entra = (e) => {
    if (e) e.preventDefault();
    chiudiMappa(true);
    try { sessionStorage.setItem('bm.entrato', '1'); } catch { /* niente */ }
    const eraIntro = root.classList.contains('intro');
    root.classList.remove('intro');
    dispatchEvent(new Event('bm:entra'));
    const dove = document.getElementById('offerte') || document.getElementById('aiuto');
    if (dove) setTimeout(() => {
      const y = dove.getBoundingClientRect().top + scrollY - header.offsetHeight + 1;
      scrollTo({ top: y, behavior: eraIntro && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
    }, 30);
  };
  document.querySelectorAll('[data-entra]').forEach((a) => a.addEventListener('click', entra));
  // iPhone: niente scorrimento sotto la prima schermata (la scheda mappa sì)
  addEventListener('touchmove', (e) => { if (root.classList.contains('intro') && !e.target.closest('.msheet__card, .mobile-nav')) e.preventDefault(); }, { passive: false });

  // «VIENI A TROVARCI»: la scheda in stile Mappe
  const sheet = document.querySelector('[data-mappa]');
  let prima = null;
  function apriMappa(e) {
    if (!sheet) return;
    e.preventDefault();
    const f = sheet.querySelector('[data-mappa-frame]');
    if (f && !f.firstChild) { const i = document.createElement('iframe'); i.src = f.dataset.src; i.title = 'Mappa: Bazar Marrakech, Lugo'; i.loading = 'lazy'; i.referrerPolicy = 'no-referrer-when-downgrade'; f.appendChild(i); }
    // su Android le indicazioni aprono Google Maps
    const ind = sheet.querySelector('[data-indicazioni]');
    if (ind && !/iPhone|iPad|Macintosh/.test(navigator.userAgent)) ind.href = 'https://www.google.com/maps/dir/?api=1&destination=' + ind.href.split('daddr=')[1];
    prima = document.activeElement;
    sheet.hidden = false;
    root.style.overflow = 'hidden';
    requestAnimationFrame(() => { sheet.classList.add('is-open'); sheet.querySelector('[data-mappa-chiudi]').focus({ preventScroll: true }); });
  }
  function chiudiMappa(subito) {
    if (!sheet || sheet.hidden) return;
    sheet.classList.remove('is-open');
    root.style.overflow = '';
    const fine = () => { sheet.hidden = true; if (prima && subito !== true) prima.focus({ preventScroll: true }); };
    subito === true ? fine() : setTimeout(fine, 300);
  }
  document.querySelectorAll('[data-mappa-apri]').forEach((a) => a.addEventListener('click', apriMappa));
  if (sheet) {
    sheet.querySelector('[data-mappa-chiudi]').addEventListener('click', chiudiMappa);
    addEventListener('keydown', (e) => { if (e.key === 'Escape') chiudiMappa(); });
  }
})();

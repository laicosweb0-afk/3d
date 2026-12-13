# Spicchio d'Oro — il sito

Cartella: `public/spicchiodoro-sito/`. Anteprima: https://spicchiodoro-anteprima.vercel.app
(anche su GitHub Pages: `https://laicosweb0-afk.github.io/3d/spicchiodoro-sito/` dopo il merge su `main`).

Sito pensato **solo per il telefono**: su schermi grandi resta una colonna centrata.
Direzione: nero marmo e oro come il logo e la veranda del locale, struttura alla Apple
(una cosa alla volta, foto grandi, testo poco e preciso, vetro, fogli dal basso).

## File

| File | Cosa contiene |
|---|---|
| `index.html` | struttura e grafica (CSS) |
| `dati.js` | **tutto quello che cambia**: orari, contatti, menù, impasti, serate, pizze in evidenza, foto del locale |
| `app.js` | il codice: orario di oggi, menù con ricerca, prenotazione WhatsApp, visore foto |
| `img/hero.jpg` | facciata serale (foto fornita il 12/12/2026), insegna corretta «oucina» → «cucina» con la «c» della stessa scritta |
| `img/marmo.jpg` | sfondo marmo nero con venature oro, generato al computer (non è una foto di stock) |

Font: SF Pro sui dispositivi Apple (font di sistema); altrove Inter, ospitato nel sito
(`fonts/inter-latin.woff2`, licenza OFL in `fonts/OFL-inter.txt`), scaricato solo se serve.

## Sistema visivo

Tutto è governato dai token in cima al CSS di `index.html` (`:root`):
- colori: carbone `--nero` #0A0A0A, antracite `--superficie` #141414 / `--elevata` #1C1C1C,
  testo `--testo` / `--sec` / `--terz`, oro sobrio `--oro` #C9AD72 solo come accento
  (etichette, «Della casa», link); il pulsante principale è chiaro su carbone, non oro;
- spazi: `--gutter` 22px, `--sezione` 104px tra le sezioni; raggi `--r-s/m/l` 10/14/20;
- movimento: `--ease` e `--ease-ios` (fogli e barra), comparse lente e corte (8px, 0,6s).
Le foto sono le originali, senza filtri (la hero è solo ritagliata; l'unico intervento
è la correzione «oucina» → «cucina» sull'insegna).

## Sezioni

1. Hero: foto, orario di oggi calcolato da solo, indirizzo, Menù e Prenota.
2. Le nostre pizze: `PIZZE_FIRMA` in `dati.js` (nomi come nel menù, foto facoltativa).
3. Menù completo: schede Pizze / Cucina / Burger / Dolci / Bar, ricerca per ingrediente, impasti, coperto.
4. La cucina romagnola: `CUCINA_SCELTA`.
5. Il locale: `LOCALE`, tocco per vedere la foto intera.
6. Serate: solo date future da `SERATE`; se non ce ne sono, rimando a Instagram.
7. Dove siamo: indicazioni, Chiama, WhatsApp (distinto dalla chiamata), Instagram, orari con oggi evidenziato.
8. Piede senza segnaposto. Barra in basso Chiama / Prenota, compare dopo la hero.

Link diretto: `#prenota` apre la prenotazione (comodo per Instagram o un QR).

## Da chiedere al titolare

- Foto vere delle pizze in evidenza (ora solo la Spicchio d'oro ha la foto) e del locale con persone/staff.
- La foto della facciata in risoluzione originale (quella ricevuta è 896×1120).
- P.IVA e privacy/cookie policy (finché non ci sono, non compaiono).
- Le prossime serate.
- Dominio definitivo: poi togliere `noindex` e aggiornare `og:image`.

## Fase 2 — «Fatti la tua pizza» (non costruita)

Predisposizione: i dati sono separati dal codice (`dati.js`), il punto della pagina è segnato
in `index.html` (commento `FASE 2`, futura sezione `#componi`). Servirà un listino confermato
(basi, salse, formaggi, ingredienti, extra con prezzi) da aggiungere in `dati.js`; il sito
calcolerà il totale e manderà un ordine WhatsApp strutturato. Nessun pulsante è visibile per ora.

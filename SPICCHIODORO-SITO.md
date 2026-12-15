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

1. Hero: in alto la facciata (upscale 2K della foto originale, `img/originali/`, poco cielo) che sfuma nel nero; sotto «Pizza · Pub · Cucina a Fusignano», «Ordina la tua pizza» (attivo solo nei giorni di consegna a domicilio, `ORDINI.consegna`; gli altri giorni è spento e dice quando torna) e «Prenota un tavolo», indirizzo e orario di oggi.
   Prenotazione a passi: persone → giorno → ora → nome (+ note facoltative) → riepilogo modificabile → messaggio WhatsApp già scritto. Nessun numero di telefono chiesto. Il numero che riceve le prenotazioni è `PRENOTAZIONI.whatsapp` in `dati.js` (vuoto = numero del locale; da inserire quello di Mattia).
2. Le nostre pizze: `PIZZE_FIRMA` in `dati.js` (nomi come nel menù, foto facoltativa). Ogni card apre la scheda prodotto.
3. Menù completo: schede Pizze / Cucina / Burger / Dolci / Bar, ricerca per ingrediente, impasti, coperto. Ogni piatto si tocca e apre la scheda prodotto.
4. La cucina romagnola: `CUCINA_SCELTA`.
5. Il locale: `LOCALE`, tocco per vedere la foto intera.
6. Serate: solo date future da `SERATE`; se non ce ne sono, rimando a Instagram.
7. Dove siamo: indicazioni, Chiama, WhatsApp (distinto dalla chiamata), Instagram, orari con oggi evidenziato.
8. Piede senza segnaposto. Barra in basso Prenota / «Ordina online» (diventa «Vedi ordine (n) €…» quando il carrello ha prodotti); compare dopo la hero o subito se il carrello è pieno.

Link diretti (comodi per Instagram o un QR): `#prenota` apre la prenotazione, `#ordina` porta al menù, `#carrello` apre l'ordine.

## Ordini online

Nessun backend: l'ordine si compone sul sito e si **invia su WhatsApp** al numero del locale
con un messaggio già strutturato. Lo invia il cliente premendo Invia in WhatsApp; il sito lo dice
in chiaro e non mostra conferme finte. Il locale conferma rispondendo.

- **Scheda prodotto** (bottom sheet): foto se esiste, descrizione, formato (`t`), variante (`v`),
  impasto speciale per le pizze (prezzi da `IMPASTI`), rimozione ingredienti gratuita (categorie con
  `rimozioni: true`), nota per la cucina, quantità, «Aggiungi €…» col totale aggiornato.
- **Carrello**: icona in alto con contatore + barra in basso. Quantità +/−, cestino a 1, «Modifica»
  riapre la scheda con le scelte fatte, totale automatico, svuota. Salvato in `localStorage`
  (`sdo-carrello-v1`): resta dopo la ricarica; i prezzi si ricalcolano sempre da `dati.js`.
- **Checkout**: ritiro o consegna, giorno (consegna solo nei giorni di `ORDINI.consegna`), ora
  (`ORDINI.orari`, oggi solo dalle +20 min), nome, indirizzo e comune per la consegna, note,
  riepilogo. Il pulsante resta disattivo e dice cosa manca finché i dati non sono completi.
- **Dopo l'invio**: schermata «Completa l'invio su WhatsApp», con Riapri WhatsApp e
  «Ho inviato l'ordine» (svuota il carrello).

Configurazione in `dati.js` → `ORDINI`: `ritiro`, `consegna` (giorni 0=dom…6=sab, ora 3,4,5),
`costoConsegna`, `minimoConsegna`, `zona`, `pagamenti`, `orari`. Quelli a `null` / vuoti
compaiono come «da confermare» / «si concorda con il locale».

Per ricevere gli ordini in automatico (pannello, stampa in cucina, pagamento online) servirebbe un
backend: un servizio che riceva l'ordine, lo salvi e notifichi il locale, più un provider di
pagamento (es. Stripe/SumUp) con conto del locale. Oggi non c'è e non viene simulato.

## Da chiedere al titolare

- Foto vere delle pizze: dalla galleria (collage di 14 pizze numerate) messe Nocina, Oasi, Regina, Fico d’oro, Vegetariana, Sbriciol’Oro in `img/pizze/` (`FOTO_PIATTI` in dati.js). Da far confermare al titolare i nomi delle altre (n. 3, 6, 7, 8, 9, 10, 14 del collage); San Savino e Focosa ancora senza foto e del locale con persone/staff.
- La foto della facciata in risoluzione originale (quella ricevuta è 896×1120).
- P.IVA e privacy/cookie policy (finché non ci sono, non compaiono).
- Le prossime serate.
- Ordini: zona di consegna, costo e minimo d'ordine; metodi di pagamento accettati (contanti, POS alla consegna…);
  orari reali di ritiro e consegna (ora 19:30–22:00, presi dalle prenotazioni); chiusure per ferie/festivi.
- Foto dei piatti per le schede prodotto.
- Dominio definitivo: poi togliere `noindex` e aggiornare `og:image`.

## Fase 2 — «Fatti la tua pizza» (non costruita)

Predisposizione: i dati sono separati dal codice (`dati.js`), il punto della pagina è segnato
in `index.html` (commento `FASE 2`, futura sezione `#componi`). Servirà un listino confermato
(basi, salse, formaggi, ingredienti, extra con prezzi) da aggiungere in `dati.js`; il sito
calcolerà il totale e manderà un ordine WhatsApp strutturato. Nessun pulsante è visibile per ora.

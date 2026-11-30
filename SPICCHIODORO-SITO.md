# Spicchio d'Oro — il sito

Il sito vetrina del locale, accanto alla card NFC (`public/spicchiodoro/`).

Online, dopo il merge su `main`: **https://laicosweb0-afk.github.io/3d/spicchiodoro-sito/**

Una pagina sola in `public/spicchiodoro-sito/index.html` (HTML, CSS e JS inline,
senza build) con le foto in `img/`: la cartella è autonoma, quindi si può
caricare così com'è sul dominio del locale. Stessa palette della card (nero
caldo, oro, panna), Playfair Display per i titoli e Inter per i testi.

## Sezioni

1. **Hero** — la pizza davanti al forno, «Aperto ora» / «Chiuso · riapriamo…»
   calcolato dall'ora del visitatore, Prenota e Menù, indirizzo, orari, telefono.
2. **Il forno a legna** — i tre impasti (ruota di carro, multicereale, stesa).
3. **Le nostre specialità** — generate da sole dai piatti con il cuore nel menù.
4. **Menù** — schede (Pizze, Cucina, Burger, Dolci, Bar e birre) e ricerca per
   piatto o ingrediente («burrata», «porcini»…).
5. **Il locale** — sala, veranda, fuoco, bancone.
6. **Serate** — dall'array `SERATE`; senza serate future compare
   «Nuove serate in arrivo» con il link a Instagram.
7. **Prenota** — giorno (solo i giorni di apertura), ora, persone, nome: apre
   WhatsApp con il messaggio già scritto. Nessun dato salvato.
8. **Dove siamo** — orari con il giorno di oggi evidenziato, contatti, mappa
   Google caricata solo su richiesta.

Su telefono compare in basso la barra Chiama · Menù · Prenota.

## Se cambia qualcosa

`MENU`, `IMPASTI` e `SERATE` sono in cima allo script, nello stesso formato
della card NFC: **quando si aggiorna la card, va aggiornato anche il sito**
(e viceversa). Telefono, orari e indirizzo sono anche nel JSON-LD in testa e
nel piè di pagina. `MOSTRA_PREZZI = false` nasconde tutti i prezzi.

## Cosa manca prima di andare sul dominio vero

- **P.IVA e ragione sociale** nel piè di pagina (obbligatorie per legge).
- **Privacy e cookie policy.**
- **Foto dei piatti** (burrata, tagliere, spätzle, burger, dolci, cocktail: la
  stessa lista di `SPICCHIODORO.md`): oggi il sito usa solo le foto del locale.
- **Facebook**: manca l'indirizzo della pagina.
- Togliere il `noindex` e aggiornare `og:url` / `og:image` con il dominio.

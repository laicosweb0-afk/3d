# Spicchio d'Oro — Componi la tua pizza

Studio e prototipo di una pagina per **comporre la pizza e ordinarla** (ritiro
o al tavolo), sullo stile dei due reel di riferimento, con il menù vero del
locale e l'oro su nero della card NFC.

- **File**: `public/spicchio-pizza/index.html` (HTML + CSS + JS in un file,
  nessuna libreria; logo e icona presi da `../spicchiodoro/img/`).
- **Online** dopo un push su `main`: `https://laicosweb0-afk.github.io/3d/spicchio-pizza/`

## Cosa abbiamo preso dai riferimenti

| Riferimento | Idea | Nella nostra pagina |
|---|---|---|
| Reel «Carte · Build your pizza» (mobile) | La pizza vista dall'alto, gli ingredienti in fila sotto: tocchi e **cadono sulla pizza** | Sì: ogni ingrediente cade a pezzi, con un rimbalzo; secondo tocco = doppio, terzo = via |
| | Taglie S / M / L in alto a destra | Diventano gli **impasti del menù**: Biga (l'impasto di casa, dal post Instagram «Viva la… Biga!»), Multicereale (+€2), Stesa (+€2,50), Ruota di carro (+€3,50, la pizza si allarga) |
| | «Wood fire, 90 seconds»: la pizza nel forno | La bocca del forno a legna si accende, conto alla rovescia 90″, il cornicione si **leopardà** e il fiordilatte si scioglie |
| | Barra in basso col prezzo che cambia | «Inforna · €8,50», sempre visibile |
| | Pizza che vola nel carrello, «Make another» | Sì; poi si riparte da una Margherita |
| | Riepilogo, ritiro / al tavolo, numero d'ordine | Foglio «Il tuo ordine»: ritiro o tavolo, giorno, orario, persone, nome, note |
| Reel «Build your pizza» (desktop, la scatola) | La pizza finisce nella scatola che si chiude, con un bollino | Alla conferma: scatola nera, coperchio col logo che si chiude, bollino oro col numero |

## Cosa è nostro

- **«In uscita»**: nel menù di Spicchio d'Oro crudo, burrata, rucola, mortadella…
  si mettono *dopo* il forno. Qui è una scheda a parte: mentre la pizza cuoce
  quegli ingredienti spariscono e ricadono sulla pizza appena sfornata.
- **Riconosce le classiche**: se quello che hai composto è una pizza del menù
  (Diavola, Spicchio d'oro ♥, Capricciosa…) il titolo lo dice e il prezzo è
  quello del menù. Altrimenti è «La tua pizza» con l'elenco ingredienti.
- **Scheda «Le classiche»**: si parte da una pizza del menù e la si modifica.
- **Niente cassa né server**: l'ordine parte su WhatsApp col messaggio già
  scritto, come le prenotazioni della card. Esempio:

      Ciao Spicchio d'Oro! Vorrei ordinare da asporto per mercoledì 25 novembre, ritiro alle 19:00:
      • 1× Diavola — €8,50
      • 1× La tua pizza: pomodoro Cirio, fiordilatte, salame piccante; in uscita: rucola, burrata — €13,50
      Totale €22.
      Nome: Marco · ordine n. 998.
      Grazie!

  Il numero d'ordine è solo un riferimento per il cliente: l'ordine vale
  quando il locale risponde, e la pagina lo dice.
- Giorni e orari seguono l'apertura (mer–dom, 19–24); gli orari di oggi
  troppo vicini (meno di 30 minuti) non si possono scegliere.

## Dal profilo Instagram

Logo (lo stesso di `spicchiodoro/img/logo.jpg`) e il suo bagliore bronzo
dietro la testata; l'impasto di casa chiamato **Biga**; nella conferma
Instagram @spicchiodoro, spicchiodoro.it, indicazioni per Via San Savino 50,
orari mer–dom 19–24 e il numero 327 555 4423. Facebook manca: il profilo lo
mostra ma l'indirizzo della pagina non lo conosciamo ancora.

## Da decidere col locale

- **Prezzi delle aggiunte** (array `INGREDIENTI`, campo `prezzo`): sono una
  proposta, `PREZZO_BASE` = €5 (la Marinara) + ingredienti, che torna con
  i prezzi del menù (Margherita €6, Diavola €8,50, Speciale €9,50). I prezzi
  delle classiche e degli impasti vengono dal menù.
- Se fanno l'asporto, quali orari, e quante pizze per fascia reggono.
- Tonno, wurstel e patatine, verdure miste, creme (fichi, porcini, tartufo)
  non sono ancora disegnati: le pizze che li usano non sono fra le classiche.
- Il passo dopo, se piace: ordini che arrivano su un pannello in cucina
  (servirebbe un piccolo backend) invece che su WhatsApp.

## Controllo

Provata su viewport iPhone 13 (Playwright): ingredienti, doppio, togli,
classiche, base, impasti, forno, «in uscita», carrello, foglio ordine,
conferma con la scatola, link WhatsApp; nessuno scroll orizzontale, nessun
errore in console. `prefers-reduced-motion` salta cadute e forno.

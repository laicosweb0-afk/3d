# Spicchio d'Oro — il sito

Il sito del locale, accanto alla card NFC (`public/spicchiodoro/`).

Online, dopo il merge su `main`: **https://laicosweb0-afk.github.io/3d/spicchiodoro-sito/**

Una pagina sola in `public/spicchiodoro-sito/index.html` (HTML, CSS e JS inline,
senza build), con foto in `img/` e Poppins in `fonts/` (OFL). La cartella è
autonoma: si carica così com'è sul dominio del locale, e al caricamento non
chiama nessun dominio esterno.

## La direzione: la stessa del Bazar

È la card di Bazar Marrakech (`BAZAR.md`, `bazar/src/`) portata allo
Spicchio: «Apple, se progettasse il sito di una pizzeria romagnola». Stessi
fondi scuri appena differenziati, stesso vetro, raggi 20·24·28, Poppins,
etichette piccole in maiuscolo spaziato, pulsanti a pillola, un solo pieno
oro per schermata. L'oro è quello del logo dello Spicchio (`#D9B66E`), e
dal basso sale la luce calda del forno.

| Bazar | Spicchio d'Oro |
|---|---|
| «Marhaba.» · BENVENUTO | «Ciao.» · BENVENUTO |
| BAZAR · filo d'oro · MARRAKECH · SHOWROOM ARREDAMENTO · LUGO | SPICCHIO · filo d'oro · D'ORO · PIZZA · PUB · CUCINA · FUSIGNANO |
| barra in alto: marchio in linea e silenziatore | marchio in linea, a sinistra il pallino aperto/chiuso, a destra «chiama» |
| «Il tuo salotto ti aspetta.» | «Il tuo tavolo ti aspetta.» |
| riquadri *Divani*, *Poltrone* con il carosello 3D | *Pizze*, *Cucina*, *Dolci e bar*, *Il locale*, *Serate*, *Dove siamo* |
| la scheda che sale dal basso, cuore «Aggiungi ai preferiti» | la scheda del piatto, con prezzo, impasti e cuore |
| barra in basso: preferiti · IL TUO STILE → | preferiti · PRENOTA → |
| i preferiti finiscono sulla tessera | i preferiti finiscono nel messaggio WhatsApp: «Vorremmo assaggiare: …» |

L'apertura si vede una volta per visita (chi ricarica entra subito), si
salta con un tocco e non c'è con «riduci movimento». Su computer la
vetrina si apre in due colonne.

## Le carte dei piatti, senza foto

Le foto dei piatti non ci sono ancora, quindi le carte del carosello sono il
menù in tipografia: categoria, icona a tratto d'oro (lo spicchio, il piatto,
il burger, la coppa, il boccale), nome, ingredienti, prezzo; «Della casa»
sui piatti con il cuore nel menù. L'ultima carta di ogni carosello apre il
menù completo. Il riquadro *Il locale* usa le foto vere.

Quando arriva una foto: copiarla in `img/piatti/` (JPG 1200 px, qualità 70)
e aggiungere `foto` al piatto nel `MENU`, per esempio
`['Nocina', '…', '14', { foto: 'nocina.jpg' }]`. La carta e la scheda
mostrano la foto al posto della tipografia.

## Cosa si aggiorna, e dove

In cima allo script:

- `SERATE` — come nella card. Con serate future il riquadro le mostra con
  «Prenota» (la prenotazione parte con data e serata già scritte); senza,
  dice «Nuove serate in arrivo» e fa vedere le locandine delle ultime.
- `MENU`, `IMPASTI` — **gli stessi della card NFC**: quando cambia uno,
  va cambiato anche l'altro. `MOSTRA_PREZZI = false` nasconde i prezzi.
- `VETRINA` — i riquadri e, per i caroselli, i nomi dei piatti da mostrare
  (scritti come nel menù).
- Telefono, orari e indirizzo: anche nel JSON-LD in testa e nel piè di pagina.

Link diretti: `#menu` apre il menù, `#prenota` la prenotazione.

## Cosa manca prima di andare sul dominio vero

- **P.IVA e ragione sociale** nel piè di pagina (obbligatorie per legge).
- **Privacy e cookie policy.** (La pagina salva solo i preferiti nel
  browser di chi la usa, niente cookie né servizi esterni.)
- **Foto dei piatti** — la lista in `SPICCHIODORO.md`.
- **Facebook**: manca l'indirizzo della pagina.
- Togliere il `noindex` e aggiornare `og:url` / `og:image` con il dominio.

# Wave Fun — la demo del nuovo sito

La proposta di rebranding del sito della sala Wave Fit / Wave Fun di Lugo
(Via Piratello 66/68), da mostrare insieme al PDF «Setup a dicembre, lancio a
gennaio».

Online, dopo il merge su `main`: **https://laicosweb0-afk.github.io/3d/wavefit/**

Come Car.G: una pagina sola in `public/wavefit/index.html`, con HTML, CSS e JS
inline e senza build. Font (Inter), foto e logo stanno nella stessa cartella,
quindi la pagina non chiama domini esterni. C'è `noindex` finché resta una demo.

## L'idea

NowGym (primo piano, sala pesi aperta 24 ore su 24) vuol dire *«entri quando
vuoi, da solo»*. Wave Fun vuol dire **«piccoli gruppi, sempre con un coach»**.
Le due cose si completano, non si fanno concorrenza. Le tre linee sono quelle
del PDF: **Functional**, **Wellness** e **Salute (AFA)**.

## Sezioni

1. **Hero**: lo slogan, «Prenota la prova gratuita», e il *prossimo corso* calcolato sull'ora attuale.
2. **Tre modi di allenarti**: Functional, Wellness, Salute.
3. **Orari**: i prossimi 7 giorni con le date vere e un filtro per linea. Il 2° e 4° sabato sono calcolati, i corsi già finiti sono in grigio. «Prova» compila il modulo.
4. **Functional**: come funziona, in 3 passi (numero chiuso, G-Station, un'ora).
5. **AFA**: il riconoscimento regionale e il riquadro per medici e fisioterapisti (mail con richiesta della scheda).
6. **Prova gratuita**: corso, data e nome. Si apre WhatsApp con il messaggio già scritto, senza server e senza dati salvati.
7. **Stesso indirizzo, due modi di allenarti**: Wave Fun e NowGym.
8. **Certificato medico** a 40 € e domande frequenti.
9. **Piè di pagina**: contatti, Maps (solo come link), Instagram, P.IVA, regolamenti.

Sul telefono, dopo l'hero, compare in basso una barra fissa con Chiama, Orari e Prova gratis.

## Da dove vengono i dati (verificati il 23/11/2026)

- **Corsi e orari**: le pagine dei singoli corsi su wavefit.it (corsi-afa, pilates, pilarmony, balla-brucia, power-yoga, salsa-e-bachata).
- **AFA**: Wave Fit è in *«Palestre che promuovono salute e attività motoria adattata»*, BUR Emilia-Romagna, negli elenchi di gennaio 2024 e di dicembre 2025.
- **Functional**: la pagina wave-fun.php (classi a numero chiuso, G-Station, un'ora).
- **Convenzione certificato**: promo.php (Centro Medico San Giacomo, 40 €, 0545 22039).
- **NowGym Lugo**: nowgymh24.com, Via Piratello 68 primo piano, aperta 24 ore su 24 con QR code nell'app.
- **Foto e logo**: dal sito attuale, solo quelle con le magliette Wave Fun. Quelle gialle della vecchia sala pesi sono escluse.

## Aggiornare gli orari

Tutto sta nell'array `CORSI` in cima allo script, una riga per corso.
`giorni` va da 1 (lunedì) a 6 (sabato), `sabati: [2,4]` vale per il 2° e 4°
sabato del mese, `linea` è `fun`, `well` o `sal`.

## Da confermare con la palestra

- **Orari del Functional Wave Fun**: non sono pubblicati da nessuna parte. Per ora c'è «orario da concordare» (`FUNCTIONAL_SU_PRENOTAZIONE`). Quando arrivano, aggiungere le righe in `CORSI` e mettere la costante a `false`.
- **Numero WhatsApp** (`WHATSAPP`): ora c'è lo 0545 1894705, che è fisso. Funziona solo se hanno WhatsApp Business su quel numero, altrimenti serve un cellulare.
- **Rapporto con NowGym**: l'abbonamento NowGym include i corsi? Il sito dice solo «chiedi in reception».
- **Privacy e cookie policy**: il link è un segnaposto.
- **Foto e video nuovi** della sala com'è oggi: le foto attuali sono a bassa risoluzione e la hero desktop si vede un po' morbida.
- I corsi di Alessandra (Balla&Brucia, Pilarmony) e la salsa hanno contatti propri: decidere se le prove passano tutte dallo stesso WhatsApp.

## Prima di andare sul dominio vero

Togliere `noindex`, mettere `og:image` con l'URL assoluto, decidere il dominio
(wavefit.it oppure un nuovo wavefun.it) e aggiornare il JSON-LD in testa.

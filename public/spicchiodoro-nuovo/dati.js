/* ==========================================================================
   Spicchio d'Oro — i dati del sito.
   Qui c'è tutto quello che cambia: orari, contatti, menù, serate, foto.
   La grafica e il codice (index.html, app.js) leggono da qui e non vanno
   toccati per aggiornare un prezzo o una serata.
   Menù, impasti e serate devono restare uguali a quelli della card NFC
   (public/spicchiodoro/index.html).
   ========================================================================== */

const INFO = {
  nome: 'Spicchio d’Oro',
  indirizzo: 'Via San Savino 50',
  citta: 'Fusignano (RA)',
  tel: '+393275554423',
  telVisibile: '327 555 4423',
  whatsapp: '393275554423',
  instagram: 'spicchiodoro',
  maps: 'https://www.google.com/maps/search/?api=1&query=Spicchio%20d%27Oro%2C%20Via%20San%20Savino%2050%2C%20Fusignano%20RA',
  giorniAperti: [3, 4, 5, 6, 0],      // 0 = domenica … 6 = sabato
  apre: 19, chiude: 24,
  orariPrenota: ['19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
  persone: ['1', '2', '3', '4', '5', '6', '7', '8', '9+'],
  coperto: '1,50',
};

/* PRENOTAZIONI — il numero WhatsApp che riceve le prenotazioni dei tavoli.
   Per farle arrivare a Mattia: scrivere qui il suo numero con il 39 davanti,
   senza spazi né +. Vuoto = numero del locale (INFO.whatsapp). */
const PRENOTAZIONI = {
  whatsapp: '',
};

/* ORDINI ONLINE — l'ordine arriva al locale come messaggio WhatsApp
   strutturato, che il cliente invia dal suo telefono. Nessun pagamento online.
   `consegna`: giorni con la consegna a domicilio (0 = domenica … 6 = sabato).
   `costoConsegna`, `minimoConsegna`, `zona`: null finché il titolare non li
   conferma; il sito allora scrive che li conferma il locale.
   `pagamenti`: [] finché non sono confermati; poi es. ['Contanti', 'Carta']. */
const ORDINI = {
  attivo: true,
  ritiro: true,
  consegna: [3, 4, 5],
  costoConsegna: null,
  minimoConsegna: null,
  zona: null,
  pagamenti: [],
  orari: ['19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
};

/* LE NOSTRE PIZZE — i nomi come sono nel menù. `foto` facoltativa (in img/). */
const PIZZE_FIRMA = [
  { nome: 'Spicchio d’oro', foto: ['forno.jpg', 'Una pizza appena uscita dal forno a legna', '50% 72%'] },
  { nome: 'San Savino' },
  { nome: 'Nocina', foto: ['pizze/nocina.jpg', 'La Nocina con la burrata e le noci', '50% 50%'] },
];

/* FOTO DEI PIATTI — foto vere dello Spicchio (galleria), solo dove la pizza è riconoscibile
   con certezza dagli ingredienti del menù. Si vedono nella scheda prodotto. */
const FOTO_PIATTI = [
  { nome: 'Oasi', foto: ['pizze/oasi.jpg', 'La Oasi: crema di basilico, crudo, bufala e datterini', '50% 50%'] },
  { nome: 'Regina', foto: ['pizze/regina.jpg', 'La Regina con la burrata, davanti al forno', '50% 60%'] },
  { nome: 'Fico d’oro', foto: ['pizze/fico-doro.jpg', 'La Fico d’oro: crema di fichi, crudo e squacquerone', '50% 50%'] },
  { nome: 'Vegetariana', foto: ['pizze/vegetariana.jpg', 'La Vegetariana con le verdure al forno', '50% 50%'] },
  { nome: 'Sbriciol’Oro', foto: ['pizze/sbricioloro.jpg', 'La Sbriciol’Oro: Nutella, granella di nocciole e zucchero a velo', '50% 50%'] },
];

/* CUCINA — i piatti mostrati nella sezione, presi dal menù. */
/* TONDI — le pizze in alta risoluzione, scontornate (rifatte con l'IA partendo dalle
   foto vere dello Spicchio: stessi ingredienti, stessa luce, stesso tondo).
   Girano nella giostra «Le nostre pizze» e nella vetrina.
   `colore`: il riflesso caldo dietro la pizza. Il nome deve essere quello del menù. */
const TONDI = [
  { nome: 'Nocina', img: 'pizze-hd/nocina.webp', colore: '#C9851F' },
  { nome: 'Spicchio d’oro', img: 'pizze-hd/spicchio-doro.webp', colore: '#B5782A' },
  { nome: 'Delizia', img: 'pizze-hd/delizia.webp', colore: '#C2566B' },
  { nome: 'Oasi', img: 'pizze-hd/oasi.webp', colore: '#6E8A3A' },
  { nome: 'Fico d’oro', img: 'pizze-hd/fico-doro.webp', colore: '#9B2230' },
  { nome: 'Regina', img: 'pizze-hd/regina.webp', colore: '#C8452E' },
  { nome: 'Vegetariana', img: 'pizze-hd/vegetariana.webp', colore: '#BF5128' },
  { nome: 'Sbriciol’Oro', img: 'pizze-hd/sbricioloro.webp', colore: '#7A4A2A' },
];

const CUCINA_SCELTA = ['Cappelletti', 'Tagliatelle al ragù', 'Garganelli alla carbonara', 'Tagliere rustico'];

/* IL LOCALE — foto, didascalia, inquadratura. */
const LOCALE = [
  ['sala.jpg', 'La sala', '50% 50%'],
  ['forno.jpg', 'Il forno a legna', '50% 70%'],
  ['bancone.jpg', 'Il bancone', '50% 55%'],
  ['veranda.jpg', 'La veranda', '50% 50%'],
  ['fuoco.jpg', 'Il fuoco', '50% 62%'],
];

/* SERATE — data 'AAAA-MM-GG'. Il sito mostra solo quelle da oggi in poi;
   se non ce ne sono, rimanda a Instagram. */
const SERATE = [
  { data: '2026-10-07', titolo: 'Il Cervellone',         dettagli: '',                                               foto: 'serate/cervellone.jpg' },
  { data: '2026-10-16', titolo: 'Spettacolo brasiliano', dettagli: '',                                               foto: 'serate/brasiliano.jpg' },
  { data: '2026-10-22', titolo: 'Paella e sangria',      dettagli: '23€ a persona, musica dal vivo con Renato Ricci', foto: 'serate/paella.jpg' },
  { data: '2026-10-31', titolo: 'Halloween',             dettagli: 'Live show di Alessio Creatura',                   foto: 'serate/halloween.jpg' },
  { data: '2026-11-27', titolo: 'Pier e Martina',        dettagli: 'Live show',                                       foto: 'serate/pier-martina.jpg' },
];

/* IMPASTI — nome, sovrapprezzo, descrizione. */
const IMPASTI = [
  ['Ruota di carro', '+€3,50', 'Una stesa d’autore da 50 cm di diametro, per chi ama la pizza tradizionale in grande formato.'],
  ['Multicereale', '+€2', 'Cereali tostati e farine integrali: gusto più ricco e rustico, spiccata digeribilità.'],
  ['Stesa', '+€2,50', ''],
];

/* IL MENÙ — piatto: [nome, ingredienti, prezzo, { q: quantità, c: della casa, t: formati, v: scelte }]
   Copiato dal menù sul sito del locale (spicchiodoro.it), dicembre 2026.
   `v` elenca le alternative già scritte nel menù: il cliente ne sceglie una,
   senza differenza di prezzo.
   `rimozioni: true` su una categoria: nella scheda si possono togliere gli
   ingredienti elencati, gratis. `impasti: false` su una sezione: lì niente
   scelta dell'impasto (es. le schiacciatine). */
const MENU = [
  { id: 'pizze', nome: 'Pizze', rimozioni: true,
    lead: 'Cotte nel forno a legna. Lenta maturazione, passione artigianale e ingredienti selezionati: una pizza leggera, profumata e fragrante ad ogni morso.',
    impasti: true,
    sezioni: [
      { titolo: 'La nostra pizza', piatti: [
        ['Margherita', 'Una stesa Cirio, fiordilatte, basilico', '6'],
        ['Marinara', 'Pomodoro Cirio, aglio, origano, olio', '5'],
        ['Napoli', 'Pomodoro Cirio, fiordilatte, acciughe, origano', '8'],
        ['Diavola', 'Pomodoro Cirio, fiordilatte, salame piccante', '8'],
        ['Wurstel e patatine', 'Pomodoro Cirio, fiordilatte, wurstel, patatine fritte Extra Wonders', '9'],
        ['Capricciosa', 'Pomodoro Cirio, fiordilatte, cotto alta qualità, funghi freschi, carciofi, salsiccia', '11'],
        ['Quattro stagioni', 'Pomodoro Cirio, fiordilatte, cotto alta qualità, funghi freschi, carciofi, olive', '10'],
        ['Romana', 'Pomodoro Cirio, fiordilatte, acciughe, capperi, origano', '8'],
        ['Vegetariana', 'Pomodoro Cirio, fiordilatte, verdure miste al forno', '9'],
        ['Trevigiana', 'Pomodoro Cirio, fiordilatte, radicchio, pancetta arrotolata', '8'],
        ['Tonno e cipolla', 'Pomodoro Cirio, fiordilatte, tonno, cipolla', '8'],
        ['Crudo', 'Pomodoro Cirio, fiordilatte, crudo di Parma in uscita', '9'],
        ['Speck e gorgonzola', 'Pomodoro Cirio, fiordilatte, speck, gorgonzola', '10'],
        ['Speck e provola', 'Pomodoro Cirio, fiordilatte, speck, provola', '10'],
        ['Parmigiana', 'Pomodoro Cirio, fiordilatte, cotto alta qualità, melanzane, Grana a scaglie', '11'],
        ['Boscaiola', 'Pomodoro Cirio, fiordilatte, porcini, pancetta arrotolata, Grana a scaglie', '11'],
        ['Affumicata', 'Pomodoro Cirio, fiordilatte, scamorza affumicata, salsiccia', '10'],
        ['Manara caibo', 'Pomodoro Cirio, fiordilatte, salame piccante, cipolla, gorgonzola, olive nere', '11'],
        ['Duchessa', 'Pomodoro Cirio, fiordilatte, in uscita: crudo di Parma, rucola, Grana, aceto balsamico', '13'],
        ['Spicchio d’oro', 'Pomodoro Cirio, fiordilatte, cotto alta qualità, patate al forno, salsiccia, Grana a scaglie', '11', { c: true }],
        ['Patacca', 'Pomodoro Cirio, fiordilatte, salsiccia, patate al forno', '9'],
        ['Rustica caramellata', 'Pomodoro Cirio, fiordilatte, pancetta arrotolata, cipolla caramellata, Grana a scaglie', '10'],
        ['Speciale', 'Pomodoro Cirio, bufala campana DOP, pomodorini, basilico', '10'],
        ['Campestre', 'Pomodoro Cirio, funghi freschi, bufala campana DOP, crudo di Parma in uscita, pomodorini, basilico', '13'],
        ['Sogno di Parma', 'Pomodoro Cirio, fiordilatte, crudo di Parma in uscita, burrata 100 g, rucola', '14'],
        ['Lugo', 'Pomodoro Cirio, fiordilatte, salsiccia, peperoni, funghi freschi', '11'],
        ['Fusignano', 'Fiordilatte, speck, gorgonzola, noci, cipolla caramellata', '12'],
        ['Alfonsine', 'Fiordilatte, mortadella Favola, burrata, pistacchio', '12'],
        ['Delizia', 'Datterini, fiordilatte, in uscita: mortadella Favola, burrata 100 g, granella di pistacchio', '13', { q: 'con cornice ripiena di robiola' }],
        ['Regina', 'Datterini, fiordilatte, burrata 100 g, basilico, olio d’oliva', '11', { q: 'con cornice ripiena di robiola' }],
        ['San Savino', 'Datterini, fior di latte, salsiccia, crudo di Parma in uscita, rucola, Grana a scaglie, glassa d’aceto balsamico', '15', { q: 'con cornice ripiena di robiola' }],
        ['Burrata suprema', 'Pomodoro Cirio, fiordilatte, salsiccia, burrata 125 g, vellutata d’olio al tartufo', '13'],
        ['Fico d’oro', 'Crema di fichi, fiordilatte, in uscita: crudo di Parma, chiazze di squacquerone', '13'],
        ['Nocina', 'Crema di porcini, fiordilatte, salsiccia, burrata 125 g, granella di noci croccanti', '14'],
        ['Golosa', 'Pomodoro Cirio, fiordilatte, pancetta, porcini, scamorza, patate al forno', '13'],
        ['Oasi', 'Crema di basilico, fiordilatte, crudo di Parma in uscita, gocce di bufala, datterini, basilico', '15'],
        ['Ligure', 'Fior di latte, patate schiacciate, salsiccia, scamorza, in uscita: stracciatella di burrata, datterini, crema di basilico', '15'],
        ['Tartufata', 'Crema di tartufo, fior di latte, pancetta, Grana', '14'],
        ['Sottobosco', 'Fior di latte, patate al forno, scamorza, speck in uscita, ciuffetti di crema ai porcini', '13'],
        ['Crudo tartufata', 'Fior di latte, crudo di Parma in uscita, stracciatella di burrata, crema al tartufo, olio EVO, Grana a scaglie', '16'] ] },
      { titolo: 'Fuori menù', nota: 'Alla crema di zucca e alla crema di rapa rossa.', piatti: [
        ['Spaziale', 'Crema di zucca, fiordilatte, pancetta, patate al forno', '10,50'],
        ['Bosco d’oro', 'Crema di zucca, fiordilatte, salsiccia, porcini', '12'],
        ['Rubina', 'Crema di rapa rossa, fiordilatte, stracciata di burrata, speck, noci', '12,50'],
        ['Rossissima', 'Crema di rapa rossa, fiordilatte, salsiccia, salame piccante, cipolla, pomodorini', '12'] ] },
      { titolo: 'Le nostre schiacciatine', impasti: false, nota: 'Le schiacciatine sono più piccole delle pizze normali per mantenerle più soffici.', piatti: [
        ['Classica', 'Olio, sale grosso, rosmarino', '3'],
        ['Aromatica', 'Olio, pepe, rosmarino, origano', '3,50'],
        ['Pomodorina', 'Olio, pomodorini, rosmarino', '5'],
        ['Rustica', 'Prosciutto crudo', '6,50'],
        ['Pugliese', 'Olio, pancetta, bufala, porcini', '7,50'] ] }] },
  { id: 'cucina', nome: 'Cucina',
    sezioni: [
      { titolo: 'Antipasti', piatti: [
        ['Tagliere rustico', 'Crudo di Parma, porchetta artigianale, salame Felino, mortadella Favola, gnocco fritto fatto in casa', '16'],
        ['Crostini misti', 'Spinacio, melanzane, funghi, salsiccia, tuorlo e pancetta', '10', { q: '5 pz' }],
        ['Mix tagliere', 'Tagliere rustico più degustazione di formaggi', '16'] ] },
      { titolo: 'Primi', piatti: [
        ['Cappelletti', 'Ragù oppure panna e prosciutto', '12', { v: ['Al ragù', 'Panna e prosciutto'] }],
        ['Garganelli alla carbonara', 'Uova, guanciale, pecorino e pepe', '12'],
        ['Tagliatelle al ragù', 'Ragù di carne della tradizione', '12'],
        ['Spätzle', 'Crema di Parmigiano, funghi e speck', '12', { c: true }],
        ['Spätzle alla diavola', 'Rapa rossa, cipolla, bacon, aglio, peperoncino, pomodoro, panna, salame piccante fritto sbriciolato', '12'],
        ['Spätzle alla zucca', 'Zucca, gorgonzola, noci, amaretto', '12'],
        ['Spoja lorda', 'Burro e salvia con ripieno agli spinaci', '12', { q: 'fuori menù' }] ] },
      { titolo: 'Secondi', piatti: [
        ['Arrosticini caserecci', 'Salsa di pomodoro alle erbe aromatiche e patate al forno', '16'],
        ['Stinco', 'Arrosto con patate al forno', '16'],
        ['Cotoletta', 'Maxi cotoletta di maiale da 300 g con patate al forno', '18'] ] },
      { titolo: 'Bruspizze', nota: 'Disponibili sia con impasto classico che multicereale: scrivetelo nella nota per la cucina.', piatti: [
        ['Viola rossa', 'Radicchio rosso, pancetta affumicata, scamorza, aceto balsamico', '10'],
        ['Tricolore', 'Bufala, datterini, basilico, olio d’oliva', '9'],
        ['Bacio agliato', 'Aglio, olio, datterini, origano', '9'],
        ['Goccia d’oro', 'Crema di zucca, scamorza, salsiccia, noci, fiordilatte', '12'],
        ['Brustadella', 'Fior di latte, mortadella, stracciata di burrata, pioggia di pistacchi', '12'] ] }] },
  { id: 'burger', nome: 'Burger', rimozioni: true,
    lead: 'Hamburger di manzo 100% italiano e di chianina, pollo selezionato, sempre preparati al momento. Ogni hamburger è servito con le patate Extra Wonders.',
    sezioni: [
      { nota: 'Disponibili anche in versione smash, +€1: scrivetelo nella nota per la cucina.', piatti: [
        ['Maestro junior', 'Burger da 100 g di manzo 100% Italia, bacon, cheddar', '10'],
        ['Chicken burger', 'Burger da 200 g di filetto di pollo crunch, insalata iceberg, pomodoro, cheddar, majo, bacon', '13'],
        ['Chianina burger', 'Chianina 200 g, insalata iceberg, bacon, cheddar, salsa BBQ', '13'] ] },
      { titolo: 'Sfizi e contorni', piatti: [
        ['Patatine fritte, patate al forno o gnocco fritto', '', '5', { v: ['Patatine fritte', 'Patate al forno', 'Gnocco fritto'] }],
        ['Jalapeños', '', '7'],
        ['Anelli di cipolla', '', '7'] ] }] },
  { id: 'dolci', nome: 'Dolci',
    sezioni: [
      { titolo: 'Dalla pizzeria', piatti: [
        ['Spicchio al bacio', 'Pizza con mascarpone artigianale, granella di nocciole, zucchero a velo', '13', { c: true }],
        ['Sbriciol’Oro', 'Pizza con Nutella, granella di nocciole, zucchero a velo', '13'] ] },
      { titolo: 'Dalla cucina', piatti: [
        ['Bombette d’oro', 'Tris di bignè con diversa farcitura a seconda della disponibilità', '8'],
        ['Zuppa inglese', '', '7'],
        ['Crema catalana', '', '6'],
        ['Mascarpone', 'Con cioccolato', '6'],
        ['Sorbetto al limone artigianale', '', '5'] ] }] },
  { id: 'bar', nome: 'Bar',
    lead: 'Cocktail e birre, al tavolo o al bancone.',
    sezioni: [
      { titolo: 'I nostri drink', piatti: [
        ['Il Dorato', 'Vodka, limoncello, ananas', '5', { c: true }],
        ['Spritz Aperol', 'Prosecco, Aperol', '5'],
        ['Spritz Campari', 'Prosecco, Campari', '7'],
        ['Gin tonic', 'Gin, tonica', '7'],
        ['Gin tonic premium', 'Gin premium, tonica', '10'],
        ['Moscow mule', 'Vodka, lime, zenzero', '8'],
        ['Negroni', 'Martini, Campari, gin', '8'],
        ['Americano', 'Martini, Campari, angostura, soda', '8'],
        ['Hugo', 'Prosecco, sciroppo ai fiori di sambuco', '5'],
        ['Mojito', 'Lime, zucchero, menta, rum, soda', '8'] ] },
      { titolo: 'Alla spina', piatti: [
        ['Heineken', 'Lager chiara olandese dal 5% di gradazione, fresca e leggera, è perfetta per chi cerca un sorso dissetante che esalti senza sovrastare i sapori.', '', { t: [['1,5 l', '14,50'], ['1 l', '9,50'], ['0,5 l', '5'], ['0,25 l', '3']] }],
        ['Erdinger Weizen', 'Per gli amanti delle birre di frumento tedesche, con il suo 5,3% di alcol sorprende con note delicate di banana e chiodi di garofano, una frizzantezza morbida e un corpo rotondo.', '', { t: [['1 l', '13,50'], ['0,5 l', '7,50'], ['0,3 l', '4']] }],
        ['Affligem Rouge', 'Rossa belga dall’8% di gradazione, dal corpo pieno e dai sentori di frutti rossi e caramello, leggermente dolce e speziata.', '', { t: [['1 l', '15,50'], ['0,5 l', '8'], ['0,33 l', '5']] }],
        ['Märzen/Festbier', 'Fuori menù. Grado alcolico medio. Nel profilo aromatico si ritrovano note di crosta di pane e miele e in un secondo momento sfumature assimilabili a fiori, caramello, tostato, spezie ed erba tagliata.', '', { t: [['1,5 l', '17,50'], ['1 l', '12'], ['0,5 l', '6'], ['0,25 l', '3']] }],
        ['Coca-Cola', '', '', { t: [['grande', '9'], ['media', '4'], ['piccola', '3']] }],
        ['Vino frizzante bianco o rosso', '', '', { v: ['Bianco', 'Rosso'], t: [['1 l', '9,50'], ['0,5 l', '5,50'], ['quartino', '3']] }] ] },
      { titolo: 'In bottiglia e lattina', piatti: [
        ['Acqua naturale o gassata', '0,75 l', '2,50', { v: ['Naturale', 'Gassata'] }],
        ['Coca-Cola, Coca-Cola Zero, Sprite', 'Lattina', '3', { v: ['Coca-Cola', 'Coca-Cola Zero', 'Sprite'] }],
        ['Fanta arancia', 'Lattina 0,33 l', '3'],
        ['Red Bull', '', '3,50'],
        ['Fuze Tea pesca o limone', '0,4 l', '3,50', { v: ['Pesca', 'Limone'] }],
        ['IPA Lagunitas', '0,33 l', '5'],
        ['Messina', '0,33 l', '4'],
        ['Erdinger Weizen', '0,5 l', '7,50'],
        ['Ichnusa non filtrata', '0,33 l', '4'],
        ['Ceres', '0,33 l', '4'],
        ['Guinness', '0,33 l', '6'] ] },
      { titolo: 'Caffetteria e liquori', nota: 'Per rum, grappe e whisky chiedere al personale.', piatti: [
        ['Caffè', '', '2'],
        ['Caffè ginseng', '', '2,50'],
        ['Infusi', '', '2,50'],
        ['Amari e liquori', '', '4'] ] }] },
];


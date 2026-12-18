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

/* DIECI PIZZE DA PROVARE — in apertura e nella sezione dopo la hero.
   `nome`: come nel menù (prezzo e ingredienti si leggono da lì).
   `foto`: file in img/ (formato 4:5, almeno 1000×1250); null = segnaposto
   finché non arriva la foto vera. `tinta`: colore del segnaposto.
   `forma`: 'grande' o 'larga' per variare l'impaginazione, vuoto = normale.
   Le prime quattro con la foto compongono l'apertura. */
const PIZZE_SCELTE = [
  { nome: 'Oasi',              foto: 'foto/oasi.webp',        alt: 'La Oasi: crema di basilico, crudo, bufala e datterini', forma: 'grande' },
  { nome: 'Nocina',            foto: 'foto/nocina.webp',      alt: 'La Nocina: crudo di Parma, burrata e noci' },
  { nome: 'Fico d’oro',        foto: 'foto/fico-doro.webp',   alt: 'La Fico d’oro: crema di fichi, crudo e squacquerone' },
  { nome: 'Regina',            foto: 'foto/regina.webp',      alt: 'La Regina con la burrata, davanti al forno a legna', forma: 'larga' },
  { nome: 'Vegetariana',       foto: 'foto/vegetariana.webp', alt: 'La Vegetariana con le verdure al forno' },
  { nome: 'Spicchio d’oro',    foto: null, tinta: '#EFE0C2' },
  { nome: 'San Savino',        foto: null, tinta: '#E3E9D6' },
  { nome: 'Focosa',            foto: null, tinta: '#F2DDD3' },
  { nome: 'Delizia',           foto: null, tinta: '#E6ECDC' },
  { nome: 'Wurstel e patatine', foto: null, tinta: '#F3E6CB' },
];

/* FOTO DEI PIATTI — foto vere dello Spicchio, solo dove il piatto è riconoscibile
   con certezza. Si vedono nel menù e nella scheda. */
const FOTO_PIATTI = [
  { nome: 'Sbriciol’Oro', foto: ['pizze/sbricioloro.jpg', 'La Sbriciol’Oro: Nutella, granella di nocciole e zucchero a velo', '50% 50%'] },
];

/* INGREDIENTI EXTRA — si aggiungono nella scheda di pizze e burger.
   Vuoto finché il locale non conferma ingredienti e prezzi: la sezione
   «Aggiungi ingredienti» compare da sola appena la lista ha delle voci.
   Formato: ['Nome', 'prezzo'], es. ['Mozzarella', '1,50'] — solo prezzi veri. */
const AGGIUNTE = {
  pizze: [],
  burger: [],
};

/* CUCINA — i piatti mostrati nella sezione, presi dal menù. */
const CUCINA_SCELTA = ['Cappelletti', 'Tagliatelle', 'Garganelli alla zingara', 'Tagliere rustico'];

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
   `v` elenca le alternative già scritte nel menù (es. «al ragù oppure panna e
   prosciutto»): il cliente ne sceglie una, senza differenza di prezzo.
   `rimozioni: true` su una categoria: nella scheda si possono togliere gli
   ingredienti elencati, gratis.
   I `lead` sono le frasi del menù cartaceo, riportate così come sono. */
const MENU = [
  { id: 'pizze', nome: 'Pizze', rimozioni: true,
    lead: 'Cotte nel forno a legna. Lenta maturazione, passione artigianale e ingredienti selezionati: una pizza leggera, profumata e fragrante ad ogni morso.',
    impasti: true,
    sezioni: [
      { titolo: 'Le classiche', piatti: [
        ['Margherita', 'Pomodoro Cirio, fiordilatte, basilico', '6'],
        ['Marinara', 'Pomodoro Cirio, aglio, origano, olio', '5'],
        ['Napoli', 'Pomodoro Cirio, fiordilatte, acciughe, origano', '8'],
        ['Diavola', 'Pomodoro Cirio, fiordilatte, salame piccante', '8,50'],
        ['Wurstel e patatine', 'Pomodoro Cirio, fiordilatte, wurstel, patatine fritte Extra Wonders', '9'],
        ['Capricciosa', 'Pomodoro Cirio, fiordilatte, cotto alta qualità, funghi freschi, carciofi, salsiccia', '10'],
        ['Quattro stagioni', 'Pomodoro Cirio, fiordilatte, cotto alta qualità, funghi freschi, carciofi, olive', '10'],
        ['Romana', 'Pomodoro Cirio, fiordilatte, acciughe, capperi, origano', '9'],
        ['Vegetariana', 'Pomodoro Cirio, fiordilatte, verdure miste al forno', '9'],
        ['Tonno cipolla', 'Pomodoro Cirio, fiordilatte, tonno, cipolla', '8,50'],
        ['Crudo', 'Pomodoro Cirio, fiordilatte, crudo di Parma in uscita', '9'],
        ['Speck e gorgonzola', 'Pomodoro Cirio, fiordilatte, speck, gorgonzola', '10'],
        ['Speck e provola', 'Pomodoro Cirio, fiordilatte, speck, provola', '10'],
        ['Trevigiana', 'Pomodoro Cirio, fiordilatte, radicchio, pancetta arrotolata', '9'],
        ['Boscaiola', 'Pomodoro Cirio, fiordilatte, porcini, pancetta arrotolata, grana', '11'],
        ['Affumicata', 'Pomodoro Cirio, fiordilatte, pancetta arrotolata, scamorza', '10'],
        ['Manara caibo', 'Pomodoro Cirio, fiordilatte, salame piccante, cipolla, gorgonzola, olive nere', '11'],
        ['Pataca', 'Pomodoro Cirio, fiordilatte, salsiccia, patate al forno', '9'] ] },
      { titolo: 'Della casa', piatti: [
        ['Spicchio d’oro', 'Pomodoro Cirio, fiordilatte, cotto alta qualità, patate al forno, salsiccia, grana a scaglie', '11', { c: true }],
        ['Duchessa', 'Pomodoro Cirio, fiordilatte, in uscita: crudo di Parma, rucola, grana, aceto balsamico', '13'],
        ['Rustica caramellata', 'Pomodoro Cirio, fiordilatte, pancetta arrotolata, cipolla caramellata, grana a scaglie in cottura', '10'],
        ['Speciale', 'Pomodoro Cirio, bufala campana DOP, pomodorini, basilico', '9,50'],
        ['Campestre', 'Pomodoro Cirio, funghi freschi, bufala campana DOP, in uscita: crudo di Parma, pomodorini, basilico', '13'],
        ['Golosa', 'Pomodoro, fior di latte, pancetta, porcini, scamorza, patate al forno', '13'],
        ['Tartufata', 'Crema di tartufo, fior di latte, pancetta, grana', '14'],
        ['Sottobosco', 'Fior di latte, patate al forno, scamorza, in uscita: speck, ciuffetti di crema ai porcini', '13'],
        ['Calorosa', 'Fior di latte, patate al forno, scamorza, porchetta artigianale', '14'] ] },
      { titolo: 'Con la burrata', piatti: [
        ['Sogno di Parma', 'Pomodoro Cirio, fiordilatte, in uscita: crudo di Parma, burrata 100 g, rucola', '12'],
        ['Delizia', 'Datterini, fiordilatte, in uscita: mortadella Favola, burrata 100 g, granella di pistacchi', '12'],
        ['Regina', 'Datterini, fiordilatte, in uscita: burrata 100 g, basilico, olio d’oliva', '10'],
        ['San Savino', 'Datterini, fiordilatte, salsiccia, in uscita: crudo di Parma, rucola, parmigiano a scaglie, glassa d’aceto balsamico', '14'],
        ['Burrata suprema', 'Pomodoro Cirio, fiordilatte, salsiccia, in uscita: burrata 125 g, velatura d’olio tartufato', '13'],
        ['Fico d’oro', 'Crema di fichi, fiordilatte, in uscita: crudo di Parma, chiazze di squacquerone', '13'],
        ['Nocina', 'Crema ai porcini, fiordilatte, in uscita: crudo di Parma, burrata 125 g, cascata di noci croccanti', '14'],
        ['Cirio special', 'Pomodoro Cirio, fiordilatte, in uscita: crudo di Parma, burrata 100 g, rucola', '14'],
        ['Oasi', 'Crema di basilico, fior di latte, in uscita: crudo di Parma, gocce di bufala, datterini, basilico', '15'],
        ['Ligure', 'Fior di latte, patate schiacciate, salsiccia, scamorza, in uscita: stracciatella di burrata, datterini, crema di basilico', '15'],
        ['Focosa', 'Fior di latte, porchetta artigianale, datterini, in uscita: burrata 125 g, gocce di pesto di basilico', '16'],
        ['Crudo tartufata', 'Fior di latte, in uscita: crudo di Parma, stracciatella di burrata, crema al tartufo, olio extra vergine d’oliva', '16'] ] }] },
  { id: 'cucina', nome: 'Cucina',
    sezioni: [
      { titolo: 'Per cominciare', piatti: [
        ['Tagliere rustico', 'Crudo di Parma, porchetta artigianale, salame Felino, mortadella Favola, gnocco fritto fatto in casa', '16'],
        ['Crostini misti', 'Spinaci, melanzane, funghi, salsiccia, tuorlo e pancetta', '10', { q: '5 pz' }],
        ['Degustazione di formaggi', 'Con squacquerone, miele e gnocco fritto', '16'] ] },
      { titolo: 'Primi', piatti: [
        ['Cappelletti', 'Al ragù oppure panna e prosciutto', '12', { v: ['Al ragù', 'Panna e prosciutto'] }],
        ['Garganelli alla zingara', 'Peperoni, funghi e pancetta', '12'],
        ['Tagliatelle', 'Funghi porcini', '12'],
        ['Spätzle', 'Crema di parmigiano, funghi e speck', '12', { c: true }] ] },
      { titolo: 'Secondi', piatti: [
        ['Arrosticini casarecci', 'Salsa di pomodoro alle erbe aromatiche e patate al forno', '16'],
        ['Stinco', 'Arrosto con patate al forno', '16'],
        ['Cotoletta', 'Maxi cotoletta di maiale da 300 g con patate al forno', '18'] ] }] },
  { id: 'burger', nome: 'Burger', rimozioni: true,
    lead: 'Hamburger di manzo 100% italiano e di chianina, pollo selezionato, sempre preparati al momento. Ogni hamburger è servito con le patate Extra Wonders.',
    sezioni: [
      { piatti: [
        ['Maestro junior', 'Burger da 100 g di manzo 100% italiano, bacon, cheddar', '10'],
        ['Chicken burger', 'Filetto di pollo croccante da 200 g, insalata iceberg, pomodoro, cheddar, maionese, bacon', '13'],
        ['Chianina burger', 'Chianina 200 g, insalata iceberg, bacon, cheddar, salsa BBQ', '13'] ] },
      { titolo: 'Sfizi e contorni', piatti: [
        ['Patatine fritte, patate al forno o gnocco fritto', '', '5', { v: ['Patatine fritte', 'Patate al forno', 'Gnocco fritto'] }],
        ['Jalapeños', '', '7'],
        ['Anelli di cipolla', '', '7'] ] }] },
  { id: 'dolci', nome: 'Dolci',
    sezioni: [
      { titolo: 'Dalla pizzeria', piatti: [
        ['Spicchio al bacio', 'Pizza con mascarpone artigianale, giro di crema alla nocciola, spolverata di zucchero a velo', '13', { c: true }],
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
      { titolo: 'Cocktail', piatti: [
        ['Il Dorato', 'Vodka, limoncello, ananas', '5', { c: true }],
        ['Spritz Aperol', 'Prosecco, Aperol', '5'],
        ['Spritz Campari', 'Prosecco, Campari', '7'],
        ['Gin tonic', 'Gin, tonica', '7'],
        ['Gin tonic premium', 'Gin premium, tonica', '10'],
        ['Moscow mule', 'Vodka, limone, zenzero', '8'],
        ['Negroni', 'Martini, Campari, gin', '8'],
        ['Americano', 'Martini, Campari, angostura, soda', '8'],
        ['Hugo', 'Prosecco, sciroppo di fiori di sambuco', '5'],
        ['Mojito', 'Lime, zucchero, menta, rum, soda', '8'] ] },
      { titolo: 'Alla spina', piatti: [
        ['Heineken', 'Lager chiara olandese dal 5%, fresca e leggera', '', { t: [['1,5 l', '14,50'], ['1 l', '9,50'], ['0,5 l', '5'], ['0,25 l', '3']] }],
        ['Erdinger Weizen', 'Birra di frumento tedesca al 5,3%, note delicate di banana e chiodi di garofano', '', { t: [['1 l', '13,50'], ['0,5 l', '7'], ['0,3 l', '4']] }],
        ['Affligem Rouge', 'Rossa belga dall’8%, corpo pieno, sentori di frutti rossi e caramello', '', { t: [['1 l', '15,50'], ['0,5 l', '8'], ['0,33 l', '5']] }],
        ['Coca-Cola', '', '', { t: [['grande', '9'], ['media', '4'], ['piccola', '3']] }],
        ['Vino frizzante bianco o rosso', '', '', { v: ['Bianco', 'Rosso'], t: [['1 l', '9,50'], ['0,5 l', '5,50'], ['quartino', '3']] }] ] },
      { titolo: 'Bevande', piatti: [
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


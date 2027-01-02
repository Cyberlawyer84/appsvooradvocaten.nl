/* =======================================================================
   BLOG & TIPS — hier voeg je berichten toe.

   Elk bericht is een blok tussen { } met deze velden:

     date:  "JJJJ-MM-DD"            (verplicht — de pagina sorteert hierop)
     type:  "blog"  of  "tip"
     title: "Titel van het bericht"
     body:  `<p>Je tekst. Gebruik <p>...</p> per alinea.</p>`

   Alleen voor een tip (type: "tip") kun je ook toevoegen:
     app:    "Naam van de app"
     link:   "https://..."           (naar de app of website)

   Voor de nieuwe blogpagina horen er ook bij:
     slug:     "korte-naam"          (het adres: /blog/korte-naam/)
     topic:    documenten, bestanden, bediening, typen, privacy, uren of achtergrond
     platform: "Mac", "iPhone" of "beide"
     builtin:  true                  (alleen als het al op het apparaat zit)
     intro:    "Eén of twee zinnen"  (op de kaart en bij delen)
   Voer na elke wijziging uit:  node blog/maak-paginas.js

   Om een bericht toe te voegen: kopieer een heel blok (inclusief de komma),
   plak het erbij en pas de velden aan. De nieuwste verschijnt vanzelf bovenaan.

   AUTOMATISCH PUBLICEREN: een bericht met een datum in de TOEKOMST is nog
   verborgen en verschijnt vanzelf zodra die datum is bereikt. Zo kun je alle
   berichten nu klaarzetten (bijv. elke maandag een datum) en één keer pushen.
   ======================================================================= */

var POSTS = [

  {
    date: "2027-04-12",
    slug: "focus",
    topic: "bediening",
    platform: "iPhone",
    builtin: true,
    intro: "Een telefoon die trilt tijdens een zitting is pijnlijk. Alles uitzetten is ook niet ideaal, want dan mis je dat ene telefoontje dat wel belangrijk is.",
    type: "tip",
    app: "Focus",
    nodisc: true,
    icon: "icons/settings.png",
    title: "Een focus voor zitting, en een voor kantoor",
    body: `<p>Een telefoon die trilt tijdens een zitting is pijnlijk. Alles uitzetten is ook niet ideaal, want dan mis je dat ene telefoontje dat wel belangrijk is. Met een focus bepaal je per situatie wie en wat je mag storen.</p>
<p><strong>Zo maak je een focus "Zitting"</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Ga naar "Instellingen" > "Focus" en tik op de plusknop.</li><li>Kies een aangepaste focus en noem hem "Zitting".</li><li>Kies welke mensen je wel mogen bereiken, bijvoorbeeld alleen je secretariaat.</li><li>Laat bij apps alles weg, of kies alleen wat je echt nodig hebt.</li></ol>
<img src="/blog/img/focus-nl.png" alt="Voorbeeld van een focus voor zitting en een focus voor kantoor" width="1360" height="566" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>Je zet de focus aan via het bedieningspaneel. Met "Voeg schema toe" kan het ook vanzelf: op een vast tijdstip of op een bepaalde plek, zoals de rechtbank waar je vaak komt.</p>
<p><strong>Voor kantoor</strong> werkt een tweede focus goed. Laat daarin alleen werkapps door, en koppel er met een focusfilter je werkagenda aan. 's Avonds doe je het omgekeerde.</p>
<p><strong>Twijfel je of hij goed staat?</strong> Laat iemand je bellen terwijl de focus aan is. En zet je telefoon op zitting voor de zekerheid ook gewoon op stil.</p>`
  },

  {
    date: "2027-04-05",
    slug: "tekst-uit-foto",
    topic: "typen",
    platform: "iPhone",
    builtin: true,
    intro: "Een parketnummer overtypen van een brief is vervelend en je maakt zo een fout.",
    type: "tip",
    app: "Livetekst",
    nodisc: true,
    icon: "icons/photos.png",
    title: "Tekst overnemen uit een foto met je iPhone",
    body: `<p>Een parketnummer overtypen van een brief is vervelend en je maakt zo een fout. Je iPhone kan de tekst in een foto lezen, zodat je hem gewoon kunt kopiëren. Apple noemt dat Livetekst.</p>
<p><strong>Zo werkt het</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Maak een foto van de brief of open een bestaande foto.</li><li>Houd je vinger op een woord in de foto.</li><li>Versleep de blauwe puntjes tot je alles hebt wat je nodig hebt.</li><li>Tik op "Kopieer" en plak de tekst in een e-mail of notitie.</li></ol>
<img src="/blog/img/livetekst-nl.png" alt="Een voorbeeldbrief waarin het parketnummer is geselecteerd om te kopiëren" width="1360" height="656" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>Staat er een telefoonnummer of e-mailadres in de foto? Tik erop en je belt of mailt direct. Je kunt tekst ook meteen laten vertalen, handig bij een stuk in een andere taal. Voor officieel gebruik blijft een beëdigde vertaling natuurlijk nodig.</p>
<p><strong>Werkt het niet?</strong> Kijk bij "Instellingen" > "Algemeen" > "Taal en regio" of "Livetekst" aan staat.</p>
<p><strong>Controleer nummers altijd.</strong> Een 1 en een 7 of een 0 en een O worden soms verwisseld, zeker bij een onscherpe foto.</p>`
  },

  {
    date: "2027-03-29",
    slug: "schermafbeeldingen",
    topic: "typen",
    platform: "Mac",
    builtin: true,
    intro: "Een bericht op een website vastleggen, een foutmelding doorsturen, een stukje uit een document laten zien: met deze toetsen heb je het in een seconde.",
    type: "tip",
    app: "Schermafbeelding",
    nodisc: true,
    icon: "icons/screenshot.png",
    title: "Schermafbeeldingen maken: vier toetsen die je moet kennen",
    body: `<p>Een bericht op een website vastleggen, een foutmelding doorsturen, een stukje uit een document laten zien: met deze toetsen heb je het in een seconde.</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Shift + Command + 3:</strong> je hele scherm.</li><li><strong>Shift + Command + 4:</strong> een stuk van je scherm. Sleep een kader om wat je nodig hebt.</li><li><strong>Shift + Command + 4, daarna de spatiebalk:</strong> één venster, netjes uitgesneden. Klik op het venster.</li><li><strong>Shift + Command + 5:</strong> een balk met alle opties, ook om je scherm te filmen.</li></ul>
<img src="/blog/img/schermafbeelding-nl.png" alt="Overzicht van de vier toetscombinaties voor schermafbeeldingen" width="1360" height="744" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>De handigste truc:</strong> houd ook Control ingedrukt. De afbeelding komt dan niet op je bureaublad, maar op je klembord. Je plakt hem meteen in een e-mail of document, en je bureaublad blijft leeg.</p>
<p>Wil je de afbeeldingen liever in een vaste map? Druk op Shift + Command + 5 en kies onder "Opties" een andere plek.</p>
<p><strong>Gebruik je een schermafbeelding als bewijs?</strong> Zorg dan dat het webadres en de datum zichtbaar zijn, en bewaar het originele bestand. Wil je pijlen zetten of namen onleesbaar maken, kijk dan eens naar Shottr, dat ik eerder besprak.</p>`
  },

  {
    date: "2027-03-22",
    slug: "klembordgeschiedenis",
    topic: "typen",
    platform: "Mac",
    builtin: true,
    intro: "Je kopieert een zaaknummer, daarna een adres, en het zaaknummer is weg.",
    type: "tip",
    app: "Spotlight",
    nodisc: true,
    icon: "icons/spotlight.png",
    title: "Klembordgeschiedenis zit nu gewoon in je Mac",
    body: `<p>Je kopieert een zaaknummer, daarna een adres, en het zaaknummer is weg. Sinds macOS Tahoe (versie 26) onthoudt je Mac zelf wat je eerder hebt gekopieerd. Je vindt het in Spotlight, de zoekbalk van je Mac.</p>
<p><strong>Zo werkt het</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Druk op Command + spatiebalk om Spotlight te openen.</li><li>Druk op Command + 4. De eerste keer kan je Mac vragen of je dit wilt toestaan.</li><li>Je ziet een lijst van wat je hebt gekopieerd. Typ een woord om te zoeken.</li><li>Kies wat je nodig hebt en gebruik het opnieuw.</li></ol>
<img src="/blog/img/klembord-nl.png" alt="De toetsen voor Spotlight en het klembord, met een lijst van eerder gekopieerde tekst" width="1360" height="543" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Denk aan vertrouwelijkheid.</strong> Alles wat je kopieert kan in die lijst komen, ook gegevens van cliënten. In "Systeeminstellingen" > "Spotlight" kun je instellen hoelang de geschiedenis bewaard blijft, haar wissen of helemaal uitzetten. Ik zou voor een korte bewaartijd kiezen.</p>
<p>Eerder schreef ik over Maccy, dat hetzelfde doet. Wil je fragmenten vastzetten of bepaalde apps uitsluiten, dan blijft Maccy de betere keuze. Voor gewoon gebruik is de ingebouwde versie genoeg.</p>`
  },

  {
    date: "2027-03-15",
    slug: "slimme-mappen",
    topic: "bestanden",
    platform: "Mac",
    builtin: true,
    intro: "Een slimme map is eigenlijk een bewaarde zoekopdracht. Je verplaatst niets: de map laat vanzelf alle bestanden zien die aan jouw voorwaarden voldoen, waar ze ook staan.",
    type: "tip",
    app: "Finder",
    nodisc: true,
    icon: "icons/finder.png",
    title: "Slimme mappen: altijd de juiste stukken bij elkaar",
    body: `<p>Een slimme map is eigenlijk een bewaarde zoekopdracht. Je verplaatst niets: de map laat vanzelf alle bestanden zien die aan jouw voorwaarden voldoen, waar ze ook staan.</p>
<p><strong>Voorbeeld: alle pdf's van de laatste zeven dagen</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open de Finder en kies "Archief" > "Nieuwe slimme map".</li><li>Klik op de plusknop rechtsboven.</li><li>Kies als eerste voorwaarde dat de soort pdf is.</li><li>Klik nog eens op de plus en kies dat het bestand in de laatste zeven dagen is gewijzigd.</li><li>Klik op "Bewaar" en laat "Voeg toe aan navigatiekolom" aan staan.</li></ol>
<img src="/blog/img/slimmemap-nl.png" alt="Voorwaarden links, gevonden pdf-bestanden uit verschillende mappen rechts" width="1360" height="543" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>De map staat nu links in elk Finder-venster en werkt zichzelf bij.</p>
<p><strong>Andere ideeën voor kantoor:</strong></p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>alle stukken met een bepaald dossiernummer in de naam;</li><li>grote bestanden die je al een jaar niet hebt geopend;</li><li>alle Word-bestanden waaraan je deze week hebt gewerkt.</li></ul>
<p><strong>Let op:</strong> verwijder je een bestand in een slimme map, dan verwijder je het echte bestand. Verwijder je de slimme map zelf, dan blijven je bestanden gewoon staan.</p>`
  },

  {
    date: "2027-03-08",
    slug: "pdf-samenvoegen",
    topic: "documenten",
    platform: "Mac",
    builtin: true,
    intro: "Een processtuk met producties als één bestand indienen? Plaats je stukken niet op een willekeurige website die pdf's samenvoegt: dan geef je dossierstukken uit handen.",
    type: "tip",
    app: "Voorvertoning",
    nodisc: true,
    icon: "icons/preview.png",
    title: "Pdf's samenvoegen zonder extra programma",
    body: `<p>Een processtuk met producties als één bestand indienen? Plaats je stukken niet op een willekeurige website die pdf's samenvoegt: dan geef je dossierstukken uit handen. Je Mac kan het zelf.</p>
<p><strong>Zo werkt het</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open de eerste pdf in Voorvertoning en kies "Archief" > "Dupliceer". Zo blijft je origineel zoals het is.</li><li>Kies "Weergave" > "Miniaturen". Links zie je nu alle pagina's.</li><li>Sleep de volgende pdf vanuit de Finder naar de plek in die kolom waar hij moet komen.</li><li>Sleep pagina's naar boven of beneden om de volgorde te veranderen.</li><li>Een pagina te veel? Selecteer hem en druk op de Delete-toets.</li><li>Bewaar het bestand onder een nieuwe naam.</li></ol>
<img src="/blog/img/samenvoegen-nl.png" alt="Een pdf wordt tussen pagina 1 en 2 in de kolom met miniaturen gesleept" width="1360" height="820" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Let op de plek waar je loslaat.</strong> Controleer daarna in de kolom of alle pagina's erin zitten en goed staan. Moet je vaak grote bundels maken met bladwijzers of paginanummers, dan is een programma als PDF Expert handiger.</p>`
  },

  {
    date: "2027-03-01",
    slug: "bestanden-hernoemen",
    topic: "bestanden",
    platform: "Mac",
    builtin: true,
    intro: "Je hebt een map vol bestanden met namen als \"scan0043.pdf\" en ze moeten \"Productie 1\", \"Productie 2\" enzovoort heten.",
    type: "tip",
    app: "Finder",
    nodisc: true,
    icon: "icons/finder.png",
    title: "Twintig producties hernoemen in tien seconden",
    body: `<p>Je hebt een map vol bestanden met namen als "scan0043.pdf" en ze moeten "Productie 1", "Productie 2" enzovoort heten. Dat hoef je niet één voor één te doen. De Finder doet het in één keer.</p>
<p><strong>Zo werkt het</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Zet de bestanden in de juiste volgorde en selecteer ze allemaal.</li><li>Klik er met de rechtermuisknop op en kies "Wijzig naam".</li><li>Kies in het menu linksboven voor "Structuur".</li><li>Kies bij "Naamnotatie" voor "Naam en index".</li><li>Typ bij "Aangepaste notatie" het woord "Productie" met een spatie erachter en kies bij welk nummer je begint.</li><li>Kijk naar het voorbeeld onderin en klik op "Wijzig naam".</li></ol>
<img src="/blog/img/hernoemen-nl.png" alt="Links de oude bestandsnamen, rechts Productie 1 tot en met 4" width="1360" height="635" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>In hetzelfde venster kun je ook tekst vervangen of toevoegen. Zo zet je in één keer een dossiernummer vóór alle bestandsnamen.</p>
<p><strong>Ging het mis?</strong> Druk op Command + Z en alle oude namen staan terug. Controleer vooral of de volgorde klopt, want daar gaat het meestal fout.</p>`
  },

  {
    date: "2027-02-22",
    slug: "opdrachten",
    topic: "bediening",
    platform: "beide",
    builtin: true,
    intro: "Op je Mac en iPhone staat een app die veel mensen nooit openen: Opdrachten.",
    type: "tip",
    app: "Opdrachten",
    nodisc: true,
    icon: "icons/shortcuts.png",
    title: "Opdrachten: laat je Mac en iPhone het saaie werk doen",
    body: `<p>Op je Mac en iPhone staat een app die veel mensen nooit openen: Opdrachten. Daarmee zet je handelingen die je steeds herhaalt achter één knop. Je hoeft niet te kunnen programmeren. Je stapelt blokjes op elkaar, en elk blokje doet één ding.</p>
<p><strong>Wat je er in de praktijk mee kunt</strong></p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Onderweg naar zitting:</strong> één tik stuurt je kantoor een bericht, zet een focus aan en opent de route.</li><li><strong>Foto's naar pdf:</strong> selecteer een paar foto's van stukken en maak er één pdf van.</li><li><strong>Pdf verkleinen:</strong> een bijlage die te groot is voor de mail krijgt een kleinere bestandsgrootte.</li><li><strong>Tekst uit een afbeelding:</strong> maak een foto van een brief en zet de tekst meteen op je klembord.</li></ul>
<img src="/blog/img/opdrachten-nl.png" alt="De voorbeeldopdracht: ontvang foto's, maak er een pdf van en bewaar die" width="702" height="594" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Je eerste opdracht in vijf minuten</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open Opdrachten op je iPhone en tik op de plusknop. Zie je een vak om je opdracht te beschrijven, tik dan op "Wijzig".</li><li>Zoek "Maak pdf aan" en voeg die taak toe. Voeg daaronder "Bewaar bestand" toe.</li><li>Tik onderin op de i-knop en zet "Toon in deelpaneel" aan.</li><li>Tik bij "Maak pdf van" op "Invoer" en kies "Invoer opdracht".</li><li>Tik bovenaan op de naam en noem de opdracht bijvoorbeeld "Maak pdf".</li><li>Selecteer in Foto's een paar foto's, tik op de deelknop en kies je opdracht.</li></ol>
<p>Op de Mac kun je een opdracht ook vastzetten in de menubalk of gebruiken als snelle taak in de Finder. Heb je geen zin om zelf te bouwen, kijk dan in de Galerie: daar staan kant-en-klare voorbeelden.</p>
<p><strong>Automatiseringen</strong> gaan nog verder. Dan start een opdracht vanzelf, bijvoorbeeld op een vast tijdstip of als je op kantoor aankomt.</p>
<p><strong>Twee tips.</strong> Begin klein, met één handeling die je elke dag doet. En kijk bij opdrachten van anderen eerst welke blokjes erin zitten, want een opdracht kan ook gegevens versturen.</p>`
  },

  {
    date: "2027-02-15",
    slug: "apps-vergrendelen-iphone",
    topic: "privacy",
    platform: "iPhone",
    builtin: true,
    intro: "Je laat iemand een foto zien of geeft je telefoon even uit handen. Eén veeg verder staan je berichten en e-mail.",
    type: "tip",
    app: "iPhone",
    nodisc: true,
    icon: "icons/settings.png",
    title: "Vergrendel of verberg apps op je iPhone",
    body: `<p>Je laat iemand een foto zien of geeft je telefoon even uit handen. Eén veeg verder staan je berichten en e-mail. Je kunt apps daarom apart op slot zetten, zodat ze alleen met jouw gezicht, vingerafdruk of code opengaan.</p>
<p><strong>Zo vergrendel je een app</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Houd je vinger op het symbool van de app op je beginscherm.</li><li>Tik op "Vereis Face ID". Op sommige toestellen staat er "Vereis Touch ID" of "Vereis toegangscode".</li><li>Bevestig je keuze.</li></ol>
<img src="/blog/img/vergrendelen-nl.png" alt="De twee keuzes: een app vergrendelen of ook verbergen" width="1360" height="533" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>De inhoud van een vergrendelde app verschijnt ook niet meer in meldingen en zoekresultaten. Dat is precies wat je wilt als je telefoon op tafel ligt tijdens een bespreking.</p>
<p><strong>Verbergen gaat nog een stap verder.</strong> Kies je "Verberg en vereis Face ID", dan verdwijnt de app van je beginscherm en komt hij in de map "Verborgen" in de appbibliotheek. Let op: een verborgen app stuurt geen meldingen meer. Standaardapps van Apple kun je niet verbergen.</p>
<p>Mijn advies: vergrendel in elk geval de apps waarmee je met cliënten communiceert.</p>`
  },

  {
    date: "2027-02-08",
    slug: "documenten-scannen-iphone",
    topic: "documenten",
    platform: "iPhone",
    builtin: true,
    intro: "Een stuk dat je op zitting krijgt, een getekende volmacht, een bonnetje: je iPhone maakt er een nette pdf van.",
    type: "tip",
    app: "Notities en Bestanden",
    nodisc: true,
    icon: "icons/notes.png",
    title: "Documenten scannen met je iPhone, zonder extra app",
    body: `<p>Een stuk dat je op zitting krijgt, een getekende volmacht, een bonnetje: je iPhone maakt er een nette pdf van. Een aparte scan-app is niet nodig.</p>
<p><strong>Direct als pdf in een map</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open de app Bestanden.</li><li>Tik op de knop met de drie puntjes en kies "Scan documenten".</li><li>Houd je iPhone boven het papier. De foto wordt vanzelf genomen en rechtgetrokken.</li><li>Scan de volgende pagina's en bewaar het geheel als één bestand in de map die je wilt.</li></ol>
<img src="/blog/img/scannen-nl.png" alt="Het menu in de app Bestanden met de optie Scan documenten" width="702" height="521" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Of in een notitie</strong>: open een notitie, tik op de paperclip en kies "Scan documenten". Handig als je er meteen aantekeningen bij wilt maken. Je kunt een scan in Notities ook ondertekenen.</p>
<p><strong>Voor een goede scan:</strong> leg het papier op een donkere ondergrond, zorg voor licht van opzij en kies zwart-wit als het alleen om tekst gaat. Geef het bestand daarna meteen een duidelijke naam, want "Gescand document 14" vind je nooit meer terug.</p>`
  },

  {
    date: "2027-02-01",
    slug: "foto-delen-zonder-locatie",
    topic: "privacy",
    platform: "iPhone",
    builtin: true,
    intro: "Je iPhone slaat bij de meeste foto's op waar je ze hebt gemaakt. Stuur je zo'n foto door, dan kan de ontvanger die plek zien.",
    type: "tip",
    app: "Foto's",
    nodisc: true,
    icon: "icons/photos.png",
    title: "Deel een foto zonder je locatie mee te sturen",
    body: `<p>Je iPhone slaat bij de meeste foto's op waar je ze hebt gemaakt. Stuur je zo'n foto door, dan kan de ontvanger die plek zien. Bij een foto die je bij een cliënt thuis hebt genomen, wil je dat niet.</p>
<p><strong>Per foto, vlak voor het delen</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open Foto's en selecteer de foto of foto's.</li><li>Tik op de deelknop.</li><li>Tik bovenaan op "Opties".</li><li>Zet "Locatie" uit en deel de foto zoals je gewend bent.</li></ol>
<img src="/blog/img/fotolocatie-nl.png" alt="Het scherm Opties in de app Foto's, met Locatie uitgeschakeld" width="702" height="693" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>De foto op je eigen telefoon verandert niet. Alleen de kopie die je verstuurt, bevat geen locatie meer.</p>
<p><strong>Liever nooit een locatie opslaan?</strong> Ga naar "Instellingen" > "Privacy en beveiliging" > "Locatievoorzieningen" > "Camera" en kies "Nooit". Dat geldt alleen voor nieuwe foto's. Bedenk wel dat een locatie soms juist nuttig is, bijvoorbeeld als je later moet kunnen laten zien waar een foto is gemaakt.</p>`
  },

  {
    date: "2027-01-25",
    slug: "pdf-met-wachtwoord",
    topic: "privacy",
    platform: "Mac",
    builtin: true,
    intro: "Soms wil je een stuk mailen dat niet iedereen mag kunnen openen. Je hebt daar geen extra programma voor nodig: Voorvertoning kan een wachtwoord op een pdf zetten.",
    type: "tip",
    app: "Voorvertoning",
    nodisc: true,
    icon: "icons/preview.png",
    title: "Een pdf beveiligen met een wachtwoord",
    body: `<p>Soms wil je een stuk mailen dat niet iedereen mag kunnen openen. Je hebt daar geen extra programma voor nodig: Voorvertoning kan een wachtwoord op een pdf zetten.</p>
<p><strong>Zo werkt het</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open de pdf in Voorvertoning en kies "Archief" > "Exporteer als…".</li><li>Geef het bestand een andere naam, zodat je origineel onbeveiligd blijft.</li><li>Klik op "Bevoegdheden…".</li><li>Zet aan dat er een wachtwoord nodig is om het document te openen, en vul dat twee keer in.</li><li>Vul ook een eigenaarswachtwoord in. Daarmee bepaal je wie mag afdrukken, kopiëren of wijzigen.</li><li>Bevestig en klik op "Bewaar".</li></ol>
<img src="/blog/img/wachtwoord-nl.png" alt="Stuur het bestand per e-mail en het wachtwoord per telefoon of sms" width="1360" height="609" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Stuur het wachtwoord nooit in dezelfde e-mail.</strong> Geef het telefonisch door of stuur een sms. Bewaar het zelf ook, bijvoorbeeld in de app Wachtwoorden.</p>
<p>Een wachtwoord is een handig extra slot, geen vervanging voor beveiligd mailen. Gebruik je daar op kantoor een dienst voor, blijf dat dan vooral doen bij gevoelige stukken.</p>`
  },

  {
    date: "2027-01-18",
    slug: "pdf-zwartlakken",
    topic: "privacy",
    platform: "Mac",
    builtin: true,
    intro: "Een zwart vlak over een naam tekenen lijkt veilig, maar dat is het vaak niet.",
    type: "tip",
    app: "Voorvertoning",
    nodisc: true,
    icon: "icons/preview.png",
    title: "Een pdf écht zwartlakken op je Mac",
    body: `<p>Een zwart vlak over een naam tekenen lijkt veilig, maar dat is het vaak niet. De tekst zit er dan nog onder en is met kopiëren en plakken zo weer zichtbaar. Voorvertoning, het programma waarmee je Mac pdf's opent, heeft een functie die de tekst echt verwijdert: "Redigeer".</p>
<p><strong>Zo werkt het</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open de pdf in Voorvertoning en kies eerst "Archief" > "Dupliceer". Voorvertoning bewaart wijzigingen automatisch, dus werk altijd in een kopie.</li><li>Kies "Extra's" > "Redigeer".</li><li>Sleep over de tekst die weg moet. Die wordt zwart.</li><li>Bewaar het document en sluit het. Pas bij het sluiten is de tekst definitief verwijderd.</li></ol>
<img src="/blog/img/zwartlakken-nl.png" alt="Links is de naam onder het zwarte vlak nog te kopiëren, rechts is hij echt verwijderd" width="1360" height="590" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Controleer het altijd.</strong> Open de kopie opnieuw, zoek met Command + F op de naam die je hebt weggelakt en probeer de tekst onder een zwart vlak te kopiëren. Vind je niets, dan is het goed gegaan. Kijk bij een gescand stuk extra goed, en vergeet de bestandsnaam niet: daar staat ook vaak een naam in.</p>`
  },

  {
    date: "2027-01-11",
    slug: "zip-bestanden-opruimen",
    topic: "bestanden",
    platform: "Mac",
    builtin: true,
    intro: "Je krijgt een dossier als zip-bestand, dubbelklikt erop en de map met stukken verschijnt.",
    type: "tip",
    app: "Archiveringshulpprogramma",
    nodisc: true,
    icon: "icons/archiveringshulp.png",
    title: "Nooit meer dubbele zip-bestanden in je downloadmap",
    body: `<p>Je krijgt een dossier als zip-bestand, dubbelklikt erop en de map met stukken verschijnt. Alleen: het zip-bestand zelf blijft er gewoon naast staan. Na een paar maanden staat je downloadmap vol met bestanden die je allang hebt uitgepakt. Je Mac kan dat voortaan zelf opruimen. De instelling bestaat al jaren, maar zit in een programma dat bijna niemand ooit opent.</p>
<p><strong>Zo stel je het in</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75">
<li>Druk op Command + spatiebalk, typ "Archiveringshulpprogramma" en druk op Enter. Er verschijnt geen venster, alleen een menubalk bovenin.</li>
<li>Druk op Command + komma om de instellingen te openen.</li>
<li>Kies bij "Na uitpakken" voor "verplaats archief naar prullenmand".</li>
</ol>
<p>Klaar. Dubbelklik je voortaan op een zip-bestand, dan houd je alleen de uitgepakte map over.</p>
<p>In hetzelfde menu staat ook "verwijder archief". Dan is het zip-bestand meteen weg. Ik raad de prullenmand aan: heb je het origineel toch nog nodig, dan haal je het zo terug. Wil je dat de prullenmand zichzelf leegt, zet dan in de Finder-instellingen onder "Geavanceerd" aan dat onderdelen na 30 dagen worden verwijderd.</p>
<p>Wil je verder gaan en ook andere downloads automatisch laten sorteren? Kijk dan eens naar Hazel, dat ik eerder besprak. Het idee voor deze tip komt van <a href="https://9to5mac.com/2026/12/11/this-one-macos-setting-has-made-my-downloads-folder-much-less-cluttered/">9to5Mac</a>.</p>`
  },

  {
    date: "2027-01-04",
    slug: "soulver-rekenen",
    topic: "uren",
    platform: "Mac",
    intro: "Soms wil je even snel iets uitrekenen zonder een spreadsheet op te tuigen: een optelsom van posten, een rentebedrag, een verdeling van kosten.",
    type: "tip",
    app: "Soulver",
    icon: "icons/soulver.png",
    link: "https://soulver.app",
    title: "Soulver: een kladblok dat met je meerekent",
    body: `<p>Soms wil je even snel iets uitrekenen zonder een spreadsheet op te tuigen: een optelsom van posten, een rentebedrag, een verdeling van kosten. <a href="https://soulver.app">Soulver</a> is een kladblok waarin je gewoon in woorden rekent. Je typt "declaratie 2.500 + 21% btw" of "350 per uur × 6,5 uur", en het antwoord verschijnt direct naast je regel. Je rekensom blijft leesbaar staan, zodat je 'm later kunt aanpassen en kunt volgen hoe je tot een bedrag kwam.</p>
<p>Dat werkt veel prettiger dan een kale rekenmachine, waarop één tikfout je het overzicht kost. Je kunt tussenresultaten een naam geven en daarmee verder rekenen ("subtotaal", "btw"), bedragen met percentages combineren en zelfs met datums en valuta werken. Voor de praktijk is het handig bij het narekenen van een declaratie, het verdelen van kosten, het uitrekenen van wettelijke rente of een simpele termijnberekening. Soulver is een betaalde app, maar het is er eentje die je waarschijnlijk vaker opent dan je vooraf denkt — als een slim kladblok dat met je meedenkt in plaats van alleen een uitkomst te geven.</p>`
  },

  {
    date: "2027-01-02",
    slug: "software-voor-advocaten",
    topic: "achtergrond",
    platform: "beide",
    intro: "Wie zoekt naar software voor advocaten, vindt vooral grote pakketten. Die zijn nodig, maar ze zijn maar een deel van het verhaal.",
    type: "blog",
    title: "Welke software heeft een advocaat nodig?",
    body: `<p>Wie zoekt naar software voor advocaten, vindt vooral grote pakketten. Die zijn nodig, maar ze zijn maar een deel van het verhaal. Het werk van een advocaat bestaat uit honderden kleine handelingen per week, en daar helpt een pakket vaak niet bij.</p>
<p>Ik deel het op in twee lagen.</p>
<p><strong>De basis: een praktijkpakket</strong></p>
<p>Dossiers, tijdschrijven, declareren, je relaties. Dat heb je graag in één systeem, vooral als je kantoor er samen in werkt. Let bij de keuze vooral op twee dingen:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Werkt het op je telefoon?</strong> Niet alleen "er is een app", maar: kun je onderweg een dossier openen, een stuk lezen en je uren schrijven? Helaas zijn veel van de mobiele apps van veelgebruikte softwarepakketten geen uitblinkers.</li><li><strong>Past het bij jouw rechtsgebied?</strong> Een pakket voor de hele advocatuur is niet hetzelfde als een pakket voor jouw praktijk. Vraag naar de dingen die jij elke dag doet.</li></ul>
<p><strong>De laag erboven: kleine gereedschappen</strong></p>
<p>Hier win je de meeste tijd, en het kost weinig of niets.</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Standaardteksten.</strong> Typ een paar letters en er staat een hele alinea. Dat kan met <a href="/blog/tekstvervanging-macos/">Tekstvervanging</a>, dat al in je Mac zit, of bijvoorbeeld met een app als <a href="/blog/atext-standaardteksten/">aText</a>.</li><li><strong>Pdf's.</strong> Samenvoegen, zwartlakken, beveiligen met een wachtwoord. Veel daarvan kan je Mac al zelf: <a href="/blog/pdf-samenvoegen/">pdf's samenvoegen</a>, <a href="/blog/pdf-zwartlakken/">écht zwartlakken</a>, <a href="/blog/pdf-met-wachtwoord/">een pdf met een wachtwoord</a>. Voor meer is er onder meer <a href="/blog/pdf-expert/">PDF Expert</a>.</li><li><strong>Tijdschrijven.</strong> Uren die je niet meteen noteert, ben je kwijt. Je kunt eens kijken naar <a href="/blog/timing-declarabele-uren/">Timing</a>: dat houdt bij waar je aan werkt, zodat je achteraf niets hoeft te reconstrueren.</li><li><strong>Beveiliging.</strong> Vertrouwelijke stukken in de cloud kun je versleutelen met apps zoals <a href="/blog/cryptomator-versleutelen/">Cryptomator</a>. Wachtwoorden bewaar je in de app Wachtwoorden, die al op je Mac en iPhone staat.</li><li><strong>Onderweg.</strong> Een stuk scannen kan met je iPhone, <a href="/blog/documenten-scannen-iphone/">zonder extra app</a>. En met een <a href="/blog/focus/">focus voor de zitting</a> gaat je telefoon vanzelf op stil.</li></ul>
<p><strong>En een paar die ik zelf bouwde</strong></p>
<p>Omdat ik ze nergens vond:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><a href="/verhinderdata/">Verhinderdata</a> haalt je verhinderde dagen uit je agenda.</li><li><a href="/afstanden/">Afstanden</a> geeft de postcode en kilometers voor je declaratie.</li><li><a href="/qrfactuur/">QRfactuur</a> zet een betaal-QR op je factuur.</li><li><a href="https://ritlog.com">RitLog</a> houdt je ritten bij.</li></ul>
<p>Een goed pakket is de basis. Maar de tijd win je met de kleine dingen.</p>`
  },

  {
    date: "2027-01-02",
    slug: "qr-code-op-factuur",
    topic: "documenten",
    platform: "Mac",
    intro: "Met een betaal-QR op je factuur hoeft je cliënt niets over te tikken. Scannen, bevestigen, klaar.",
    type: "blog",
    icon: "icons/qrfactuur.png",
    title: "Een QR-code op je factuur: je cliënt betaalt in één scan",
    body: `<p>Een factuur betalen betekent voor je cliënt meestal: het rekeningnummer, het bedrag en het kenmerk overtikken in de bankapp. Dat kost moeite, en één tikfout en de betaling komt niet goed binnen.</p>
<p>Een betaal-QR lost dat op. Je cliënt opent de bankapp, scant de code, en alles staat goed ingevuld: je rekeningnummer, je naam, het bedrag en het factuurnummer. Hij hoeft alleen nog te bevestigen.</p>
<p><strong>Hoe werkt het?</strong></p>
<p>De QR-code volgt een Europese standaard voor overschrijvingen. De meeste Nederlandse bankapps kunnen hem lezen, waaronder ING, Rabobank, ABN AMRO, SNS, ASN, RegioBank, bunq, Knab en Triodos.</p>
<p><strong>Zo zet je hem op je factuur</strong></p>
<p>Dat kan met <a href="/qrfactuur/">QRfactuur</a>, een gratis app die ik voor de Mac heb gemaakt:</p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Sleep je factuur-pdf in het venster.</li><li>De app leest het bedrag en het factuurnummer uit de pdf.</li><li>Kies in welke hoek de QR-code komt.</li><li>Bewaar de factuur als pdf, met de QR erop.</li></ol>
<p>Alles gebeurt op je Mac. Je facturen gaan nergens heen.</p>
<p><strong>Het werkt ook andersom</strong></p>
<p>Krijg je zelf een factuur? Dan leest QRfactuur het rekeningnummer, het bedrag en het kenmerk uit de pdf en maakt er een QR-code van. Die scan je met je eigen bankapp. De app controleert het rekeningnummer op fouten, zodat een verkeerd gelezen cijfer opvalt. De betaling zelf bevestig je altijd in je bankapp.</p>
<p>Hoe makkelijker betalen is, hoe sneller je betaald wordt.</p>`
  },

  {
    date: "2027-01-02",
    slug: "verhinderdata",
    topic: "uren",
    platform: "beide",
    intro: "Verhinderdata zijn de dagen waarop je als advocaat niet kunt. Het probleem is niet het opgeven, maar het uitzoeken.",
    type: "blog",
    icon: "icons/verhinderdata.png",
    title: "Verhinderdata: wat zijn het, en hoe deel je ze snel met anderen?",
    body: `<p>Verhinderdata zijn de dagen waarop je als advocaat niet kunt, bijvoorbeeld omdat je al een zitting hebt, op vakantie bent of een vaste vrije dag hebt. Rechtbanken vragen erom, zodat een zitting op een dag kan worden gepland waarop jij er ook bij kunt zijn.</p>
<p>Het probleem is niet het opgeven. Het probleem is het uitzoeken.</p>
<p><strong>Zo gaat het meestal</strong></p>
<p>Je opent je agenda, bladert een paar maanden vooruit en schrijft op welke dagen vol zitten. Daarna maak je er een lijstje van, in een brief of een e-mail. Dat kost elke keer een kwartier, en je mist er makkelijk een.</p>
<p><strong>Zo kan het sneller</strong></p>
<p>Met <a href="/verhinderdata/">Verhinderdata</a>, een gratis app voor Mac en iPhone die ik heb gemaakt:</p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Kies een periode, bijvoorbeeld de komende drie maanden.</li><li>De app leest je agenda en zet alle dagen met afspraken op een rij.</li><li>Aaneengesloten dagen worden één blok, bijvoorbeeld "3 t/m 7 maart".</li><li>Kopieer het overzicht en plak het in je brief of e-mail.</li></ol>
<p>Je kunt ook instellen welke agenda's meetellen, welke afspraken niet (bijvoorbeeld alles met "lunch" in de titel) en welke weekdagen altijd vrij zijn.</p>
<p><strong>Voor het hele kantoor</strong></p>
<p>Houdt het secretariaat de verhinderdata van meerdere advocaten bij? Dan voeg je iedereen toe met de eigen agenda's. Je haalt ze in één keer op, voor één advocaat, voor iedereen of voor een combinatie. Bij elke datum zie je wie er niet kan.</p>
<p>De app werkt met de agenda's op je Mac, ook met Outlook. Alles blijft op je eigen apparaat.</p>`
  },

  {
    date: "2027-01-02",
    slug: "declarabele-uren-bijhouden",
    topic: "uren",
    platform: "beide",
    intro: "Bijna elke advocaat schrijft minder uren dan hij werkt. Drie manieren om minder te laten liggen.",
    type: "blog",
    icon: "icons/timing.png",
    title: "Declarabele uren bijhouden: zo laat je minder liggen",
    body: `<p>Bijna elke advocaat schrijft minder uren dan hij werkt. Niet omdat hij niet hard werkt, maar omdat hij het niet meteen opschrijft. Een telefoontje van tien minuten, een mail tussendoor, een stuk dat je even doorleest. Aan het eind van de dag weet je het niet meer.</p>
<p>Drie manieren die werken.</p>
<p><strong>1. Meteen schrijven</strong></p>
<p>De beste manier, en de moeilijkste. Werk je in een praktijkpakket met een app op je telefoon? Schrijf je tijd dan direct na een gesprek of zitting, nog in de gang. Twintig seconden nu scheelt tien minuten zoeken straks.</p>
<p><strong>2. Laat je computer het bijhouden</strong></p>
<p>Een app als <a href="/blog/timing-declarabele-uren/">Timing</a> houdt op je Mac bij aan welke documenten, mails en websites je werkt. Aan het eind van de dag zie je een tijdlijn en wijs je de blokken toe aan je dossiers. Geen timers die je vergeet aan of uit te zetten.</p>
<p><strong>3. Een vast moment per dag</strong></p>
<p>Zet een herinnering om vijf uur: uren schrijven. Vijf minuten, elke dag. Loop je agenda, je verzonden mail en je belgeschiedenis langs. Daar staat bijna alles wat je deed.</p>
<p><strong>Wat niet werkt</strong></p>
<p>Aan het eind van de week of de maand alles reconstrueren. Je vergeet de kleine dingen, en juist die tellen op. Tien minuten per dag is aan het eind van het jaar al gauw veertig uur.</p>`
  },

  {
    date: "2027-01-02",
    slug: "afstand-postcodes-berekenen",
    topic: "uren",
    platform: "Mac",
    intro: "Voor een declaratie bij de Raad voor Rechtsbijstand heb je de postcode en soms de kilometers nodig. Dat kan sneller dan elke keer opzoeken.",
    type: "blog",
    icon: "icons/afstanden.png",
    title: "De afstand tussen twee postcodes berekenen, voor je declaratie",
    body: `<p>Declareer je een strafzaak of piketzaak bij de Raad voor Rechtsbijstand, dan heb je de postcode van de locatie nodig. Bij een piketzaak ook de kilometers van je kantoor naar die locatie. Dat zoek je elke keer opnieuw op: het adres van het politiebureau, de postcode, en dan een routeplanner voor de afstand.</p>
<p>Dat kan sneller.</p>
<p><strong>Met Afstanden staat het in je menubalk</strong></p>
<a href="/afstanden/">Afstanden</a> is een gratis app voor de Mac die ik hiervoor heb gemaakt:
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Klik op het icoon in je menubalk.</li><li>Typ een naam, plaats of afkorting, zoals CZO of APU.</li><li>Je ziet meteen de postcode en de rij-afstand vanaf je kantoor.</li><li>Klik erop, en het staat op je klembord. Plak het in je declaratie op Mijn RvR.</li></ol>
<p><strong>Alle locaties staan er al in</strong></p>
<p>Met één tik haal je complete lijsten binnen:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>de Hoge Raad, alle rechtbanken, gerechtshoven, kantonlocaties en parketten;</li><li>alle PI's, JJI's en FPC's;</li><li>alle politiebureaus van Nederland.</li></ul>
<p>Daarna rekent de app de afstanden uit vanaf jouw kantooradres, via Apple Kaarten. Je kunt ook eigen locaties toevoegen en locaties eigen zoektermen geven.</p>
<p><strong>Rij je veel voor je werk?</strong></p>
<p>Dan is <a href="https://ritlog.com">RitLog</a> misschien ook iets voor je. Daarmee houd je je ritten bij op je iPhone, met kilometerstanden en vergoeding.</p>`
  },

  {
    date: "2027-01-01",
    slug: "een-goed-2027",
    topic: "achtergrond",
    intro: "Een half jaar geleden begon ik deze site. Een terugblik, en een goed 2027 gewenst.",
    type: "blog",
    title: "Een goed 2027",
    body: `<p>Een half jaar geleden begon ik deze site. Het idee was eenvoudig: ik maak apps die ik zelf in mijn praktijk nodig heb, en ik deel ze met collega's. Daarnaast schrijf ik elke week een tip over apps die het werk lichter maken.</p>
<p>Inmiddels staan er vier apps: <a href="/verhinderdata/">Verhinderdata</a>, <a href="/afstanden/">Afstanden</a>, <a href="/qrfactuur/">QRfactuur</a> en <a href="https://ritlog.com">RitLog</a>. En er verschenen 29 berichten, van standaardteksten met <a href="/blog/atext-standaardteksten/">aText</a> tot het <a href="/blog/swish-vensters-ordenen/">ordenen van vensters</a> en het <a href="/blog/nieuwe-mac-instellen/">instellen van een nieuwe Mac</a>.</p>
<p>Bijna al die tips komen voort uit hetzelfde inzicht. Het werk van een advocaat bestaat voor een groot deel uit kleine handelingen die steeds terugkomen. Elke handeling die je niet meer zelf hoeft te doen, is tijd voor je cliënt.</p>
<p>Dat blijft in 2027 het uitgangspunt. De tips gaan door, elke maandag.</p>
<p>Dank aan iedereen die een app probeerde of een tip doorstuurde. Ik wens je een goed en gezond 2027.</p>`
  },

  {
    date: "2026-12-28",
    slug: "nieuwe-mac-instellen",
    topic: "achtergrond",
    platform: "Mac",
    builtin: true,
    intro: "Je hebt je nieuwe Mac binnen. Wat nu? Mijn tips om snel aan de slag te gaan.",
    type: "blog",
    icon: "icons/settings.png",
    title: "Je nieuwe Mac is binnen. Wat nu?",
    body: `<p>Je hebt je nieuwe Mac binnen. Wat nu? Mijn tips om snel aan de slag te gaan.</p>
<p>Hoe je nieuwe Mac standaard staat ingesteld, is misschien niet hoe jij zelf graag werkt. Voor mij geldt dat in ieder geval. Direct na het uitpakken stel ik eerst alles in zoals ik het graag heb.</p>
<p><strong>De instellingen</strong></p>
<p><strong>Donkere modus.</strong> Bij "Weergave" kies ik "Donker". Smaak, ik weet het. Maar wie 's avonds nog een processtuk afmaakt, kijkt liever niet in een lichtbak.</p>
<p><strong>De snelheid van trackpad en muis.</strong> Standaard staat de aanwijzer te traag. Veel te traag. Bij "Trackpad" en bij "Muis" schuif ik de aanwijzersnelheid flink omhoog. Het kleinste verschil met het grootste effect: je merkt het bij elke beweging, de hele dag.</p>
<p><strong>Tikken om te klikken.</strong> Ook bij "Trackpad". Een lichte tik in plaats van een klik. Wie het een week gewend is, begrijpt niet meer waarom het niet standaard aanstaat.</p>
<p><strong>Tikken met twee vingers.</strong> Bij "Secundaire klik" kies ik "Klik of tik met twee vingers". Het rechtermuismenu – "Kopieer", "Wijzig naam", "Open met" – zit dan onder twee vingertoppen.</p>
<p><strong>Slepen met drie vingers.</strong> Een venster verschuiven of een bestand naar een map slepen, zonder het trackpad ingedrukt te houden: je glijdt er met drie vingers overheen. Dat is zo prettig dat het verbaast waar Apple de instelling heeft verstopt. Niet bij "Trackpad", waar je hem zoekt, maar bij "Toegankelijkheid" > "Aanwijzerbediening" > "Trackpadopties". Zet "Gebruik trackpad om te slepen" aan en kies "Slepen met drie vingers".</p>
<p><strong>Actieve hoeken.</strong> Mijn favoriet. Bij "Bureaublad en Dock" > "Actieve hoeken" geef je elke schermhoek een taak. Aanwijzer de hoek in, en het gebeurt.</p>
<p>Zo heb ik ze zelf ingesteld. Welke taak je aan welke hoek geeft, kies je natuurlijk naar eigen voorkeur.</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Linksboven: <strong>Mission Control</strong>. Alle open vensters naast elkaar.</li><li>Linksonder: <strong>Programmavensters</strong>. Alleen de vensters van de app waarin je zit – handig met vijf Word-documenten open.</li><li>Rechtsonder: <strong>Bureaublad</strong>. Alles schuift opzij.</li><li>Rechtsboven: <strong>niets</strong>.</li></ul>
<p>Die laatste is geen vergissing. Rechtsboven in de menubalk zitten de klok, het bedieningspaneel en een rij knoppen. Daar ben je voortdurend met de aanwijzer. Een actieve hoek op die plek gaat dus voortdurend af wanneer je dat niet wilt. Ik zou er gek van worden.</p>
<p><strong>Een rustig Dock.</strong> Bij "Bureaublad en Dock" zet ik "Toon voorgestelde en recente apps in Dock" uit. Anders verschijnen er apps in het Dock die je er niet zelf in hebt gezet, en schuift alles steeds een plekje op. Een Dock hoort voorspelbaar te zijn.</p>
<p><strong>Finder.</strong> De Finder is de archiefkast van de Mac. Vier instellingen maken hem een stuk overzichtelijker:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Bestandsextensies tonen.</strong> Bij Finder > "Instellingen" > "Geavanceerd" zet ik "Toon alle bestandsextensies" aan. Dan zie je meteen of je een .pdf of een .docx gaat versturen. Dat verschil doet ertoe.</li><li><strong>Padbalk en statusbalk.</strong> In het menu "Weergave" kies ik "Toon padbalk" en "Toon statusbalk". Onderin het venster zie je dan in welke map je zit, hoeveel bestanden erin staan en hoeveel ruimte er nog vrij is.</li><li><strong>Nieuwe vensters openen in je eigen map.</strong> Bij "Algemeen" kies je wat een nieuw Finder-venster laat zien. Niet "Recent", maar de map waarin je werkt – bij mij de dossiermap.</li><li><strong>Zoeken in de huidige map.</strong> Bij "Geavanceerd" zet ik "Bij uitvoeren van een zoekopdracht" op "Zoek in huidige map". Zoek je in een dossier, dan wil je resultaten uit dat dossier, niet van de hele Mac.</li></ul>
<p><strong>Apps die meteen opstarten.</strong> Bij "Algemeen" > "Inlogonderdelen" zet ik mijn vaste apps, zodat ze klaarstaan zodra de Mac aangaat.</p>
<p>Kijk dan ook meteen wat er al in die lijst staat. Apps die zichzelf ongevraagd toevoegen, horen er niet in – weg ermee. Maar de apps die je toch elke ochtend als eerste opent, kan de Mac net zo goed alvast zelf voor je openen.</p>
<p><strong>Touch ID en Apple Pay.</strong> Bij "Touch ID en wachtwoord" registreer ik mijn vingerafdruk. Ontgrendelen, wachtwoorden invullen, installaties goedkeuren: een vinger op de knop. Bij "Wallet en Apple Pay" voeg ik al mijn rekeningen toe. Betalen in de browser gaat dan op dezelfde manier.</p>
<p><strong>Wachtwoorden.</strong> Deze is het belangrijkst, en hij wordt het minst gebruikt. Nog altijd hebben veel mensen overal hetzelfde wachtwoord, of een lijstje in een notitie. Dat hoeft niet meer. Apple heeft er een eigen app voor, Wachtwoorden, en die staat al op je Mac. Hij bedenkt sterke wachtwoorden, onthoudt ze, vult ze in met je vingerafdruk en bewaart ook passkeys en de codes voor tweestapsverificatie. Zet bij je Apple-account onder "iCloud" ook "Wachtwoorden" aan, dan staan ze versleuteld op je iPhone en iPad. Gratis, ingebouwd en veilig.</p>
<p><strong>De apps</strong></p>
<p>Daarna installeer ik direct deze rij:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Proton Mail, Proton Drive en Proton VPN.</strong> E-mail, opslag en een beveiligde verbinding, van een Zwitsers bedrijf dat je gegevens versleutelt en zijn geld verdient met abonnementen – niet met jouw gegevens. Voor een advocaat is dat geen luxe.</li><li><strong>Signal en WhatsApp.</strong> Signal waar het kan. WhatsApp omdat cliënten het nu eenmaal gebruiken.</li><li><strong><a href="/blog/atext-standaardteksten/">aText</a>.</strong> Standaardteksten met een paar letters.</li><li><strong><a href="/blog/folder-quick-look/">Folder Quick Look</a> en <a href="/blog/folder-peek/">Folder Peek</a>.</strong> In een map kijken zonder hem te openen, en mappen als menu in de menubalk.</li><li><strong><a href="/blog/new-file-menu/">New File Menu</a>.</strong> Een nieuw, leeg document via het rechtermuismenu. Zeker als je gewend was op Windows te werken, zal dit je aangenaam bekend voorkomen.</li><li><strong><a href="/blog/tasktab-takenlijst/">TaskTab</a>.</strong> Mijn takenlijst, altijd binnen handbereik.</li><li><strong><a href="/blog/ice-menubalk/">Ice</a>.</strong> Een opgeruimde menubalk. Alleen de pictogrammen die je echt nodig hebt blijven zichtbaar.</li><li><strong>Mijn eigen apps:</strong> <a href="/verhinderdata/">Verhinderdata</a>, <a href="/afstanden/">Afstanden</a> en <a href="/qrfactuur/">QRfactuur</a>. Ik maakte ze omdat ik ze zelf nodig had. Dat is nog steeds de beste reden om een app te maken.</li></ul>
<p><strong>Nog een paar dingen</strong></p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Eerst bijwerken.</strong> Een nieuwe Mac heeft zelden de nieuwste versie van macOS. "Algemeen" > "Software-update".</li><li><strong>Zoek mijn Mac en FileVault.</strong> Kwijt is dan niet meteen weg: je kunt de Mac terugvinden of op afstand wissen. En zonder je wachtwoord is de schijf onleesbaar.</li><li><strong>Een back-up.</strong> Time Machine en een externe schijf. De eerste keer duurt lang. Daarna merk je er niets meer van, tot de dag dat je hem nodig hebt.</li></ul>
<p>Misschien een uurtje werk. Daarna is het geen nieuwe Mac meer. Het is jouw Mac.</p>`
  },

  {
    date: "2026-12-28",
    slug: "maccy-klembordgeschiedenis",
    topic: "typen",
    platform: "Mac",
    intro: "Hoe vaak kopieer je iets, plak je er iets anders overheen, en ben je dat eerste kwijt?",
    type: "tip",
    app: "Maccy",
    icon: "icons/maccy.png",
    link: "https://maccy.app",
    title: "Maccy: je klembordgeschiedenis binnen handbereik",
    body: `<p>Hoe vaak kopieer je iets, plak je er iets anders overheen, en ben je dat eerste kwijt? <a href="https://maccy.app">Maccy</a> onthoudt je klembordgeschiedenis, zodat je altijd terug kunt naar wat je eerder kopieerde. Eén sneltoets, en je ziet een lijstje van je laatste knipsels — tekst, links, een zaaknummer, een IBAN — waaruit je direct het juiste kiest.</p>
<p>Het klinkt klein, maar in de praktijk scheelt het de hele dag door. Bij het opstellen van een stuk kopieer je vaak meerdere dingen achter elkaar: een citaat, een vindplaats, een adres. Met Maccy hoef je niet steeds heen en weer te springen om elk item apart op te halen — je plakt ze in de volgorde die jou uitkomt. Je kunt zoeken in je geschiedenis en veelgebruikte fragmenten vastzetten. Maccy is gratis, open source en spaarzaam met systeembronnen; het draait onzichtbaar in je menubalk. Goed om te weten: je klembord kan gevoelige gegevens bevatten, dus je kunt instellen hoe lang de geschiedenis bewaard blijft en bepaalde items uitsluiten. Een eenvoudige tool die, eenmaal in gebruik, onmisbaar aanvoelt.</p>`
  },

  {
    date: "2026-12-21",
    slug: "shottr-schermafbeeldingen",
    topic: "typen",
    platform: "Mac",
    intro: "Een schermafbeelding maken doe je op de Mac zo, maar er iets mee dóén — een pijl zetten, een passage markeren, gevoelige gegevens wegvegen — is met de ingebouwde tools omslachtig.",
    type: "tip",
    app: "Shottr",
    icon: "icons/shottr.png",
    link: "https://shottr.cc",
    title: "Shottr: schermafbeeldingen maken, annoteren én OCR",
    body: `<p>Een schermafbeelding maken doe je op de Mac zo, maar er iets mee dóén — een pijl zetten, een passage markeren, gevoelige gegevens wegvegen — is met de ingebouwde tools omslachtig. <a href="https://shottr.cc">Shottr</a> maakt dat razendsnel. Je maakt een schermafbeelding en kunt er meteen in tekenen: pijlen, kaders, tekst, nummering, en een blur-gereedschap om namen of bedragen onleesbaar te maken voordat je iets deelt.</p>
<p>Twee functies springen eruit voor juridisch werk. De ingebouwde tekstherkenning (OCR) laat je tekst uit een afbeelding of scan kopiëren — handig als je snel een passage uit een gefotografeerd stuk wilt overnemen. En met de meetfunctie kun je exact aanwijzen, bijvoorbeeld in een plattegrond of tekening. Shottr is licht, pijlsnel en — fijn detail — gratis voor persoonlijk gebruik. Alles gebeurt lokaal op je Mac; er gaat niets naar een server. Voor wie regelmatig een stuk van het scherm moet vastleggen, annoteren en veilig delen, is dit een klein gereedschap dat je verrassend vaak zult gebruiken.</p>`
  },

  {
    date: "2026-12-14",
    slug: "raycast",
    topic: "bediening",
    platform: "Mac",
    intro: "Raycast vervangt de ingebouwde Spotlight-zoekbalk door een razendsnelle commandobalk die veel meer kan.",
    type: "tip",
    app: "Raycast",
    icon: "icons/raycast.png",
    link: "https://www.raycast.com",
    title: "Raycast: je hele Mac bedienen vanaf één balk",
    body: `<p><a href="https://www.raycast.com">Raycast</a> vervangt de ingebouwde Spotlight-zoekbalk door een razendsnelle commandobalk die veel meer kan. Met één sneltoets roep je 'm op en typ je wat je wilt: een app openen, een bestand zoeken, een berekening maken, je agenda checken, een tekstfragment plakken of een venster verplaatsen — zonder je handen van het toetsenbord te halen.</p>
<p>Waar het echt tijd bespaart, is de optelsom van kleine dingen. In plaats van met de muis door mappen en menu's te klikken, typ je een paar letters en ben je er. Je kunt vaste tekstblokken (snippets) instellen voor zinnen die je steeds opnieuw typt, een klembordgeschiedenis raadplegen, en met uitbreidingen koppelingen maken naar diensten die je gebruikt. Voor een drukke praktijk waarin je de hele dag schakelt tussen stukken, e-mail en agenda, houdt Raycast je in een rustige, toetsenbord-gedreven flow. De basis is gratis en in een paar minuten ingericht; je hoeft niet alles tegelijk te leren, maar kunt stap voor stap ontdekken welke commando's jou het meeste opleveren. Eenmaal gewend, wil je niet meer terug naar klikken.</p>`
  },

  {
    date: "2026-12-07",
    slug: "cryptomator-versleutelen",
    topic: "privacy",
    platform: "beide",
    intro: "Veel advocaten bewaren stukken in de cloud — iCloud, Dropbox, OneDrive — voor het gemak van overal toegang.",
    type: "tip",
    app: "Cryptomator",
    icon: "icons/cryptomator.png",
    link: "https://cryptomator.org",
    title: "Cryptomator: vertrouwelijke stukken versleuteld in de cloud",
    body: `<p>Veel advocaten bewaren stukken in de cloud — iCloud, Dropbox, OneDrive — voor het gemak van overal toegang. Maar vertrouwelijke dossiers zomaar bij een clouddienst neerzetten, voelt ongemakkelijk. <a href="https://cryptomator.org">Cryptomator</a> lost dat op: het versleutelt je bestanden vóórdat ze de deur uit gaan, zodat de clouddienst alleen onleesbare brij ziet. Jij werkt gewoon met een normale map (een "kluis"), en Cryptomator regelt de versleuteling op de achtergrond.</p>
<p>De sleutel ligt bij jou, beschermd met een wachtwoord dat je zelf kiest; niemand anders — ook de clouddienst niet — kan erbij. Dat sluit precies aan bij het beroepsgeheim en de eisen die je aan gegevensbescherming stelt. Cryptomator is gratis en open source, wat betekent dat de werking controleerbaar is en niet afhankelijk van de beloftes van één bedrijf. Het werkt op je Mac, maar ook op Windows, iPhone en Android, dus je opent je kluis overal. Het instellen is een kwestie van minuten: kluis aanmaken, wachtwoord kiezen, bestanden erin zetten. Voor wie de cloud wil gebruiken zonder zijn vertrouwelijkheid op te geven, is dit een geruststellende, laagdrempelige oplossing.</p>`
  },

  {
    date: "2026-11-30",
    slug: "timing-declarabele-uren",
    topic: "uren",
    platform: "Mac",
    intro: "Declarabele uren bijhouden is een noodzakelijk kwaad: je bent zo verdiept in een zaak dat je vergeet de teller te starten, en achteraf reconstrueren wordt giswerk.",
    type: "tip",
    app: "Timing",
    icon: "icons/timing.png",
    link: "https://timingapp.com",
    title: "Timing: declarabele uren zonder timers die je vergeet",
    body: `<p>Declarabele uren bijhouden is een noodzakelijk kwaad: je bent zo verdiept in een zaak dat je vergeet de teller te starten, en achteraf reconstrueren wordt giswerk. <a href="https://timingapp.com">Timing</a> draait dat om. De app registreert automatisch op de achtergrond waar je je tijd aan besteedt — welke documenten, apps en websites je gebruikt en hoe lang — zonder dat je zelf een timer hoeft te starten of stoppen.</p>
<p>Aan het eind van de dag of week zie je een helder overzicht en sleep je die blokken naar de juiste zaak of klant. Omdat de meting op feiten berust in plaats van op je geheugen, mis je veel minder uren — en dat tikt aan. Je kunt projecten en tarieven instellen en een nette rapportage exporteren voor je administratie. Alles blijft lokaal op je Mac; Timing stuurt je activiteit niet naar een externe server, wat voor vertrouwelijk werk belangrijk is. Het is een betaalde app, maar voor wie op uurbasis werkt, verdient nauwkeurige tijdregistratie zichzelf snel terug. Geen timers meer die je vergeet — gewoon werken, en achteraf bijboeken wat je werkelijk hebt gedaan.</p>`
  },

  {
    date: "2026-11-23",
    slug: "hazel-downloadmap",
    topic: "bestanden",
    platform: "Mac",
    intro: "Je downloadmap is waarschijnlijk een chaos: bonnetjes, processtukken, scans en screenshots die zich opstapelen tot je er niets meer in terugvindt.",
    type: "tip",
    app: "Hazel",
    icon: "icons/hazel.png",
    link: "https://www.noodlesoft.com",
    title: "Hazel: je downloadmap die zichzelf opruimt",
    body: `<p>Je downloadmap is waarschijnlijk een chaos: bonnetjes, processtukken, scans en screenshots die zich opstapelen tot je er niets meer in terugvindt. <a href="https://www.noodlesoft.com">Hazel</a> ruimt dat automatisch voor je op. Je stelt eenvoudige regels in — "als een bestand 'factuur' heet, verplaats het naar map Administratie" of "als er een zaaknummer in de naam staat, zet het in de juiste dossiermap" — en Hazel voert ze op de achtergrond uit zodra er een bestand binnenkomt.</p>
<p>Het mooie is dat je geen enkele programmeerkennis nodig hebt: je bouwt de regels met keuzemenu's. Je kunt bestanden laten hernoemen volgens een vast patroon (bijvoorbeeld datum + omschrijving), sorteren op type, oude bestanden archiveren of de prullenbak periodiek legen. Voor wie met een vaste mappenstructuur per dossier werkt, is dat goud waard: je downloadt een stuk, en het staat even later vanzelf op de juiste plek, netjes hernoemd. Je bespaart er elke week kleine handelingen mee die samen flink oplopen. Hazel draait stil op de achtergrond en vraagt na het instellen vrijwel geen aandacht meer — precies wat je wilt van een opruimhulp.</p>`
  },

  {
    date: "2026-11-16",
    slug: "devonthink-dossierstukken",
    topic: "documenten",
    platform: "Mac",
    intro: "Wie jaren praktijk voert, verzamelt bergen digitale stukken: processtukken, jurisprudentie, correspondentie, scans.",
    type: "tip",
    app: "DEVONthink",
    icon: "icons/devonthink.png",
    link: "https://www.devontechnologies.com/apps/devonthink",
    title: "DEVONthink: al je dossierstukken in één doorzoekbare database",
    body: `<p>Wie jaren praktijk voert, verzamelt bergen digitale stukken: processtukken, jurisprudentie, correspondentie, scans. <a href="https://www.devontechnologies.com/apps/devonthink">DEVONthink</a> is een krachtige documentdatabase die al dat materiaal op één plek bewaart, doorzoekbaar maakt en slim ordent. Je sleept bestanden erin — PDF's, e-mails, webpagina's, notities — en de app houdt alles overzichtelijk in mappen en groepen, met een razendsnelle zoekfunctie die ook ín de tekst van je documenten kijkt.</p>
<p>Voor de juridische praktijk zijn twee dingen bijzonder nuttig. Ten eerste de ingebouwde OCR: gescande stukken worden automatisch doorzoekbaar, zodat je later op een naam of zaaknummer kunt zoeken in plaats van map voor map te spitten. Ten tweede de slimme groepen, die verwante documenten bij elkaar brengen — handig als een dossier uit tientallen losse stukken bestaat. Alles staat lokaal op je Mac (met optionele versleutelde synchronisatie), wat prettig aansluit bij het beroepsgeheim. DEVONthink is niet de goedkoopste of de simpelste app, en je moet even de tijd nemen om 'm in te richten. Maar wie serieus veel stukken beheert, krijgt er een digitaal archief voor terug dat meegroeit met je praktijk.</p>`
  },

  {
    date: "2026-11-09",
    slug: "tasktab-takenlijst",
    topic: "bediening",
    platform: "Mac",
    intro: "Een advocaat jongleert de hele dag met losse to-do's: een termijn die loopt, een cliënt die teruggebeld moet worden, een stuk dat nog de deur uit moet.",
    type: "tip",
    app: "TaskTab",
    icon: "icons/tasktab.png",
    link: "https://fiplab.com/apps/task-tab-for-mac",
    title: "TaskTab: je takenlijst binnen handbereik in de menubalk",
    body: `<p>Een advocaat jongleert de hele dag met losse to-do's: een termijn die loopt, een cliënt die teruggebeld moet worden, een stuk dat nog de deur uit moet. TaskTab houdt die lijst binnen handbereik vanuit je menubalk — één klik of een sneltoets, en je voegt iets toe of vinkt iets af, zonder een apart programma te openen of je werk te onderbreken.</p>
<p>Het is bewust simpel: taken toevoegen, afvinken, herordenen, en desgewenst een teller in de menubalk die laat zien hoeveel er nog openstaan. Je taken synchroniseren via iCloud naar je andere Macs, zodat je lijst overal hetzelfde is. Geen ingewikkeld projectsysteem met mappen en labels, maar precies genoeg om door de dag te komen. Voor wie de losse eindjes van een drukke praktijk overzichtelijk wil houden zonder een zwaar takenpakket op te tuigen, is dit een rustgevende, lichte oplossing die altijd één blik weg is.</p>`
  },

  {
    date: "2026-11-02",
    slug: "alttab-wisselen-tussen-vensters",
    topic: "bediening",
    platform: "Mac",
    intro: "Wie veel stukken tegelijk open heeft — een dagvaarding, het procesdossier, een browser met rechtspraak.nl — kent het ongemak van ⌘-Tab op de Mac: die wisselt tussen apps…",
    type: "tip",
    app: "AltTab",
    icon: "icons/alttab.png",
    link: "https://alt-tab-macos.netlify.app",
    title: "AltTab: wisselen tussen vensters zoals op Windows",
    body: `<p>Wie veel stukken tegelijk open heeft — een dagvaarding, het procesdossier, een browser met rechtspraak.nl — kent het ongemak van ⌘-Tab op de Mac: die wisselt tussen apps, niet tussen losse vensters. Heb je drie Word-documenten open, dan kom je er met ⌘-Tab niet gericht uit.</p>
<p>AltTab lost dat op. Met ⌥-Tab krijg je, net als op Windows, een overzicht met miniaturen van álle open vensters en spring je direct naar het juiste. Je ziet in één oogopslag wat waar staat, in plaats van blind te raden. AltTab is gratis, open source en in een paar tikken ingesteld; je kunt zelf de sneltoets en de weergave aanpassen. Samen met DockDoor (zie die tip) maakt het schakelen tussen documenten op de Mac eindelijk net zo vlot als velen van Windows gewend zijn. Voor wie de hele dag tussen stukken werkt, scheelt het verrassend veel tijd.</p>`
  },

  {
    date: "2026-10-26",
    slug: "waarom-een-mac",
    topic: "achtergrond",
    platform: "Mac",
    intro: "Er staat hier nog een Mac mini uit 2010. Daarnaast een MacBook Air uit 2013. En op een iPad Pro uit 2018 werk ik nog steeds met plezier.",
    type: "blog",
    icon: "icons/apple.png",
    title: "Waarom een Mac",
    body: `<p>Er staat hier nog een Mac mini uit 2010. Daarnaast een MacBook Air uit 2013. En op een iPad Pro uit 2018 werk ik nog steeds met plezier. De apparaten gaan langer mee dan je ze redelijkerwijs zult gebruiken.</p>
<p>Een Mac werkt jarenlang vlot en krijgt lang updates. En hij hangt veel minder vaak vast op precies het verkeerde moment – vlak voor een deadline, of ter zitting.</p>
<p>Dan de veiligheid. Voor een advocaat weegt die het zwaarst.</p>
<p>Apps draaien afgeschermd van elkaar. De schijf is standaard versleuteld. En Apple verdient zijn geld met hardware, niet met <em>jouw</em> gegevens. Wie het beroepsgeheim serieus neemt, begint daar.</p>
<p>Minstens zo belangrijk is hoe prettig het systeem werkt. Apple besteedt enorme aandacht aan detail en bedieningsgemak. Niet als opsmuk. Steve Jobs zei het korter: "design is how it works".</p>
<p>Functies die vanzelf op hun plek vallen, schelen je elke dag kleine frustraties – en kleine frustraties, elke dag, zijn geen kleine frustraties.</p>
<p>De apparaten werken naadloos samen. Kopieer een alinea op je iPhone en plak hem op je Mac. De bestanden op het bureaublad van je Mac open je ook op je iPhone en je iPad. Etc.</p>
<p>Daar is iets nieuws bij gekomen. Veel van de interessantste AI-toepassingen verschijnen tegenwoordig eerst voor de Mac, draaien op Apples eigen chips en blijven lokaal op je apparaat. <em>Lokaal</em> is het woord waar het om gaat. In sommige van mijn eigen tools gebruik ik de lokale AI van Apple, en voor vertrouwelijke informatie is dat een zegen: er gaat niets naar een server van een derde.</p>
<p>Het bezwaar dat ik van collega's het vaakst hoor: veel mensen gebruiken Windows, het is de standaard. Dat veel mensen Windows gebruiken, klopt. Maar inmiddels gebruiken ook enorm veel mensen een Mac. Als argument gaat "de standaard" al jaren niet meer op.</p>
<p>Geen enkel systeem is perfect. Voor de juridische praktijk komt dit het dichtst in de buurt.</p>`
  },

  {
    date: "2026-10-19",
    slug: "apple-kaarten",
    topic: "achtergrond",
    platform: "beide",
    intro: "Een adres opzoeken, of de reistijd naar een zitting: ooit greep ik automatisch naar Google Maps. Nu niet meer. Mijn standaard is Apple Kaarten.",
    type: "blog",
    icon: "icons/maps.png",
    title: "Waarom ik Apple Kaarten gebruik",
    body: `<p>Een adres opzoeken, of de reistijd naar een zitting: ooit greep ik automatisch naar Google Maps. Nu niet meer. Mijn standaard is <a href="https://www.apple.com/maps/">Apple Kaarten</a>.</p>
<p>Daar heb ik twee redenen voor: privacy en de betere interface.</p>
<p>Eerst de privacy.</p>
<p>Wie ergens een route naartoe zoekt, vertelt waar hij heen gaat. Bij een advocaat kan dat een cliënt zijn, een penitentiaire inrichting of een wederpartij. Apple koppelt die zoekopdrachten niet aan je account, maar aan willekeurige codes die steeds wisselen. De precieze locatie van waaruit je zocht, wordt <a href="https://www.apple.com/privacy/features/">binnen 24 uur vervangen door een minder precieze</a>. Apple heeft dus geen profiel van waar je bent geweest en wat je hebt gezocht. Voor wie beroepshalve met vertrouwelijke zaken werkt, hoort dat zo.</p>
<p>Dan de interface. Die is bij Apple Kaarten rustiger en duidelijker. Je ziet de kaart en de route, zonder een berg overbodige informatie eromheen. Voor iets wat je elke dag gebruikt, is dat geen bijzaak.</p>
<p>Google Maps is nog steeds beter in uitgebreide bedrijfsinformatie en reviews. Zoek je een restaurant, dan telt dat. Zoek je een rechtbank, dan niet.</p>
<p>En verder is het verschil klein geworden. Kaartmateriaal, routes en reistijden zijn ruim voldoende voor dagelijks gebruik, en op de Mac en de iPhone werkt alles naadloos samen. Mijn eigen apps Afstanden en RitLog draaien op dezelfde kaarttechnologie van Apple. Dat is geen toeval.</p>
<p>Het beroepsgeheim houdt niet op bij het dossier. Het strekt zich uit over alles wat we doen – ook over onze reisbewegingen.</p>`
  },

  {
    date: "2026-10-12",
    slug: "goodnotes-aantekeningen",
    topic: "documenten",
    platform: "beide",
    intro: "Wie het prettig vindt om met de hand aantekeningen te maken, maar het papier wil loslaten, zit met GoodNotes goed — vooral in combinatie met een iPad en een Apple Pencil.",
    type: "tip",
    app: "GoodNotes",
    icon: "icons/goodnotes.png",
    link: "https://www.goodnotes.com",
    title: "GoodNotes: met de hand aantekeningen maken op je dossier",
    body: `<p>Wie het prettig vindt om met de hand aantekeningen te maken, maar het papier wil loslaten, zit met GoodNotes goed — vooral in combinatie met een iPad en een Apple Pencil. Je importeert een pdf van een processtuk of dossier en schrijft, markeert en tekent er met de hand overheen, alsof je op papier werkt.</p>
<p>Ter zitting is dat ideaal: je hebt je hele dossier digitaal bij je, doorzoekbaar, en je handgeschreven notities staan meteen bij het juiste stuk. Geschreven tekst is bovendien doorzoekbaar, en alles synchroniseert naar je andere apparaten. Voor advocaten die graag schrijven maar af willen van stapels papier, is het de meest natuurlijke overstap naar digitaal werken — zonder het gevoel kwijt te raken dat een pen je geeft.</p>`
  },

  {
    date: "2026-10-05",
    slug: "tekstvervanging-macos",
    topic: "typen",
    platform: "Mac",
    builtin: true,
    intro: "Voor je een app installeert: macOS heeft zelf een handige tekstvervanging aan boord.",
    type: "tip",
    app: "macOS Tekstvervanging",
    nodisc: true,
    icon: "icons/tekstvervanging.png",
    link: "https://support.apple.com/guide/mac-help/replace-text-punctuation-documents-mac-mh35735/mac",
    title: "Gratis ingebouwd: Tekstvervanging in macOS",
    body: `<p>Voor je een app installeert: macOS heeft zelf een handige tekstvervanging aan boord. Via Systeeminstellingen → Toetsenbord → Tekstvervanging stel je afkortingen in die automatisch worden uitgeschreven. Typ je <em>mvg</em>, dan maakt je Mac er 'Met vriendelijke groet' van; <em>tel</em> wordt je telefoonnummer.</p>
<p>Het werkt in de meeste Apple-programma's en synchroniseert via iCloud naar je iPhone en iPad, zodat je afkortingen overal hetzelfde zijn. Voor wie net begint is dit de makkelijkste manier om tijd te winnen met vaste teksten, zonder extra software. Loop je tegen de grenzen aan — opmaak, langere fragmenten, meer logica — dan is een app als aText de volgende stap (zie die tip). Maar verbaas je hoe ver je komt met deze gratis functie die al op je Mac staat.</p>`
  },

  {
    date: "2026-09-28",
    slug: "swish-vensters-ordenen",
    topic: "bediening",
    platform: "Mac",
    intro: "Swish laat je vensters beheren met simpele veegbewegingen op je trackpad.",
    type: "tip",
    app: "Swish",
    icon: "icons/swish-tegel.png",
    link: "https://highlyopinionated.co/swish/",
    title: "Swish: vensters ordenen met trackpad-gebaren",
    body: `<p>Swish laat je vensters beheren met simpele veegbewegingen op je trackpad. Veeg met twee vingers over de titelbalk van een venster naar links, en het neemt netjes de linkerhelft van je scherm in; naar boven voor schermvullend; naar beneden om te minimaliseren. Je hoeft geen knopjes meer te zoeken.</p>
<p>Voor juridisch werk is het verdelen van je scherm goud waard: het procesdossier links, je conceptstuk rechts, en je hoeft niet meer eindeloos te schakelen. Eenmaal in de vingers gaat het sneller dan welke knop of sneltoets dan ook. Swish is een eenmalige aankoop, en het verandert merkbaar hoe vlot je met meerdere documenten tegelijk werkt — wat voor advocaten eerder regel dan uitzondering is.</p>`
  },

  {
    date: "2026-09-21",
    slug: "onlyoffice",
    topic: "documenten",
    platform: "Mac",
    intro: "OnlyOffice is een gratis kantoorpakket dat opvalt door één ding dat er voor juristen echt toe doet: het gaat goed om met Word-bestanden (.docx) en houdt de opmaak netjes intact.",
    type: "tip",
    app: "OnlyOffice",
    icon: "icons/onlyoffice.png",
    link: "https://www.onlyoffice.com",
    title: "OnlyOffice: een gratis pakket dat met Word-bestanden overweg kan",
    body: `<p>OnlyOffice is een gratis kantoorpakket dat opvalt door één ding dat er voor juristen echt toe doet: het gaat goed om met Word-bestanden (.docx) en houdt de opmaak netjes intact. Juist bij processtukken met kopjes, nummering en voetnoten is dat cruciaal.</p>
<p>Je hebt teksten, rekenbladen en presentaties in één programma, met een vertrouwde indeling. Voor wie incidenteel een document opent of opstelt is het een prima volwaardig alternatief; werk je in een groot kantoor met een vaste Office-omgeving, dan ligt aansluiten daarbij meer voor de hand. Maar als zelfstandige of klein kantoor scheelt het een terugkerende abonnementspost, zonder dat je inlevert op uitwisselbaarheid met de rest van de juridische wereld.</p>
<p>Er is ook een principiëlere kant. We spreken steeds vaker over digitale soevereiniteit, maar in de praktijk grijpen de meesten van ons automatisch terug naar Microsoft. Digitale autonomie begint bij jezelf: door bewust voor een alternatief te kiezen, ook als dat even wennen is. OnlyOffice is een laagdrempelige manier om die stap te zetten zonder je werk op het spel te zetten.</p>`
  },

  {
    date: "2026-09-14",
    slug: "new-file-menu",
    topic: "bestanden",
    platform: "Mac",
    intro: "Op de Mac is iets simpels verrassend omslachtig: even een leeg tekstbestand of Word-document aanmaken in de map waar je al bent.",
    type: "tip",
    app: "New File Menu",
    icon: "icons/newfilemenu.png",
    link: "https://apps.apple.com/nl/app/new-file-menu/id1064959555?mt=12",
    title: "New File Menu: een nieuw bestand maken met rechtermuisklik",
    body: `<p>Op de Mac is iets simpels verrassend omslachtig: even een leeg tekstbestand of Word-document aanmaken in de map waar je al bent. Je moet eerst het programma openen, dan opslaan, dan de juiste map opzoeken. New File Menu voegt aan het rechtermuisklik-menu in Finder een optie toe om direct een nieuw bestand te maken — een leeg tekstbestand, Word, Excel, een nieuwe map vanuit je selectie, en meer.</p>
<p>Klein, maar je merkt meteen hoe vaak je het nodig had. Vooral als je per dossier snel een notitie of werkbestand wilt aanmaken op precies de juiste plek, scheelt het telkens een handvol klikken. Een typisch voorbeeld van een hulpmiddel dat één ergernis wegneemt en daarna gewoon stil zijn werk doet.</p>`
  },

  {
    date: "2026-09-07",
    slug: "iina-mediaspeler",
    topic: "documenten",
    platform: "Mac",
    intro: "In steeds meer zaken zit beeldmateriaal: camerabeelden, een geluidsopname, een filmpje uit een telefoon.",
    type: "tip",
    app: "IINA",
    icon: "icons/iina.png",
    link: "https://iina.io",
    title: "IINA: de mediaspeler voor al je dossiervideo's",
    body: `<p>In steeds meer zaken zit beeldmateriaal: camerabeelden, een geluidsopname, een filmpje uit een telefoon. De standaard QuickTime-speler van de Mac kan veel formaten niet afspelen, waardoor je vastloopt op precies het bestand dat je nodig hebt. IINA speelt vrijwel alles af, is gratis en open source en voelt aan als een echte Mac-app.</p>
<p>Voor juridisch werk zijn vooral de details handig: je kunt beeld voor beeld door een fragment stappen, de snelheid vertragen, nauwkeurig naar een tijdstip springen en een schermafbeelding maken van een specifiek moment. Zo verwijs je in een processtuk naar het juiste tijdstempel zonder gedoe. Als je regelmatig met videomateriaal uit dossiers werkt, is IINA onmisbaar.</p>`
  },

  {
    date: "2026-08-31",
    slug: "folder-quick-look",
    topic: "bestanden",
    platform: "Mac",
    intro: "De spatiebalk-voorvertoning (Quick Look) van de Mac is heerlijk: selecteer een bestand in Finder, druk op de spatiebalk en je ziet meteen een grote voorvertoning — zonder het…",
    type: "tip",
    app: "Folder Quick Look",
    icon: "icons/folderquicklook.png",
    link: "https://apps.apple.com/nl/app/folder-quick-look/id6753110395?mt=12",
    title: "Folder Quick Look: zie de inhoud van een map met de spatiebalk",
    body: `<p>De spatiebalk-voorvertoning (Quick Look) van de Mac is heerlijk: selecteer een bestand in Finder, druk op de spatiebalk en je ziet meteen een grote voorvertoning — zonder het programma te openen. Eén ding kon Quick Look van zichzelf níét: de inhoud van een map laten zien. Folder Quick Look lost dat op.</p>
<p>Met deze gratis app druk je ook op een map (of een zip-bestand) op de spatiebalk en zie je meteen wat erin zit: een nette lijst met de bestanden, die je kunt sorteren en doorbladeren. Voor wie met dossiermappen vol losse pdf's werkt, scheelt dat veel openklikken — je controleert in één oogopslag of je de juiste map te pakken hebt. Klein, gratis en precies zo'n hulpmiddel dat een oude Mac-ergernis wegneemt.</p>`
  },

  {
    date: "2026-08-24",
    slug: "folder-peek",
    topic: "bestanden",
    platform: "Mac",
    intro: "Sommige mappen open je de hele dag door: 'Lopende zaken', je map met modellen en standaardbrieven, of de downloadmap waar binnenkomende stukken landen.",
    type: "tip",
    app: "Folder Peek",
    icon: "icons/folderpeek.png",
    link: "https://sindresorhus.com/folder-peek",
    title: "Folder Peek: je belangrijkste mappen in de menubalk",
    body: `<p>Sommige mappen open je de hele dag door: 'Lopende zaken', je map met modellen en standaardbrieven, of de downloadmap waar binnenkomende stukken landen. Folder Peek zet zulke mappen in je menubalk, zodat je de inhoud met één klik bekijkt en een bestand opent zonder eerst een Finder-venster te zoeken.</p>
<p>Je bepaalt zelf welke mappen je toevoegt. Voor wie met een vaste mappenstructuur per dossier werkt, is het een prettige snelkoppeling die je werk net wat soepeler maakt.</p>`
  },

  {
    date: "2026-08-17",
    slug: "dockdoor-vensters",
    topic: "bediening",
    platform: "Mac",
    intro: "Op Windows zie je miniaturen van open vensters als je met de muis over een programma in de taakbalk gaat.",
    type: "tip",
    app: "DockDoor",
    icon: "icons/dockdoor.png",
    link: "https://dockdoor.net",
    title: "DockDoor: vensters bekijken vanuit het Dock, net als op Windows",
    body: `<p>Op Windows zie je miniaturen van open vensters als je met de muis over een programma in de taakbalk gaat. Op de Mac ontbreekt dat. DockDoor voegt het toe: beweeg je cursor over een icoon in het Dock, en je ziet voorbeelden van alle open vensters van die app, waarna je direct naar het juiste springt.</p>
<p>Wie tegelijk in meerdere documenten van hetzelfde programma werkt — drie Word-bestanden, vier pdf's — vindt zo veel sneller het juiste venster terug, zonder eerst alles te hoeven openklikken. DockDoor is gratis en open source. Samen met AltTab (zie die tip) maakt het schakelen tussen vensters op de Mac eindelijk net zo vlot als veel mensen van Windows gewend zijn.</p>`
  },

  {
    date: "2026-08-10",
    slug: "daisydisk-schijfruimte",
    topic: "bestanden",
    platform: "Mac",
    intro: "Op een gegeven moment is je schijf vol, en macOS vertelt je niet duidelijk waardoor.",
    type: "tip",
    app: "DaisyDisk",
    icon: "icons/daisydisk.png",
    link: "https://daisydiskapp.com",
    title: "DaisyDisk: zie in één oogopslag waar je schijf vol mee zit",
    body: `<p>Op een gegeven moment is je schijf vol, en macOS vertelt je niet duidelijk waardoor. DaisyDisk scant je schijf en toont het resultaat als een kleurrijke ringgrafiek: je ziet meteen welke mappen en bestanden de meeste ruimte innemen en kunt vanuit het overzicht direct opruimen.</p>
<p>Voor juristen lopen die grote slokoppen vaak op door dossiers vol gescande pdf's, foto's en — vooral — videobestanden uit strafdossiers, die al snel vele gigabytes beslaan. In plaats van blind te zoeken zie je precies waar de ruimte zit. Wees wel voorzichtig met wat je weggooit: verwijder alleen kopieën, nooit het originele dossier. DaisyDisk is betaald, maar het bespaart je de frustratie van een vastlopende, volle Mac.</p>`
  },

  {
    date: "2026-08-03",
    slug: "cotypist-tekstsuggesties",
    topic: "typen",
    platform: "Mac",
    intro: "Wie op de telefoon gewend is aan woordvoorspelling, mist dat soms op de Mac.",
    type: "tip",
    app: "Cotypist",
    icon: "icons/cotypist.png",
    link: "https://cotypist.app",
    title: "Cotypist: tekstsuggesties terwijl je typt — op je Mac",
    body: `<p>Wie op de telefoon gewend is aan woordvoorspelling, mist dat soms op de Mac. Cotypist brengt dat naar je bureaublad: terwijl je typt verschijnt een grijze suggestie voor de rest van je zin, die je met de Tab-toets overneemt. Het werkt in de meeste programma's waarin je tekst invoert.</p>
<p>Voor lange brieven en processtukken kan dat het tempo flink opvoeren, zeker bij terugkerende formuleringen. Belangrijk voor advocaten: Cotypist draait lokaal op je Mac en gebruikt geen cloud, dus je tekst blijft op je eigen apparaat. Het is even wennen — de suggesties zijn niet altijd raak — maar je leert al snel wanneer je ze overneemt en wanneer je gewoon doortypt. Een aanrader voor wie veel schrijft en het laatste beetje snelheid wil pakken.</p>`
  },

  {
    date: "2026-07-27",
    slug: "macwhisper-audio-uitschrijven",
    topic: "documenten",
    platform: "Mac",
    intro: "MacWhisper zet audio om in tekst met het Whisper-model van OpenAI — maar dan volledig op je eigen Mac.",
    type: "tip",
    app: "MacWhisper",
    icon: "icons/macwhisper.png",
    link: "https://goodsnooze.gumroad.com/l/macwhisper",
    title: "MacWhisper: audio lokaal uitschrijven, zonder de cloud",
    body: `<p>MacWhisper zet audio om in tekst met het Whisper-model van OpenAI — maar dan volledig op je eigen Mac. Je sleept een geluidsbestand erin en krijgt een transcriptie terug: handig voor een ingesproken memo, een opname van een (eigen) bespreking of een geluidsfragment uit een dossier.</p>
<p>Het grote voordeel voor advocaten is dat de verwerking lokaal gebeurt: de audio hoeft je apparaat niet te verlaten, wat met het oog op het beroepsgeheim een wezenlijk verschil maakt ten opzichte van online transcriptiediensten. Knap is bovendien dat de app verschillende stemmen kan herkennen en in de transcriptie de juiste tekst aan de juiste spreker koppelt — zodat je in één oogopslag ziet wie wat zei. Voor het snel doorzoekbaar maken van lange audio is het een verrassend krachtig hulpmiddel.</p>`
  },

  {
    date: "2026-07-13",
    slug: "pdf-expert",
    topic: "documenten",
    platform: "Mac",
    intro: "Het halve juridische werk speelt zich af in pdf-bestanden, en de standaard Voorvertoning van macOS schiet daarbij vaak tekort.",
    type: "tip",
    app: "PDF Expert",
    icon: "icons/pdfexpert.png",
    link: "https://pdfexpert.com",
    title: "PDF Expert: pdf's bewerken zoals het hoort",
    body: `<p>Het halve juridische werk speelt zich af in pdf-bestanden, en de standaard Voorvertoning van macOS schiet daarbij vaak tekort. PDF Expert is sneller en completer: je voegt pagina's samen of splitst ze, vult formulieren in, plaatst een handtekening, markeert passages en zet aantekeningen in de kantlijn. Ook tekst in een bestaande pdf aanpassen of zwartlakken (redigeren) gaat soepel.</p>
<p>Vooral dat redigeren is voor advocaten belangrijk: gegevens die je écht wilt verwijderen moeten weg zijn, niet slechts visueel afgedekt. Controleer daarom altijd of de onderliggende tekst daadwerkelijk verdwenen is. PDF Expert is betaald, maar als je dagelijks met dossiers werkt, verdient het zich snel terug in tijd en ergernis. Een goede pdf-app is misschien wel het belangrijkste stuk gereedschap op je Mac.</p>`
  },

  {
    date: "2026-07-06",
    slug: "owlocr-tekst-uit-scans",
    topic: "documenten",
    platform: "Mac",
    intro: "Veel stukken komen binnen als scan of foto: een ingescand proces-verbaal, een schermafdruk, een gefotografeerde brief.",
    type: "tip",
    app: "OwlOCR",
    icon: "icons/owlocr.png",
    link: "https://owlocr.com",
    title: "OwlOCR: tekst uit scans en foto's halen",
    body: `<p>Veel stukken komen binnen als scan of foto: een ingescand proces-verbaal, een schermafdruk, een gefotografeerde brief. De tekst daarin kun je niet selecteren of doorzoeken. OwlOCR herkent die tekst (OCR) en zet haar om in selecteerbare, kopieerbare tekst — vaak met één sneltoets over een deel van je scherm.</p>
<p>Handig om snel een passage uit een scan over te nemen in een processtuk, of om een ondoorzoekbaar dossier alsnog doorzoekbaar te maken. En prettig voor advocaten: OwlOCR herkent de tekst lokaal op je Mac — via de ingebouwde tekstherkenning van Apple — zodat je stukken het apparaat niet verlaten. Met het oog op het beroepsgeheim is dat een belangrijk verschil met online OCR-diensten die je documenten naar een server sturen. macOS kan overigens zélf ook tekst uit afbeeldingen lichten (de functie 'Live Tekst'), maar een aparte OCR-app is sneller en nauwkeuriger bij grotere documenten.</p>`
  },

  {
    date: "2026-06-29",
    slug: "atext-standaardteksten",
    topic: "typen",
    platform: "Mac",
    intro: "Als advocaat typ je dezelfde zinnen eindeloos opnieuw: je adresgegevens, een vaste slotformule, de aanhef aan een rechtbank, je rekeningnummer met vermelding van het…",
    type: "tip",
    app: "aText",
    icon: "icons/atext.png",
    link: "https://www.trankynam.com/atext/",
    title: "aText: typ standaardteksten met een paar letters",
    body: `<p>Als advocaat typ je dezelfde zinnen eindeloos opnieuw: je adresgegevens, een vaste slotformule, de aanhef aan een rechtbank, je rekeningnummer met vermelding van het dossiernummer. aText laat je daar korte afkortingen voor instellen. Typ je bijvoorbeeld <em>;slot</em>, dan verschijnt meteen je volledige ondertekening.</p>
<p>Het werkt in vrijwel elk programma — je tekstverwerker, je mail, je declaratiesysteem — en je kunt fragmenten ordenen per categorie. Voor wie veel correspondentie produceert, scheelt dat dagelijks tientallen handelingen en voorkomt het slordige fouten in vaste teksten. macOS heeft hier ook een ingebouwde variant voor (zie de tip over Tekstvervanging), maar aText is uitgebreider: het ondersteunt opmaak, afbeeldingen en hoofdletter-logica. Let op: bewaar geen wachtwoorden of gevoelige cliëntgegevens in dit soort fragmenten.</p>
<p>Liever iets anders? Bekende alternatieven zijn <a href="https://textexpander.com/">TextExpander</a> (krachtig, op abonnement), <a href="https://ergonis.com/en/typinator/">Typinator</a> (eenmalige aankoop) en het gratis, open-source <a href="https://espanso.org/">espanso</a>. Ze doen in de kern hetzelfde — kies wat bij je werkwijze en budget past.</p>`
  },

  {
    date: "2026-06-22",
    slug: "ice-menubalk",
    topic: "bediening",
    platform: "Mac",
    intro: "Hoe meer apps je gebruikt, hoe voller de menubalk bovenin je scherm raakt — met als gevolg dat je de iconen die je écht nodig hebt niet meer terugvindt.",
    type: "tip",
    app: "Ice",
    icon: "icons/ice.png",
    link: "https://icemenubar.app",
    title: "Ice (en Vanilla): rust in je menubalk",
    body: `<p>Hoe meer apps je gebruikt, hoe voller de menubalk bovenin je scherm raakt — met als gevolg dat je de iconen die je écht nodig hebt niet meer terugvindt. Ice brengt daar rust in. Je verbergt iconen die je zelden gebruikt achter een scheidingslijn en haalt ze met één klik weer tevoorschijn. Wat altijd zichtbaar moet blijven — bijvoorbeeld je agenda of Verhinderdata — houd je vooraan.</p>
<p>Ice is gratis en open source en in een paar minuten ingesteld. De bekendere voorloper Vanilla doet in de kern hetzelfde, maar Ice wordt actief onderhouden en biedt inmiddels meer mogelijkheden. Een kleine ingreep, maar je werkt er elke dag prettiger door — zeker op een laptop, waar de ruimte in de menubalk beperkt is.</p>`
  },

  {
    date: "2026-06-19",
    slug: "welkom",
    topic: "achtergrond",
    intro: "Op deze pagina deel ik nieuws over mijn eigen apps én tips over andere apps die nuttig kunnen zijn in de juridische praktijk.",
    type: "blog",
    title: "Welkom",
    body: `<p>Op deze pagina deel ik nieuws over mijn eigen apps én tips over andere apps die nuttig kunnen zijn in de juridische praktijk.</p>
<p>Heb je een tip voor een app die ik moet bekijken? Laat het weten via <a href="mailto:support@appsvooradvocaten.nl">support@appsvooradvocaten.nl</a>.</p>`
  }

];

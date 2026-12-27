import type { BronsLegal } from "./legal";

const UPDATED = "Laatst bijgewerkt: 27 december 2026";

const legal: BronsLegal = {
  privacy: {
    updated: UPDATED,
    intro: "Brons B.V. (\"Brons\", \"wij\", \"ons\") hecht waarde aan de privacy van mensen die brons.ai bezoeken, de Brons-console op app.brons.ai gebruiken of contact met ons opnemen. Dit beleid legt uit wat we verzamelen, hoe we het gebruiken en welke keuzes u heeft. Door onze website of diensten te gebruiken gaat u akkoord met de hier beschreven verwerking.",
    sections: {
      scope: { paragraphs: [
        null,
        "Wanneer Brons reparatienotities opneemt en structureert voor een dealerbedrijf, dealergroep of werkplaats (de \"Werkplaats\"), bepaalt de Werkplaats hoe en waarom de gegevens van haar medewerkers en klanten worden verwerkt. De Werkplaats is verwerkingsverantwoordelijke onder de AVG en de verantwoordelijke onderneming onder de privacywetten van Amerikaanse staten. Brons is verwerker op grond van een verwerkersovereenkomst en, voor Werkplaatsen in de Verenigde Staten, dienstverlener (service provider) onder die staatswetten. De eigen privacyverklaringen van de Werkplaats zijn op die gegevens van toepassing. Wij zijn niet verantwoordelijk voor de manier waarop onze klanten met persoonsgegevens omgaan.",
      ] },
      collect: { items: [
        "Contact- en demoaanvragen: naam, zakelijk e-mailadres, bedrijfsnaam, soort bedrijf (dealerbedrijf, dealergroep of onafhankelijke werkplaats), de merken die u onderhoudt, aantal vestigingen, telefoonnummer en wat u in een bericht schrijft of via onze planningstool boekt.",
        "Consoleaccounts: naam, e-mailadres, rol, bedrijf, vestiging en de instellingen die u wijzigt. De console legt vast wie wat heeft gewijzigd, zodat uw bedrijf een audittrail heeft.",
        "Sollicitaties: de gegevens in uw sollicitatie en cv, inclusief wat u deelt via een dienst als LinkedIn.",
        "Correspondentie: de inhoud van e-mails en berichten die u ons stuurt, en of u onze e-mails heeft geopend of op een link heeft geklikt.",
      ] },
      drivers: { title: "4. Spraaknotities en reparatiegegevens die we voor Werkplaatsen verwerken", paragraphs: [
        "Spraaknotities die monteurs met Brons opnemen, de transcripten en de reparatieverhalen die daaruit worden geschreven, bevatten persoonsgegevens: de stem en naam van de monteur, en gegevens over het voertuig en de eigenaar voor zover die worden uitgesproken of aan de werkorder zijn gekoppeld, zoals kenteken, chassisnummer (VIN), kilometerstand en de gemelde klacht. We verwerken deze gegevens uitsluitend volgens de schriftelijke instructies van de Werkplaats en alleen om de afgesproken dienst te leveren: het reparatieverhaal transcriberen, structureren, controleren en ter beoordeling aanbieden.",
        "Brons neemt alleen op wanneer een monteur een notitie start. De Werkplaats informeert monteurs dat hun notities worden opgenomen en getranscribeerd, conform het beleid van de Werkplaats, het arbeidsrecht en, waar die er is, de afspraken met haar ondernemingsraad. We gebruiken spraaknotities niet om de prestaties van individuele medewerkers te beoordelen. Audio en transcripten worden bewaard gedurende de met de Werkplaats afgesproken termijn en daarna verwijderd of teruggegeven.",
        "We verkopen deze gegevens niet. We gebruiken geen herleidbare gegevens om algemene modellen te trainen. Als een Werkplaats daarmee instemt, kunnen we geanonimiseerde, geaggregeerde gegevens gebruiken om de herkenning van werkplaatstaal te verbeteren en kwaliteit te meten. Geanonimiseerde gegevens bevatten nooit namen, stemmen, kentekens, chassisnummers of andere identificerende kenmerken.",
      ] },
      share: { items: [
        "Dienstverleners die namens ons gegevens hosten of verwerken: cloudhosting in de EU en VS, spraak- en taalmodelleveranciers onder contracten die trainen op uw gegevens verbieden, e-mail- en planningstools, analyse- en supportsoftware. Elk is gebonden aan een verwerkersovereenkomst. Berichten die u via het contactformulier op onze website verstuurt, worden naar ons doorgestuurd door Web3Forms, een formulierdienst die ze buiten de EU verwerkt, onder meer in de Verenigde Staten.",
        "Onze klanten: spraaknotities, transcripten en reparatieverhalen zijn zichtbaar voor de Werkplaats waarvoor ze zijn opgenomen, en reparatieverhalen worden op instructie van de Werkplaats geëxporteerd naar de systemen die zij kiest.",
        null,
        null,
        null,
        null,
      ] },
      children: { paragraphs: [
        "Onze website en console zijn bedoeld voor professionals en niet gericht op kinderen. We verzamelen niet bewust persoonsgegevens van personen jonger dan 16 jaar.",
      ] },
    },
  },
  terms: {
    updated: UPDATED,
    intro: "Deze voorwaarden gelden voor het gebruik van het Brons-platform en de diensten door dealerbedrijven, dealergroepen, werkplaatsen en andere organisaties (\"Klant\", \"u\"). Ze gelden samen met elk orderformulier dat u met Brons B.V. (\"Brons\", \"wij\") ondertekent. Bezoekers van de website zijn ook gebonden aan paragraaf 3.",
    sections: {
      definitions: { items: [
        "Platform: de Brons-software, inclusief spraakopname, transcriptie, de editor voor reparatieverhalen, controles, de console, exports, apps en documentatie.",
        "Spraaknotitie: een gesproken notitie die een monteur of een andere gebruiker van de Klant via het Platform opneemt, en het transcript daarvan.",
        "Reparatieverhaal: de gestructureerde beschrijving van een reparatie die het Platform op basis van Spraaknotities in concept opstelt, met klacht, oorzaak en herstel.",
        "Orderformulier: het document met de vestigingen, merken, gebruikers, vergoedingen en looptijd die met de Klant zijn afgesproken.",
        "Klantgegevens: alle gegevens die door of voor de Klant aan het Platform worden aangeleverd, inclusief Spraaknotities, Reparatieverhalen, werkorder- en voertuiggegevens en Persoonsgegevens.",
        "Persoonsgegevens: Klantgegevens die een persoon identificeren, zoals de stem en naam van een monteur, of de naam, het kenteken of het chassisnummer (VIN) van een voertuigeigenaar. Persoonsgegevens zijn persoonsgegevens onder de AVG en onder de privacywetten van Amerikaanse staten.",
      ] },
      services: { paragraphs: [
        "Wij stellen het Platform beschikbaar en leveren de professionele diensten die in elk Orderformulier staan. U bent verantwoordelijk voor de apparaten, headsets, internettoegang en systemen van derden waarmee u het Platform gebruikt, inclusief uw dealermanagementsysteem en het garantieportaal van de fabrikant.",
        "We mogen het Platform wijzigen om het te verbeteren, mits de beveiliging of prestaties niet wezenlijk verslechteren. We bieden ondersteuning tijdens kantooruren in Nederland en, voor Klanten in de Verenigde Staten, tijdens Amerikaanse kantooruren.",
        null,
      ] },
      use: { paragraphs: [
        null,
        "U zult het Platform niet kopiëren, wijzigen, reverse-engineeren of doorverkopen, er geen concurrerend product mee bouwen, de beveiliging niet zonder schriftelijke toestemming testen, geen schadelijke code uploaden en het niet voor onrechtmatige doelen gebruiken. U gebruikt het Platform niet om mensen op te nemen die daarover niet zijn geïnformeerd, of om een Reparatieverhaal op te stellen voor werk dat niet is uitgevoerd.",
      ] },
      customer: { paragraphs: ["Omdat het Platform uw medewerkers opneemt en documenten opstelt die u bij derden indient, gaat u akkoord met het volgende:"], items: [
        "u informeert elke gebruiker dat Spraaknotities worden opgenomen en getranscribeerd, verkrijgt elke toestemming of instemming die het arbeidsrecht vereist, ook van een ondernemingsraad waar die er is, en neemt alleen mensen op die het Platform gebruiken;",
        "u laat elk Reparatieverhaal door een deskundige medewerker beoordelen voordat het wordt ingediend bij een fabrikant, importeur, verzekeraar of klant;",
        "u houdt de garantie-eisen en richtlijnen die u ons aanlevert actueel en laat het ons weten wanneer een fabrikant ze wijzigt;",
        "u wijst een garantieadministrateur of servicemanager aan als contactpersoon voor operationele vragen;",
        "u voldoet aan de wetten en contracten die op u van toepassing zijn, waaronder de AVG, de privacywetten van Amerikaanse staten en uw dealer- en garantieovereenkomsten.",
      ] },
      safety: { title: "5. Concepten, geen beslissingen", paragraphs: [
        "Het Platform stelt Reparatieverhalen in concept op uit wat uw monteurs zeggen en controleert ze aan de hand van de eisen die u en wij hebben ingericht. Het stelt geen diagnoses, beslist niet of een reparatie onder garantie of coulance valt en dient geen claims in. Het technisch oordeel, de juistheid van elk Reparatieverhaal en de beslissing om een claim in te dienen blijven bij u en uw medewerkers.",
        "U erkent dat geautomatiseerde transcriptie en het geautomatiseerd opstellen van teksten spraak verkeerd kunnen begrijpen of details kunnen weglaten, en dat de beoordeling door uw medewerkers de waarborg is. Een controle in het Platform is een hulpmiddel, geen garantie dat een fabrikant een claim accepteert of betaalt. U blijft verantwoordelijk voor wat uw bedrijf bij fabrikanten indient en voor het werk dat u uitvoert.",
      ] },
      data: { title: "6. Klantgegevens en privacy", paragraphs: [
        "U bent eigenaar van de Klantgegevens. U verleent ons het recht om Klantgegevens te hosten, te verwerken, te verzenden en te tonen, uitsluitend om de diensten te leveren, u te ondersteunen en de wet na te leven. Persoonsgegevens verwerken we alleen op uw instructie, als verwerker onder onze verwerkersovereenkomst, die deel uitmaakt van deze voorwaarden, en, voor Klanten in de Verenigde Staten, als uw dienstverlener (service provider) onder de privacywetten van die staten.",
        "We verkopen geen Klantgegevens en gebruiken geen Persoonsgegevens om algemene modellen te trainen. Met uw instemming kunnen we geanonimiseerde, geaggregeerde gegevens maken om de herkenning van werkplaatstaal te verbeteren en kwaliteit te meten. Verbeteringen aan het Platform die voortkomen uit de verwerking van Klantgegevens zijn eigendom van Brons en bevatten geen Persoonsgegevens.",
        "U zorgt ervoor dat u het recht heeft om Klantgegevens met ons te delen, inclusief gegevens uit uw dealermanagementsysteem, en dat u de mededelingen heeft gedaan die nodig zijn om ze te verwerken.",
      ] },
      fees: { paragraphs: [
        "De vergoedingen staan in het Orderformulier.",
        null,
      ] },
      term: { paragraphs: [
        null,
        "Elke partij kan direct beëindigen als de andere partij deze voorwaarden wezenlijk schendt en dat niet binnen 15 dagen na kennisgeving herstelt, of failliet gaat. Bij beëindiging eindigt de toegang tot het Platform en kunt u binnen 30 dagen de Klantgegevens exporteren. Daarna verwijderen we de Klantgegevens binnen 90 dagen, behalve waar de wet ons verplicht ze te bewaren.",
      ] },
      confidentiality: { paragraphs: [
        "Elke partij houdt de niet-openbare informatie van de ander geheim, gebruikt die alleen om deze overeenkomst uit te voeren en beschermt die met ten minste redelijke zorg. Dit geldt niet voor informatie die openbaar is, al bekend was, onafhankelijk is ontwikkeld of rechtmatig van een derde is ontvangen. Een partij mag vertrouwelijke informatie bekendmaken als de wet dat vereist, na kennisgeving aan de ander waar toegestaan. Deze verplichtingen gelden drie jaar na afloop van de overeenkomst, en onbeperkt voor Persoonsgegevens en bedrijfsgeheimen.",
      ] },
      ip: { paragraphs: [
        "Brons is eigenaar van het Platform en alle bijbehorende intellectuele eigendomsrechten. U bent eigenaar van de Klantgegevens, uw Reparatieverhalen en uw merk. Suggesties of feedback die u ons stuurt, mogen we gebruiken zonder verplichting jegens u. Uw naam en logo gebruiken we alleen met uw schriftelijke toestemming om u als klant te noemen.",
      ] },
      warranties: { paragraphs: [
        "Wij garanderen dat de diensten met redelijke vakbekwaamheid en zorg worden geleverd, dat we de rechten hebben die nodig zijn om het Platform te leveren, en dat we de beveiligingsmaatregelen uit onze documentatie in stand houden. U garandeert dat u bevoegd bent deze overeenkomst aan te gaan en beschikt over de rechten, toestemmingen en instemmingen uit paragraaf 4 en 6.",
        "Behoudens het bovenstaande wordt het Platform geleverd in de staat waarin het verkeert. We garanderen geen ononderbroken of foutloze werking, niet dat elke Spraaknotitie correct wordt getranscribeerd, en niet dat een fabrikant een claim accepteert of betaalt. AI-uitvoer kan onjuist zijn; de beoordeling door uw medewerkers maakt deel uit van het ontwerp van de dienst.",
      ] },
      indemnity: { paragraphs: [
        null,
        "U verdedigt ons tegen aanspraken die voortkomen uit Klantgegevens, de Reparatieverhalen en claims die u indient, het werk dat u uitvoert, het niet verkrijgen van vereiste toestemmingen of instemmingen of het niet doen van vereiste mededelingen, of uw gebruik van het Platform in strijd met deze voorwaarden, en betaalt de daaruit voortvloeiende schade en kosten. De gevrijwaarde partij informeert de ander direct, laat de verdediging aan de ander over en werkt redelijk mee.",
      ] },
      compliance: { paragraphs: [
        "Elke partij voldoet aan de wetten die op haar van toepassing zijn, waaronder de AVG, de privacywetten van Amerikaanse staten en het arbeidsrecht dat geldt voor het opnemen van medewerkers op het werk. Onze verwerkersovereenkomst bevat de verplichtingen van partijen voor Persoonsgegevens en gaat bij strijdigheid op dat onderwerp vóór deze voorwaarden.",
      ] },
    },
  },
  safety: {
    title: "Veiligheid en compliance",
    updated: UPDATED,
    description: "Brons is gebouwd voor verantwoording in de werkplaats: niets verzonnen, een mens beoordeelt elk reparatieverhaal, monteurs bepalen wanneer ze worden opgenomen, en gegevens worden verwerkt volgens de AVG met hosting in de EU.",
    intro: "Brons maakt van wat een monteur tijdens een reparatie zegt een gestructureerd reparatieverhaal voor garantieclaims. Het schrijft alleen wat is gezegd of gemeten, controleert het verhaal aan de hand van de eisen die voor de fabrikant zijn ingericht en draagt het ter beoordeling over aan een mens. Het stelt geen diagnoses, beslist niet of een reparatie onder de garantie valt en dient geen claims in. Deze pagina beschrijft hoe juistheid, privacy op de werkvloer en gegevensbescherming zijn ingebouwd.",
    sections: [
      { id: "scope", title: "1. Reikwijdte", paragraphs: ["Brons verzorgt de documentatie: een gesproken notitie opnemen, transcriberen, structureren in klacht, oorzaak en herstel, en controleren of de vereiste details aanwezig zijn. Het geeft geen reparatieadvies dat het oordeel van de monteur vervangt, neemt geen garantie- of coulancebeslissingen en stuurt niets uit zichzelf naar een fabrikant."] },
      { id: "accuracy", title: "2. Niets verzonnen", paragraphs: ["Een garantieclaim moet waar zijn voordat hij compleet is."], items: ["Elke zin in een reparatieverhaal is terug te voeren op de gesproken notitie van de monteur of op gegevens uit de werkorder.", "Ontbreekt een vereist detail, dan vraagt Brons het aan de monteur of laat het punt open voor de beoordeling. Het vult geen gaten met aannames.", "De gesproken notitie en het transcript blijven aan het reparatieverhaal gekoppeld, zodat een beoordelaar altijd kan vergelijken."] },
      { id: "oversight", title: "3. Menselijke beoordeling", paragraphs: ["Elk reparatieverhaal wordt door een medewerker van het dealerbedrijf beoordeeld, meestal de garantieadministrateur, voordat het wordt ingediend. Correcties worden in de console gedaan en gelogd."] },
      { id: "audit", title: "4. Audittrail", paragraphs: ["Elk reparatieverhaal heeft een historie: de oorspronkelijke spraaknotitie, het transcript, de toegepaste controles met de versie van de eisen, elke bewerking met wie die deed en wanneer, en het moment van goedkeuring. Het dealerbedrijf kan laten zien hoe een claim tot stand is gekomen wanneer de fabrikant daarom vraagt."] },
      { id: "floor", title: "5. Privacy op de werkvloer", paragraphs: ["Een microfoon op het werk vraagt om duidelijke grenzen."], items: ["Brons neemt alleen op wanneer een monteur een notitie start. Er wordt niet doorlopend meegeluisterd.", "Spraaknotities worden gebruikt om reparaties vast te leggen. Brons levert geen productiviteitsscores en geen ranglijst van individuele monteurs.", "Het dealerbedrijf informeert zijn monteurs en betrekt, waar die er is, de ondernemingsraad voordat Brons wordt ingevoerd. Wij ondersteunen dat proces met documentatie.", "Monteurs kunnen hun eigen notities beluisteren en corrigeren."] },
      { id: "data", title: "6. Gegevensverwerking en beveiliging", paragraphs: ["Beveiliging voor audio, transcripten en reparatiegegevens, met versleuteling en toegangsbeheer ingebouwd."], items: ["Versleuteling onderweg en in rust.", "Rolgebaseerde toegang met auditlogging.", "Bewaartermijnen instelbaar per klant, zodat elk dealerbedrijf zelf bepaalt hoe lang audio, transcripten en reparatieverhalen worden bewaard.", "AVG-conforme verwerking voor dealerbedrijven in de EU, met een verwerkersovereenkomst.", "Gegevensopslag in de EU voor Europese klanten.", "Herleidbare gegevens worden niet gebruikt om algemene modellen te trainen en worden nooit verkocht."] },
      { id: "transparency", title: "7. Transparantie over AI", paragraphs: ["Reparatieverhalen die Brons opstelt, zijn gemarkeerd als concept totdat een medewerker ze goedkeurt. Gebruikers zien altijd welke tekst is gegenereerd en welke door een collega is bewerkt."] },
      { id: "contact", title: "8. Vragen over compliance", paragraphs: ["We bespreken graag uw eisen en delen onze documentatie over beveiliging en privacy met uw inkoopafdeling, IT-afdeling of ondernemingsraad. Mail naar legal@brons.ai of vraag een demo aan."] },
    ],
  },
};

export default legal;

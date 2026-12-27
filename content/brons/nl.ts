import type { BronsSite } from "./types";
import { BOOKING_BRAND, CALENDLY, EMAIL, LINKEDIN, PHOTOS, SIGN_IN, TEL, TEL_DISPLAY } from "../shared";
import { BAY } from "./media";
import { bronsLegal } from "./legal";
import legal from "./legal-nl";
import { FORMS } from "./forms";
import { CONTACT_LIVE } from "./contact";

const forms = FORMS.nl;
/** The contact page is linked only once the form can deliver (content/brons/contact.ts). */
const contactLinks = CONTACT_LIVE ? [{ label: forms.contact.nav, href: "/contact" }] : [];

const bookDemo = { label: "Demo aanvragen", href: "/demo" };
const howItWorks = { label: "Bekijk hoe het werkt", href: "/product" };

const cta = {
  title: "Zie een van uw eigen reparaties een claim worden",
  text: "Neem een reparatie van deze week mee. In 30 minuten laten we zien hoe Brons er een verhaal van maakt dat klaar is voor de garantie.",
  primary: bookDemo,
  secondary: howItWorks,
  note: "Spreek met de oprichter. Vrijblijvend.",
};

const knowledgeFeatures = [
  { icon: "search", title: "Vraag op symptoom of foutcode", text: "Weer een motor die onregelmatig loopt bij een koude start, een halfjaar later. De monteur vraagt het en hoort hoe de storing de vorige keer is gevonden en verholpen." },
  { icon: "checklist", title: "Eén manier van vastleggen", text: "Symptoom, diagnose, herstel en resultaat, bij elke reparatie en door elke monteur op dezelfde manier vastgelegd." },
  { icon: "users", title: "Nieuwe monteurs leren van echte reparaties", text: "Niet uit een handboek, maar van hoe uw eigen werkplaats dezelfde storing bij hetzelfde model heeft opgelost." },
];

const nl: BronsSite = {
  lang: "nl",
  meta: {
    name: "Brons",
    titleSuffix: " | Brons",
    description: "Brons is de voice agent voor de werkplaats. Brons legt vast wat monteurs zeggen terwijl ze een auto repareren en schrijft het reparatieverhaal voor de garantie: klacht, oorzaak en herstel.",
    tel: TEL, telDisplay: TEL_DISPLAY, email: EMAIL, calendly: CALENDLY, linkedin: LINKEDIN, signIn: SIGN_IN,
  },
  ui: {
    nav: {
      product: "Product", specialties: "", customers: "", company: "Bedrijf", signIn: "Inloggen", signInHref: "/sign-in", cta: bookDemo,
      productOverview: { title: "", text: "", button: "" },
      productGroups: [], specialtyItems: [], companyItems: [],
      links: [
        { label: "Zo werkt het", href: "/product" },
        { label: "Garantievoorbeeld", href: "/#example" },
        { label: "Over ons", href: "/about" },
        ...contactLinks,
      ],
      language: "Taal", menu: "Menu", close: "Sluiten",
    },
    footer: {
      tagline: "De voice agent voor de werkplaats. De monteur praat, de garantieclaim wordt geschreven.",
      groups: [
        { title: "Product", items: [{ label: "Zo werkt het", href: "/product" }, { label: "Garantievoorbeeld", href: "/#example" }, { label: "Demo aanvragen", href: "/demo" }] },
        { title: "Bedrijf", items: [{ label: "Over ons", href: "/about" }, { label: "Veiligheid en compliance", href: "/safety-compliance" }, ...contactLinks, { label: "Inloggen", href: "/sign-in" }] },
      ],
      legal: [{ label: "Privacybeleid", href: "/privacy" }, { label: "Algemene voorwaarden", href: "/terms" }, { label: "Cookiebeleid", href: "/cookies" }],
      copyright: "© 2026 Brons",
      social: false,
    },
    consent: { text: "We gebruiken één analysetool (PostHog, gehost in de EU) om te zien welke pagina's bezoekers helpen. Die draait alleen als u akkoord gaat. Geen advertentiecookies.", accept: "Analyse accepteren", decline: "Weigeren", policy: "Cookiebeleid" },
    common: {
      bookDemo: "Demo aanvragen", callDemo: "", demoNote: "Spreek met de oprichter. Vrijblijvend.", learnMore: "Meer informatie", readStory: "", readMore: "Lees meer", discoverMore: "Ontdek meer", fullStory: "", getStarted: "Aan de slag", contactSales: "Neem contact op", mostPopular: "", perMonth: "", playVideo: "Video afspelen", pauseVideo: "Video pauzeren", customerStories: "", allSpecialties: "", openRoles: "", search: "Zoeken", skip: "Ga naar de inhoud",
    },
  },

  home: {
    meta: {
      title: "Voice agent voor garantieclaims in de werkplaats | Brons",
      description: "Brons legt vast wat monteurs zeggen terwijl ze een auto repareren en schrijft het reparatieverhaal voor de garantie: klacht, oorzaak en herstel, getoetst aan wat de fabrikant vraagt.",
    },
    hero: {
      title: "De monteur praat.\nDe garantieclaim wordt geschreven.",
      subtitle: "Brons luistert terwijl uw monteurs de auto repareren en maakt van hun woorden het reparatieverhaal dat de fabrikant vraagt: klacht, oorzaak en herstel. Compleet voordat de auto van de brug komt.",
      primary: bookDemo, secondary: howItWorks, note: "Spreek met de oprichter. Vrijblijvend.",
      slides: [
        { ...BAY.wheel, bubbles: [
          { side: "start", kind: "user", name: "Sven", text: "Bromgeluid linksvoor boven de 60 km/u. Het wiellager heeft speling, ik vervang de naaf." },
          { side: "end", kind: "agent", text: "Genoteerd. Hoe heb je vastgesteld dat het lager de oorzaak is?" },
          { side: "start", kind: "user", name: "Sven", text: "Speling op twaalf en zes uur, en het lager loopt rauw als ik het wiel met de hand draai." },
          { side: "end", kind: "agent", text: "Toegevoegd aan de oorzaak. Klacht, oorzaak en herstel zijn compleet. Doorgestuurd naar de garantieadministratie ter beoordeling." },
        ] },
        { ...BAY.tire, bubbles: [
          { side: "start", kind: "user", name: "Daan", text: "Het bandenspanningslampje blijft branden.De sensor rechtsachter geeft geen signaal op de tester, de andere drie wel." },
          { side: "end", kind: "agent", text: "Genoteerd als oorzaak. Wat heb je gedaan?" },
          { side: "start", kind: "user", name: "Daan", text: "Sensor rechtsachter vervangen en alle vier opnieuw ingeleerd. Het lampje is uit." },
          { side: "end", kind: "agent", text: "Herstel toegevoegd. Het verhaal is compleet en doorgestuurd naar de garantieadministratie ter beoordeling." },
        ] },
      ],
    },
    problem: {
      title: "Garantiewerk gebeurt in de werkplaats.\nHet gaat verloren achter het toetsenbord.",
      lede: "De reparatie klopt. Het verhaal op de claim is drie woorden lang. In dat gat verdwijnt garantiegeld.",
      items: [
        { icon: "clock", title: "Typen komt als laatste", text: "Een monteur wordt betaald om te repareren, niet om te typen. Het verhaal wordt aan het eind van de dag geschreven, uit het hoofd, tussen twee andere auto's door." },
        { icon: "search", title: "De garantieadministratie gaat achter de details aan", text: "Welke test bewees de oorzaak? Wat was de kilometerstand? Welke foutcode? De garantieadministrateur loopt naar de werkplaats om het te vragen, dagen na de reparatie." },
        { icon: "undo", title: "De fabrikant stuurt de claim terug", text: "Een claim zonder bewezen oorzaak komt terug, wordt laat betaald of wordt na een audit teruggevorderd. Het werk is gedaan. De dealer draagt de kosten." },
      ],
    },
    example: {
      title: "Van gesproken woord naar een verhaal dat klaar is voor de claim",
      lede: "Eén reparatie, verteld terwijl het werk wordt gedaan. Dit is een voorbeeld met een verzonnen voertuig.",
      spoken: {
        title: "Wat de monteur zegt",
        who: "Sven, monteur",
        brons: "Brons",
        lines: [
          { who: "tech", at: "0:00", text: "Werkorder vier acht twee één drie. De klant zegt dat de motor onregelmatig loopt bij een koude start en dat het motorstoringslampje brandt." },
          { who: "tech", at: "0:09", text: "Foutgeheugen uitgelezen. P0302, overslag cilinder twee, veertien keer opgeslagen." },
          { who: "tech", at: "0:17", text: "Bobine van cilinder twee omgewisseld met cilinder drie. De overslag ging mee naar drie, dus de bobine is de oorzaak. De bougie van twee is goed, de elektrodeafstand is binnen de specificatie." },
          { who: "brons", at: "0:31", text: "Wat is de kilometerstand?" },
          { who: "tech", at: "0:33", text: "Vierentachtigduizend tweehonderdtwaalf." },
          { who: "tech", at: "0:38", text: "Bobine van cilinder twee vervangen. Foutgeheugen gewist, koude start en een proefrit van acht kilometer. Geen overslag, geen codes." },
        ],
      },
      claim: {
        title: "Wat Brons schrijft",
        order: "Werkorder 48213",
        vehicle: "Compacte SUV, 1,5 benzine, 2023",
        rows: [
          { label: "Klacht", text: "Klant meldt dat de motor onregelmatig loopt bij een koude start. Motorstoringslampje brandt." },
          { label: "Oorzaak", text: "Foutcode P0302 (overslag cilinder 2) 14 keer opgeslagen. Bobine verplaatst van cilinder 2 naar cilinder 3: de overslag ging met de bobine mee naar cilinder 3. Bobine cilinder 2 is defect. Bougie cilinder 2 gecontroleerd, elektrodeafstand binnen specificatie." },
          { label: "Herstel", text: "Bobine cilinder 2 vervangen. Foutgeheugen gewist. Koude start en proefrit van 8 km: geen overslag, geen foutcodes." },
        ],
        chips: [
          { label: "Foutcode", value: "P0302" },
          { label: "Kilometerstand", value: "84.212 km" },
          { label: "Onderdeel", value: "Bobine, 1x" },
          { label: "Proefrit", value: "8 km" },
        ],
        checksTitle: "Gecontroleerd voordat de auto van de brug komt",
        checks: ["Klacht in de woorden van de klant", "Oorzaak bewezen met een test", "Foutcode vastgelegd", "Kilometerstand vastgelegd", "Reparatie gecontroleerd"],
        status: "Klaar voor de garantieadministrateur",
      },
    },
    steps: {
      title: "Zo werkt het",
      lede: "Vier stappen. De monteur doet alleen de eerste.",
      items: [
        { title: "De monteur praat", text: "Een headset of een telefoon in de werkplaats. De monteur vertelt wat de klant meldde, wat er is getest, wat er is gevonden en wat er is gedaan. De handen blijven aan de auto." },
        { title: "Brons schrijft het reparatieverhaal", text: "De gesproken woorden worden klacht, oorzaak en herstel, met foutcodes, meetwaarden, onderdelen en kilometerstand op de juiste plek." },
        { title: "Brons vraagt wat ontbreekt", text: "Het verhaal wordt vergeleken met wat de garantierichtlijnen van de fabrikant vragen. Is de oorzaak niet bewezen of ontbreekt de kilometerstand, dan vraagt Brons ernaar terwijl de auto nog op de brug staat." },
        { title: "De garantieadministratie beoordeelt en dient in", text: "De garantieadministrateur krijgt een compleet verhaal, corrigeert wat nodig is en dient de claim in. Brons maakt het concept. Uw mensen beslissen." },
      ],
      cta: { label: "Bekijk het stap voor stap", href: "/product" },
    },
    team: {
      title: "Eén reparatieverhaal.\nDrie mensen die hun tijd terugkrijgen.",
      lede: "Het verhaal wordt één keer verteld, in de werkplaats. Niemand hoeft het later te reconstrueren.",
      roles: [
        { icon: "user", title: "De monteur", text: "Praat in plaats van typt.", points: ["Geen toetsenbord in de werkplaats", "Een korte gesproken notitie per reparatie, in eigen woorden", "Vragen komen terwijl de auto er nog staat, niet drie dagen later"] },
        { icon: "inbox", title: "De garantieadministrateur", text: "Beoordeelt in plaats van navraagt.", points: ["Elk verhaal komt binnen als klacht, oorzaak en herstel", "Ontbrekende details worden gevraagd voordat de auto vertrekt", "Tijd gaat naar claims indienen, niet naar heen en weer lopen naar de werkplaats"] },
        { icon: "chart", title: "De servicemanager", text: "Ziet elke reparatie op dezelfde manier vastgelegd.", points: ["Verhalen die standhouden bij een audit van de fabrikant", "Eén standaard voor alle monteurs, diensten en vestigingen", "Een vastlegging van wat er op elke werkorder is gedaan"] },
      ],
    },
    knowledge: {
      title: "Elke reparatie wordt iets wat de volgende monteur kan terugvinden",
      lede: "Wat uw beste monteurs weten, zit in hun hoofd. Vertrekken zij, dan vertrekt die kennis mee. Brons houdt die kennis in uw werkplaats.",
      features: knowledgeFeatures,
    },
    rollout: {
      title: "Begin met één merk op één vestiging",
      lede: "Geen nieuwe hardware in de werkplaats en niets te vervangen. Brons werkt naast de systemen die u al heeft.",
      steps: [
        { title: "Wij richten uw garantie-eisen in", text: "Voor het merk waarmee u begint: wat een reparatieverhaal moet bevatten voordat de fabrikant het accepteert." },
        { title: "Monteurs praten, u vergelijkt", text: "Brons draait naast uw huidige werkwijze. U legt de verhalen van Brons naast de verhalen die u nu indient." },
        { title: "De garantieadministratie werkt vanuit Brons", text: "Als de verhalen standhouden, beoordeelt de garantieadministrateur ze in Brons en dient van daaruit in. Daarna volgt het volgende merk of de volgende vestiging." },
      ],
    },
    privacy: {
      title: "Gebouwd voor de werkvloer en voor de ondernemingsraad",
      lede: "Een microfoon in de werkplaats roept terechte vragen op. Dit zijn de antwoorden.",
      items: [
        { icon: "pause", title: "Opname alleen als de monteur die start", text: "Brons luistert niet de hele dag mee. Een notitie begint en stopt wanneer de monteur dat zegt." },
        { icon: "users", title: "Geen middel om mensen te controleren", text: "De vastlegging gaat over de reparatie, niet over de persoon. Geen productiviteitsscores en geen ranglijst van monteurs." },
        { icon: "lock", title: "Gehost in de EU", text: "Audio en reparatiegegevens van Europese dealerbedrijven worden opgeslagen en verwerkt in de EU, onder een verwerkersovereenkomst." },
        { icon: "shield", title: "Uw data blijft van u", text: "Audio wordt verwijderd na de termijn die u instelt. Uw reparatiegegevens worden nooit verkocht en worden niet gebruikt om algemene modellen te trainen." },
      ],
      link: { label: "Veiligheid en compliance", href: "/safety-compliance" },
    },
    cta,
  },

  product: {
    meta: {
      title: "Zo werkt het | Brons",
      description: "Van de gesproken notitie van de monteur naar een reparatieverhaal voor de garantie: vastleggen in de werkplaats, klacht, oorzaak en herstel, een controle op wat ontbreekt en beoordeling door uw garantieadministrateur.",
    },
    hero: {
      title: "Zo werkt Brons",
      subtitle: "Van de woorden van de monteur naar een compleet reparatieverhaal voor de garantie",
      image: { src: PHOTOS.lift, alt: "Remschijf van een auto op de brug in de werkplaats" },
      overlay: [
        { side: "start", kind: "user", name: "Sven", text: "Trillen bij remmen op snelwegsnelheid. De voorste schijven hebben 0,09 mm slingering, de limiet is 0,05." },
        { side: "end", kind: "agent", text: "Genoteerd als oorzaak, met de meetwaarde. Wat heb je vervangen?" },
      ],
    },
    sections: [
      { key: "capture", title: "Vastleggen in de werkplaats", lede: "Het verhaal wordt verteld terwijl het werk wordt gedaan, niet achteraf gereconstrueerd.", visual: "voice", features: [
        { icon: "chat", title: "Een headset of een telefoon", text: "Niets te installeren in de werkplaats. De monteur start een notitie, praat en gaat door met de reparatie." },
        { icon: "user", title: "In eigen woorden", text: "Geen formulier en geen vaste volgorde. Klacht, tests, bevindingen en reparatie mogen komen zoals het werk loopt." },
        { icon: "checklist", title: "Werkplaatstaal", text: "Onderdeelnamen, foutcodes, meetwaarden en afkortingen worden geschreven zoals een monteur ze bedoelt." },
      ] },
      { key: "story", title: "Het reparatieverhaal: klacht, oorzaak, herstel", lede: "De drie onderdelen die elke fabrikant vraagt, elk met de feiten die erbij horen.", visual: "claim", features: [
        { icon: "doc", title: "Klacht", text: "Wat de klant meldde, in de woorden van de klant, en wanneer het optreedt." },
        { icon: "search", title: "Oorzaak", text: "Wat er is getest, wat er is gemeten en waarom dat het defecte onderdeel aantoont." },
        { icon: "check", title: "Herstel", text: "Wat er is vervangen of gerepareerd, en hoe de monteur heeft gecontroleerd dat de storing weg is." },
      ] },
      { key: "check", title: "Gecontroleerd voordat de auto van de brug komt", lede: "Een claim strandt op wat ontbreekt. Brons zoekt ernaar terwijl de monteur nog kan antwoorden.", visual: "check", features: [
        { icon: "shield", title: "Getoetst aan de eisen van de fabrikant", text: "Per merk richten we in wat een verhaal moet bevatten: de bewezen oorzaak, foutcodes, meetwaarden en kilometerstand." },
        { icon: "chat", title: "Een vraag, geen afwijzing", text: "Ontbreekt er iets, dan vraagt Brons het direct aan de monteur, gesproken. Eén antwoord en het verhaal is compleet." },
        { icon: "eye", title: "Niets verzonnen", text: "Brons schrijft alleen wat de monteur heeft gezegd of gemeten. Wat Brons niet weet, vraagt het of laat het open voor de beoordeling." },
      ] },
      { key: "review", title: "Uw garantieadministrateur beslist", lede: "Brons maakt het concept. Een mens beoordeelt, corrigeert en dient in.", visual: "review", features: [
        { icon: "inbox", title: "Eén wachtrij met afgeronde verhalen", text: "Elke werkorder met het verhaal, de controles die het heeft doorstaan en alles wat nog openstaat." },
        { icon: "undo", title: "Correcties blijven zichtbaar", text: "Elke wijziging in een verhaal wordt gelogd met wie de wijziging deed en wanneer, naast de oorspronkelijke gesproken notitie." },
        { icon: "plug", title: "Naar uw systemen", text: "Kopieer of exporteer het verhaal naar het portaal van de fabrikant of uw dealermanagementsysteem. Het daar rechtstreeks wegschrijven staat op onze roadmap." },
      ] },
      { key: "knowledge", title: "Een reparatiehistorie waaraan u vragen kunt stellen", lede: "Elk verhaal wordt bewaard als symptoom, diagnose, herstel en resultaat. De volgende monteur met dezelfde storing begint daar.", visual: "search", features: knowledgeFeatures },
    ],
    faq: {
      title: "Vragen over Brons",
      items: [
        { q: "Dient Brons de claim in bij de fabrikant?", a: "Nee. Brons schrijft en controleert het reparatieverhaal. Uw garantieadministrateur beoordeelt het en dient de claim in via het portaal van de fabrikant of uw dealermanagementsysteem." },
        { q: "Voor welke fabrikanten werkt het?", a: "Klacht, oorzaak en herstel zijn voor elk merk hetzelfde. De gedetailleerde eisen verschillen per fabrikant. Daarom richten we ze per merk in, te beginnen met het merk dat u kiest." },
        { q: "Werkt het met ons dealermanagementsysteem?", a: "U kunt elk verhaal vandaag al kopiëren of exporteren. Het verhaal rechtstreeks in uw dealermanagementsysteem wegschrijven staat op onze roadmap en wordt per systeem ingericht." },
        { q: "Is een werkplaats niet te lawaaiig?", a: "Monteurs gebruiken een headset of houden de telefoon dichtbij. Brons is gebouwd voor werkplaatstaal: onderdeelnamen, foutcodes, meetwaarden en afkortingen. De monteur kan het verhaal teruglezen en gesproken corrigeren." },
        { q: "Moet de monteur een script volgen?", a: "Nee. De monteur vertelt in eigen woorden en in willekeurige volgorde wat er is gevonden. Brons zet het op de juiste plek en vraagt naar wat ontbreekt." },
        { q: "Welke talen verstaat Brons?", a: "Nederlands, Engels en Duits." },
        { q: "Luistert Brons de hele dag mee?", a: "Nee. Brons neemt alleen op als de monteur een notitie start en stopt als de notitie eindigt. Brons geeft geen productiviteitsscores en maakt geen ranglijst van monteurs." },
        { q: "Wat gebeurt er met de audio?", a: "De audio wordt gebruikt om het reparatieverhaal te schrijven, bewaard gedurende de termijn die u kiest en daarna verwijderd. Gegevens van Europese klanten worden gehost in de EU." },
      ],
    },
    cta,
  },

  visuals: {
    voice: { label: "Opname", who: "Sven, brug 3", time: "0:17", text: "Bobine van cilinder twee omgewisseld met drie. De overslag ging mee, dus de bobine is de oorzaak." },
    check: {
      title: "Garantiecontrole",
      items: [
        { text: "Klacht in de woorden van de klant", ok: true },
        { text: "Foutcode vastgelegd", ok: true },
        { text: "Oorzaak bewezen met een test", ok: true },
        { text: "Kilometerstand vastgelegd", ok: false },
      ],
      ask: "Wat is de kilometerstand?",
    },
    review: {
      title: "Beoordeling garantie",
      orderLabel: "Werkorder",
      rows: [
        { order: "48213", job: "Bobine cilinder 2", status: "Compleet", ok: true },
        { order: "48207", job: "Wiellager linksvoor", status: "Compleet", ok: true },
        { order: "48198", job: "Bandenspanningssensor rechtsachter", status: "1 vraag open", ok: false },
      ],
      action: "Goedkeuren",
    },
    search: {
      query: "P0302, onregelmatig bij koude start",
      count: "3 eerdere reparaties in uw werkplaats",
      results: [
        { title: "Bobine cilinder 2 vervangen", meta: "Wisseltest bobine · werkorder 48213" },
        { title: "Injector cilinder 2 vervangen", meta: "Balanstest · werkorder 46870" },
        { title: "Bougies vervangen", meta: "Versleten elektroden · werkorder 45512" },
      ],
    },
  },

  about: {
    meta: { title: "Over ons | Brons", description: "Brons legt het reparatieverhaal vast waar de reparatie gebeurt: in de eigen woorden van de monteur, in de werkplaats." },
    title: "Wie we zijn\nen waarom we hier zijn.",
    lede: "De voice agent voor de werkplaats, gebouwd in Amsterdam.",
    image: { src: PHOTOS.workshop, alt: "Moderne werkplaats met een auto op de brug" },
    statement: {
      title: "Brons maakt het reparatieverhaal net zo goed als de reparatie.",
      text: "Monteurs doen het werk goed en verliezen daarna tijd en geld aan het beschrijven ervan. Garantieadministrateurs gaan achter details aan, fabrikanten sturen claims terug, en wat een monteur bij de ene auto leert, is bij de volgende alweer weg. We hebben Brons gebouwd om het verhaal vast te leggen op het moment dat het bekend is: in de werkplaats, met de stem.",
    },
    values: [
      { icon: "eye", title: "Niets verzonnen", text: "Brons schrijft wat de monteur heeft gezegd en gemeten, en niets anders. Wat ontbreekt, wordt gevraagd, niet ingevuld. Een garantieclaim moet waar zijn voordat hij compleet is." },
      { icon: "user", title: "De monteur eerst", text: "Kost het de monteur tijd, dan wordt het niet gebruikt. Brons moet sneller zijn dan typen en makkelijker dan een formulier, in een lawaaiige werkplaats, met handschoenen aan." },
      { icon: "chart", title: "Bewijs boven beloftes", text: "We beginnen met één merk op één vestiging en leggen onze verhalen naast de verhalen die u nu indient. U beslist op basis van wat u ziet." },
    ],
    founders: {
      title: "Onze oprichter",
      lede: "Brons is opgericht door Peter-Paul de Leeuw, die zeven jaar lang een Europees spraakherkenningsbedrijf opbouwde.",
      people: [
        { name: "Peter-Paul de Leeuw", role: "Oprichter en CEO", image: PHOTOS.peterpaul, text: "Peter-Paul richtte in 2017 Amberscript mee op, het Amsterdamse speech-to-text-bedrijf, en leidde het zeven jaar als CEO. Hij liet het uitgroeien tot een Europees bedrijf en nam onderweg twee concurrenten over. Gesproken woord omzetten in tekst waar professionals op vertrouwen, is sindsdien zijn vak. Bij Brons leidt hij het product en werkt hij rechtstreeks met dealerbedrijven." },
      ],
    },
    offices: { title: "Ons kantoor", text: "Gevestigd in {cities}. We bouwen voor dealerbedrijven en werkplaatsen in Europa en de Verenigde Staten.", cities: ["Amsterdam"] },
    cta: { ...cta, title: "Meer weten?", text: "Vertel ons welke merken u onderhoudt en hoe reparatieverhalen voor de garantie nu worden geschreven." },
  },

  demo: {
    meta: { title: "Demo aanvragen | Brons", description: "Kies een moment met de oprichter en zie een gesproken reparatienotitie een reparatieverhaal voor de garantie worden. Vrijblijvend." },
    title: "Kies een moment met de oprichter.",
    points: [
      { icon: "chat", text: "De monteur praat, Brons schrijft het reparatieverhaal: klacht, oorzaak en herstel." },
      { icon: "shield", text: "Getoetst aan wat uw fabrikant vraagt, voordat de auto van de brug komt." },
      { icon: "user", text: "Uw garantieadministrateur beoordeelt en dient in. Brons maakt het concept, uw mensen beslissen." },
    ],
    trustedTitle: "",
    booking: { title: "Kies een tijdslot", text: "30 minuten met Peter-Paul. Neem één reparatie mee en zie hoe Brons er een verhaal van maakt dat klaar is voor de garantie.", fallback: { label: BOOKING_BRAND ? "Open de agenda in een nieuw tabblad" : "Stuur een demoverzoek", href: CALENDLY, external: true }, note: "Vrijblijvend." },
  },

  legal: bronsLegal("nl", legal),
  signin: forms.signin,
  contact: forms.contact,
};

export default nl;

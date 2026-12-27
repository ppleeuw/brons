import type { BronsSite } from "./types";
import { BOOKING_BRAND, CALENDLY, EMAIL, LINKEDIN, PHOTOS, SIGN_IN, TEL, TEL_DISPLAY } from "../shared";
import { BAY } from "./media";
import { bronsLegal } from "./legal";
import legal from "./legal-de";
import { FORMS } from "./forms";
import { CONTACT_LIVE } from "./contact";

const forms = FORMS.de;
/** The contact page is linked only once the form can deliver (content/brons/contact.ts). */
const contactLinks = CONTACT_LIVE ? [{ label: forms.contact.nav, href: "/contact" }] : [];

const bookDemo = { label: "Demo buchen", href: "/demo" };
const howItWorks = { label: "So funktioniert es", href: "/product" };

const cta = {
  title: "Sehen Sie, wie aus einer Ihrer Reparaturen ein Garantieantrag wird",
  text: "Bringen Sie eine Reparatur aus dieser Woche mit. In 30 Minuten zeigen wir, wie Brons daraus einen Reparaturbericht macht, der fertig für die Garantie ist.",
  primary: bookDemo,
  secondary: howItWorks,
  note: "Mit dem Gründer sprechen. Unverbindlich.",
};

const knowledgeFeatures = [
  { icon: "search", title: "Nach Symptom oder Fehlercode fragen", text: "Derselbe unrunde Kaltstart, sechs Monate später. Der Mechaniker fragt und hört, wie der Fehler beim letzten Mal diagnostiziert und behoben wurde." },
  { icon: "checklist", title: "Eine einheitliche Dokumentation", text: "Symptom, Diagnose, Behebung und Ergebnis, bei jeder Reparatur und von jedem Mechaniker gleich erfasst." },
  { icon: "users", title: "Neue Mechaniker lernen aus echten Reparaturen", text: "Nicht aus einem Handbuch, sondern daraus, wie Ihre eigene Werkstatt denselben Fehler am selben Modell gelöst hat." },
];

const de: BronsSite = {
  lang: "de",
  meta: {
    name: "Brons",
    titleSuffix: " | Brons",
    description: "Brons ist der Sprachagent für die Werkstatt. Er erfasst, was Mechaniker während der Reparatur sagen, und schreibt den Reparaturbericht für die Garantie: Beanstandung, Ursache und Abhilfe.",
    tel: TEL, telDisplay: TEL_DISPLAY, email: EMAIL, calendly: CALENDLY, linkedin: LINKEDIN, signIn: SIGN_IN,
  },
  ui: {
    nav: {
      product: "Produkt", specialties: "", customers: "", company: "Unternehmen", signIn: "Anmelden", signInHref: "/sign-in", cta: bookDemo,
      productOverview: { title: "", text: "", button: "" },
      productGroups: [], specialtyItems: [], companyItems: [],
      links: [
        { label: "So funktioniert es", href: "/product" },
        { label: "Garantiebeispiel", href: "/#example" },
        { label: "Über uns", href: "/about" },
        ...contactLinks,
      ],
      language: "Sprache", menu: "Menü", close: "Schließen",
    },
    footer: {
      tagline: "Der Sprachagent für die Werkstatt. Der Mechaniker spricht, der Garantieantrag entsteht.",
      groups: [
        { title: "Produkt", items: [{ label: "So funktioniert es", href: "/product" }, { label: "Garantiebeispiel", href: "/#example" }, { label: "Demo buchen", href: "/demo" }] },
        { title: "Unternehmen", items: [{ label: "Über uns", href: "/about" }, { label: "Sicherheit und Compliance", href: "/safety-compliance" }, ...contactLinks, { label: "Anmelden", href: "/sign-in" }] },
      ],
      legal: [{ label: "Datenschutz", href: "/privacy" }, { label: "AGB", href: "/terms" }, { label: "Cookie-Richtlinie", href: "/cookies" }],
      copyright: "© 2026 Brons",
      social: false,
    },
    consent: { text: "Wir nutzen ein Analysetool (PostHog, in der EU gehostet), um zu sehen, welche Seiten Besuchern helfen. Es läuft nur, wenn Sie zustimmen. Keine Werbe-Cookies.", accept: "Analysen akzeptieren", decline: "Ablehnen", policy: "Cookie-Richtlinie" },
    common: {
      bookDemo: "Demo buchen", callDemo: "", demoNote: "Mit dem Gründer sprechen. Unverbindlich.", learnMore: "Mehr erfahren", readStory: "", readMore: "Mehr lesen", discoverMore: "Mehr entdecken", fullStory: "", getStarted: "Jetzt starten", contactSales: "Vertrieb kontaktieren", mostPopular: "", perMonth: "", playVideo: "Video abspielen", pauseVideo: "Video pausieren", customerStories: "", allSpecialties: "", openRoles: "", search: "Suchen", skip: "Zum Inhalt springen",
    },
  },

  home: {
    meta: {
      title: "Sprachagent für Garantieanträge in der Werkstatt | Brons",
      description: "Brons erfasst, was Mechaniker während der Reparatur sagen, und schreibt den Reparaturbericht für die Garantie: Beanstandung, Ursache und Abhilfe, geprüft gegen die Vorgaben des Herstellers.",
    },
    hero: {
      title: "Der Mechaniker spricht.\nDer Garantieantrag entsteht.",
      subtitle: "Brons hört zu, während Ihre Mechaniker das Fahrzeug reparieren, und macht aus ihren Worten den Reparaturbericht, den der Hersteller verlangt: Beanstandung, Ursache und Abhilfe. Vollständig, bevor das Fahrzeug die Hebebühne verlässt.",
      primary: bookDemo, secondary: howItWorks, note: "Mit dem Gründer sprechen. Unverbindlich.",
      slides: [
        { ...BAY.wheel, bubbles: [
          { side: "start", kind: "user", name: "Sven", text: "Brummen vorne links ab 60 km/h. Das Radlager hat Spiel, ich ersetze die Radnabe." },
          { side: "end", kind: "agent", text: "Notiert. Welche Prüfung belegt das Radlager als Ursache?" },
          { side: "start", kind: "user", name: "Sven", text: "Spiel auf zwölf und sechs Uhr, und es mahlt, wenn ich das Rad von Hand drehe." },
          { side: "end", kind: "agent", text: "Zur Ursache ergänzt. Beanstandung, Ursache und Abhilfe sind vollständig. Zur Prüfung an die Garantiesachbearbeitung gesendet." },
        ] },
        { ...BAY.tire, bubbles: [
          { side: "start", kind: "user", name: "Daan", text: "Die Reifendruckwarnung bleibt an. Der Sensor hinten rechts gibt am Tester kein Signal, die anderen drei schon." },
          { side: "end", kind: "agent", text: "Als Ursache notiert. Was wurde gemacht?" },
          { side: "start", kind: "user", name: "Daan", text: "Sensor hinten rechts ersetzt und alle vier neu angelernt. Die Warnung ist aus." },
          { side: "end", kind: "agent", text: "Abhilfe ergänzt. Der Reparaturbericht ist vollständig und zur Prüfung an die Garantiesachbearbeitung gesendet." },
        ] },
      ],
    },
    problem: {
      title: "Garantiearbeit wird in der Werkstatt geleistet.\nAn der Tastatur geht sie verloren.",
      lede: "Die Reparatur stimmt. Der Bericht im Antrag ist drei Wörter lang. In dieser Lücke geht Garantiegeld verloren.",
      items: [
        { icon: "clock", title: "Tippen kommt zuletzt", text: "Ein Mechaniker wird fürs Reparieren bezahlt, nicht fürs Tippen. Der Bericht wird am Ende des Tages geschrieben, aus dem Gedächtnis, zwischen zwei anderen Fahrzeugen." },
        { icon: "search", title: "Die Garantie läuft den Details hinterher", text: "Welche Prüfung hat die Ursache belegt? Wie war der Kilometerstand? Welcher Fehlercode? Der Garantiesachbearbeiter geht in die Werkstatt und fragt nach, Tage nach der Reparatur." },
        { icon: "undo", title: "Der Hersteller schickt den Antrag zurück", text: "Ein Antrag ohne belegte Ursache kommt zurück, wird verspätet bezahlt oder nach einem Audit zurückbelastet. Die Arbeit wurde geleistet. Die Kosten trägt das Autohaus." },
      ],
    },
    example: {
      title: "Vom gesprochenen Wort zum antragsreifen Reparaturbericht",
      lede: "Eine Reparatur, erzählt während der Arbeit. Dies ist ein Beispiel mit einem erfundenen Fahrzeug.",
      spoken: {
        title: "Was der Mechaniker sagt",
        who: "Sven, Mechaniker",
        brons: "Brons",
        lines: [
          { who: "tech", at: "0:00", text: "Werkstattauftrag vier acht zwei eins drei. Der Kunde sagt, der Motor läuft beim Kaltstart unrund und die Motorkontrollleuchte ist an." },
          { who: "tech", at: "0:09", text: "Fehlerspeicher ausgelesen. P0302, Zündaussetzer Zylinder zwei, vierzehnmal abgelegt." },
          { who: "tech", at: "0:17", text: "Zündspule von Zylinder zwei auf Zylinder drei umgesteckt. Der Aussetzer ist auf drei mitgewandert, also ist die Spule die Ursache. Die Zündkerze von Zylinder zwei ist in Ordnung, Elektrodenabstand im Soll." },
          { who: "brons", at: "0:31", text: "Wie ist der Kilometerstand?" },
          { who: "tech", at: "0:33", text: "Vierundachtzigtausend zweihundertzwölf." },
          { who: "tech", at: "0:38", text: "Zündspule an Zylinder zwei ersetzt. Fehlerspeicher gelöscht, Kaltstart und acht Kilometer Probefahrt. Kein Aussetzer, keine Fehlercodes." },
        ],
      },
      claim: {
        title: "Was Brons schreibt",
        order: "Werkstattauftrag 48213",
        vehicle: "Kompakt-SUV, 1,5 Benziner, 2023",
        rows: [
          { label: "Beanstandung", text: "Kunde beanstandet unrunden Motorlauf beim Kaltstart. Motorkontrollleuchte leuchtet." },
          { label: "Ursache", text: "Fehlercode P0302 (Zündaussetzer Zylinder 2) 14-mal abgelegt. Zündspule von Zylinder 2 auf Zylinder 3 umgesetzt: Der Zündaussetzer ist mit der Spule auf Zylinder 3 gewandert. Zündspule Zylinder 2 ist defekt. Zündkerze Zylinder 2 geprüft, Elektrodenabstand innerhalb der Vorgabe." },
          { label: "Abhilfe", text: "Zündspule Zylinder 2 ersetzt. Fehlerspeicher gelöscht. Kaltstart und 8 km Probefahrt: kein Zündaussetzer, keine Fehlercodes." },
        ],
        chips: [
          { label: "Fehlercode", value: "P0302" },
          { label: "Kilometerstand", value: "84.212 km" },
          { label: "Teil", value: "Zündspule, 1x" },
          { label: "Probefahrt", value: "8 km" },
        ],
        checksTitle: "Geprüft, bevor das Fahrzeug die Hebebühne verlässt",
        checks: ["Beanstandung in den Worten des Kunden", "Ursache durch eine Prüfung belegt", "Fehlercode erfasst", "Kilometerstand erfasst", "Reparaturerfolg bestätigt"],
        status: "Bereit für die Garantiesachbearbeitung",
      },
    },
    steps: {
      title: "So funktioniert es",
      lede: "Vier Schritte. Der Mechaniker macht nur den ersten.",
      items: [
        { title: "Der Mechaniker spricht", text: "Ein Headset oder ein Smartphone in der Werkstatt. Der Mechaniker sagt, was der Kunde beanstandet hat, was geprüft, was festgestellt und was gemacht wurde. Die Hände bleiben am Fahrzeug." },
        { title: "Brons schreibt den Reparaturbericht", text: "Aus dem gesprochenen Wort werden Beanstandung, Ursache und Abhilfe, mit Fehlercodes, Messwerten, Teilen und Kilometerstand an der richtigen Stelle." },
        { title: "Brons fragt nach, was fehlt", text: "Der Bericht wird mit dem abgeglichen, was die Garantierichtlinien des Herstellers verlangen. Ist die Ursache nicht belegt oder fehlt der Kilometerstand, fragt Brons nach, solange das Fahrzeug noch auf der Hebebühne steht." },
        { title: "Die Garantiesachbearbeitung prüft und reicht ein", text: "Der Garantiesachbearbeiter erhält einen vollständigen Bericht, korrigiert, was zu korrigieren ist, und reicht den Antrag ein. Brons entwirft. Ihr Team entscheidet." },
      ],
      cta: { label: "Schritt für Schritt ansehen", href: "/product" },
    },
    team: {
      title: "Ein Reparaturbericht.\nDrei Personen, die Zeit zurückgewinnen.",
      lede: "Der Bericht wird einmal erzählt, in der Werkstatt. Niemand muss ihn später rekonstruieren.",
      roles: [
        { icon: "user", title: "Der Mechaniker", text: "Spricht, statt zu tippen.", points: ["Keine Tastatur in der Werkstatt", "Eine kurze Sprachnotiz pro Reparatur, in eigenen Worten", "Rückfragen kommen, solange das Fahrzeug noch da ist, nicht drei Tage später"] },
        { icon: "inbox", title: "Der Garantiesachbearbeiter", text: "Prüft, statt hinterherzulaufen.", points: ["Jeder Bericht kommt als Beanstandung, Ursache und Abhilfe an", "Fehlende Angaben werden erfragt, bevor das Fahrzeug die Werkstatt verlässt", "Die Zeit fließt in das Einreichen von Anträgen, nicht in Wege in die Werkstatt"] },
        { icon: "chart", title: "Der Serviceleiter", text: "Sieht jede Reparatur einheitlich dokumentiert.", points: ["Berichte, die einem Audit des Herstellers standhalten", "Ein Standard für alle Mechaniker, Schichten und Standorte", "Ein Nachweis darüber, was bei jedem Werkstattauftrag gemacht wurde"] },
      ],
    },
    knowledge: {
      title: "Jede Reparatur wird zu Wissen, das der nächste Mechaniker findet",
      lede: "Was Ihre besten Mechaniker wissen, steckt in ihren Köpfen. Es geht, wenn sie gehen. Brons hält es in Ihrer Werkstatt.",
      features: knowledgeFeatures,
    },
    rollout: {
      title: "Starten Sie mit einer Marke an einem Standort",
      lede: "Keine neue Hardware in der Werkstatt und nichts zu ersetzen. Brons arbeitet neben Ihren bestehenden Systemen.",
      steps: [
        { title: "Wir richten Ihre Garantieanforderungen ein", text: "Für die Marke, mit der Sie starten: was ein Reparaturbericht enthalten muss, damit der Hersteller ihn akzeptiert." },
        { title: "Die Mechaniker sprechen, Sie vergleichen", text: "Brons läuft parallel zu Ihrer heutigen Arbeitsweise. Sie legen die Berichte von Brons neben die, die Sie heute einreichen." },
        { title: "Die Garantiesachbearbeitung arbeitet mit Brons", text: "Wenn die Berichte überzeugen, prüft der Garantiesachbearbeiter in Brons und reicht von dort aus ein. Danach folgt die nächste Marke oder der nächste Standort." },
      ],
    },
    privacy: {
      title: "Gebaut für die Werkstatt und für den Betriebsrat",
      lede: "Ein Mikrofon in der Werkstatt wirft berechtigte Fragen auf. Hier sind die Antworten.",
      items: [
        { icon: "pause", title: "Aufnahme nur, wenn der Mechaniker sie startet", text: "Brons hört nicht den ganzen Tag mit. Eine Notiz beginnt und endet, wenn der Mechaniker es sagt." },
        { icon: "users", title: "Kein Werkzeug zur Überwachung", text: "Dokumentiert wird die Reparatur, nicht die Person. Keine Produktivitätswerte und keine Rangliste der Mechaniker." },
        { icon: "lock", title: "In der EU gehostet", text: "Audioaufnahmen und Reparaturdaten europäischer Autohäuser werden in der EU gespeichert und verarbeitet, auf Grundlage eines Auftragsverarbeitungsvertrags." },
        { icon: "shield", title: "Ihre Daten bleiben Ihre Daten", text: "Audioaufnahmen werden nach der von Ihnen festgelegten Frist gelöscht. Ihre Reparaturdaten werden nie verkauft und nicht zum Training allgemeiner Modelle verwendet." },
      ],
      link: { label: "Sicherheit und Compliance", href: "/safety-compliance" },
    },
    cta,
  },

  product: {
    meta: {
      title: "So funktioniert es | Brons",
      description: "Von der Sprachnotiz des Mechanikers zum Reparaturbericht für die Garantie: Erfassung in der Werkstatt, Beanstandung, Ursache und Abhilfe, eine Prüfung auf fehlende Angaben und die Kontrolle durch Ihre Garantiesachbearbeitung.",
    },
    hero: {
      title: "So funktioniert Brons",
      subtitle: "Von den Worten des Mechanikers zum vollständigen Reparaturbericht für die Garantie",
      image: { src: PHOTOS.lift, alt: "Bremsscheibe an einem Fahrzeug auf der Hebebühne in der Werkstatt" },
      overlay: [
        { side: "start", kind: "user", name: "Sven", text: "Bremsrubbeln bei Autobahntempo. Die vorderen Scheiben haben 0,09 mm Seitenschlag, zulässig sind 0,05." },
        { side: "end", kind: "agent", text: "Als Ursache notiert, mit Messwert. Was wurde ersetzt?" },
      ],
    },
    sections: [
      { key: "capture", title: "Erfassung in der Werkstatt", lede: "Der Bericht wird während der Arbeit erzählt, nicht nachträglich rekonstruiert.", visual: "voice", features: [
        { icon: "chat", title: "Ein Headset oder ein Smartphone", text: "In der Werkstatt muss nichts installiert werden. Der Mechaniker startet eine Notiz, spricht und arbeitet weiter." },
        { icon: "user", title: "In eigenen Worten", text: "Kein Formular und keine feste Reihenfolge. Beanstandung, Prüfungen, Befunde und Reparatur dürfen so kommen, wie die Arbeit läuft." },
        { icon: "checklist", title: "Werkstattsprache", text: "Teilebezeichnungen, Fehlercodes, Messwerte und Abkürzungen werden so geschrieben, wie ein Mechaniker sie meint." },
      ] },
      { key: "story", title: "Der Reparaturbericht: Beanstandung, Ursache, Abhilfe", lede: "Die drei Teile, die jeder Hersteller verlangt, jeweils mit den Fakten, die dazugehören.", visual: "claim", features: [
        { icon: "doc", title: "Beanstandung", text: "Was der Kunde beanstandet hat, in den Worten des Kunden, und wann es auftritt." },
        { icon: "search", title: "Ursache", text: "Was geprüft und was gemessen wurde und warum das den Defekt des Teils belegt." },
        { icon: "check", title: "Abhilfe", text: "Was ersetzt oder repariert wurde und wie der Mechaniker geprüft hat, dass der Fehler behoben ist." },
      ] },
      { key: "check", title: "Geprüft, bevor das Fahrzeug die Hebebühne verlässt", lede: "Ein Antrag scheitert an dem, was fehlt. Brons sucht danach, solange der Mechaniker noch antworten kann.", visual: "check", features: [
        { icon: "shield", title: "Gegen die Anforderungen des Herstellers", text: "Pro Marke richten wir ein, was ein Bericht enthalten muss: die belegte Ursache, Fehlercodes, Messwerte und Kilometerstand." },
        { icon: "chat", title: "Eine Rückfrage, keine Ablehnung", text: "Fehlt etwas, fragt Brons den Mechaniker sofort, per Sprache. Eine Antwort, und der Bericht ist vollständig." },
        { icon: "eye", title: "Nichts erfunden", text: "Brons schreibt nur, was der Mechaniker gesagt oder gemessen hat. Was es nicht weiß, fragt es nach oder lässt es für die Prüfung offen." },
      ] },
      { key: "review", title: "Ihre Garantiesachbearbeitung entscheidet", lede: "Brons entwirft. Ein Mensch prüft, korrigiert und reicht ein.", visual: "review", features: [
        { icon: "inbox", title: "Eine Liste fertiger Berichte", text: "Jeder Werkstattauftrag mit seinem Bericht, den bestandenen Prüfungen und allem, was noch offen ist." },
        { icon: "undo", title: "Korrekturen bleiben sichtbar", text: "Jede Änderung an einem Bericht wird protokolliert, mit Person und Zeitpunkt, neben der ursprünglichen Sprachnotiz." },
        { icon: "plug", title: "In Ihre Systeme", text: "Kopieren oder exportieren Sie den Bericht in das Herstellerportal oder Ihr Dealer-Management-System (DMS). Das direkte Schreiben dorthin steht auf unserer Roadmap." },
      ] },
      { key: "knowledge", title: "Eine Reparaturhistorie, die Sie befragen können", lede: "Jeder Bericht bleibt als Symptom, Diagnose, Behebung und Ergebnis erhalten. Der nächste Mechaniker mit demselben Fehler setzt dort an.", visual: "search", features: knowledgeFeatures },
    ],
    faq: {
      title: "Fragen zu Brons",
      items: [
        { q: "Reicht Brons den Antrag beim Hersteller ein?", a: "Nein. Brons schreibt und prüft den Reparaturbericht. Ihr Garantiesachbearbeiter prüft ihn und reicht den Antrag im Herstellerportal oder in Ihrem Dealer-Management-System ein." },
        { q: "Für welche Hersteller funktioniert es?", a: "Beanstandung, Ursache und Abhilfe sind bei jeder Marke gleich. Die Detailanforderungen unterscheiden sich je Hersteller. Deshalb richten wir sie pro Marke ein, beginnend mit der Marke Ihrer Wahl." },
        { q: "Funktioniert es mit unserem Dealer-Management-System?", a: "Sie können schon heute jeden Bericht kopieren oder exportieren. Das direkte Schreiben des Berichts in Ihr Dealer-Management-System steht auf unserer Roadmap und wird pro System eingerichtet." },
        { q: "Ist eine Werkstatt nicht zu laut?", a: "Die Mechaniker nutzen ein Headset oder halten das Smartphone nah an den Mund. Brons ist für Werkstattsprache gebaut: Teilebezeichnungen, Fehlercodes, Messwerte und Abkürzungen. Der Mechaniker kann den Bericht gegenlesen und per Sprache korrigieren." },
        { q: "Muss der Mechaniker einem Skript folgen?", a: "Nein. Er sagt in eigenen Worten und in beliebiger Reihenfolge, was er festgestellt hat. Brons ordnet es richtig ein und fragt nach, was fehlt." },
        { q: "Welche Sprachen versteht Brons?", a: "Deutsch, Englisch und Niederländisch." },
        { q: "Hört Brons den ganzen Tag mit?", a: "Nein. Brons nimmt nur auf, wenn der Mechaniker eine Notiz startet, und stoppt, wenn die Notiz endet. Es gibt keine Produktivitätswerte und keine Rangliste der Mechaniker." },
        { q: "Was passiert mit den Audioaufnahmen?", a: "Sie werden genutzt, um den Reparaturbericht zu schreiben, für die von Ihnen gewählte Frist aufbewahrt und danach gelöscht. Daten europäischer Kunden werden in der EU gehostet." },
      ],
    },
    cta,
  },

  visuals: {
    voice: { label: "Aufnahme", who: "Sven, Hebebühne 3", time: "0:17", text: "Zündspule von Zylinder zwei auf drei umgesteckt. Der Aussetzer ist mitgewandert, also ist die Spule die Ursache." },
    check: {
      title: "Garantieprüfung",
      items: [
        { text: "Beanstandung in den Worten des Kunden", ok: true },
        { text: "Fehlercode erfasst", ok: true },
        { text: "Ursache durch eine Prüfung belegt", ok: true },
        { text: "Kilometerstand erfasst", ok: false },
      ],
      ask: "Wie ist der Kilometerstand?",
    },
    review: {
      title: "Garantiefreigabe",
      orderLabel: "Auftrag",
      rows: [
        { order: "48213", job: "Zündspule Zylinder 2", status: "Vollständig", ok: true },
        { order: "48207", job: "Radlager vorne links", status: "Vollständig", ok: true },
        { order: "48198", job: "Reifendrucksensor hinten rechts", status: "1 Rückfrage offen", ok: false },
      ],
      action: "Freigeben",
    },
    search: {
      query: "P0302, läuft kalt unrund",
      count: "3 frühere Reparaturen in Ihrer Werkstatt",
      results: [
        { title: "Zündspule Zylinder 2 ersetzt", meta: "Quertausch der Zündspule · Auftrag 48213" },
        { title: "Injektor Zylinder 2 ersetzt", meta: "Injektor-Mengenvergleich · Auftrag 46870" },
        { title: "Zündkerzen ersetzt", meta: "Elektroden verschlissen · Auftrag 45512" },
      ],
    },
  },

  about: {
    meta: { title: "Über uns | Brons", description: "Brons bringt den Reparaturbericht dorthin, wo die Reparatur stattfindet: in den eigenen Worten des Mechanikers, in der Werkstatt." },
    title: "Wer wir sind\nund warum wir hier sind.",
    lede: "Der Sprachagent für die Werkstatt, entwickelt in Amsterdam.",
    image: { src: PHOTOS.workshop, alt: "Moderne Werkstatt mit einem Fahrzeug auf der Hebebühne" },
    statement: {
      title: "Brons macht den Reparaturbericht so gut wie die Reparatur.",
      text: "Mechaniker machen die Arbeit richtig und verlieren dann Zeit und Geld damit, sie zu beschreiben. Garantiesachbearbeiter laufen Details hinterher, Hersteller schicken Anträge zurück, und was ein Mechaniker an einem Fahrzeug gelernt hat, ist beim nächsten schon wieder weg. Wir haben Brons gebaut, um den Bericht in dem Moment festzuhalten, in dem er bekannt ist: in der Werkstatt, per Sprache.",
    },
    values: [
      { icon: "eye", title: "Nichts erfunden", text: "Brons schreibt, was der Mechaniker gesagt und gemessen hat, und sonst nichts. Was fehlt, wird erfragt, nicht ergänzt. Ein Garantieantrag muss wahr sein, bevor er vollständig ist." },
      { icon: "user", title: "Der Mechaniker zuerst", text: "Kostet es den Mechaniker Zeit, wird es nicht genutzt. Brons muss schneller sein als Tippen und einfacher als ein Formular, in einer lauten Werkstatt, mit Handschuhen an den Händen." },
      { icon: "chart", title: "Beweise statt Versprechen", text: "Wir starten mit einer Marke an einem Standort und legen unsere Berichte neben die, die Sie heute einreichen. Sie entscheiden anhand dessen, was Sie sehen." },
    ],
    founders: {
      title: "Unser Gründer",
      lede: "Brons wurde von Peter-Paul de Leeuw gegründet, der sieben Jahre lang ein europäisches Unternehmen für Spracherkennung aufgebaut hat.",
      people: [
        { name: "Peter-Paul de Leeuw", role: "Gründer und CEO", image: PHOTOS.peterpaul, text: "Peter-Paul gründete 2017 Amberscript mit, das Amsterdamer Speech-to-Text-Unternehmen, und führte es sieben Jahre als CEO. Er baute es zu einem europäischen Unternehmen aus und übernahm dabei zwei Wettbewerber. Gesprochenes in Text zu verwandeln, auf den sich Fachleute verlassen, ist seitdem sein Beruf. Bei Brons verantwortet er das Produkt und arbeitet direkt mit Autohäusern zusammen." },
      ],
    },
    offices: { title: "Unser Standort", text: "Sitz in {cities}. Wir bauen für Autohäuser und Werkstätten in Europa und den USA.", cities: ["Amsterdam"] },
    cta: { ...cta, title: "Mehr erfahren?", text: "Erzählen Sie uns, welche Marken Sie betreuen und wie Reparaturberichte für die Garantie heute geschrieben werden." },
  },

  demo: {
    meta: { title: "Demo buchen | Brons", description: "Wählen Sie einen Termin mit dem Gründer und sehen Sie, wie aus einer gesprochenen Reparaturnotiz ein Reparaturbericht für die Garantie wird. Unverbindlich." },
    title: "Wählen Sie einen Termin mit dem Gründer.",
    points: [
      { icon: "chat", text: "Der Mechaniker spricht, Brons schreibt den Reparaturbericht: Beanstandung, Ursache und Abhilfe." },
      { icon: "shield", text: "Geprüft gegen die Vorgaben Ihres Herstellers, bevor das Fahrzeug die Hebebühne verlässt." },
      { icon: "user", text: "Ihre Garantiesachbearbeitung prüft und reicht ein. Brons entwirft, Ihr Team entscheidet." },
    ],
    trustedTitle: "",
    booking: { title: "Zeitfenster wählen", text: "30 Minuten mit Peter-Paul. Bringen Sie eine Reparatur mit und sehen Sie, wie Brons daraus einen Reparaturbericht macht, der fertig für die Garantie ist.", fallback: { label: BOOKING_BRAND ? "Kalender in neuem Tab öffnen" : "Demo-Anfrage senden", href: CALENDLY, external: true }, note: "Unverbindlich." },
  },

  legal: bronsLegal("de", legal),
  signin: forms.signin,
  contact: forms.contact,
};

export default de;

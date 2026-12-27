import type { BronsLegal } from "./legal";

const UPDATED = "Zuletzt aktualisiert: 27. Dezember 2026";

const legal: BronsLegal = {
  privacy: {
    updated: UPDATED,
    intro: "Brons B.V. (\"Brons\", \"wir\", \"uns\") legt Wert auf die Privatsphäre der Menschen, die brons.ai besuchen, die Brons-Konsole unter app.brons.ai nutzen oder uns kontaktieren. Diese Erklärung beschreibt, was wir erheben, wie wir es verwenden und welche Wahlmöglichkeiten Sie haben. Mit der Nutzung unserer Website oder Dienste stimmen Sie der hier beschriebenen Verarbeitung zu.",
    sections: {
      scope: { paragraphs: [
        null,
        "Wenn Brons Reparaturnotizen für ein Autohaus, eine Autohausgruppe oder eine Werkstatt (die \"Werkstatt\") aufzeichnet und strukturiert, entscheidet die Werkstatt, wie und warum die Daten ihrer Beschäftigten und Kunden verarbeitet werden. Die Werkstatt ist Verantwortlicher im Sinne der DSGVO und das verantwortliche Unternehmen nach den Datenschutzgesetzen der US-Bundesstaaten. Brons ist Auftragsverarbeiter auf Grundlage eines Auftragsverarbeitungsvertrags und, für Werkstätten in den Vereinigten Staaten, Dienstleister (service provider) nach diesen Gesetzen. Für diese Daten gelten die Datenschutzhinweise der Werkstatt. Für den Umgang unserer Kunden mit personenbezogenen Daten sind wir nicht verantwortlich.",
      ] },
      collect: { items: [
        "Kontakt- und Demoanfragen: Name, geschäftliche E-Mail-Adresse, Firmenname, Art des Betriebs (Autohaus, Autohausgruppe oder freie Werkstatt), die Marken, die Sie betreuen, Anzahl der Standorte, Telefonnummer und alles, was Sie in einer Nachricht schreiben oder über unser Terminbuchungstool buchen.",
        "Konsolenkonten: Name, E-Mail-Adresse, Rolle, Unternehmen, Standort und die von Ihnen geänderten Einstellungen. Die Konsole protokolliert, wer was geändert hat, damit Ihr Betrieb einen Prüfpfad hat.",
        "Bewerbungen: die Angaben in Ihrer Bewerbung und Ihrem Lebenslauf, einschließlich dessen, was Sie über einen Dienst wie LinkedIn teilen.",
        "Korrespondenz: der Inhalt von E-Mails und Nachrichten, die Sie uns senden, sowie ob Sie unsere E-Mails geöffnet oder einen Link darin angeklickt haben.",
      ] },
      drivers: { title: "4. Sprachnotizen und Reparaturdaten, die wir für Werkstätten verarbeiten", paragraphs: [
        "Sprachnotizen, die Mechaniker mit Brons aufnehmen, die Transkripte und die daraus erstellten Reparaturberichte enthalten personenbezogene Daten: die Stimme und den Namen des Mechanikers sowie Angaben zum Fahrzeug und zu dessen Halter, soweit sie gesprochen werden oder mit dem Werkstattauftrag verknüpft sind, etwa Kennzeichen, Fahrgestellnummer (FIN), Kilometerstand und die gemeldete Beanstandung. Wir verarbeiten diese Daten ausschließlich nach den dokumentierten Weisungen der Werkstatt und nur, um die vereinbarte Leistung zu erbringen: den Reparaturbericht transkribieren, strukturieren, prüfen und zur Kontrolle bereitstellen.",
        "Brons nimmt nur auf, wenn ein Mechaniker eine Notiz startet. Die Mechaniker werden von der Werkstatt darüber informiert, dass ihre Notizen aufgezeichnet und transkribiert werden, entsprechend den Vorgaben der Werkstatt, dem Arbeitsrecht und, sofern ein Betriebsrat besteht, der Vereinbarung mit diesem. Wir verwenden Sprachnotizen nicht, um die Leistung einzelner Beschäftigter zu bewerten. Audioaufnahmen und Transkripte werden für die mit der Werkstatt vereinbarte Frist gespeichert und danach gelöscht oder zurückgegeben.",
        "Wir verkaufen diese Daten nicht. Wir verwenden keine identifizierbaren Daten, um allgemeine Modelle zu trainieren. Mit Zustimmung der Werkstatt können wir anonymisierte, aggregierte Daten nutzen, um die Erkennung von Werkstattsprache zu verbessern und Qualität zu messen. Anonymisierte Daten enthalten niemals Namen, Stimmen, Kennzeichen, Fahrgestellnummern oder andere identifizierende Merkmale.",
      ] },
      share: { items: [
        "Dienstleister, die Daten in unserem Auftrag hosten oder verarbeiten: Cloud-Hosting in der EU und den USA, Sprach- und Sprachmodellanbieter unter Verträgen, die ein Training mit Ihren Daten untersagen, E-Mail- und Terminplanungstools, Analyse- und Supportsoftware. Jeder ist an einen Auftragsverarbeitungsvertrag gebunden. Nachrichten, die Sie über das Kontaktformular auf unserer Website senden, werden von Web3Forms an uns weitergeleitet, einem Formulardienst, der sie außerhalb der EU verarbeitet, unter anderem in den USA.",
        "Unsere Kunden: Sprachnotizen, Transkripte und Reparaturberichte sind für die Werkstatt sichtbar, für die sie aufgenommen wurden, und Reparaturberichte werden auf Weisung der Werkstatt in die von ihr gewählten Systeme exportiert.",
        null,
        null,
        null,
        null,
      ] },
      children: { paragraphs: [
        "Unsere Website und Konsole richten sich an Fachleute und nicht an Kinder. Wir erheben wissentlich keine personenbezogenen Daten von Personen unter 16 Jahren.",
      ] },
    },
  },
  terms: {
    updated: UPDATED,
    intro: "Diese Bedingungen regeln die Nutzung der Brons-Plattform und der Dienste durch Autohäuser, Autohausgruppen, Werkstätten und andere Organisationen (\"Kunde\", \"Sie\"). Sie gelten zusammen mit jedem Auftragsformular, das Sie mit Brons B.V. (\"Brons\", \"wir\") unterzeichnen. Besucher der Website sind ebenfalls an Abschnitt 3 gebunden.",
    sections: {
      definitions: { items: [
        "Plattform: die Brons-Software einschließlich Spracherfassung, Transkription, des Editors für Reparaturberichte, Prüfungen, der Konsole, Exporte, Apps und Dokumentation.",
        "Sprachnotiz: eine gesprochene Notiz, die ein Mechaniker oder ein anderer Nutzer des Kunden über die Plattform aufnimmt, sowie ihr Transkript.",
        "Reparaturbericht: die strukturierte Beschreibung einer Reparatur, die die Plattform aus Sprachnotizen entwirft, einschließlich Beanstandung, Ursache und Abhilfe.",
        "Auftragsformular: das Dokument, das die mit dem Kunden vereinbarten Standorte, Marken, Nutzer, Vergütungen und Laufzeit beschreibt.",
        "Kundendaten: alle Daten, die vom oder für den Kunden an die Plattform übermittelt werden, einschließlich Sprachnotizen, Reparaturberichten, Werkstattauftrags- und Fahrzeugdaten und Personenbezogener Daten.",
        "Personenbezogene Daten: Kundendaten, die eine Person identifizieren, etwa die Stimme und der Name eines Mechanikers oder der Name, das Kennzeichen oder die Fahrgestellnummer (FIN) eines Fahrzeughalters. Personenbezogene Daten sind personenbezogene Daten nach der DSGVO und nach den Datenschutzgesetzen der US-Bundesstaaten.",
      ] },
      services: { paragraphs: [
        "Wir stellen die Plattform bereit und erbringen die im jeweiligen Auftragsformular beschriebenen Dienstleistungen. Für Geräte, Headsets, Internetzugang und Drittsysteme, mit denen Sie die Plattform nutzen, einschließlich Ihres Dealer-Management-Systems und des Garantieportals des Herstellers, sind Sie verantwortlich.",
        "Wir dürfen die Plattform ändern, um sie zu verbessern, sofern Sicherheit oder Leistung nicht wesentlich beeinträchtigt werden. Wir bieten Support während der Geschäftszeiten in den Niederlanden und, für Kunden in den Vereinigten Staaten, während der US-Geschäftszeiten.",
        null,
      ] },
      use: { paragraphs: [
        null,
        "Sie werden die Plattform nicht kopieren, verändern, zurückentwickeln oder weiterverkaufen, kein konkurrierendes Produkt damit bauen, ihre Sicherheit nicht ohne schriftliche Erlaubnis prüfen, keinen schädlichen Code hochladen und sie nicht für rechtswidrige Zwecke nutzen. Sie nutzen die Plattform nicht, um Personen aufzuzeichnen, die nicht informiert wurden, oder um einen Reparaturbericht für Arbeiten zu erstellen, die nicht ausgeführt wurden.",
      ] },
      customer: { paragraphs: ["Da die Plattform Ihre Beschäftigten aufzeichnet und Dokumente entwirft, die Sie bei Dritten einreichen, verpflichten Sie sich:"], items: [
        "jeden Nutzer darüber zu informieren, dass Sprachnotizen aufgezeichnet und transkribiert werden, alle arbeitsrechtlich erforderlichen Einwilligungen oder Zustimmungen einzuholen, auch die eines Betriebsrats, sofern einer besteht, und nur Personen aufzuzeichnen, die die Plattform nutzen;",
        "jeden Reparaturbericht von einer fachkundigen Person prüfen zu lassen, bevor er bei einem Hersteller, Importeur, Versicherer oder Kunden eingereicht wird;",
        "die Garantieanforderungen und Garantierichtlinien, die Sie uns bereitstellen, aktuell zu halten und uns mitzuteilen, wenn ein Hersteller sie ändert;",
        "einen Garantiesachbearbeiter oder Serviceleiter als Ansprechperson für operative Fragen zu benennen;",
        "die für Sie geltenden Gesetze und Verträge einzuhalten, einschließlich DSGVO, der Datenschutzgesetze der US-Bundesstaaten sowie Ihrer Händler- und Garantieverträge.",
      ] },
      safety: { title: "5. Entwürfe, keine Entscheidungen", paragraphs: [
        "Die Plattform entwirft Reparaturberichte aus dem, was Ihre Mechaniker sagen, und prüft sie gegen die Anforderungen, die Sie und wir konfiguriert haben. Sie stellt keine Fahrzeugdiagnosen, entscheidet nicht, ob eine Reparatur unter Garantie oder Kulanz fällt, und reicht keine Anträge ein. Die technische Beurteilung, die Richtigkeit jedes Reparaturberichts und die Entscheidung, einen Antrag einzureichen, liegen bei Ihnen und Ihren Mitarbeitern.",
        "Sie erkennen an, dass automatisierte Transkription und Texterstellung Gesprochenes missverstehen oder Angaben auslassen können und dass die Prüfung durch Ihre Mitarbeiter die Absicherung ist. Eine Prüfung in der Plattform ist ein Hilfsmittel, keine Garantie dafür, dass ein Hersteller einen Antrag annimmt oder bezahlt. Sie bleiben verantwortlich für das, was Ihr Betrieb bei Herstellern einreicht, und für die Arbeiten, die Sie ausführen.",
      ] },
      data: { title: "6. Kundendaten und Datenschutz", paragraphs: [
        "Die Kundendaten gehören Ihnen. Sie räumen uns das Recht ein, Kundendaten zu hosten, zu verarbeiten, zu übertragen und anzuzeigen, ausschließlich um die Leistungen zu erbringen, Sie zu unterstützen und das Gesetz einzuhalten. Personenbezogene Daten verarbeiten wir nur auf Ihre Weisung, als Auftragsverarbeiter auf Grundlage unseres Auftragsverarbeitungsvertrags, der Bestandteil dieser Bedingungen ist, und, für Kunden in den Vereinigten Staaten, als Ihr Dienstleister (service provider) nach den Datenschutzgesetzen der Bundesstaaten.",
        "Wir verkaufen keine Kundendaten und nutzen keine Personenbezogenen Daten, um allgemeine Modelle zu trainieren. Mit Ihrer Zustimmung können wir anonymisierte, aggregierte Daten erstellen, um die Erkennung von Werkstattsprache zu verbessern und Qualität zu messen. Verbesserungen der Plattform, die aus der Verarbeitung von Kundendaten entstehen, gehören Brons und enthalten keine Personenbezogenen Daten.",
        "Sie stellen sicher, dass Sie berechtigt sind, Kundendaten mit uns zu teilen, einschließlich Daten aus Ihrem Dealer-Management-System, und dass Sie die für die Verarbeitung erforderlichen Hinweise gegeben haben.",
      ] },
      fees: { paragraphs: [
        "Die Vergütung ergibt sich aus dem Auftragsformular.",
        null,
      ] },
      term: { paragraphs: [
        null,
        "Jede Partei kann fristlos kündigen, wenn die andere diese Bedingungen wesentlich verletzt und den Verstoß nicht innerhalb von 15 Tagen nach Mitteilung behebt oder zahlungsunfähig wird. Bei Beendigung endet der Zugang zur Plattform und Sie können innerhalb von 30 Tagen die Kundendaten exportieren. Danach löschen wir die Kundendaten innerhalb von 90 Tagen, außer wo das Gesetz eine Aufbewahrung verlangt.",
      ] },
      confidentiality: { paragraphs: [
        "Jede Partei behandelt die nicht öffentlichen Informationen der anderen vertraulich, nutzt sie nur zur Erfüllung dieses Vertrags und schützt sie mit mindestens angemessener Sorgfalt. Dies gilt nicht für Informationen, die öffentlich sind, bereits bekannt waren, unabhängig entwickelt oder rechtmäßig von Dritten erhalten wurden. Eine Partei darf vertrauliche Informationen offenlegen, wenn das Gesetz dies verlangt, nach Benachrichtigung der anderen Partei, soweit zulässig. Diese Pflichten gelten drei Jahre nach Vertragsende, für Personenbezogene Daten und Geschäftsgeheimnisse unbefristet.",
      ] },
      ip: { paragraphs: [
        "Brons ist Eigentümer der Plattform und aller damit verbundenen Rechte des geistigen Eigentums. Ihnen gehören die Kundendaten, Ihre Reparaturberichte und Ihre Marke. Vorschläge oder Feedback, die Sie uns senden, dürfen wir ohne Verpflichtung Ihnen gegenüber verwenden. Ihren Namen und Ihr Logo verwenden wir nur mit Ihrer schriftlichen Zustimmung, um Sie als Kunden zu nennen.",
      ] },
      warranties: { paragraphs: [
        "Wir gewährleisten, dass die Leistungen mit angemessener Fachkenntnis und Sorgfalt erbracht werden, dass wir über die zur Bereitstellung der Plattform erforderlichen Rechte verfügen und dass wir die in unserer Dokumentation beschriebenen Sicherheitsmaßnahmen aufrechterhalten. Sie gewährleisten, dass Sie befugt sind, diesen Vertrag zu schließen, und über die in Abschnitt 4 und 6 beschriebenen Rechte, Einwilligungen und Zustimmungen verfügen.",
        "Im Übrigen wird die Plattform wie besehen bereitgestellt. Wir garantieren keinen unterbrechungs- oder fehlerfreien Betrieb, nicht, dass jede Sprachnotiz richtig transkribiert wird, und nicht, dass ein Hersteller einen Antrag annimmt oder bezahlt. KI-Ausgaben können fehlerhaft sein; die Prüfung durch Ihre Mitarbeiter ist Teil des Leistungsdesigns.",
      ] },
      indemnity: { paragraphs: [
        null,
        "Sie verteidigen uns gegen Ansprüche, die aus Kundendaten, den Reparaturberichten und Anträgen, die Sie einreichen, den von Ihnen ausgeführten Arbeiten, dem Fehlen erforderlicher Einwilligungen, Zustimmungen oder Hinweise oder einer Nutzung der Plattform entgegen diesen Bedingungen entstehen, und tragen den daraus entstehenden Schaden und die Kosten. Die freigestellte Partei informiert die andere unverzüglich, überlässt ihr die Verteidigung und wirkt angemessen mit.",
      ] },
      compliance: { paragraphs: [
        "Jede Partei hält die für sie geltenden Gesetze ein, einschließlich DSGVO, der Datenschutzgesetze der US-Bundesstaaten sowie des Arbeitsrechts, das für die Aufzeichnung von Beschäftigten am Arbeitsplatz gilt. Unser Auftragsverarbeitungsvertrag regelt die Pflichten der Parteien für Personenbezogene Daten und geht diesen Bedingungen bei Widersprüchen in diesem Punkt vor.",
      ] },
    },
  },
  safety: {
    title: "Sicherheit und Compliance",
    updated: UPDATED,
    description: "Brons ist für Verantwortlichkeit in der Werkstatt gebaut: nichts erfunden, ein Mensch prüft jeden Reparaturbericht, Mechaniker entscheiden, wann sie aufgenommen werden, und Daten werden DSGVO-konform verarbeitet und in der EU gehostet.",
    intro: "Brons macht aus dem, was ein Mechaniker während einer Reparatur sagt, einen strukturierten Reparaturbericht für Garantieanträge. Es schreibt nur, was gesagt oder gemessen wurde, prüft den Bericht gegen die für den Hersteller eingerichteten Anforderungen und übergibt ihn einem Menschen zur Prüfung. Es stellt keine Fahrzeugdiagnosen, entscheidet nicht, ob eine Reparatur abgedeckt ist, und reicht keine Anträge ein. Diese Seite beschreibt, wie Genauigkeit, Privatsphäre in der Werkstatt und Datenschutz eingebaut sind.",
    sections: [
      { id: "scope", title: "1. Geltungsbereich", paragraphs: ["Brons übernimmt die Dokumentation: eine Sprachnotiz aufnehmen, sie transkribieren, sie in Beanstandung, Ursache und Abhilfe gliedern und prüfen, ob die erforderlichen Angaben vorhanden sind. Es gibt keine Reparaturempfehlungen, die das Urteil des Mechanikers ersetzen, trifft keine Garantie- oder Kulanzentscheidungen und sendet nichts von sich aus an einen Hersteller."] },
      { id: "accuracy", title: "2. Nichts erfunden", paragraphs: ["Ein Garantieantrag muss wahr sein, bevor er vollständig ist."], items: ["Jeder Satz in einem Reparaturbericht lässt sich auf die Sprachnotiz des Mechanikers oder auf Daten aus dem Werkstattauftrag zurückführen.", "Fehlt eine erforderliche Angabe, fragt Brons den Mechaniker oder lässt den Punkt für die Prüfung offen. Es füllt Lücken nicht mit Annahmen.", "Die Sprachnotiz und ihr Transkript bleiben mit dem Reparaturbericht verknüpft, sodass die prüfende Person jederzeit vergleichen kann."] },
      { id: "oversight", title: "3. Prüfung durch Menschen", paragraphs: ["Jeder Reparaturbericht wird von einer Person im Autohaus geprüft, in der Regel vom Garantiesachbearbeiter, bevor er eingereicht wird. Korrekturen erfolgen in der Konsole und werden protokolliert."] },
      { id: "audit", title: "4. Audit-Trail", paragraphs: ["Jeder Reparaturbericht hat eine Historie: die ursprüngliche Sprachnotiz, das Transkript, die angewendeten Prüfungen mit der Version der Anforderungen, jede Bearbeitung mit Person und Zeitpunkt und den Zeitpunkt der Freigabe. Das Autohaus kann zeigen, wie ein Antrag zustande kam, wenn der Hersteller danach fragt."] },
      { id: "floor", title: "5. Privatsphäre in der Werkstatt", paragraphs: ["Ein Mikrofon am Arbeitsplatz braucht klare Grenzen."], items: ["Brons nimmt nur auf, wenn ein Mechaniker eine Notiz startet. Es gibt kein dauerhaftes Mithören.", "Sprachnotizen dienen der Dokumentation von Reparaturen. Brons liefert keine Produktivitätswerte und keine Rangliste einzelner Mechaniker.", "Das Autohaus informiert seine Mechaniker und bezieht, sofern einer besteht, den Betriebsrat ein, bevor Brons eingeführt wird. Wir unterstützen diesen Prozess mit Dokumentation.", "Mechaniker können ihre eigenen Notizen anhören und korrigieren."] },
      { id: "data", title: "6. Datenverarbeitung und Sicherheit", paragraphs: ["Sicherheit für Audioaufnahmen, Transkripte und Reparaturdaten, mit eingebauter Verschlüsselung und Zugriffskontrolle."], items: ["Verschlüsselung bei Übertragung und Speicherung.", "Rollenbasierter Zugriff mit Audit-Protokollierung.", "Je Kunde konfigurierbare Aufbewahrungsfristen, sodass jedes Autohaus selbst bestimmt, wie lange Audioaufnahmen, Transkripte und Reparaturberichte aufbewahrt werden.", "DSGVO-konforme Verarbeitung für Autohäuser in der EU, mit Auftragsverarbeitungsvertrag.", "Datenspeicherung in der EU für europäische Kunden.", "Identifizierbare Daten werden nicht zum Training allgemeiner Modelle verwendet und niemals verkauft."] },
      { id: "transparency", title: "7. Transparenz über KI", paragraphs: ["Von Brons entworfene Reparaturberichte sind als Entwurf gekennzeichnet, bis eine Person sie freigibt. Nutzer sehen jederzeit, welcher Text generiert und welcher von einer Kollegin oder einem Kollegen bearbeitet wurde."] },
      { id: "contact", title: "8. Fragen zur Compliance", paragraphs: ["Wir besprechen gern Ihre Anforderungen und teilen unsere Sicherheits- und Datenschutzdokumentation mit Ihrem Einkauf, Ihrer IT oder Ihrem Betriebsrat. Schreiben Sie an legal@brons.ai oder buchen Sie eine Demo."] },
    ],
  },
};

export default legal;

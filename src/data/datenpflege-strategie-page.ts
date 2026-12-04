export const datenpflegeStrategieContent = {
  title: "Datenpflegestrategie",
  description:
    "Erhaltet einen Schritt-für-Schritt Plan in Richtung effizienter Datenpflege: Welche Systeme sind in meiner Destination im Einsatz? Wer pflegt welche Daten? Wie halte ich meine Daten aktuell und vollständig? Und welche bereits etablierten Standards, Hilfsmittel und Tipps unterstützen mich dabei?",
  heroTitle: "Datenpflegestrategie",
  heroSubtitle: "ÜBERBLICK UND ZIELE",
  introduction: `Mit der Datenpflegestrategie erhaltet ihr einen Schritt-für-Schritt Plan in Richtung effizienter Datenpflege. Welche Systeme sind in meiner Destination im Einsatz? Wer pflegt (in meiner Destination) welche Daten? Wie halte ich mittels Standards zur Dateneingabe und einer Pflege- und Prüfungsroutine meine Daten aktuell und vollständig? Und welche bereits etablierten Standards, Hilfsmittel und Tipps unterstützen mich dabei?

All diese Fragen sollen euch dabei unterstützen, eure eigene Datenpflegestrategie mit den entsprechenden Routinen zu entwickeln und euer Datenmanagement noch effizienter zu gestalten.`,

  goals: [
    {
      title: "Einheitliche Nutzung bestehender Systeme",
      description: "Einheitliche Nutzung bestehender (Destinationsmanagement-)Systeme",
    },
    {
      title: "Gleichmäßiger Wissensstand",
      description: "Gleichmäßiger Wissensstand bei allen Datenmanagerinnen und Datenpflegenden",
    },
    {
      title: "Standards etablieren",
      description: "Standards für die Destination und ggf. Tourist Informationen / Mitgliedsorte etablieren",
    },
    {
      title: "Vollständiger Datenbestand",
      description: "Flächendeckender und vollständiger Datenbestand über Mitgliedsorte innerhalb der Destination",
    },
    {
      title: "Open Data Bereitstellung",
      description: "Bereitstellung von offen lizenzierten Daten (Open Data) zur Übertragung an die BayernCloud Tourismus",
    },
    {
      title: "Erhöhte Sichtbarkeit",
      description:
        "Perspektivische Erhöhung der Sichtbarkeit der eigenen touristischen Angebote durch die Ausspielung in mehreren Kanälen, z.B. entdecke.bayern-App oder Widget Einbindung mit Daten aus der BayernCloud",
    },
  ],

  goalsHint: "Die nachfolgenden Prozesse und Aufgaben werden an dieser Stelle als eine Art idealtypisches Grundgerüst aus Perspektive einer DMO dargestellt. Zu beachten ist die individuelle Situation in eurer Destination. Je nach Struktur, kann die Datenpflege entweder zentral oder dezentral in Zusammenarbeit mit den Tourist Informationen gestaltet sein. Solltet ihr bereits eure Systemlandschaft und das DMS sehr gut kennen, ist dieser Schritt vielleicht weniger relevant. Es lohnt sich jedoch einen Blick in alle Prozesse zu werfen, um möglicherweise noch nicht beachtete Aspekte hinsichtlich der Datenpflege in der eigenen Destination zu optimieren.",

  sections: [
    {
      id: "technische-grundlagen",
      title: "1. Technische Grundlagen",
      description: "Einen Überblick über die in eurer Destination im Einsatz befindlichen Systeme verschaffen und das DMS kennenlernen.",
      content: `Als erste Grundlage ist es wichtig, die technische Infrastruktur eurer Destination zu verstehen. Welche Systeme werden eingesetzt? Wie funktioniert das Destinationsmanagement-System (DMS)? Ein solider Überblick ermöglicht eine effiziente Arbeit mit den Daten.`,
    },
    {
      id: "organisatorische-grundlagen",
      title: "2. Organisatorische Grundlagen",
      description: "Verantwortlichkeiten bei der Datenpflege klären und Strukturen schaffen.",
      content: `Klare Organisationsstrukturen sind essentiell für erfolgreiche Datenpflege. Wer ist für welche Daten verantwortlich? Wie sind die Prozesse zwischen DMO, Tourist Informationen und Mitgliedsorten geregelt? Eine gut strukturierte Organisation ermöglicht effiziente Datenpflege entweder zentral oder dezentral.`,
    },
    {
      id: "standards-der-dateneingabe",
      title: "3. Standards der Dateneingabe",
      description: "Daten korrekt und vollständig eingeben mit einheitlichen Standards.",
      subtitle: "Daten korrekt und vollständig eingeben",
      mainPoints: [
        {
          text: "Nutzt die standardisierten Eingabefelder eures DMS. Die meisten DMS setzten den Datenstandard nach schema.org, der auch für die BayernCloud Tourismus gilt, bereits um.",
        },
        {
          text: "Die BayernCloud Tourismus hat einen Qualitätsstandard für die folgenden Datentypen entwickelt: POIs, Unterkünfte, Gastronomie, Touren, Veranstaltungen, Bilder. Welche einzelnen Felder je Datentyp zu pflegen sind, findet ihr auf der Seite ",
          link: { text: '"Daten in der BCT"', url: "/daten-in-bct/datensatz" },
          textAfter: " aufbereitet.",
        },
        {
          text: "Achtet übergeordnet darauf, bei den entsprechenden Datensätzen ein besonderes Augenmerk auf folgende Felder zu legen:",
          subItems: [
            "Titel",
            "Kurzbeschreibung (ca. 50 Wörter)",
            "Langbeschreibung (ca. 200 Wörter)",
            "Kontaktinformationen, Adressen und Öffnungszeiten in den dafür vorgesehenen Feldern pflegen (nicht im Beschreibungstext)",
            "Öffnungszeiten sind besonders relevant für: Attraktionen (z.B. Museen), Einrichtungen der Infrastruktur (z.B. Apotheken), Gastronomie (z.B. Restaurants)",
            "Rechteinhaber / Urheber müssen angegeben werden",
            "CC-Lizenz (bei Open Data)",
            "Open Data-Bilder mit CC-Lizenz",
            "Die Datensätze müssen den passenden Kategorien zugeordnet werden, z.B. ein Café in 'Essen & Trinken' (je nach Bezeichnung im DMS unterschiedlich)",
          ],
        },
      ],
      helperTools: [
        {
          text: "Die Bewertungsmatrix für Datensätze der BayTM",
        },
        {
          text: "Die Seite zu ",
          link: { text: '"Daten in der BayernCloud"', url: "/daten-in-bct/datensatz" },
          textAfter: " auf bayerncloud.digital",
        },
        {
          text: "Orientierung bieten euch Datenstandards auf bayerncloud.digital",
        },
        {
          text: "Eignet euch mit Hilfe des Kurses \"Open Data & Datenmanagement\" Basis-Wissen rund um die Themen Open Data, CC-Lizenzen und Datenqualität an.",
        },
        {
          text: "Nutzt die Checkliste Open Data-Bilder und Bildrechte der BayTM.",
        },
        {
          text: "Wenn euer DMS ein Ampelsystem für die Datenqualität und Vollständigkeit eurer Datensätze hat, orientiert euch daran.",
        },
      ],
      tips: {
        intro: "Erstellt für euch passende Checklisten, Anleitungen oder Factsheets. Wir haben als Grundlage eine Übersicht zur Datenpflege in der BayernCloud Tourismus erstellt: Sie zeigt, welche Felder bei den einzelnen Datentypen gepflegt werden sollten und wie diese optimal auszufüllen sind. Zu jedem Feld findet ihr konkrete Hinweise sowie Beispiele für gute und weniger gute Einträge. So wird auf einen Blick deutlich, worauf es ankommt – für saubere, einheitliche und qualitativ hochwertige Daten, die überall zuverlässig ausgespielt werden können.",
        categories: [
          { emoji: "🏛️", name: "Sehenswürdigkeiten", id: "sehenswuerdigkeiten" },
          { emoji: "🎪", name: "Veranstaltungen", id: "veranstaltungen" },
          { emoji: "🚶", name: "Touren", id: "touren" },
          { emoji: "🏨", name: "Unterkünfte", id: "unterkunfte" },
          { emoji: "🍽️", name: "Gastronomie", id: "gastronomie" },
        ],
      },
    },
    {
      id: "pflegeroutine",
      title: "4. Umsetzung einer Pflegeroutine",
      description: "Bereinigung, Optimierung und Vervollständigung eurer Datensätze.",
      content: `Eine regelmäßige Pflegeroutine ist notwendig, um die Datenqualität aufrechtzuerhalten und zu verbessern. Dies umfasst die Bereinigung von Datenfehlern, die Optimierung von Beschreibungen und die Ergänzung fehlender Informationen. Auch CC-lizenzierte Bilder sollten kontinuierlich ergänzt werden.`,
    },
    {
      id: "pruefungsroutine",
      title: "5. Umsetzung einer Prüfungsroutine",
      description: "Regelmäßige Aktualisierung und Überprüfung eurer Datensätze.",
      content: `Neben der aktiven Pflege ist eine regelmäßige Prüfungsroutine notwendig, um sicherzustellen, dass Ihre Daten aktuell und korrekt bleiben. Dies sollte in regelmäßigen Intervallen erfolgen und alle wichtigen Datensätze überprüfen.`,
    },
    {
      id: "hilfsmittel-pruefungsroutine",
      title: "6. Hilfsmittel für eine Prüfungsroutine",
      description: "Verfügbare Hilfsmittel nutzen zur Unterstützung der Datenpflege.",
      content: `Sie haben Zugang zu verschiedenen Hilfsmitteln und Ressourcen, die Ihnen bei der Datenpflege unterstützen:
      
- Kategoriebaum der BayernCloud Tourismus
- Anleitungen für Ihr spezifisches DMS
- Datenpflege Flyer mit schnellem Überblick
- Leitfaden BCT mit detaillierten Informationen`,
    },
  ],

  pdfLink: {
    title: "Alles auf einen Blick zur Datenpflege.",
    url: "/Flyer_Datenpflege.pdf",
  },
};

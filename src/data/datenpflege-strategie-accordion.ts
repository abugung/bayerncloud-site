export const datenpflegeStrategieAccordionContent = [
  {
    id: "technische-grundlagen",
    title: "Technische Grundlagen",
    subtitle: "einen Überblick über die in eurer Destination im Einsatz befindlichen Systeme verschaffen und das DMS kennenlernen.",
    icon: "Settings",
    sections: [
      {
        type: "intro",
        content: "Einen Überblick über die in eurer Destination im Einsatz befindlichen Systeme verschaffen und das DMS kennenlernen.",
      },
      {
        type: "checklist",
        items: [
          {
            type: "text-with-links",
            text: "Verschafft euch einen Überblick über die Systeme, die in eurer Destination im Einsatz sind. Habt ihr neben dem klassischen DMS noch separate Tourenportale oder Veranstaltungskalender im Einsatz? Nutzt hierzu ggf. ein entsprechendes Tool, wie {{link1}}, {{link2}}, {{link3}} oder PowerPoint.",
            links: {
              link1: { text: "Miroboard", url: "https://miro.com/de/" },
              link2: { text: "Canva", url: "https://www.canva.com/de_de/" },
              link3: { text: "Coggle", url: "https://coggle.it/" },
            },
          },
          {
            text: "Lernt euer DMS kennen und verstehen. Dies bedeutet, ihr wisst, wie Daten eingegeben, geändert, gelöscht und gespeichert werden. Darüber hinaus kennt ihr weitere Funktionen, z.B. ein mögliches Ampelsystem für die Einschätzung der Datenqualität oder KI-Funktionen zur Erzeugung von Beschreibungstexten.",
          },
        ],
      },
      {
        type: "section",
        title: "Nutzt dazu diese Hilfsmittel:",
        items: [
          {
            text: "Anleitungen oder Handbücher mit Hinweisen zur Bedienung und Funktionen eures Systems. Dieses könnt ihr entweder in Eigenregie erstellen, vom Dienstleister erhalten oder ausgewählte Anleitungen bei der BayernCloud Tourismus anfragen (bayerncloud@bayern.info).",
          },
          {
            text: "Nutzt Schulungsmöglichkeiten sowie Factsheets eures Dienstleisters und holt bei einer dezentralen Pflege auch die Tourist Informationen / Mitgliedsorte dazu.",
          },
        ],
      },
      {
        type: "section",
        title: "Orientiert euch auch an diesen Tipps:",
        items: [
          {
            text: "Entwickelt einen Onboarding Prozess für (neue) Redakteurinnen und Redakteure, damit die Datenpflege erfolgreich umgesetzt wird (Schulungsinhalte Beispiele: DMS-Bedienbarkeit, Kategorien kennen, Wo vergebe ich eine CC-Lizenz?)",
          },
          {
            text: "Tauscht euch für Tipps und Tricks ggf. mit anderen Destinationen in eurem Netzwerk aus, die das gleiche System verwenden.",
          },
        ],
      },
    ],
  },
  {
    id: "organisatorische-grundlagen",
    title: "Organisatorische Grundlagen",
    subtitle: "Verantwortlichkeiten bei der Datenpflege klären.",
    icon: "Users",
    sections: [
      {
        type: "intro",
        content: "Verantwortlichkeiten bei der Datenpflege klären.",
      },
      {
        type: "checklist",
        items: [
          { text: "Wer pflegt welche Daten(-kategorien) in welchem System?" },
          {
            text: "Pflegt ihr alle Datenkategorien zentral in der DMO oder haben die Tourist Informationen / Mitgliedsorte Zugriff auf einen Webclient des DMS oder eines anderen Systems?",
          },
          {
            text: "Wenn ihr als Destinationsmanagementorganisation (u. Ä.) die gesamte Datenpflege für die Destination übernehmt, klärt die Verantwortlichkeiten (Redakteurinnen und Redakteure) innerhalb eurer Tourismusorganisation.",
          },
          {
            text: "Wenn die Tourist Informationen / Mitgliedsorte ebenfalls pflegen, benennt auch dort klare Redakteurinnen und Redakteure oder lasst euch entsprechende Ansprechpersonen nennen.",
          },
          {
            text: "Egal ob zentrale oder dezentrale Pflege – stellt sicher, dass die Datenpflege durch geografische Verantwortlichkeiten klar geregelt ist.",
          },
        ],
      },
      {
        type: "section",
        title: "Nutzt dazu diese Hilfsmittel:",
        items: [
          {
            type: "text-with-links",
            text: "Eine transparente Übersicht mit der Aufteilung der Datenpflegeverantwortung (Redakteurinnen und Redakteure). Nutzt hierzu ggf. ein entsprechendes Tool, wie {{link1}} oder Vergleichbares.",
            links: {
              link1: { text: "Miroboard", url: "https://miro.com/de/" },
            },
          },
          {
            text: 'Erarbeitet euch eine Art "FAQ"-Verzeichnis, wenn neue Mitarbeitende dazukommen oder Aufgaben an andere Kolleginnen oder Kollegen übergeben werden.',
          },
          { text: "Den Kategoriebaum der BayernCloud Tourismus: Hier sind alle Kategorien aus der BayernCloud Tourismus zu finden." },
          { text: "Den Kategoriebaum aus eurem DMS" },
        ],
      },
    ],
  },
  {
    id: "standards-der-dateneingabe",
    title: "Standards der Dateneingabe",
    subtitle: "Daten korrekt und vollständig eingeben.",
    icon: "ClipboardCheck",
    sections: [
      {
        type: "intro",
        content: "Daten korrekt und vollständig eingeben",
      },
      {
        type: "checklist",
        items: [
          {
            text: "Nutzt die standardisierten Eingabefelder eures DMS. Die meisten DMS setzten den Datenstandard nach schema.org, der auch für die BayernCloud Tourismus gilt, bereits um.",
          },
          {
            type: "text-with-links",
            text: "Die BayernCloud Tourismus hat einen Qualitätsstandard für die folgenden Datentypen entwickelt: POIs, Unterkünfte, Gastronomie, Touren, Veranstaltungen, Bilder. Welche einzelnen Felder je Datentyp zu pflegen sind, findet ihr auf der Seite {{link1}} aufbereitet.",
            links: {
              link1: { text: '"Daten in der BCT"', url: "/daten-in-bct/datensatz" },
            },
          },
          {
            text: "Achtet übergeordnet darauf, bei den entsprechenden Datensätzen ein besonderes Augenmerk auf folgende Felder zu legen:",
            hasSubItems: true,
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
      },
      {
        type: "section",
        title: "Nutzt dazu diese Hilfsmittel:",
        items: [
          {
            text: "Die Bewertungsmatrix für Datensätze der BayTM",
          },
          {
            type: "text-with-links",
            text: "Die Seite zu {{link1}} auf bayerncloud.digital",
            links: {
              link1: { text: '"Daten in der BayernCloud"', url: "/daten-in-bct/datensatz" },
            },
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
      },
      {
        type: "section",
        title: "Orientiert euch auch an diesen Tipps:",
        items: [
          {
            text: "Erstellt für euch passende Checklisten, Anleitungen oder Factsheets. Wir haben als Grundlage eine Übersicht zur Datenpflege in der BayernCloud Tourismus erstellt: Sie zeigt, welche Felder bei den einzelnen Datentypen gepflegt werden sollten und wie diese optimal auszufüllen sind. Zu jedem Feld findet ihr konkrete Hinweise sowie Beispiele für gute und weniger gute Einträge. So wird auf einen Blick deutlich, worauf es ankommt – für saubere, einheitliche und qualitativ hochwertige Daten, die überall zuverlässig ausgespielt werden können.",
          },
        ],
      },
    ],
  },
  {
    id: "pflegeroutine",
    title: "Umsetzung einer Pflegeroutine",
    subtitle: "Bereinigung, Optimierung und Vervollständigung eurer Datensätze und CC-lizenzierte Bilder ergänzen.",
    icon: "RefreshCcw",
    sections: [
      {
        type: "subsection-title",
        title: "4a. Bereinigt und optimiert euren Datenbestand",
      },
      {
        type: "checklist",
        items: [
          {
            text: "Sind touristische Angebote nicht mehr aktuell oder doppelt im System? Dann sollten inaktive Datensätze oder Dubletten gelöscht werden.",
          },
          {
            text: "Sind nicht alle Felder eines Datensatzes, z.B. ansprechender Beschreibungstext oder aktuelle Öffnungszeiten, befüllt? Vervollständigt eure Daten!",
          },
          {
            text: 'Wird der Datensatz dem richtigen Datentyp zugeordnet? Beispiel: Das "Grüne Alb Restaurant" wird als POI geführt, da es auf der "Grünen Alb" liegt. Hier passt jedoch die Zuordnung zum Typen "Gastronomie" besser.',
          },
        ],
      },
      {
        type: "section",
        title: "Nutzt dazu diese Hilfsmittel:",
        items: [
          { text: "Den Kategoriebaum der BayernCloud Tourismus: Hier sind alle Kategorien aus der BayernCloud Tourismus zu finden." },
          { text: "Die Bewertungsmatrix für Datensätze der BayernCloud Tourismus" },
        ],
      },
      {
        type: "section",
        title: "Orientiert euch auch an diesen Tipps:",
        items: [
          { text: "Priorisiert entsprechende Kategorien in eurem DMS." },
          {
            text: "Etabliert einen Datenstandard innerhalb eurer Destination. Wenn ihr auf die Zulieferung von Daten seitens eurer Tourist Informationen oder Mitgliedsorte angewiesen seid: Kommuniziert diese Standards an die entsprechenden Stellen.",
          },
          { text: "Orientiert euch am Datenstandard der BayernCloud Tourismus" },
        ],
      },
      {
        type: "subsection-title",
        title: "4b. Ergänzt zusätzliche Datensätze",
      },
      {
        type: "checklist",
        items: [
          { text: "Erstellt eine vollständige Übersicht über euren Datenbestand. Habt ihr an alles gedacht?" },
          {
            text: "Setzt die Gästebrille auf: Sind neben den rein touristischen Angeboten auch weitere für Gäste relevante Betriebe und Infrastruktur erfasst, z.B. öffentliche Toiletten, Apotheken oder Spielplätze?",
          },
          {
            text: "Orientiert euch an den Fragen von Gästen und Gastgebern: Ist hier etwas dabei, das noch erfasst werden sollte?",
          },
        ],
      },
      {
        type: "section",
        title: "Nutzt dazu diese Hilfsmittel:",
        items: [
          { text: "Den Kategoriebaum der BayernCloud Tourismus: Hier sind alle Kategorien aus der BayernCloud Tourismus zu finden." },
        ],
      },
      {
        type: "section",
        title: "Orientiert euch auch an diesen Tipps:",
        items: [
          { text: "Priorisiert entsprechende Kategorien in eurem DMS." },
          {
            text: "Legt Pflegeintervalle fest: Innerhalb eines bestimmten Zeitraums soll eine bestimmte Anzahl an Datensätzen geprüft und aktualisiert werden, z.B. wöchentlich 20 Datensätze.",
          },
        ],
      },
      {
        type: "subsection-title",
        title: "4c. Ergänzt CC-lizenzierte Bilder",
      },
      {
        type: "checklist",
        items: [
          { text: "Nutzt eine zentrale Bilderdatenbank (mit CC-lizenzierten Bildern)" },
          {
            type: "text-with-links",
            text: "Wie geht ihr dabei in eurem DMS vor? Wählt ein passendes Bild aus und ladet es hoch, passt wenn möglich den Titel an und ordnet die entsprechende Medienlizenz zu (CC0, CC BY oder CC BY SA). Einen Überblick zu den Lizenzen gibt euch dieser Beitrag auf {{link1}}.",
            links: {
              link1: { text: "tourismus.bayern", url: "https://tourismus.bayern" },
            },
          },
          { text: "Ergänzt in jedem Fall einen Urheber oder Rechteinhaber." },
          { text: "Könnt ihr den Autor oder Fotografen in einem Feld pflegen? Dann ergänzt diesen ebenfalls." },
        ],
      },
      {
        type: "section",
        title: "Nutzt dazu diese Hilfsmittel:",
        items: [
          {
            text: "Den Kategoriebaum der BayernCloud Tourismus: Hier sind alle Kategorien aus der BayernCloud Tourismus zu finden.",
          },
          {
            type: "text-with-links",
            text: "Eure Wege zu {{link1}}",
            links: {
              link1: { text: "Open Data-Bildmaterial", url: "/daten-liefern/datenpflege/open-data-bildmaterial" },
            },
          },
          {
            type: "text-with-links",
            text: "Ihr seid euch nicht sicher, welche Bilder ihr verwenden könnt? Nutzt dazu unsere {{link1}}.",
            links: {
              link1: { text: "Checkliste für Open Data-Bilder", url: "/daten-liefern/datenpflege/open-data-bildmaterial" },
            },
          },
          {
            type: "text-with-links",
            text: "Nutzt passende Bilddatenbanken mit CC-lizenzierten Bildern (Open Data-Bilder), z.B. die {{link1}}.",
            links: {
              link1: { text: "Bilddatenbank der BayTM", url: "https://bilder.bayern" },
            },
          },
        ],
      },
      {
        type: "section",
        title: "Orientiert euch auch an diesen Tipps:",
        items: [
          {
            text: "Priorisiert entsprechende Kategorien in eurem DMS, wo Open Data-Bilder ergänzt oder ausgetauscht werden sollen.",
          },
          {
            text: "Etabliert einen Datenstandard innerhalb eurer Destination. Wenn ihr auf die Zulieferung von Daten seitens eurer Tourist Informationen oder Mitgliedsorte angewiesen seid: Kommuniziert diese Standards an die entsprechenden Stellen.",
          },
          { text: "Erstellt eine Anleitung zur Pflege von Bildern in eurem DMS." },
          { text: "Erstellt eure eigene Bilddatenbank" },
        ],
      },
    ],
  },
  {
    id: "pruefungsroutine",
    title: "Umsetzung einer Prüfungsroutine",
    subtitle: "regelmäßige Aktualisierung eurer Daten.",
    icon: "CheckCircle",
    sections: [
      {
        type: "intro",
        content: "Regelmäßige Aktualisierung eurer Daten",
      },
      {
        type: "checklist",
        items: [
          {
            text: "Stimmt Qualitätssprints, d.h. Intervalle und Zeitblöcke für die Pflege der Daten (intern zwischen Abteilungen und, wenn relevant, mit euren Tourist Informationen / Mitgliedsorten) ab.",
          },
          {
            text: "Legt klare Abfrageintervalle und das Medium (z.B. E-Mail) für die Datenbeschaffung fest, um aktuelle Daten, z.B. von den Tourist Informationen oder Leistungsträgern, zu erhalten.",
          },
          {
            text: "Nutzt bestimmte Zeiträume zur gezielten Pflege bestimmter touristischer Angebote. Beispiele: Saisonzeiten, ruhige Zeiten, Themenwochen.",
          },
          {
            text: "Beachtet: Die Intervalle können je Datentyp unterschiedlich sein. Für die Gastronomie kann eine halbjährliche Abfrage ausreichen. Bei Veranstaltungen sind deutlich kürzere Intervalle sinnvoll.",
          },
          {
            text: "Definiert bei den Qualitätssprints klare gemeinsame Datenstandards zur einheitlichen Pflege der Datensätze: Welche Felder sind besonders wichtig?",
          },
        ],
      },
      {
        type: "section",
        title: "Nutzt dazu diese Hilfsmittel:",
        items: [
          {
            text: "Nutzt das Individuelle Dashboard der BayernCloud Tourismus, auf dem eure Daten nach einzelnen Aspekten hinsichtlich Vollständigkeit, Qualität und Open Data grafisch übersichtlich aufbereitet werden.",
          },
          {
            type: "text-with-links",
            text: "Nutzt die Ausspielkanäle der BayernCloud Tourismus, z.B. {{link1}} oder die {{link2}}, um die Darstellung aus Gästesicht zu prüfen.",
            links: {
              link1: { text: "Widgets", url: "/daten-nutzen/widgets/entdeckerwidget" },
              link2: { text: "entdecke.bayern-App", url: "/daten-nutzen/entdecke-bayern-app" },
            },
          },
          {
            text: "Musterverträge der BayernCloud Tourismus für Bild- oder Textlizenzierung.",
          },
          {
            text: "Vorlage zur Abfrage von Daten (per E-Mail) von Leistungsträgern.",
          },
          {
            text: 'Für Leistungsträger auch der Kurs auf der Lernplattform der BayernCloud Tourismus "Datenfreigabe für meine Tourismusorganisation"',
          },
          {
            type: "text-with-links",
            text: "{{link1}} und vorgefertigten Prompts erstellen lassen",
            links: {
              link1: { text: "Beschreibungstexte mit Hilfe von KI", url: "/daten-liefern/datenpflege/beschreibungstexte" },
            },
          },
          {
            type: "text-with-links",
            text: "Eure Wege zu {{link1}}",
            links: {
              link1: { text: "Open Data-Bildmaterial", url: "/daten-liefern/datenpflege/open-data-bildmaterial" },
            },
          },
        ],
      },
      {
        type: "section",
        title: "Orientiert euch auch an diesen Tipps:",
        items: [{ text: "Entwicklung von Prüfungs- und Abfrageintervallen." }],
      },
      {
        type: "questions-section",
        title: "Fragen, die euch bei der Prüfung helfen können:",
        items: [
          {
            text: "Hat mein Datensatz eine Bezeichnung, die das touristische Angebot treffend beschreibt?",
          },
          {
            text: "Ist mein Beschreibungstext aussagekräftig und enthält keine Informationen, die in anderen Felder gepflegt werden (z.B. Preise)?",
          },
          { text: "Sind bei Attraktionen und Gastronomie die aktuellen Öffnungszeiten hinterlegt?" },
          { text: "Hat die Veranstaltung einen Veranstaltungsort?" },
          {
            text: "Ist für den Datensatz nicht nur die CC-Lizenz, sondern auch der Rechteinhaber eingetragen?",
          },
          {
            text: "Ist der Urheber oder Rechteinhaber mit dem offiziellen Titel einer Institution oder eine natürliche Person benannt?",
          },
        ],
      },
    ],
  },
  {
    id: "hilfsmittel-pruefungsroutine",
    title: "Hilfsmittel für eine Prüfungsroutine",
    subtitle: "zur Verfügung stehende Hilfsmittel nutzen",
    icon: "Wrench",
    sections: [
      {
        type: "intro",
        content:
          "Zur Verfügung stehende Hilfsmittel nutzen (z.B. Kategoriebaum der BayernCloud Tourismus oder die Anleitungen für euer DMS)",
      },
      {
        type: "subsection-title",
        title: "Beispiel 1 - Bewertungsmatrix",
        linkText: "Bewertungsmatrix",
        url: "/daten-in-bct/datenqualitaetskriterien",
      },
      {
        type: "text",
        content:
          "Zur Bewertung der Datenqualität in der BayernCloud Tourismus betrachten wir, gemessen anhand der Bewertungsmatrix, wie vollständig die Datensätze sind. Je mehr Informationen vorhanden sind, desto besser ist die Datenqualität des Datensatzes. Es ist jedoch nicht immer möglich, alle Anforderungen der Bewertungsmatrix zu erfüllen. Daher sollte das Ziel für jeden Datensatz sein, dass alle bekannten Informationen zusammen mit einem Beschreibungstext gepflegt sind und als Open Data zur Verfügung stehen.",
      },
      {
        type: "subsection-title",
        title: "Beispiel 2 – Kategoriebaum",
        linkText: "Kategoriebaum",
        url: "/daten-in-bct/kategoriebaum",
      },
      {
        type: "text",
        content:
          "Der Kategoriebaum der BayernCloud Tourismus zeigt euch alle für die BayernCloud Tourismus relevanten Kategorien. Ihr könnt diesen ebenso wie die Kategorien aus eurem DMS heranziehen, um zu prüfen: Sind alle touristisch relevante Datensätze eurer Destination erfasst? Sind alle Datensätze innerhalb einer Kategorie erfasst?",
      },
      {
        type: "text-bold",
        content:
          "Tipp: Erfasst nicht nur die Leuchttürme der Region, sondern auch weniger bekannte Ausflugsziele. Denkt auch an Angebote der Infrastruktur, z.B. öffentliche Toiletten oder Apotheken, die für Gäste relevant sein können.",
      },
    ],
  },
];

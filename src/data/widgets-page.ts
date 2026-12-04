export const widgetsPageData = {
  whatAreWidgets: {
    title: "Was sind Widgets?",
    items: [
      "Widgets sind kleine Webanwendungen, die sich wie Kacheln in Webseiten integrieren lassen.",
      "Sie zeigen automatisch aktualisierte Inhalte aus der BayernCloud Tourismus an – von Veranstaltungen über Touren und Karten bis hin zu Sehenswürdigkeiten.",
      "Die Daten stammen aus den gepflegten Datenbeständen bayerischer Touristiker und werden regelmäßig aktualisiert.",
      "So können hochwertige, geprüfte Inhalte auf Webseiten eingebunden werden, ohne selbst Daten pflegen zu müssen.",
      "Die Nutzung der Widgets ist selbstverständlich kostenfrei.",
    ],
  },

  advantages: {
    title: "Widget Vorteile",
    items: [
      {
        title: "Automatische Updates",
        icon: "RotateCw",
        description: "Deine Widgets aktualisieren sich mit den neuesten Daten aus der BayernCloud Tourismus – vollautomatisch und ohne dein Zutun.",
      },
      {
        title: "Einfache Einbindung",
        icon: "Code",
        description: "Die Einbindung eines Widgets in deine Webseite ist denkbar einfach: Du erhältst einen kurzen Code-Snippet, den du nur noch kopieren und einfügen musst.",
      },
      {
        title: "Mehr Sichtbarkeit",
        icon: "Eye",
        description: "Mit Widgets präsentierst du hochwertige, aktuelle Inhalte deiner Region. Das erhöht die Attraktivität deiner Webseite und sorgt für mehr Engagement.",
      },
      {
        title: "Flexibles Design",
        icon: "Palette",
        description: "Passe die Widgets an dein Design an: Farben, Größen und Layouts können individuell konfiguriert werden.",
      },
    ],
  },

  configuration: {
    title: "Wie konfigurierst du dein Widget?",
    options: [
      {
        title: "Wir konfigurieren für euch",
        icon: "Users",
        description: "Nach Erhalt eurer Anfrage senden wir euch ein fertiges Code-Snippet zu.",
        steps: [
          {
            number: 1,
            title: "Kontaktaufnahme",
            description: "Sendet uns eine E-Mail mit folgenden Informationen:",
            list: [
              "Gewünschtes Widget (Karte, Veranstaltungen, etc.)",
              "Geografischer Bereich (Tourismusregion, Landkreis oder Umkreis (z.B. 30km)",
              "Art der Inhalte (Veranstaltungen, Touren, POIs, Gastro, Unterkünfte, Wintersportgebiete)",
            ],
          },
          {
            number: 2,
            title: "Konfiguration durch uns",
            description: "Wir erstellen das Widget nach euren Wünschen und senden euch einen Code-Snippet zur Integration.",
          },
          {
            number: 3,
            title: "Integration",
            description: "Dieser kann von eurem technischen Dienstleister auf eurer Website eingebunden sowie flexibel in Größe und Position angepasst werden.",
          },
        ],
        ctaButtons: [
          {
            text: "E-Mail senden",
            href: "mailto:bayerncloud@bayern.info",
            icon: "Mail",
            variant: "primary",
          },
          {
            text: "Zum Kontaktformular",
            href: "/kontakt",
            icon: "ArrowRight",
            variant: "secondary",
          },
        ],
      },
      {
        title: "Ihr konfiguriert selbst",
        icon: "Settings",
        description: "Erstellt und verwaltet eure Widgets selbstständig über das BCT-Dashboard.",
        steps: [
          {
            number: 1,
            title: "BCT-Account erstellen",
            description: "Registriert euch kostenfrei im BCT-Dashboard und erhaltet sofort Zugriff auf alle Widget-Funktionen.",
            linkText: "Registriert euch kostenfrei im BCT-Dashboard",
            linkHref: "https://data.bayerncloud.digital",
          },
          {
            number: 2,
            title: "Widget konfigurieren",
            description: "Nutzt unseren Widget-Konfigurator mit Echtzeit-Vorschau für eure individuellen Anpassungen.",
          },
          {
            number: 3,
            title: "Einbinden und fertig",
            description: "Exportiert den generierten Code und bindet das Widget in eure Website ein.",
          },
        ],
        ctaButtons: [
          {
            text: "Jetzt loslegen",
            href: "https://data.bayerncloud.digital",
            icon: "Users",
            variant: "primary",
          },
        ],
      },
    ],
  },
};

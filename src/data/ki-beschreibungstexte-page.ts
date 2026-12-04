export const kiDescreibungstexteContent = {
  title: "KI-Beschreibungstexte",
  description:
    "Erfahrt, wie ihr mit KI-Tools wie ChatGPT schnell und einfach hochwertige Beschreibungstexte für eure touristischen Datensätze erstellen könnt – auch ohne große Ressourcen!",
  heroTitle: "Hochwertige Beschreibungstexte erstellen",
  heroSubtitle: "SCHNELL, EINFACH UND EFFIZIENT!",
  introduction: `Professionelle Beschreibungstexte für touristische Datensätze zu erstellen, kann eine Herausforderung sein, besonders für kleinere Destinationen mit begrenzten Zeit- und Geldressourcen. Doch es gibt gute Nachrichten: Mit KI-Tools wie ChatGPT wird die Texterstellung kinderleicht, zeitsparend und kostengünstig. Selbst kleinere Attraktionen und weniger bekannte Sehenswürdigkeiten können damit die Aufmerksamkeit bekommen, die sie verdienen.`,

  legalWarning: {
    title: "Hinweis zur Nutzung von ChatGPT",
    intro: `Wenn Sie ChatGPT nutzen und eigene Eingaben (Prompts) formulieren, dürfen Sie nur Inhalte verwenden, die rechtlich unbedenklich sind. Nach deutschem Recht und der EU-KI-Verordnung (Art. 10 KI-VO) dürfen nur rechtmäßig zugängliche und lizenzierte Daten verarbeitet werden.`,
    allowed: [
      "Eigene Websites können verwendet werden.",
      "Kurze Textausschnitte aus öffentlich zugänglichen Quellen (z. B. ein einzelner Satz eines Artikels), nur zur internen Analyse oder Umformulierung können verwendet werden.",
      "Öffentliche Texte mit freier Lizenz (z. B. Texte mit Creative Commons).",
      "Rechtmäßig erworbene Texte, sofern deren Lizenz keine KI-Nutzung ausschließt (z. B. Texte aus interner Wissensdatenbank oder eigenem Intranet).",
    ],
    notAllowed:
      "Vertrauliche, personenbezogene oder urheberrechtlich geschützte Inhalte für die keine Lizenz vorliegt dürfen NICHT verwendet werden.",
  },

  steps: [
    {
      number: 1,
      title: "Recherche: Gute Quellen finden",
      description:
        "Sammelt Informationen aus mindestens zwei verlässlichen Quellen, z.B Inhalte auf eurer eigenen Tourismus-Webseite oder aus Wikipedia.",
    },
    {
      number: 2,
      title: "ChatGPT starten",
      description: `Registriert euch kostenlos bei ChatGPT und öffnet die Plattform. Nach der Anmeldung könnt ihr direkt loslegen.`,
      link: {
        text: "ChatGPT öffnen",
        url: "https://openai.com/index/chatgpt/",
      },
    },
    {
      number: 3,
      title: "Den perfekten Prompt formulieren",
      description: "Ein präziser und gut strukturierter Prompt ist entscheidend für ein überzeugendes Ergebnis.",
      details: {
        longText:
          "Erstelle einen Langbeschreibungstext (200 Wörter) und eine Kurzbeschreibung (50 Wörter) über [das beschreibende Element].",
        tonalityNote:
          "Verwende dabei folgende Inhalte und vermeide eine direkte Ansprache in der Tonalität.",
        guidelines: [
          {
            icon: "Eye",
            title: "Erlebe den POI",
            description: "Beschreibe anschaulich, was Besucher erwartet.",
          },
          {
            icon: "Sparkles",
            title: "Besondere Momente",
            description: "Zeige, welche Erlebnisse und Sinneseindrücke den Ort einzigartig machen.",
          },
          {
            icon: "BookOpen",
            title: "Historie und Geschichten",
            description: "Führe die Gäste durch die Geschichte der Attraktion und lass spannende Anekdoten einfließen, die neugierig machen und begeistern.",
          },
          {
            icon: "Car",
            title: "Anreise und Lage",
            description: "Erkläre, wie die Sehenswürdigkeit am besten erreichbar ist.",
          },
          {
            icon: "Accessibility",
            title: "Barrierefreiheit",
            description: "Informiere über spezielle Einrichtungen für Menschen mit Mobilitätseinschränkungen.",
          },
          {
            icon: "Target",
            title: "Zusätzliche Highlights",
            description: "Welche Aktivitäten oder Highlights gibt es in der Nähe, um einen abwechslungsreichen Tag zu garantieren?",
          },
        ],
        shortTextNote:
          "Sie soll inspirieren, einladend sein und das Wesentliche klar und authentisch vermitteln – ohne übertriebenes Marketing-Wording.",
        sources: [
          {
            description: "Eigene URL-Tourismuswebseite einfügen oder eigene URL der Tourismusregion mit Informationen zum Angebot.",
          },
          {
            description: "URL-Wikipedia oder Web (falls vorhanden).",
          },
        ],
      },
    },
    {
      number: 4,
      title: "Den Text generieren und das Ergebnis überprüfen",
      description:
        "Gebt euren Prompt ein, klickt auf Enter, und innerhalb weniger Sekunden liefert ChatGPT einen Textvorschlag. Nehmt euch kurz Zeit, um diesen auf seine Richtigkeit zu prüfen und gegebenenfalls anzupassen – fertig!",
      video: {
        poster: "/howtos/chatgpt_beschreibungstexte.webp",
        webm: "/howtos/chatgpt_beschreibungstexte.webm",
        mp4: "/howtos/chatgpt_beschreibungstexte.mp4",
      },
      benefits: [
        {
          title: "Zeitersparnis",
          description: "Statt stundenlanger Arbeit liefert KI in Minuten hochwertige Ergebnisse",
        },
        {
          title: "Flexibilität",
          description: "Texte lassen sich individuell anpassen und verbessern",
        },
        {
          title: "Qualität",
          description: "Selbst kleine Teams können professionelle Inhalte erstellen, die überzeugen",
        },
      ],
      note: `Maschinell erstellte Texte unterliegen grundsätzlich keinem Urheberrecht, da sie nicht das Ergebnis menschlicher Schöpfung sind. Die KI generiert Inhalte auf Basis statistischer Muster, ohne geschützte Werke direkt zu kopieren. Dennoch liegt die Verantwortung für die Nutzung beim Anwender. Es wird empfohlen, die Texte vor der Veröffentlichung auf Einzigartigkeit zu prüfen und gegebenenfalls anzupassen. Wir empfehlen die Texte zu kennzeichnen, dass sie von einer "KI" erstellt wurden.`,
      bulkLink: {
        text: "KI-gestützte Textgenerierung für Datensätze in der BayernCloud Tourismus",
        url: "https://tourismus.bayern/massnahme/ki-textgenerierung-bayerncloud-tourismus/",
        context: "Ihr wollt ohne viel Aufwand gleich 100 oder mehr neue Texte für eure Datensätze erstellen?",
      },
    },
  ],

  conclusion: `Die Erstellung hochwertiger Beschreibungstexte muss keine Herausforderung sein. Probiert es aus und zeigt die Einzigartigkeit eurer Destination bzw. eurer POIs – einfach, effizient und wirkungsvoll!`,
};

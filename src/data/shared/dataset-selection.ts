import endpunktGif from "@/images/veranstaltungswidget/VW_Endpunkt.gif";

export interface DatasetSelectionOption {
  label: string;
  description: string;
  details: string;
  steps: string[];
  link?: string;
  linkExample?: {
    image: any;
    alt: string;
  };
  example?: {
    image: any;
    alt: string;
    title?: string;
  };
}

export const getSharedDatasetSelectionData = (
  widgetName: string,
  overrides: {
    inhaltssammlungDesc?: string;
    gespeicherteSucheDesc?: string;
    inhaltssammlungLinkExample?: { image: any; alt: string };
    gespeicherteSucheLinkExample?: { image: any; alt: string };
    inhaltssammlungExample?: { image: any; alt: string; title?: string };
    gespeicherteSucheExample?: { image: any; alt: string; title?: string };
  } = {},
) => ({
  title: "Datensatzauswahl",
  description: `Im Anschluss müssen die gewünschten Datensätze für das ${widgetName} festgelegt werden. Dies kann sowohl mit einer Inhaltssammlung als auch einer gespeicherten Suche erfolgen.`,
  intro: "Ein ausführliches Video für Filtern & Speichern von Inhalten ist <a href=\"/docs/anleitungen/datensuche-und-datenspeicherung\" class=\"text-primary hover:underline\">unter Anleitungen zu finden</a>.",
  options: [
    {
      label: "Inhaltssammlung",
      description:
        overrides.inhaltssammlungDesc || "Ideal für statische Inhalte wie Top-Sehenswürdigkeiten. Du bestimmst was angezeigt wird.",
      details: "Datensatzanzahl bleibt konstant, Inhalte werden aktualisiert.",
      link: "/docs/anleitungen/datensuche-und-datenspeicherung#statische-inhaltssammlung",
      linkExample: overrides.inhaltssammlungLinkExample,
      example: overrides.inhaltssammlungExample || {
        image: endpunktGif,
        alt: "Endpunkt Beispiel",
        title: "Beispiel: Endpunkt kopieren",
      },
      steps: [
        "Auswählen der gewünschten Datensätze.",
        "Mit Klick auf das Plus-Symbol die Sammlung anlegen.",
        "Titel vergeben und Suche speichern.",
        "Auf Inhaltssammlung klicken.",
        "Mit dem Pfeil bearbeiten und Über API abrufbar anklicken",
        "Mit dem blauen Haken die Änderungen übernehmen.",
        "Die Inhalte können auch sortiert angezeigt werden:\n  - Auswählen der Listenansicht\n  - Sortierung anpassen auswählen\n  - Vor dem Datensatz erscheinen drei Striche, mit diesen kann der Datensatz verschoben werden",
        "In der Inhaltssammlung befindet sich rechts oben ein Auge-Symbol. Hier kann das Widget in die Zwischenablage gespeichert werden.",
        "Neues Fenster öffnen und in der URL Zeile den kopierten Link einfügen.",
        `Entertaste drücken und es öffnet sich das ${widgetName}.`,
      ],
    },
    {
      label: "Gespeicherte Suche",
      description: overrides.gespeicherteSucheDesc || "Für dynamische Inhalte basierend auf definierten Suchkriterien.",
      details: "Datensatzanzahl passt sich an die Filterkriterien an, Inhalte werden automatisch aktualisiert.",
      link: "/docs/anleitungen/datensuche-und-datenspeicherung#dynamische-suche",
      linkExample: overrides.gespeicherteSucheLinkExample,
      example: overrides.gespeicherteSucheExample,
      steps: [
        "Auswählen der gewünschten Filter.",
        "Mit Klick auf das Speichern-Symbol die Suche anlegen.",
        "Titel vergeben und über API abrufbar auswählen.",
        "Mit speichern und Suchparameter übernehmen die Suche speichern.",
        "Die Suche ist unter gespeicherte Suchen zu finden.",
        "Mit Klick auf das Listen Symbol wird die Suche automatisch in der Zwischenablage gespeichert.",
        "Neues Fenster öffnen und in der URL Zeile den kopierten Link einfügen.",
        `Entertaste drücken und es öffnet sich das ${widgetName}.`,
      ],
    },
  ],
});

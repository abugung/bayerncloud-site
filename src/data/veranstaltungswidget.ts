import { getSharedDatasetSelectionData } from "./shared/dataset-selection";
import gespeicherteSuchGif from "@/images/veranstaltungswidget/VW_Gespeicherte_Suche.gif";
import inhaltssammlungGif from "@/images/kartenwidget/widget-map_inhaltssammlung.gif";

export const veranstaltungswidgetData = {
  overview: {
    title: "Veranstaltungswidget",
    subtitle: "Veranstaltungen direkt in deine Webseite integrieren",
    description:
      "Mit diesem Widget können Veranstaltungen und Events auf die Webseite eingebunden werden. Das Widget aktualisiert sich automatisch mit den aktuellen Informationen aus der BayernCloud Tourismus – ohne sich um die Aktualisierung dieser Daten kümmern zu müssen.",
  },
  useCases: [
    {
      icon: "Calendar",
      title: "Veranstaltungskalender",
      description: "Zeige deine Veranstaltungen mit Datum, Zeit und Ort direkt auf deiner Website",
    },
    {
      icon: "Target",
      title: "Gefilterte Suche",
      description: "Besucher können nach Veranstaltungstypen, Datum und Ort filtern",
    },
    {
      icon: "MapPin",
      title: "Regionale Veranstaltungen",
      description: "Präsentiere Veranstaltungen von mehreren Standorten oder Regionen",
    },
    {
      icon: "RotateCw",
      title: "Automatische Updates",
      description: "Daten werden automatisch aktualisiert, ohne dass manuelle Eingriffe nötig sind",
    },
  ],
  configuration: {
    endpoint: {
      title: "Konfiguration Endpunkt",
      description:
        "Für die Konfiguration des Veranstaltungswidgets muss zuerst eine Sammlung in der BayernCloud Tourismus angelegt werden.",
      requirement: "Damit diese in den Endpunkt des Widgets eingefügt werden kann, ist ein API-Token notwendig.",
      contact: "Kontaktiert uns gerne, wenn ihr einen Zugang braucht.",
      sections: [
        getSharedDatasetSelectionData("Veranstaltungswidget", {
          inhaltssammlungDesc: "Ideal für statische Inhalte wie ausgewählte Veranstaltungen. Du bestimmst was angezeigt wird.",
          gespeicherteSucheDesc: "Für dynamische Veranstaltungslisten basierend auf definierten Suchkriterien.",
          inhaltssammlungLinkExample: {
            image: inhaltssammlungGif,
            alt: "Inhaltssammlung erstellen Anleitung",
          },
          gespeicherteSucheLinkExample: {
            image: gespeicherteSuchGif,
            alt: "Gespeicherte Suche Anleitung",
          },
        }),
      ],
    },
    widget: {
      title: "Konfiguration Veranstaltungswidget",
      tabs: [
        {
          name: "Allgemein",
          configItems: [
            {
              title: "App ID",
              description:
                "Eine unsichtbare interne Bezeichnung für das Widget. Kann für individuelle CSS- oder JavaScript-Anpassungen verwendet werden.",
            },
            {
              title: "Widget Titel",
              description: "Die Überschrift, die oberhalb des Widgets angezeigt wird.",
            },
            {
              title: "Widget Footer",
              description: "Zeigt einen Fußbereich unter dem Widget an.",
            },
            {
              title: "Überschrift H1 verwenden",
              description:
                "Bestimmt, ob die Hauptüberschrift im Widget verwendet wird. Achtung: Auf einer Webseite sollte es nur eine H1-Überschrift geben.",
            },
          ],
        },
        {
          name: "API",
          configItems: [
            {
              title: "Datenquelle / Daten-Endpunkt",
              description: "Die Datenquelle, aus der die Inhalte für das Widget geladen werden.",
            },
            {
              title: "Seitengröße (API)",
              description: "Die Anzahl der Inhalte, die gleichzeitig geladen werden (zwischen 1 und 1000).",
            },
            {
              title: "Sprache",
              description: "Die Sprache, in der die Inhalte angezeigt werden (nicht der Bedienelemente).",
            },
            {
              title: "Ersatzsprache",
              description: "Eine Ersatzsprache, falls Inhalte in der Hauptsprache nicht verfügbar sind.",
            },
          ],
        },
        {
          name: "Anzeige",
          configItems: [
            {
              title: "Sprache",
              description: "Die Sprache der Bedienelemente und der Oberfläche des Widgets.",
            },
            {
              title: "Detailansicht",
              description: 'Fügt einen "Mehr anzeigen"-Button hinzu, der eine ausführliche Ansicht öffnet.',
            },
            {
              title: "Anzeigemodus",
              description: "Bestimmt die Darstellungsweise der einzelnen Veranstaltungselemente.",
            },
            {
              title: "Klassifizierungs-Tags",
              description: "Zeigt alle Kategorien der Veranstaltung an.",
            },
            {
              title: "Tageweise Gruppierung",
              description: "Fasst Veranstaltungen tageweise zusammen für bessere Übersichtlichkeit.",
            },
            {
              title: "Vorschaubild aktivieren",
              description: "Aktiviert oder deaktiviert die Anzeige von Veranstaltungsbildern.",
            },
          ],
        },
        {
          name: "Filter",
          configItems: [
            {
              title: "Suche",
              description: "Fügt eine Suchfunktion hinzu, mit der Benutzer die Veranstaltungen durchsuchen können.",
            },
            {
              title: "Datumsfilter",
              description: "Ermöglicht Filtern nach Zeitraum oder spezifischen Daten.",
            },
            {
              title: "Ortsfilter",
              description: "Schränkt die Ergebnisse auf bestimmte Orte/Regionen ein.",
            },
            {
              title: "Kategoriefilter",
              description: "Ermöglicht Filtern nach Veranstaltungstypen und Kategorien.",
            },
            {
              title: "Filter-Design",
              description: "Bestimmt das visuelle Erscheinungsbild der Filter-Elemente.",
            },
          ],
        },
        {
          name: "Features",
          configItems: [
            {
              title: "PDF-Download",
              description: "Ermöglicht das Herunterladen der Suchergebnisse als PDF-Datei.",
            },
            {
              title: "PDF-Vorlage",
              description: "Legt fest, welche Vorlage für die PDF-Erstellung verwendet wird.",
            },
          ],
        },
        {
          name: "Detailseite",
          configItems: [
            {
              title: "Einzelelement-Ansicht",
              description: "Öffnet Veranstaltungen direkt in der Detailansicht ohne Möglichkeit diese zu verlassen.",
            },
            {
              title: "Einzelnes Element anzeigen",
              description: "Bestimmt, welche Veranstaltung im Fokus-Modus angezeigt wird.",
            },
            {
              title: "Externe Inhalts-URL als QR-Code",
              description: "Zeigt die externe Webadresse als QR-Code in der Detailansicht an.",
            },
            {
              title: "Inhalte in der Nähe anzeigen",
              description: "Fügt in der Detailansicht eine Liste mit nahegelegenen Veranstaltungen hinzu.",
            },
          ],
        },
        {
          name: "Karte",
          configItems: [
            {
              title: "Verknüpfte Geo-Objekte anzeigen",
              description: "Zeigt verwandte Orte auf der Detailkarte an.",
            },
            {
              title: "Icon-Größe (Pixel)",
              description: 'Die Größe der Symbole auf der Karte (z.B. "20" für 20 Pixel).',
            },
          ],
        },
      ],
    },
  },
  integration: {
    title: "Einbinden des Veranstaltungswidgets",
    steps: [
      {
        number: 1,
        title: "Embedded Code kopieren",
        description: 'Kopiere den generierten Code unter "Einbettungscode anzeigen" aus der Widget-Konfiguration.',
      },
      {
        number: 2,
        title: "Code einfügen",
        description: "Füge den Code an der gewünschten Stelle in deine Webseite ein.",
      },
      {
        number: 3,
        title: "Datenschutz anpassen",
        description: "Berücksichtige den Datenschutzhinweis in deiner Datenschutzerklärung (Textvorschlag bereitgestellt).",
      },
      {
        number: 4,
        title: "Styling anpassen (optional)",
        description: "Passe das CSS und JavaScript nach Bedarf an, um das Widget an dein Design anzupassen.",
      },
    ],
  },
  privacyNotice: {
    title: "Datenschutz",
    content:
      "Jede Webseite, die ein Widget der BayernCloud Tourismus verwendet, sollte einen Hinweis in die jeweilige Datenschutzerklärung aufnehmen.",
    textProposal:
      "Für die Darstellung von Veranstaltungsinformationen, Bildern und weiterer touristischer Informationen verwenden wir die BayernCloud Tourismus, eine Dienstleistung der Bayern Tourismus Marketing GmbH, Arabellastraße 17, 81925 München. Durch den Aufruf dieser Website werden Ihre IP-Adresse, Geräte- und Browserkennung sowie etwaige Informationen über die Benutzung dieser Website an die BayernCloud Tourismus übertragen.",
    privacyLink: "https://data.bayerncloud.digital/static/privacy_policy",
  },
  improvement: {
    title: "Kontinuierliche Verbesserung",
    content:
      "Das Veranstaltungswidget ist kein abgeschlossenes Projekt. Wir arbeiten kontinuierlich an neuen Features und Verbesserungen, um einen Mehrwert zu bieten. Allerdings benötigen wir <a href=\"https://tourismus.bayern/artikel/durch-exzellente-datenqualitaet-zum-ziel/\" target=\"_blank\" class=\"font-semibold text-bayern-himmelblau hover:text-bayern-royalblau hover:underline inline-flex items-center gap-1\">hochwertige, strukturierte und vollständige Daten<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"currentColor\" class=\"inline\"><path d=\"M 5 3 C 3.9069372 3 3 3.9069372 3 5 L 3 19 C 3 20.093063 3.9069372 21 5 21 L 19 21 C 20.093063 21 21 20.093063 21 19 L 21 12 L 19 12 L 19 19 L 5 19 L 5 5 L 12 5 L 12 3 L 5 3 z M 14 3 L 14 5 L 17.585938 5 L 8.2929688 14.292969 L 9.7070312 15.707031 L 19 6.4140625 L 19 10 L 21 10 L 21 3 L 14 3 z\"></path></svg></a> aus der BayernCloud Tourismus. Nur eine hohe Datenqualität bietet relevante und hilfreiche Informationen.",
  },
};

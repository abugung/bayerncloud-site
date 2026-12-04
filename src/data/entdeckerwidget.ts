import { getSharedDatasetSelectionData } from "./shared/dataset-selection";
import gespeicherteSuchGif from "@/images/entdeckerwidget/gespeicherte-suche.gif";
import inhaltssammlungGif from "@/images/kartenwidget/widget-map_inhaltssammlung.gif";

export const entdeckerwidgetData = {
  overview: {
    title: "Entdecker-Widget",
    subtitle: "Interaktive touristische Inhalte in deine Webseite integrieren",
    description:
      "Mit diesem Tool können interaktive Touren, POIs, Attraktionen und vieles mehr in eine Webseite eingebunden werden. Das Widget aktualisiert sich automatisch mit den aktuellen Informationen aus der BayernCloud Tourismus – ohne sich um die Aktualisierung dieser Daten kümmern zu müssen.",
  },

  useCases: [
    {
      title: "Hotel & Unterkunft",
      description: "Wir möchten alle Attraktionen rund um unser Hotel präsentieren",
      icon: "Building",
    },
    {
      title: "Touren & Aktivitäten",
      description: "Wir möchten ein Widget, um alle Touren in unserer Region darzustellen",
      icon: "Footprints",
    },
    {
      title: "Destination Marketing",
      description: "Wir möchten ein Widget, um sowohl Touren als auch POIs in unserer Destination zu präsentieren",
      icon: "Map",
    },
  ],

  configuration: {
    endpoint: {
      title: "Konfiguration Endpunkt",
      description: "Für die Konfiguration des Entdecker-Widgets muss zuerst eine Sammlung in der BayernCloud Tourismus angelegt werden.",
      requirement: "Damit diese in den Endpunkt des Widgets eingefügt werden kann, ist ein API-Token notwendig.",
      contact: "Kontaktiert uns gerne, wenn ihr einen Zugang braucht.",

      sections: [
        getSharedDatasetSelectionData("Entdecker-Widget", {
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
      title: "Konfiguration Entdecker-Widget",
      tabs: [
        {
          name: "Allgemein",
          configItems: [
            {
              title: "Interne ID",
              description:
                "Eine unsichtbare interne Bezeichnung für das Widget. Kann für individuelle CSS- oder JavaScript-Anpassungen verwendet werden.",
            },
            {
              title: "Widget Titel",
              description: "Der Widget-Titel erscheint als Überschrift direkt über der Ansicht des Entdecker-Widgets.",
            },
            {
              title: "Widget Footer",
              description:
                "Mit dem Widget Footer wird unterhalb der Karte eine Fußzeile mit der Bayern Tourismus Marketing GmbH als Datenquelle gekennzeichnet.",
            },
            {
              title: "Überschrift H1 verwenden",
              description:
                "Bestimmt, ob die Hauptüberschrift im Widget verwendet wird (H1 vs H2). Achtung: Auf einer Webseite sollte es nur eine H1-Überschrift geben.",
            },
          ],
        },
        {
          name: "API",
          configItems: [
            {
              title: "Endpunkt",
              description:
                "Der dataCycle Endpunkt wird anhand der gespeicherten Suche oder auch Inhaltssammlung in der BayernCloud Tourismus automatisch erstellt.",
            },
            {
              title: "Seitengröße (API)",
              description:
                "Mit diesem Filter kann die gewünschte Anzahl an Inhalten festgelegt werden, bevor der Button 'mehr anzeigen' erscheint. Die Standardeinstellung liegt bei 24 Datensätzen.",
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
              title: "Sprache Oberfläche",
              description: "Mit der UI-Sprache wird festgelegt, welche Sprache die Benutzeroberfläche haben soll (nicht die Inhalte).",
            },
            {
              title: "Detailansicht",
              description: "Mit der Detailansicht können weitere Informationen der Inhalte mit Klick auf 'Mehr Lesen' erlangt werden.",
            },
            {
              title: "Externer Link als Detailseite",
              description: "Zeigt einen Link zu einer externen Webseite an, falls verfügbar.",
            },
            {
              title: "Vorschaubild beschneiden",
              description:
                "Passt Bilder an die richtigen Anzeigeverhältnisse an, wenn diese nicht das passende Maß in der Originalgröße haben.",
            },
            {
              title: "Anzeigemodus",
              description: "Bestimmt die Darstellungsweise der einzelnen Elemente.",
            },
            {
              title: "Klassifizierungs-Tags",
              description: "Zeigt alle Kategorien des jeweiligen Inhalts an.",
            },
            {
              title: "Öffnungsstatus anzeigen",
              description: "Zeigt den Öffnungsstatus an.",
            },
          ],
        },
        {
          name: "Filter",
          configItems: [
            {
              title: "Filter-Design",
              description: "Das Design und Layout der Filter im Widget.",
            },
            {
              title: "Suche",
              description: "Fügt eine Suchfunktion hinzu, mit der Benutzer nach Begriffen suchen können.",
            },
            {
              title: "Ortsfilter",
              description:
                "Der Ortsfilter ermöglicht, die Inhalte örtlich einzugrenzen. Es kann nach Tourismusregionen oder Verwaltungsgebieten (Landkreisen) gefiltert werden.",
            },
            {
              title: "Kategoriefilter",
              description:
                "Dieser Filter ermöglicht es, einzelne Kategorien der BayernCloud Tourismus wie Attraktionen oder Touren anzuzeigen.",
            },
            {
              title: "Umkreisfilter",
              description:
                "Der Filter Umkreissuche bietet die Möglichkeit, Datensätze innerhalb eines bestimmten Umkreises anzuzeigen und nutzt die eigene Standortposition.",
            },
            {
              title: "Attributsfilter",
              description: "Dieser Filter ermöglicht es für Touren nach den Attributen 'Dauer' (in h) und 'Länge' (in km) zu filtern.",
            },
            {
              title: "Öffnungszeiten-Filter",
              description: "Ermöglicht nach Öffnungszeiten zu filtern.",
            },
          ],
        },
        {
          name: "Detailseite",
          configItems: [
            {
              title: "Einzelelement-Ansicht",
              description:
                "Öffnet Inhalte direkt in der Detailansicht ohne Möglichkeit diese zu verlassen. Kann genutzt werden, um eine Detailseite mit Hilfe des Widgets umzusetzen.",
            },
            {
              title: "Einzelnes Element anzeigen",
              description: "Bestimmt, welcher Inhalt im Fokus-Modus angezeigt wird.",
            },
            {
              title: "Kurz- und Langtext immer anzeigen",
              description: "Zeigt Kurz- und Langbeschreibungen immer an, unabhängig von anderen Filtern.",
            },
            {
              title: "Inhalte in der Nähe anzeigen",
              description:
                "Fügt in der Detailansicht eine zusätzliche Liste mit Inhalten hinzu, die sich in der Nähe des aktuell angezeigten Elements befinden.",
            },
            {
              title: "Suchradius für Inhalte in der Nähe",
              description: "Bestimmt den Suchradius in Kilometern, innerhalb dessen Inhalte in der Nähe gesucht und angezeigt werden.",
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
              description: "Die Größe der Symbole auf der Karte (z.B. '20' für 20 Pixel).",
            },
          ],
        },
      ],
    },
  },

  integration: {
    title: "Einbinden des Entdecker-Widgets",
    steps: [
      {
        number: 1,
        title: "Embedded Code kopieren",
        description: "Kopiere den generierten Code unter 'Einbettungscode anzeigen' aus der Widget-Konfiguration.",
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
      "Für die Darstellung von Karteninformationen, Veranstaltungen, Bildern und weiterer touristischer Informationen verwenden wir die BayernCloud Tourismus, eine Dienstleistung der Bayern Tourismus Marketing GmbH, Arabellastraße 17, 81925 München. Durch den Aufruf dieser Website werden Ihre IP-Adresse, Geräte- und Browserkennung sowie etwaige Informationen über die Benutzung dieser Website an die BayernCloud Tourismus übertragen.",
    privacyLink: "https://data.bayerncloud.digital/static/privacy_policy",
  },

  improvement: {
    title: "Kontinuierliche Verbesserung",
    content:
      "Das Entdecker-Widget ist kein abgeschlossenes Projekt. Wir arbeiten kontinuierlich an neuen Features und Verbesserungen, um einen Mehrwert zu bieten. Allerdings benötigen wir <a href=\"https://tourismus.bayern/artikel/durch-exzellente-datenqualitaet-zum-ziel/\" target=\"_blank\" class=\"font-semibold text-bayern-himmelblau hover:text-bayern-royalblau hover:underline inline-flex items-center gap-1\">hochwertige, strukturierte und vollständige Daten<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"currentColor\" class=\"inline\"><path d=\"M 5 3 C 3.9069372 3 3 3.9069372 3 5 L 3 19 C 3 20.093063 3.9069372 21 5 21 L 19 21 C 20.093063 21 21 20.093063 21 19 L 21 12 L 19 12 L 19 19 L 5 19 L 5 5 L 12 5 L 12 3 L 5 3 z M 14 3 L 14 5 L 17.585938 5 L 8.2929688 14.292969 L 9.7070312 15.707031 L 19 6.4140625 L 19 10 L 21 10 L 21 3 L 14 3 z\"></path></svg></a> aus der BayernCloud Tourismus. Nur eine hohe Datenqualität bietet relevante und hilfreiche Informationen.",
  },
};

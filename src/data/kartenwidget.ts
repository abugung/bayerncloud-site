import { getSharedDatasetSelectionData } from "./shared/dataset-selection";
import gestSuchGif from "@/images/kartenwidget/widget-map_inhaltssammlung.gif";
import gespeicherteSucheGif from "@/images/kartenwidget/widget-map_gespeicherte_suche.gif";

export const kartenwidgetData = {
  overview: {
    title: "Karten-Widget",
    subtitle: "Interaktive Karten für deine Webseite",
    description:
      "Mit diesem Widget können Sehenswürdigkeiten, Attraktionen und Aktivitäten auf einer interaktiven Karte in die Webseite eingebunden werden. Das Widget aktualisiert sich automatisch mit den aktuellen Daten aus der BayernCloud Tourismus – ohne sich um die Aktualisierung dieser Daten kümmern zu müssen.",
  },

  useCases: [
    {
      title: "Visuelle Übersicht",
      description: "Zeigt Sehenswürdigkeiten, Attraktionen und Aktivitäten auf der interaktiven Karte",
      icon: "Map",
    },
    {
      title: "Flexible Filteroptionen",
      description: "Passt die Anzeige mit verschiedenen Filtern an die Bedürfnisse eurer Zielgruppe an",
      icon: "Search",
    },
    {
      title: "Automatische Updates",
      description: "Daten werden automatisch aktualisiert, ohne dass manuelle Eingriffe nötig sind",
      icon: "RotateCw",
    },
    {
      title: "Responsive Design",
      description: "Das Widget passt sich optimal an verschiedene Bildschirmgrößen an",
      icon: "Smartphone",
    },
  ],

  configuration: {
    endpoint: {
      title: "Konfiguration Endpunkt",
      description: "Für die Konfiguration des Karten-Widgets muss zuerst eine Sammlung in der BayernCloud Tourismus angelegt werden.",
      requirement: "Damit diese in den Endpunkt des Widgets eingefügt werden kann, ist ein API-Token notwendig.",
      contact: "Kontaktiert uns gerne, wenn ihr einen Zugang braucht.",

      sections: [
        getSharedDatasetSelectionData("Karten-Widget", {
          inhaltssammlungLinkExample: {
            image: gestSuchGif,
            alt: "Inhaltssammlung erstellen Anleitung",
          },
          gespeicherteSucheLinkExample: {
            image: gespeicherteSucheGif,
            alt: "Gespeicherte Suche Anleitung",
          },
        }),
      ],
    },

    widget: {
      title: "Konfiguration Karten-Widget",
      tabs: [
        {
          name: "Allgemein",
          configItems: [
            {
              title: "Widget ID",
              description:
                "Eine unsichtbare interne Bezeichnung für das Widget. Kann für individuelle CSS- oder JavaScript-Anpassungen verwendet werden.",
            },
            {
              title: "Widget Titel",
              description: "Die Überschrift, die oberhalb des Widgets angezeigt wird.",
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
                "Der dataCycle Endpunkt wird anhand der gespeicherten Suche oder Inhaltssammlung in der BayernCloud Tourismus automatisch erstellt.",
            },
            {
              title: "Sprache Inhalte",
              description: "Legt die Sprache fest, in der die Inhalte angezeigt werden (Deutsch oder Englisch).",
            },
            {
              title: "Ersatzsprache Inhalte",
              description:
                "Ist die gewünschte Sprache nicht verfügbar, kann mit der Ersatzsprache festgelegt werden, welche Sprache stattdessen ausgespielt werden soll.",
            },
          ],
        },
        {
          name: "Anzeige",
          configItems: [
            {
              title: "UI Sprache",
              description: "Mit der UI-Sprache wird festgelegt, welche Sprache die Benutzeroberfläche haben soll (nicht die Inhalte).",
            },
            {
              title: "Detailansicht",
              description: "Fügt einen 'Mehr anzeigen'-Button hinzu, der eine ausführliche Ansicht öffnet.",
            },
            {
              title: "Externer Link als Detailseite",
              description: "Zeigt einen Link zu einer externen Webseite an, falls verfügbar.",
            },
            {
              title: "Vorschaubild beschneiden",
              description: "Legt fest, ob das Vorschaubild den verfügbaren Platz vollständig ausfüllt oder mit Rändern sichtbar ist.",
            },
            {
              title: "Klassifizierungs-Tags",
              description: "Zeigt alle Kategorien des jeweiligen Inhalts an.",
            },
            {
              title: "Klick-Info-Design",
              description: "Bestimmt, wie Informationen beim Klicken auf Kartenelemente angezeigt werden.",
            },
            {
              title: "Verknüpfte Geo-Objekte anzeigen",
              description: "Zeigt verknüpfte Orte an (z.B. Sehenswürdigkeiten entlang einer Route).",
            },
            {
              title: "Geöffnet-Symbol anzeigen",
              description: "Zeigt an, ob Orte gerade geöffnet oder geschlossen sind.",
            },
          ],
        },
        {
          name: "Filter",
          configItems: [
            {
              title: "Filter-Design",
              description: "Das Design der Filter im Widget.",
            },
            {
              title: "Attributsfilter",
              description: "Ermöglicht das Filtern der Ergebnisse nach bestimmten Eigenschaften.",
            },
            {
              title: "Umkreissuche Karte",
              description: "Aktiviert die Umkreissuche auf der Karte.",
            },
            {
              title: "Kategorienfilter Karte",
              description: "Fügt Kategorienfilter zur Karte hinzu.",
            },
            {
              title: "Kategoriefilter",
              description:
                "Dieser Filter ermöglicht es, einzelne Kategorien der BayernCloud Tourismus wie Attraktionen oder Touren anzuzeigen.",
            },
            {
              title: "Anzahl Inhalte im Filter anzeigen",
              description: "Zeigt im Filter die Anzahl an, wie viele Inhalte eine Suche nach dieser Kategorie ergeben würde.",
            },
            {
              title: "Leere Kategorien im Filter",
              description: "Zeigt auch Kategorien an, für die keine Inhalte vorhanden sind.",
            },
            {
              title: "Suche auf Karte",
              description: "Fügt eine Suchfunktion zur Karte hinzu.",
            },
          ],
        },
        {
          name: "Detailseite",
          configItems: [
            {
              title: "Externe Inhalts-URL als QR-Code anzeigen",
              description: "Zeigt die externe Webadresse des Inhalts als QR-Code an.",
            },
            {
              title: "Themenfilter (Beschreibungen)",
              description: "Filtert Beschreibungstexte nach bestimmten Themen/Kategorien.",
            },
            {
              title: "Inhalte in der Nähe in der Detailansicht anzeigen",
              description: "Fügt in der Detailansicht eine zusätzliche Liste mit Inhalten hinzu, die sich in der Nähe befinden.",
            },
            {
              title: "Suchradius für Inhalte in der Nähe",
              description: "Bestimmt den Radius in Kilometern, innerhalb dessen Inhalte in der Nähe gesucht und angezeigt werden.",
            },
            {
              title: "Anzahl der Inhalte in der Nähe",
              description: "Definiert die maximale Anzahl an Inhalten in der Nähe, die in der Detailansicht angezeigt werden.",
            },
          ],
        },
        {
          name: "Karte",
          configItems: [
            {
              title: "Kartenpunkte gruppieren (Clustering)",
              description: "Fasst nahe beieinanderliegende Markierungen zusammen.",
            },
            {
              title: "Icon-Größe (Pixel)",
              description: "Die Größe der Symbole auf der Karte (z.B. '20' für 20 Pixel).",
            },
            {
              title: "Touren-Ansicht",
              description: "Bestimmt, wie Routen auf der Karte dargestellt werden.",
            },
            {
              title: "Fläche auf der Karte hervorheben",
              description: "Hebt bestimmte Gebiete auf der Karte hervor.",
            },
            {
              title: "Hervorhebung umkehren",
              description: "Kehrt die Hervorhebung von Gebieten um.",
            },
          ],
        },
      ],
    },
  },

  integration: {
    title: "Einbinden des Karten-Widgets",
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
      "Das Karten-Widget ist kein abgeschlossenes Projekt. Wir arbeiten kontinuierlich an neuen Features und Verbesserungen, um einen Mehrwert zu bieten. Allerdings benötigen wir <a href=\"https://tourismus.bayern/artikel/durch-exzellente-datenqualitaet-zum-ziel/\" target=\"_blank\" class=\"font-semibold text-bayern-himmelblau hover:text-bayern-royalblau hover:underline inline-flex items-center gap-1\">hochwertige, strukturierte und vollständige Daten<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"currentColor\" class=\"inline\"><path d=\"M 5 3 C 3.9069372 3 3 3.9069372 3 5 L 3 19 C 3 20.093063 3.9069372 21 5 21 L 19 21 C 20.093063 21 21 20.093063 21 19 L 21 12 L 19 12 L 19 19 L 5 19 L 5 5 L 12 5 L 12 3 L 5 3 z M 14 3 L 14 5 L 17.585938 5 L 8.2929688 14.292969 L 9.7070312 15.707031 L 19 6.4140625 L 19 10 L 21 10 L 21 3 L 14 3 z\"></path></svg></a> aus der BayernCloud Tourismus. Nur eine hohe Datenqualität bietet relevante und hilfreiche Informationen.",
  },
};

export const wintersportwidgetData = {
  overview: {
    title: "Wintersportwidget",
    subtitle: "Echtzeit-Wintersportdaten für deine Webseite",
    description:
      "Das Wintersportwidget der BayernCloud Tourismus ermöglicht die Darstellung von Echtzeit-Daten aus rund 200 Wintersportgebieten Bayerns. Von Schneehöhen über geöffnete Lifte bis hin zu gespurten Loipen – alle wichtigen Wintersportinformationen können aktuell und ansprechend auf Webseiten bereitgestellt werden.",
  },

  widgetTypes: [
    {
      icon: "Map",
      title: "Karten-Widget",
      description:
        "Ermöglicht die Darstellung mehrerer Gebiete auf einem frei konfigurierbaren Kartenausschnitt. Ideal, um eine Übersicht über eine gesamte Region oder verschiedene Skigebiete auf einer interaktiven Karte abzubilden.",
      link: "https://erlebe.bayern/winterurlaub/?seed=1730294559633",
      linkText: "Anwendungsbeispiel Kartenwidget",
    },
    {
      icon: "Info",
      title: "Info-Widget",
      description:
        "Bietet detaillierte Informationen für ein einzelnes Wintersportgebiet. Perfekt geeignet, um Besuchern die aktuellen Echtzeit-Daten wie geöffnete Lifte, Schneehöhen und Loipenstatus bereitzustellen.",
      link: "https://sdds4.intermaps.com/basic_report/reportdesign_v1.aspx?sddsResortId=164898&font=bayern",
      linkText: "Beispiel Infowidget",
    },
  ],

  features: [
    {
      icon: "BarChart3",
      title: "Echtzeit-Daten",
      description: "Automatische Updates aller Wintersportinformationen ohne manuelle Pflege",
    },
    {
      icon: "Snowflake",
      title: "Umfassende Abdeckung",
      description: "Daten von rund 200 Wintersportgebieten aus ganz Bayern",
    },
    {
      icon: "Link",
      title: "Einfache Integration",
      description: "Kostenfrei einbindbar auf jeder Webseite mit wenigen Klicks",
    },
    {
      icon: "Smartphone",
      title: "Responsive Design",
      description: "Optimale Darstellung auf allen Bildschirmgrößen",
    },
  ],

  dataPlatforms: {
    title: "Datenplattformen",
    description:
      "Neben den Widgets werden auch folgende Datenplattformen mit den Echtzeit-Daten der Wintersportgebiete bedient. Dies erspart den Gebieten aufwändige manuelle Datenpflege:",
    platforms: [
      { name: "Bergfex", url: "https://www.bergfex.de" },
      { name: "Schneemenschen (schneehoehen.de)", url: "https://schneehoehen.de" },
      { name: "Skiresort.de", url: "https://skiresort.de" },
      { name: "Skiregionen.com", url: "https://skiregionen.com" },
      { name: "Skigebiete-test.de", url: "https://skigebiete-test.de" },
      { name: "Mountain News (Skiinfo)", url: "https://www.skiinfo.de" },
      { name: "Skiweather.eu", url: "https://skiweather.eu" },
    ],
  },

  integration: {
    title: "Widget-Integration",
    description:
      "Die Widgets können kostenfrei auf jeder Webseite eingebunden werden. Für die genaue Konfiguration und Anpassung an deine Anforderungen finden sich detaillierte Informationen unter:",
    linkText: "Zur detaillierten Beschreibung und Widget-Konfiguration",
    linkUrl: "https://mapsaas.intermaps.com/bayern/urls",
  },

  privacyNotice: {
    title: "Datenschutz",
    content:
      "Jede Webseite, die ein Widget der BayernCloud Tourismus verwendet, sollte einen Hinweis in die jeweilige Datenschutzerklärung aufnehmen.",
    textProposal:
      "Für die Darstellung von Wintersportinformationen verwenden wir die BayernCloud Tourismus, eine Dienstleistung der Bayern Tourismus Marketing GmbH, Arabellastraße 17, 81925 München. Durch den Aufruf dieser Website werden Ihre IP-Adresse, Geräte- und Browserkennung sowie etwaige Informationen über die Benutzung dieser Website an die BayernCloud Tourismus übertragen.",
    privacyLink: "https://data.bayerncloud.digital/static/privacy_policy",
  },

  improvement: {
    title: "Datenqualität und Aktualität",
    content:
      "Die Qualität des Wintersportwidgets ist direkt abhängig von der Verfügbarkeit und Aktualität der Daten aus den Wintersportgebieten. Eine kontinuierliche Aktualisierung und Wartung der Wintersportdaten in der BayernCloud Tourismus ermöglicht die beste Benutzererfahrung.",
  },
};

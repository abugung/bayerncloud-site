export const anbindungSystemeContent = {
  title: "Anbindung von Systemen",
  tagline: "AN DIE BAYERNCLOUD TOURISMUS",
  intro:
    "Destination-Management-Systeme (DMS) sind unverzichtbar für die Verwaltung und Vermarktung von Destinationen. Diese Seite führt Sie durch die Anforderungen und den Prozess zur Anbindung Ihrer Systeme an die BayernCloud Tourismus.",

  sections: [
    {
      id: "voraussetzungen",
      heading: "Voraussetzungen für die Anbindung",
      subsections: [
        {
          id: "technische",
          title: "Technische Voraussetzungen",
          content:
            "Systeme zur touristischen Datenpflege sollten über standardisierte Schnittstellen (API) angebunden werden. Das DMS (Destinations Management System) bildet die Schnittstelle zwischen den Daten Ihrer Destination und der BayernCloud Tourismus.",
          requirements: [
            "Ausgabe von strukturierten Daten (separate Erfassung von Öffnungszeiten, nicht nur im Beschreibungstext)",
            { text: "Struktur nach ", link: { text: "schema.org", url: "https://schema.org" } },
            "REST API für eigenständige tägliche Datenabfrage durch die BCT",
            "JSON-Format",
            "CC-Lizenzierung der Daten (Texte und Bilder)",
            "Abbildung verschiedener Datenkategorien",
          ],
        },
        {
          id: "dms-auswahl",
          title: "Bei der Auswahl eines DMS zu beachten",
          requirements: [
            "Homogenisierung der Systemlandschaft mit übergeordneten touristischen Organisationen",
            "Langfristige Finanzierungssicherheit (laufende Kosten)",
            "Schulung für Mitarbeitende bei Systemeinführung",
            "Erreichbarkeit des Systemanbieters",
            "Bereitschaft zur Weiterentwicklung des Systems",
          ],
        },
        {
          id: "rechtliche",
          title: "Rechtliche Voraussetzungen",
          paragraphs: [
            {
              text: "Um Daten von Destinationen nutzen zu dürfen, müssen im Voraus entsprechende Nutzungsrechte geklärt werden. Deswegen hat die BayTM den \"Datenlizenzvertrag BayernCloud Tourismus\" erstellen lassen. Der Datenlizenzvertrag ist ein einheitliches Vertragswerk und dient als Basis für den Datenaustausch zwischen der BayernCloud Tourismus und dem System der jeweiligen Datenlieferant*innen. Der Vertrag wird mit allen Datenlieferant*innen separat für die eigenen Daten geschlossen. Durch den Vertrag stellen die Datenlieferant*innen der BayTM touristische Informationen ohne Open-Data-Lizenz zur eigenen Verwendung und/oder zur Veröffentlichung über die BayernCloud Tourismus zur Verfügung. Soweit den Datenlieferant*innen Datensätze mit einer Open-Content-Auszeichnung vorliegen, gestatten sie die freie Nutzung. Die Datenlieferant*innen sichern über den Vertrag zu, dass ihnen die entsprechenden Nutzungsrechte bzw. Lizenzen vorliegen. Seht zu den rechtlichen Rahmenbedingungen der BayernCloud Tourismus auch folgende Aufzeichnung:",
              link: {
                text: "Rechtlicher Rahmen BayernCloud Tourismus",
                url: "https://www.youtube.com/watch?v=vMdA3zOIyk4",
                external: true,
              },
              textAfter: ".",
            },
          ],
        },
        {
          id: "datenqualitaet",
          title: "Anforderungen an die Datenqualität",
          paragraphs: [
            {
              text: "In der heutigen digitalen Welt ist die Qualität von Daten ein entscheidender Erfolgsfaktor. Insbesondere im Tourismus möchten Gäste vor und während ihres Urlaubs vollumfängliche Informationen zu den touristischen Angeboten auffinden. Eine hohe Datenqualität sorgt dafür, dass die Informationen stets korrekt, aktuell und vollständig sind, was die Zufriedenheit und das Vertrauen der Gäste erheblich steigert. Damit Datenlieferanten wissen was eine gute Datenqualität ausmacht, wurde eine Bewertungsmatrix erstellt, anhand der die Qualität eines jeden einzelnen Datensatzes in der BayernCloud Tourismus gemessen wird:",
              link: {
                text: "zur Bewertungsmatrix",
                url: "/daten-liefern/datenpflege/datenqualitaet",
              },
              textAfter: ".",
            },
          ],
        },
      ],
    },
    {
      id: "prozess",
      heading: "Idealtypischer Prozess zur Anbindung",
      content:
        "Aufgrund unterschiedlicher Organisationsstrukturen gibt es keine allgemeingültige Vorgehensweise. Jeder Prozess muss individuell analysiert werden, mit Fokus auf Homogenisierung der Systemlandschaft zur Kostenreduzierung.",
      roles: [
        {
          title: "Tourismusorganisation",
          description:
            "Zentraler Ansprechpartner für den Aufbauprozess einer einheitlichen technischen Systemlandschaft. Koordiniert die organisatorische und vertragliche Abwicklung mit Touristinfos, technischen Dienstleistern und der BayTM.",
        },
        {
          title: "Touristinfo",
          description:
            "Stimmt Anbindungsstrategie mit übergeordneter touristischer Organisation ab. Bei verschiedenen DMS-Systemen notwendig: direkter Kontakt mit BayTM Digitalisierungsbereich und technischem Dienstleister.",
        },
        {
          title: "Touristische Leistungsträger",
          description:
            "Nutzen einen Webclient des DMS, um Daten direkt einzupflegen. Alternative: direktes Eingabetool der BayTM für die BCT.",
        },
        {
          title: "BayTM",
          description:
            "Betreibt und entwickelt die BCT kontinuierlich weiter. Koordiniert verschiedene Ausspielungskanäle und Zusammenarbeit mit anderen Datenplattformen.",
        },
      ],
    },
  ],

  systems: {
    heading: "Bereits angebundene Systeme",
    dms: [
      { name: "imx.platform", provider: "Infomax", url: "https://www.infomax-online.de/" },
      { name: "destination.one", provider: "Neusta", url: "https://www.destination.one/" },
      { name: "mein.toubiz", provider: "Land in Sicht", url: "https://www.land-in-sicht.de/" },
      { name: "Venus Knowledge Graph", provider: "Venus", url: "https://www.venus.bayern/" },
      { name: "myWinTop", provider: "Reif Systemtechnik", url: "https://www.reifsys.de/" },
      { name: "ThüCAT", provider: "Thüringer Content Architektur Tourismus", url: "https://cms.thuecat.org/" },
      { name: "Timm4", provider: "Magenta4", url: "https://www.magenta4.com/" },
      { name: "tourinfra", provider: "GreenSolutions", url: "https://www.green-solutions.info/" },
      { name: "deskline", provider: "Feratel", url: "https://www.feratel.de/" },
      { name: "Canvayo", provider: "Lottaleben", url: "https://www.canvayo.com/" },
      { name: "OYA Media", provider: "OYA Media", url: "https://www.oya-media.de/" },
      { name: "Tramino", provider: "Tramino", url: "https://www.tramino.de/" },
    ],
    databases: [
      { name: "Bayernatlas", url: "https://data.bayerncloud.digital/?stored_filter=71663a25-4280-4840-a031-a1c93b0e2b97" },
      {
        name: "Deutsches Jugendherbergswerk Landesverband Bayern e.V.",
        url: "https://data.bayerncloud.digital/?stored_filter=dadb3285-6307-4db2-ada0-e4056caa5bc0",
      },
      { name: "Bundesnetzagentur Ladesäulen", url: "https://data.bayerncloud.digital/?stored_filter=3faf144f-5544-42ba-b96a-90ded2e803bb" },
      { name: "Kirchenführer", url: "https://data.bayerncloud.digital/?stored_filter=0efe922c-f6e0-4d5b-857a-3d101221a79b" },
      {
        name: "Bayerisches Landesamt für Denkmalpflege – Museen",
        url: "https://data.bayerncloud.digital/?stored_filter=a365b447-2e0c-4337-895d-b5d3849a538d",
      },
      { name: "Der Bierfinder", url: "https://data.bayerncloud.digital/?stored_filter=c790e73e-0ccf-4ebb-a96f-e0bce6f0d2e8" },
      { name: "DB Regio Bayern", url: "https://data.bayerncloud.digital/?stored_filter=e0168961-8ae8-4c11-bf7b-833832c0c44c" },
    ],
  },

  realtime: {
    id: "echtzeitdaten",
    heading: "Anbindung von Echtzeitdaten",
    paragraphs: [
      {
        text: "Sensorikdaten sind für einen modernen, nachhaltigen und smarten Tourismus unerlässlich. Aber inwiefern sind Sensorikdaten hilfreich und warum werden diese nun an die BayernCloud Tourismus angebunden? Statische Daten sind beispielsweise Öffnungszeiten und generelle Informationen zu Sehenswürdigkeiten, Gastronomieangeboten, Unterkünften und Veranstaltungen. Neben diesen statischen Daten werden in der BayernCloud Tourismus (BCT) nun auch dynamische Daten, wie Sensorikdaten, zur Verfügung stehen. Im Unterschied zu statischen Daten, verändern sich diese ständig, da es sich hierbei um Echtzeitdaten handelt. Dazu zählen beispielsweise Wetterdaten, ÖPNV-Daten, Verkehrsdaten sowie die Auslastungen von Parkplätzen und Points of Interest (POI).",
      },
      {
        html: 'Bestehende Tools für die digitale Besucherlenkung und Ausspielkanäle dieser Daten sind die App <a href="https://erlebe.bayern/service/app/" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">entdecke.bayern</a> und der <a href="https://www.ausflugsticker.bayern" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Ausflugsticker Bayern</a>.',
      },
      {
        text: "Für die Erhebung touristisch relevanter Echtzeitdaten und zur Besucherstromlenkung wurden im Rahmen des Förderprogramm \"Tourismus in Bayern – Fit für die Zukunft\" Maßnahmen zur Erfassung und Bereitstellung von touristisch relevanten Echtzeitauslastungen von Parkplätzen sowie touristischen Attraktionen gefördert. Dadurch können viele Daten in Echtzeit erhoben und ebenso in Echtzeit zur Verfügung gestellt werden. Zudem stehen diese Daten mit offener Lizenz auch für Dritte zur Verfügung, die sie für weitere Anwendungen oder Apps nutzen können.",
      },
      {
        text: "Aktuell sind bereits die Echtzeitdaten von über 180 bayerischen Parkplätzen und touristischen Attraktionen, u.a. aus dem \"FIT-Förderprogramm\" aber auch aus anderen Quellen an die BayernCloud Tourismus (BCT) angebunden. Neben diesen Sensorik-Daten können darüber hinaus natürlich auch weitere Echtzeitdaten von Kameras, Schranken oder Parkautomaten angebunden werden, die von touristischer Relevanz sind.",
      },
      {
        text: "Die Anbindung der Echtzeitdaten erfolgt über die Push-API der BayernCloud Tourismus (BCT). Eine Push-API ist eine Programmierschnittstelle, bei der der Datenlieferant, also derjenige, der die Echtzeitdaten beispielsweise per Kamera erhebt, die Daten überwacht und übermittelt. Die Datensätze für die Auslastung werden also vorab in der BayernCloud angelegt und dann mit dem jeweiligen Quellsystem für die Sensorikdaten verknüpft werden. Um die tatsächliche Auslastung eines Objekts erfassen zu können, braucht man in der Regel zusammenhängende Informationen. Derzeit werden daher folgende Attribute unterstützt:",
      },
    ],
    subsections: [
      {
        heading: "Echtzeitdaten zur Lenkung von Besucherströmen",
        paragraphs: [
          {
            html: 'Die Echtzeitdaten in der BayernCloud werden automatisiert in die App <a href="/daten-nutzen/entdecke-bayern-app" class="text-primary hover:underline">entdecke.bayern</a> und zum <a href="https://www.ausflugsticker.bayern" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Ausflugsticker Bayern</a> übermittelt.',
          },
          {
            text: "Zukünftig sollen mit Hilfe von Künstlicher Intelligenz auch Auslastungsprognosen auf Basis der erhobenen Echtzeitdaten entwickelt werden. Diese Prognosen können dem Gast für die frühzeitige Planung von Reisen nach Bayern dienen und so auch der Überlastung von Ausflugszielen und Parkplätzen vorbeugen.",
          },
        ],
      },
    ],
    attributes: [
      "Kapazität des Objekts (z.B. Anzahl der verfügbaren Parkplätze)",
      "Auslastung des Objekts (z.B. Anzahl der belegten Parkplätze)",
      "Auslastungsrate des Objekts (z.B. prozentuale Auslastung des Parkplatzes)",
    ],
    contact: {
      text: "Ihr erfasst in euer Destination Echtzeitdaten, die noch nicht in die BayernCloud Tourismus importiert werden?",
      email: "bayerncloud@bayern.info",
    },
  },

  contact: {
    heading: "Kontakt",
    organization: "Bayern Tourismus Marketing GmbH",
    address: "Arabellastraße 17",
    zipCity: "81925 München",
    phone: "+49 (0) 89 21 23 97 0",
    email: "bayerncloud@bayern.info",
  },
};

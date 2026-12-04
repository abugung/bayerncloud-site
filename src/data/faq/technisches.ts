export const faqTechnisches = [
  {
    id: "item-1",
    question: "Was bedeutet semantische Auszeichnung von Daten?",
    answer: [
      "Um touristische Informationen einfacher technisch nutzbar zu machen und deren Vernetzung und Weiterverarbeitung auch für zukünftige KI-basierte Anwendungen zu fördern, sollten etablierte de-jure oder de-facto Standards für maschinenlesbare Datenstrukturen und Schnittstellen für den Datenaustausch eingesetzt werden. Aufgrund der großen Bedeutung von Suchmaschinen für die Informationssuche im Tourismus empfiehlt es sich eine semantische Auszeichnung touristischer Daten, basierend auf dem de-facto-Standard schema.org, vorzunehmen. Unter der Führung der Deutschen Zentrale für Tourismus (DZT) plant die aus der Initiative der DACH-KG gegründete Open Data Tourism Alliance (ODTA), den bestehenden schema.org Standard für spezielle Anforderungen des Tourismus zu ergänzen und kontinuierlich weiter zu entwickeln.",
    ],
  },
  {
    id: "item-2",
    question: "Was ist ein Knowledge Graph?",
    answer: [
      "Bei einem Knowledge Graph handelt es sich um eine Graphdatenbank (im Gegensatz zu einer relationalen Datenbank), in der Inhalte in einer Netzwerkstruktur angelegt sind. Die Inhalte sind materielle (z.B. ein Restaurant) oder immaterielle (z.B. eine Bewertung) Objekte. Im Rahmen des Knowledge Graph können sie in thematische Beziehung gestellt werden, wenn sie in einem bestimmten Format (Ontologie) vorliegen. Diese semantische – also sinnhafte und intelligente – Verknüpfung von Objekten in der Netzwerkstruktur ermöglicht zudem, dass zu weiteren passenden Objekten Verbindungen aufgebaut werden können. Der Knowledge Graph ist somit smart und lebendig.",
    ],
  },
  {
    id: "item-3",
    question: "Wie werden Dubletten verhindert?",
    answer: [
      "Unterschiedliche Datentypen haben unterschiedliche Kriterien zur Erkennung von Dubletten, wie beispielsweise der Titel oder die Geo-Koordinaten eines Datensatzes. Stimmen diese Kriterien bei verschiedenen Datensätzen überein, werden diese als Dubletten erkannt.",
    ],
  },
  {
    id: "item-4",
    question: "Welche Systeme sind bereits an die BayernCloud Tourismus angeschlossen?",
    answer: [
      "Wir haben seit der Veröffentlichung der BCT bereits einige Systeme, vor allem DMS, an die BCT anschließen können. Darüber hinaus sind aber auch Auslastungsdaten zu Parkplätzen oder Daten aus Portalen, wie dem Museumsportal (nichtstaatliche Museen in Bayern), an die BCT angebunden.",
      "Hier findet ihr eine Auswahl der aktuell angebundenen Systeme: [Link](@link:internal-anbindung-systeme-systeme)",
    ],
  },
  {
    id: "item-5",
    question: "Was muss ich beachten, wenn ich eine neue Webseite aufsetzen lassen möchte, die an die BayernCloud angeschlossen werden soll? Muss ich dazu Daten in ein bestimmtes System einpflegen?",
    answer: [
      "Bevor eine neue Website aufgesetzt werden soll, wäre im Idealfall zu prüfen, ob ihr statt eines CMS ein DMS bei euch einführen könnt. Mit den Punkten für eine mögliche Ausschreibung könnt ihr auch gerne zwecks Überprüfung technischer Punkte auf das Team Digitalisierung der BayTM zukommen ([Mail](@link:contact-bayerncloud-info)). Im Idealfall sollten nämlich auch bestimmte Aspekte, wie der Support oder die Bereitschaft zur Weiterentwicklung des Systems seitens des Dienstleisters mit abgedeckt sein.",
      "Die meisten DMS bereiten die Daten in strukturiertem Format (schema.org) auf. Pro Datensatz werden die Daten in einem eigenen Feld mit bestimmtem Aufbau gepflegt, z.B. Öffnungszeiten im Format 00:00 – 00:00 Uhr. In diesem Fall können die Daten an die Website sowie an die BCT angebunden werden. Es sollten im System, das an die Website angebunden wird, CC-Lizenzen und verschiedene Kategorien (z.B. Tour > Radtouren) vergeben werden können.",
      "Eine Übersicht zu einigen technischen Details findet ihr [hier](@link:internal-anbindung-systeme-requirements).",
    ],
  },
  {
    id: "item-6",
    question: "Wir möchten den Dienstleister für das DMS wechseln bzw. unsere Daten in ein neues System überführen. Welches System sollte ich wählen, damit die Daten auch an die BayernCloud übermittelt werden können?",
    answer: [
      "Im Abschnitt zu den bereits angebundenen Systemen auf [bayerncloud.digital](@link:internal-home) findet ihr die aktuell an die BCT angebundenen Systeme. Diese bieten alle gängigen Funktionen, um Daten zu pflegen, zu übertragen und an die BayernCloud Tourismus angeschlossen zu werden.",
      "Einige wichtige technische Voraussetzungen haben wir [hier](@link:internal-anbindung-systeme-requirements) für euch zusammengestellt. Bei Detailfragen könnt ihr euch aber auch gerne an das Team Digitalisierung [bayerncloud@bayern.info](@link:contact-bayerncloud-info) oder an die euch bereits bekannte Ansprechperson im Team wenden.",
    ],
  },
  {
    id: "item-7",
    question: "Wie können wir als Destination die Daten aus der BayernCloud Tourismus wieder zurückholen und bei uns z.B. auf der Website nutzen?",
    answer: [
      "Nutzt dazu gerne die Schnittstelle, um Daten aus der BCT abzurufen. Legt euch ein [Nutzerkonto](@link:external-data-bayerncloud-login) in der BCT an und kontaktiert uns per E-Mail an [bayerncloud@bayern.info](@link:contact-bayerncloud-info). Wir schalten euch dann den API-Token in eurem Benutzerprofil frei, sodass ihr die Daten für eure Website abrufen könnt.",
      "Darüber hinaus gibt es die Möglichkeit für euer DMS eine Rückholschnittstelle für die Daten aus der BCT einzurichten. Wendet euch dazu an euren technischen Dienstleister. Einige DMS-Dienstleister haben die Einrichtung einer Rückholschnittstelle bereits getestet und zum Teil schon entwickelt.",
      "Aktuell bestehen verschiedene Möglichkeiten die Daten von der BCT auf eure Homepage zu bekommen. Ruft die Daten einfach über die öffentlich verfügbare [API (Schnittstelle)](@link:internal-daten-nutzen-api) ab. Für das Abrufen des API-Tokens benötigt ihr zunächst ein Nutzerkonto in der BCT. Danach sendet eine kurze E-Mail an [bayerncloud@bayern.info](@link:contact-bayerncloud-info) mit der Bitte um Zusendung der Freischaltung des API-Tokens.",
      "Alternativ könnt ihr unsere Widgets und perspektivisch auch einen von uns zur Verfügung stehenden Websitebaukasten verwenden, um die Daten zu integrieren bzw. zu präsentieren. Updates und Informationen dazu findet ihr stets [hier](@link:internal-home).",
    ],
  },
  {
    id: "item-8",
    question: "Können auch Videos oder Daten zur Frequentierung unserer TI an die BCT geliefert werden?",
    answer: [
      "Auslastungsdaten von POIs (wie einer TI) können direkt an die BCT übergeben werden.",
      "Die Schnittstellenbeschreibung findet ihr unter: [Sensorikdaten an die BCT übermitteln](/Sensorikdaten_können_über_Webhooks_an_die_BayernCloud_übermittelt_werden.pdf)",
      "A. Falls der Parkplatz bereits in der BCT vorhanden ist",
      "- BayernCloud-Link zum bestehenden POI",
      "- Lizenz, unter der wir die Auslastungen ausspielen dürfen",
      "- Rechteinhaber, falls Lizenz mit Namensnennung",
      "B. Falls der Parkplatz noch nicht in der BCT vorhanden ist",
      "- Name des Parkplatzes",
      "- Adresse",
      "- Geokoordinaten",
      "- Beschreibung (falls vorhanden)",
      "- Lizenz",
      "- Rechteinhaber, falls Lizenz mit Namensnennung",
      "Falls ihr eine Webcam im Einsatz habt, könnt ihr den Link in eurem System in den Datensatz einpflegen.",
      "Der Link zur Webcam wird ebenfalls in der BCT ausgespielt.",
      "Video-Dateien können wir aus Gründen des Speicherbedarfs zum aktuellen Zeitpunkt nicht hinterlegen.",
    ],
  },
  {
    id: "item-9",
    question: "Wie muss ich meine Daten aufbereiten, sodass sie von der BayernCloud genutzt werden können? Nach welchem Standard muss ich mich richten?",
    answer: [
      "Im Idealfall können Systeme zur touristischen Datenpflege über standardisierte Schnittstellen (API) angebunden werden. Diese sogenannten Destination-Management-Systeme (DMS) sind in der Tourismusbranche heutzutage unverzichtbar geworden, um Destinationen verwalten, vermarkten und managen zu können. Ein DMS bietet eine Plattform, auf der Daten und Informationen zu touristischen Dienstleistungen, Angeboten, Produkten und Einrichtungen organisiert werden können, um anschließend die Destination attraktiv präsentieren zu können. Somit bildet das DMS die Schnittstelle zwischen den Daten der Destinationen zur Datendrehscheibe „BayernCloud Tourismus\". Bei der Auswahl eines DMS ist es wichtig, verschiedene Faktoren zu berücksichtigen. Unter anderem muss sichergestellt werden, dass das ausgewählte System die aktuellen technischen Anforderungen der BCT erfüllt.",
      "Für eine optimale Integration der Daten sollte die Schnittstelle folgende Voraussetzungen erfüllen:",
      "- Ausgabe von strukturierten Daten (Beispiel: separate Erfassung von Öffnungszeiten, statt nur im Beschreibungstext)",
      "- Noch besser: Struktur nach [schema.org](https://schema.org)",
      "- Daten werden über REST API bereitgestellt, damit die BCT diese eigenständig täglich abrufen kann",
      "- Bereitgestelltes Format ist json",
      "- CC-Lizenzierung von Texten und Bildern",
      "- Abbildung von verschiedenen Datenkategorien im System",
      "Die Funktionen eines DMS und Kriterien zur Auswahl des DMS findet ihr zudem auch auf Seite 39 in unserem [Leitfaden](@link:pdf-bct-guide).",
    ],
  },
  {
    id: "item-10",
    question: "Ich habe noch kein System für meine touristischen Daten. Was muss ich tun, damit meine Daten in die BayernCloud importiert werden können?",
    answer: [
      "Grundsätzlich können nahezu alle DMS und auch teilweise CMS an die BCT angebunden werden, wenn Daten standardisiert vorliegen, da die technischen Gegebenheiten individuell konfiguriert werden können. Ideal ist es, wenn ihr ein DMS mit Webclient-Funktion einführt, damit Leistungsträger die Daten auch separat pflegen können. Für die BCT sollten die Daten standardisiert und möglichst nach [schema.org](https://schema.org) im System aufbereitet sein. Zudem ist es wichtig, dass es die Möglichkeit gibt, Lizenzen nach den Creative Commons (CC-Lizenzen) zu vergeben. Das ist besonders ausschlaggebend für Bilder und Texte, die urheberrechtlich geschützt sind.",
      "**Schritt 1**: DMS einführen. Wir stellen euch [Hinweise](@link:internal-anbindung-systeme) zur Verfügung, in denen alle relevanten technischen und rechtlichen Themen aufgelistet sind. Nutzt diese gerne zur Vorbereitung für Ausschreibungen und kommt auf uns zu - wir unterstützen euch gerne bei diesem Thema ([bayerncloud@bayern.info](@link:contact-bayerncloud-info)).",
      "**Schritt 2**: Schnittstelle beauftragen (direkt beim Dienstleister oder Datenlieferung per Unterlizenz von eurem übergeordneten Tourismusverband)",
      "**Schritt 3**: Daten im System pflegen und mit Open Data-Lizenzen versehen. Zur Freigabe an die BCT reicht teilweise die Auszeichnung mit CC-Lizenzen. In manchen Systemen muss die BCT als Kanal aktiv angewählt werden.",
      "**Schritt 4**: Grundsätzlich empfehlen wir die Unterzeichnung des Datenlizenzvertrags mit der BayTM. Zwingend notwendig ist dies vor allem, wenn ihr neben Open Data weitere Daten liefern möchtet. Mehr dazu in diesem FAQ unter \"Datenlizenzvertrag\".",
    ],
  },
  {
    id: "item-11",
    question: "Warum ist der Einsatz von Webclients wichtig?",
    answer: [
      "Die Daten sollen für Gäste immer korrekt und aktuell sein. Daher ist es wichtig, dass die Informationen direkt aus erster Hand von den Leistungsträgern selbst in das System fließen. Die Leistungsträger wissen am besten über ihren Betrieb Bescheid und haben somit die Möglichkeit die Daten direkt zu pflegen. Besonders wichtig ist dies bei Öffnungszeiten, damit Gäste immer dann vor Ort sind, wenn der einzelne Betrieb tatsächlich geöffnet hat.",
      "Die Einrichtung des Webclients erfolgt über die übergeordnete Tourismusorganisation und kann somit den Leistungsträgern mit einem eigenen Zugang zum Destinations-Management-System zur Verfügung gestellt werden.",
    ],
  },
  {
    id: "item-12",
    question: "Landen meine Daten aus der BayernCloud Tourismus bei Google?",
    answer: [
      "Nein, eure Daten werden nicht direkt an Google oder sonstige Dienste weitergegeben. Die Inhalte unserer Open Data-Plattform werden ausschließlich über unsere API oder Widgets bereitgestellt. Allerdings besteht die Möglichkeit, dass Google Datensätze crawlt, wenn diese auf Webseiten verwendet und ausgespielt werden. Dies geschieht außerhalb unserer Kontrolle, wenn die Daten öffentlich zugänglich gemacht werden, so wie dies auch auf eurer eigenen Webseite passiert.",
    ],
  },
  {
    id: "item-13",
    question: "Wo werden die Daten aus der BCT ausgespielt? Wer nutzt die Daten bereits?",
    answer: [
      "Die Daten können grundsätzlich von jedem genutzt werden, der sie sich per Schnittstelle aus dem System der BCT herausholt. Die Daten werden aber auch deutschlandweit über den Knowledge Graph der DZT, das deutsche Pendant zur BCT, ausgespielt. Hierzu müssen sie eine gewisse Datenqualität (Content Score > 70) aufweisen.",
      "Eine erste Auswahl an Dienstleistern, die die Daten aus der BCT, z.B. über den Knowledge Graph der DZT nutzen (können) bzw. die Daten prüfen, findet ihr [hier](@link:external-datennutzung-usecases).",
    ],
  },
  {
    id: "item-14",
    question: "Können die Daten jetzt schon von unseren Gästen angesehen und genutzt werden?",
    answer: [
      "Die Daten können theoretisch jederzeit von Entwicklern oder Unternehmen mit entsprechenden Anwendungen genutzt werden, sodass auch eure Gäste eure Daten sehen können. Einige Dienstleister, die die Daten bereits prüfen oder nutzen können, haben wir [hier](@link:external-datennutzung-usecases) aufgelistet. Viele weitere prüfen die Nutzung der Daten entweder direkt über die BCT oder über den Anschluss der BCT an den Knowledge Graph der DZT.",
    ],
  },
  {
    id: "item-15",
    question: "Kann jeder die Daten aus der BayernCloud einsehen und nutzen? Braucht man dazu immer einen Nutzeraccount?",
    answer: [
      "Wenn ihr die Daten einsehen wollt, die Open Data sind, reicht ein Nutzeraccount in der BCT. Wenn ihr Datenlieferant z.B. aus einer bayerischen Destination seid, können wir euch auch weitere Daten freischalten, die ihr ggf. neben Open Data an die BCT sendet. Dazu brauchen wir nur eine kurze E-Mail an [bayerncloud@bayern.info](@link:contact-bayerncloud-info) mit eurem Anliegen. Nennt hier am besten das System, das ihr verwendet und den Namen des Datenlieferanten z.B. Landkreis Kelheim.",
      "Alternativ könnt ihr unsere Widgets verwenden, um die Daten zu integrieren bzw. zu präsentieren. Updates und Informationen dazu findet ihr stets [hier](@link:internal-daten-nutzen-widgets).",
      "Denkt bei der Nutzung der Daten an die entsprechende Darstellung der verwendeten [CC-Lizenzen](https://de.creativecommons.net/was-ist-cc/).",
    ],
  },
];

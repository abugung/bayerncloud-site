export const faqDatenmanagement = [
  {
    id: "item-1",
    question: "Für das Datenmanagement benötige ich weitere personelle Ressourcen. Worauf muss ich bei der Stellenbeschreibung achten?",
    answer: [
      "Hier findet ihr eine Muster-Stellenbeschreibung, die einige Kompetenzen auflistet, die für ein erfolgreiches Datenmanagement und den Umgang mit Open Data relevant sind: [Mustervorlage Stellenausschreibung für Datenmanager einer Destination](@link:pdf-datenmanager-stellenausschreibung)",
    ],
  },
  {
    id: "item-2",
    question: "Wie können Mitarbeitende in unserer Destination für das Thema Datenmanagement und Open Data qualifiziert werden?",
    answer: [
      "Hier stellen wir euch einige Wege vor, wie Mitarbeitende fit für das Thema Datenmanagement und Open Data werden können:",
      "- Aufbau eines Netzwerks zum Thema, z.B. mit umliegenden Destinationen oder Teilnahme am Netzwerk \"Digitale Destinationsentwicklung\" der BayTM",
      "- Fachbeiträge zum Thema Open Data lesen, z.B. unter bayerncloud.digital",
      "- Wissenserwerb durch Online-Kurse, Videos auf Youtube, Tagungen, Barcamps, Seminare",
      "- Wissenstransfer durch interne oder externe Gespräche, z.B. Erfahrungsaustausch bei Tourismustagen oder Gastgebertreffen",
      "- Thematisierung häufiger Fehlerquellen im Datenmanagement (z. B. Vorführung einer korrekten Eingabe von Öffnungszeiten im DMS)",
      "- Team für das Datenmanagement etablieren",
      "- Ernennung eines Datenmanagers oder einer Datenmanagerin",
    ],
  },
  {
    id: "item-3",
    question: "Wir möchten unser Wissen zum Thema Datenmanagement und Open Data erweitern. Wo finden wir entsprechende Unterstützung, z.B. in Form von Online-Kursen?",
    answer: [
      "Praktisches Wissen rund um das Thema Datenmanagement und Open Data liefern beispielsweise folgende Informationsquellen:",
      "- [Leitfaden zur BayernCloud Tourismus in Ihrer Destination](@link:pdf-bct-guide)",
      "- [tourismuswissen.bayern](https://tourismuswissen.bayern)",
      "- die Informationsseiten auf [bayerncloud.digital](@link:internal-home)",
      "- [Open Data Germany der DZT](https://open-data-germany.org)",
    ],
  },
  {
    id: "item-4",
    question: "Wer kann Daten in die BayernCloud Tourismus einpflegen?",
    answer: [
      "Die Daten werden mittels Schnittstellen zu diversen Systemen (z.B. Destinations-Management-Systeme) und Datenbanken an die BCT übermittelt. Somit werden Daten nicht direkt in der BCT gepflegt, sondern in den jeweiligen Systemen in eurer Destination. Insgesamt sind aber alle touristisch relevanten Daten interessant, um in die BCT geladen zu werden.",
    ],
  },
  {
    id: "item-5",
    question: "Kann ich Daten auch direkt in die BayernCloud Tourismus eingeben und Datensätze korrigieren?",
    answer: [
      "Die Daten können aktuell nicht direkt in die BCT eingepflegt werden. Es können aber alle Systeme mit touristisch relevanten Daten (z.B. Destinations-Management-Systeme) an die BCT angeschlossen werden. Fehlerhafte oder nicht mehr aktuelle Felder in den Datensätzen müssen im Ursprungssystem korrigiert werden. Sollten Sehenswürdigkeiten oder andere touristische Angebote aus eurer Region z.B. nicht mehr geöffnet haben, löscht den Datensatz direkt in eurem System und prüft ggf. in Rücksprache mit dem Team Digitalisierung ([bayerncloud@bayern.info](@link:contact-bayerncloud-info) oder mit eurer bereits bekannten Ansprechperson), ob die Datensätze nicht mehr in die BCT fließen.",
    ],
  },
  {
    id: "item-6",
    question: "Wie kann ich selbstständig prüfen, ob und welche Daten bereits in der BayernCloud Tourismus von uns ankommen?",
    answer: [
      "[Hier](https://data.bayerncloud.digital/users/sign_in) könnt ihr euch ein Nutzerkonto für die BayernCloud Tourismus anlegen. Wenn ihr Datenlieferant seid, sendet uns eine E-Mail mit dem Wunsch für den Link zu euren Datensätzen. Bitte nennt uns dazu eure Destination und das jeweilige System z.B. meintoubiz. Damit erstellen wir euch eine Suche, die wir euch freischalten und als Link per E-Mail zurücksenden. Zusätzlich können wir für euch ein individuelles Dashboard mit einer Analyse zum Datenbestand und der aktuellen Datenqualität sowie wertvollen Tipps erstellen.",
    ],
  },
  {
    id: "item-7",
    question: "Wir pflegen bereits E-Ladestationen und Parkplätze in unserem DMS und es gibt einen Dienstleister, der die Auslastung mittels Sensorik bereits erfasst. Warum sind diese Daten (noch) nicht in der BayernCloud Tourismus?",
    answer: [
      "Die Daten müssen vom Dienstleister erst an die BCT übergeben werden.",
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
    ],
  },
  {
    id: "item-8",
    question: "Wie kann ich Datensätze in der BayernCloud Tourismus korrigieren, deaktivieren oder archivieren?",
    answer: [
      "Die Korrektur von Datensätzen erfolgt immer im Ursprungssystem. Sollten die Daten zwischen eurem System und der BCT einmal nicht passen, sendet uns gerne eine [E-Mail](@link:contact-bayerncloud-info) oder direkt an eure bereits bekannte Ansprechperson im Team Digitalisierung.",
      "Eine Deaktivierung (Archivierung) von Datensätzen in der BCT sollte auch mit dem Team Digitalisierung zusammen besprochen und umgesetzt werden. Perspektivisch soll diese Möglichkeit aber auch für einzelne festgelegte Benutzergruppen möglich sein. Wir informieren unsere Partner zeitnah über diese Option.",
    ],
  },
  {
    id: "item-9",
    question: "Wie ist die Vorgehensweise, um Dubletten in der BayernCloud Tourismus zu deaktivieren, die nicht aus unserem eigenen DMS an die BayernCloud gesendet werden?",
    answer: [
      "Dubletten werden aktuell vom Team Digitalisierung identifiziert und archiviert. Wenn ihr mehrere Datensätze für ein touristisches Angebot findet oder das Angebot nicht mehr aktuell ist, dann meldet euch gerne unter [bayerncloud@bayern.info](@link:contact-bayerncloud-info). Wir archivieren den Datensatz dann in der BCT. Damit der Datensatz für das touristische Angebot, z.B. ein geschlossenes Museum, dauerhaft nicht mehr im Ursprungssystem gespeichert wird, muss auch die entsprechende Stelle kontaktiert werden. Beispiel: Ein Museum kommt direkt aus eurer Destination über das DMS in die BCT und ebenfalls vom Museumsportal. Hier ist es dann notwendig, beide Stellen über die Schließung und Deaktivierung des Datensatzes zu informieren.",
    ],
  },
  {
    id: "item-10",
    question: "Wie wird mit Dubletten umgegangen? Also mein Datensatz kommt einmal von den nicht staatlichen Museen und einmal von uns. Welcher soll ausgespielt werden?",
    answer: [
      "Seht euch dazu die Antwort unter **Wie ist die Vorgehensweise, um Dubletten in der BayernCloud Tourismus zu deaktivieren, die nicht aus unserem eigenen DMS an die BayernCloud gesendet werden?** an.",
    ],
  },
  {
    id: "item-11",
    question: "Einer unserer Datensätze wird nicht der richtigen Kategorie in der BayernCloud Tourismus zugeordnet. Wie kann ich das ändern?",
    answer: [
      "Versucht in euren System Datensätze möglichst passenden Kategorien zuzuordnen. Dann kann unser Team Digitalisierung dem Datensatz die korrekte Kategorie in der BCT zuordnen. Sollte dies einmal sehr stark abweichen, z.B. wenn ein See unter der Kategorie \"Einkaufen & Dienstleistungen\" eingruppiert wird, dann meldet euch gerne direkt bei eurer bereits bekannten Ansprechperson oder unter [bayerncloud@bayern.info](@link:contact-bayerncloud-info).",
    ],
  },
  {
    id: "item-12",
    question: "Wie wird die Aktualität der Daten in der BayernCloud Tourismus gewährleistet?",
    answer: [
      "Im ersten Schritt müssen die Daten in eurem System aktuell gehalten werden. Diese Daten werden über die Schnittstelle zur BCT regelmäßig einmal nachts abgerufen und somit auch in der BCT aktualisiert. Wenn Daten in eurem DMS also abgeändert wurden, werden diese über die Schnittstelle automatisiert auch in der BCT aktualisiert.",
    ],
  },
  {
    id: "item-13",
    question: "Wie vollständig sind meine Datensätze?",
    answer: [
      "Ob eure Datensätze vollständig genug sind, um eine hohe Datenqualität zu erreichen, könnt ihr anhand unserer Bewertungsmatrix überprüfen.",
      "Darüber hinaus bietet das Team Digitalisierung der BayTM die Erstellung eines Individuellen Dashboards an.",
      "Darüber erhaltet ihr eine individuelle Analyse eures Datenbestands mit wertvollen Tipps, wie und an welchen Stellen die Vollständigkeit der Datensätze noch erhöht werden kann.",
      "Gut gepflegte und qualitativ hochwertige Daten sind wichtig, wenn diese über verschiedene Anwendungen, wie Apps für Gäste, bereitgestellt werden. Einfach [ID beantragen](@link:internal-kontakt-dashboard) und diese in das [Individuelle Dashboard](@link:internal-datenqualitaet-mehrwert) in das Feld eingeben.",
      "Weitere Informationen findet ihr [hier](@link:internal-datenqualitaet-wie-guter-score).",
    ],
  },
  {
    id: "item-14",
    question: "Was ist der Content Score?",
    answer: [
      "Der Content Score ist eine Kennzahl, die Datensätze in der BCT nach der Datenqualität bewertet. Jeder Datensatz durchläuft einen Quality Check und wird dabei anhand der Vollständigkeit bewertet.",
      "Daraus entsteht dann der sogenannte Content Score. In den Datensätze ist der Content Score oben links als Sternchen mit einer Zahl zwischen 0 – 100 einsehbar.",
      "Dort sind außerdem die Kriterien für die Vollständigkeit eines Datensatzes hinterlegt, anhand dessen der Content Score berechnet wird.",
      "Weitere Infos findet ihr unter: [Content Score](@link:internal-datenqualitaet-fuer-bct)",
    ],
  },
  {
    id: "item-15",
    question: "Welche Kriterien haben Einfluss auf die Datenqualität?",
    answer: [
      "- Aktualität: z.B. aktuelle Öffnungszeiten",
      "- Gesamtbestand: Sind alle Datensätze einer Datenkategorie erfasst?",
      "- Konformität: Haben meine Daten das richtige Format?",
      "- Korrektheit: Enthalten meine Daten verlässliche und präzise Angaben?",
      "- Eindeutigkeit der Daten: Gibt es Dubletten?",
      "- Vollständigkeit: Werden innerhalb eines Datensatzes alle Felder gepflegt?",
      "Mehr Details zu den Kriterien findet ihr in unserem [Leitfaden](@link:pdf-bct-guide) auf Seite 20f.",
    ],
  },
  {
    id: "item-16",
    question: "Wie muss ich meine Daten im DMS pflegen, damit sie eine gute Datenqualität haben?",
    answer: [
      "Die Daten sollten jeweils im dafür vorgesehenen Feld in eurem DMS gepflegt werden. Welche einzelnen Angaben ihr je Datensatz benötigt und wie ihr eine möglichst hohe Datenqualität erreicht zeigt euch unsere [Bewertungsmatrix](@link:internal-datenqualitaet-fuer-bct) und der \"Content Score\". Die roten Felder in der Bewertungsmatrix sind die Mindestanforderungen. Besonders wichtig ist die Angabe einer CC-Lizenz und die Nennung des Rechteinhabers. Wenn diese Angaben fehlen, dann wird die Datenqualität mit 0 Punkten bewertet. Darüber hinaus sollten der Titel, die Texte und Bilder das Angebot ansprechend repräsentieren. Wählt also einen aussagekräftigen Titel, im Text Attribute die zu eurem touristischen Angebot passen und ansprechende Bilder des Objekts oder Angebots.",
    ],
  },
  {
    id: "item-17",
    question: "Warum ist der Content Score meines Datensatzes auf \"0\", obwohl der Datensatz mit einer CC-Lizenz lizenziert ist?",
    answer: [
      "In diesem Fall kann es sein, dass der Rechteinhaber (Inhaber/Herausgeber in der BayernCloud) oder weitere Felder nicht befüllt sind. Die Felder, die den Content Score auf 0 herabsinken lassen, findet ihr in der BayernCloud im Datensatz oben links beim jeweiligen Inhaltstypen (z.B. Veranstaltungen, POI usw.). Beachtet hier den Punkt \"Maximal-Score bei fehlenden Attributen: 0\".",
    ],
  },
  {
    id: "item-18",
    question: "Wo kann ich sehen, warum mein Datensatz nur einen bestimmten Content Score erreicht und welche Felder noch ausgefüllt werden müssen, damit ich bei einem Content Score von 100 lande?",
    answer: [
      "Die Information dazu findet ihr in der BCT im jeweiligen Datensatz oben links bei dem Stern. Hier findet ihr die Felder, die für diesen Datentyp, z.B. Veranstaltungen, ausgefüllt sein müssen. Sollten bestimmte Felder fehlen, wird euch hier auch angezeigt, wie hoch der Content Score maximal ist.",
      "Seht euch dazu auch die Antwort zur Frage **Warum ist der Content Score meines Datensatzes auf \"0\", obwohl der Datensatz mit einer CC-Lizenz lizenziert ist?** an.",
    ],
  },
  {
    id: "item-19",
    question: "Wie sollte ein Beschreibungstext aussehen?",
    answer: [
      "Hier sind einige Empfehlungen für die Textgestaltung in Open Data Datensätzen:",
      "- Der Titel des Datensatzes ist eindeutig",
      "- Die wichtigsten Punkte/zentralen Inhalte werden im Text zuerst genannt. Relevante Inhalte sind z.B. besondere Lage, Persönlichkeit, spezielle Einrichtung, Services etc.",
      "- Formulierung wesentlicher Inhalte für die Wunsch-Zielgruppe",
      "- W-Fragen beantworten (Wo? z.B. Ortsangabe, Name des Gasthauses, Was? Beschreibung des Angebots, Wann? z.B. Saison oder Uhrzeit, Wer? z.B. Betreiber, Gastgeberfamilie, Warum? Argumente für den Besuch, Wie? z.B. Details zur Anreise)",
      "- Kurz- und Langbeschreibung ohne besondere Formatierung",
      "- Kurzbeschreibung: ca. 50 Wörter",
      "- Langbeschreibung ca. 200 – 300 Wörter",
      "- Besonderheiten hervorheben",
      "- Zielgruppen-Ansprache nach der Ausrichtung der Destination",
      "- Formulierungen und Stil (Aktiv statt Passiv, Beschreiben statt Belehren, informativ)",
      "- Konkrete Adjektive, statt allgemeingültige Floskeln verwenden",
      "- Begriffe (einheitliche Verwendung, Sprache der Region)",
      "- Dopplungen vermeiden",
      "Typische Fehler sind z.B.:",
      "- Der Titel des POIs ist zu allgemein, nicht eindeutig mit Regions- oder Ortsbezug oder es steht der Betreiber statt des Namens des touristischen Angebots im Titel",
      "- Wortdopplungen, Fehler im Satzbau oder Rechtschreibfehler",
      "- Informationen stehen im Text, die in anderen Feldern hinterlegt sein sollten (v.a. Zahlen), z.B. Öffnungszeiten oder Preise",
    ],
  },
];

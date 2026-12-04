import { footerContent } from "./footer-content";

const baseContent = {
  title: "Kategoriebaum der BCT",
  description:
    "Erfahren Sie mehr über den Kategoriebaum der BayernCloud Tourismus (BCT), der für Ordnung und Vergleichbarkeit sorgt. Entdecken Sie, wie verschiedene Systeme auf einen einheitlichen Kategoriebaum gemappt werden und welche Vorteile dies für die touristischen Daten in Bayern bietet.",
  intro:
    "Der Kategoriebaum der BayernCloud Tourismus sorgt für Ordnung und Vergleichbarkeit. Da die verschiedenen Systeme, die an die BCT angebunden sind, eigene Kategorien nutzen, werden diese auf einen einheitlichen Kategoriebaum gemappt. So entsteht eine gemeinsame Sprache für touristische Daten in Bayern. Das schafft Übersicht: Von kulturellen Highlights bis hin zu alltäglicher Infrastruktur wie Apotheken oder öffentlichen Toiletten wird sichtbar, welche Daten schon vorliegen – und wo noch Lücken sind.",
  subtitle: "Hier findet ihr eine Übersicht der Ober- und Unterkategorien:",
  note: "Die Kategoriebaum-Ansicht mit interaktiven Klassifizierungen ist in Kürze verfügbar.",
};

export const kategoriebaumContent = {
  ...baseContent,
  ...footerContent,
};

// Content lives in src/content/data/veranstaltungswidget.json and is editable via Pages CMS (.pages.yml).
// Only the dataset-selection section (shared text + imported GIFs) is assembled here.
import { getSharedDatasetSelectionData } from "./shared/dataset-selection";
import gespeicherteSuchGif from "@/images/veranstaltungswidget/VW_Gespeicherte_Suche.gif";
import inhaltssammlungGif from "@/images/kartenwidget/widget-map_inhaltssammlung.gif";
import data from "../content/data/veranstaltungswidget.json";

export const veranstaltungswidgetData = {
  ...data,
  configuration: {
    ...data.configuration,
    endpoint: {
      ...data.configuration.endpoint,
      sections: [
        getSharedDatasetSelectionData("Veranstaltungswidget", {
          inhaltssammlungDesc:
            "Ideal für statische Inhalte wie ausgewählte Veranstaltungen. Du bestimmst was angezeigt wird.",
          gespeicherteSucheDesc:
            "Für dynamische Veranstaltungslisten basierend auf definierten Suchkriterien.",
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
  },
};

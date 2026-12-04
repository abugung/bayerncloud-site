// Content lives in src/content/data/kartenwidget.json and is editable via Pages CMS (.pages.yml).
// Only the dataset-selection section (shared text + imported GIFs) is assembled here.
import { getSharedDatasetSelectionData } from "./shared/dataset-selection";
import gestSuchGif from "@/images/kartenwidget/widget-map_inhaltssammlung.gif";
import gespeicherteSucheGif from "@/images/kartenwidget/widget-map_gespeicherte_suche.gif";
import data from "../content/data/kartenwidget.json";

export const kartenwidgetData = {
  ...data,
  configuration: {
    ...data.configuration,
    endpoint: {
      ...data.configuration.endpoint,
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
  },
};

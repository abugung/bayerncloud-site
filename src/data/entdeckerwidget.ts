// Content lives in src/content/data/entdeckerwidget.json and is editable via Pages CMS (.pages.yml).
// Only the dataset-selection section (shared text + imported GIFs) is assembled here.
import { getSharedDatasetSelectionData } from "./shared/dataset-selection";
import gespeicherteSuchGif from "@/images/entdeckerwidget/gespeicherte-suche.gif";
import inhaltssammlungGif from "@/images/kartenwidget/widget-map_inhaltssammlung.gif";
import data from "../content/data/entdeckerwidget.json";

export const entdeckerwidgetData = {
  ...data,
  configuration: {
    ...data.configuration,
    endpoint: {
      ...data.configuration.endpoint,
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
  },
};

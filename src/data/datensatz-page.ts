// Content lives in src/content/data/ and is editable via Pages CMS (.pages.yml).
import data from "../content/data/datensatz-page.json";
import { footerContent } from "./footer-content";

export const datensatzContent = {
  ...data,
  ...footerContent,
};

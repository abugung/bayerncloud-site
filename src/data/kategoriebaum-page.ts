// Content lives in src/content/data/ and is editable via Pages CMS (.pages.yml).
import data from "../content/data/kategoriebaum-page.json";
import { footerContent } from "./footer-content";

export const kategoriebaumContent = {
  ...data,
  ...footerContent,
};

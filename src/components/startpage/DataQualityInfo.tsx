import { DQAccordion } from "./DQAccordion";

export function DataQualityInfo() {
  return (
    <div className="col-span-1 flex size-full flex-col items-start justify-start gap-2 text-sm font-extralight leading-normal 2xl:text-base">
      <style>{`
        .dq-first-paragraph::first-letter {
          background: linear-gradient(180deg, #008ecf 50%, #fbbf24 50%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;

        }
      `}</style>
      <div>
        <p
          className="dq-first-paragraph mt-0 first-letter:float-left first-letter:mr-2 first-letter:mt-1.5 first-letter:text-4xl first-letter:font-bold"
        >
          Zur Bewertung der Datenqualität in der BCT betrachten wir, wie vollständig die Datensätze sind, gemessen anhand einer
          Bewertungsmatrix. Je mehr Informationen vorhanden sind, desto besser gilt der Datensatz. Es ist jedoch nicht immer möglich, alle
          Anforderungen der Bewertungsmatrix zu erfüllen. Daher sollte das Ziel für jeden Datensatz sein, dass alle bekannten Informationen
          zusammen mit einem Beschreibungstext gepflegt sind und als Open Data zur Verfügung stehen. Außerdem sollte jeder Datensatz
          mindestens ein Open Data-Bild enthalten.
        </p>
        <p className="mt-4">
          <span className="font-medium">Beispiel:</span> Ein Spielplatz wird anhand der Kriterien für einen POI nach seiner Vollständigkeit
          bewertet. Ein Spielplatz hat in der Regel aber keine Öffnungszeiten. Deswegen kann der Datensatz gar keine 100 Punkte erreichen.
          Das ist jedoch nicht problematisch, da Datensätze bereits mit einem Score von 70 als gut bewertet werden und die Anforderungen für
          die Weiterleitung an den Knowledge Graph der DZT erfüllen.
        </p>
        <p className="mt-6">Stellt euch bei der Verbesserung der Datenqualität die folgenden Fragen:</p>
      </div>
      <DQAccordion />
    </div>
  );
}

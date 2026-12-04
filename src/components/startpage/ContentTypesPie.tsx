import { LoaderReact } from "@/components/shared/feedback/LoaderReact";
import { PieReChartComponent } from "@/components/shared/data-display/PieReChartComponent";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorBoundary } from "@/components/shared/feedback/ErrorBoundary";
import React from "react";
import { ExternalLink } from "lucide-react";

function ContentTypesPieContent() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [data, setData] = React.useState({}) as any;

  React.useEffect(() => {
    setIsLoading(true);
    fetch("/api/contentTypesPie.json")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="mb-0! text-lg">Datensätze mit/ohne Open Data-Bild</CardTitle>
        <CardDescription>Gewisser Mehrwert durch vorhandenes Open Data-Bild</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 flex flex-col items-center justify-center">
            {isLoading ?
              <div role="status" className="flex w-full items-center justify-center">
                <LoaderReact />
              </div>
            : <PieReChartComponent
                allData={data.total}
                otherData={data.opendata}
                desc1={"ohne Open Data-Bild"}
                desc2={"mit Open Data-Bild"}
              />
            }
          </div>

          <div className="lg:col-span-3 flex flex-col justify-center space-y-4">
            <p className="text-sm font-extralight leading-relaxed">
              Qualitativ gute touristische Datensätze brauchen frei zugängliche Bilder, mit einer Open Data-Lizenz. Das Diagramm zeigt, dass
              bisher nur wenige Datensätze in der BCT frei lizenzierte Bilder haben. Genauer gesagt sind es lediglich{" "}
              <span className="font-semibold">{data.total ? ((data.opendata * 100) / data.total).toFixed(1) : 0}%</span> der Datensätze.
            </p>
            <p className="text-sm font-extralight leading-relaxed text-muted-foreground">
              Der größte Teil der Daten enthält somit überhaupt kein Bild oder Bilder, die nicht für alle frei zugänglich sind. Hier gibt es
              viel Raum für Verbesserung, indem mehr frei lizenzierte Bilder hinzugefügt werden.
            </p>
            <p className="text-sm font-extralight leading-relaxed">
              Was bei einer Veröffentlichung von Bildern mit offenen Lizenzen zu beachten gilt, zeigen wir in unserem Artikel{" "}
              <a
                href="https://tourismus.bayern/artikel/open-data-und-bildrechte-im-tourismus"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-0.5 inline-flex flex-row items-center gap-1 hover:underline"
              >
                Open Data und Bildrechte im Tourismus
                <ExternalLink className="inline size-4" />
              </a>
              . Anhand einer Checkliste ist ersichtlich, ob bereits vorhandene Bilder nachlizenziert werden können oder was beim nächsten
              Fotoshooting berücksichtigt werden sollte, um die dabei entstandenen Bilder unter eine CC-Lizenz stellen zu können.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ContentTypesPie() {
  return (
    <ErrorBoundary>
      <ContentTypesPieContent />
    </ErrorBoundary>
  );
}

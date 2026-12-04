import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorBoundary } from "@/components/shared/feedback/ErrorBoundary";
import React from "react";

function DataBoxesContent() {
  const [data, setData] = React.useState({}) as any;

  React.useEffect(() => {
    fetch("/api/databoxes.json")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="grid w-full grid-cols-1 gap-2 md:gap-4 md:grid-cols-2">
      <Card className="hover:shadow-sm transition-shadow">
        <CardHeader className="p-4">
          <CardTitle className="mb-0! text-lg">Datensätze gesamt</CardTitle>
          <CardDescription className="text-sm">alle Inhaltstypen (außer Organisationen) inkl. Bilder</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="flex w-full flex-row items-center justify-end">
            {data.total > 0 ?
              <p className="text-right text-base font-semibold text-bayern-himmelblau md:text-lg lg:text-xl">
                {data.total.toLocaleString("de-DE")}
              </p>
            : <div role="status" className="max-w-sm animate-pulse">
                <div className="h-4 w-20 rounded-full bg-gray-200 dark:bg-gray-800"></div>
              </div>
            }
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-sm transition-shadow">
        <CardHeader className="p-4">
          <CardTitle className="mb-0! text-lg">Open Data</CardTitle>
          <CardDescription className="text-sm">alle Inhaltstypen (außer Organisationen) inkl. Bilder</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="flex flex-row items-center justify-end gap-0 text-bayern-himmelblau md:gap-2">
            {data.open > 0 && data.total > 0 ?
              <span className="text-xs text-muted-foreground md:text-sm">{`${((data.open * 100) / data.total).toFixed(1)}%`}</span>
            : <div role="status" className="max-w-sm animate-pulse">
                <div className="h-4 w-12 rounded-full bg-gray-200 dark:bg-gray-800"></div>
              </div>
            }
            {data.open > 0 ?
              <span className="ml-4 text-right text-base font-semibold md:text-lg lg:text-xl">{data.open.toLocaleString("de-DE")}</span>
            : <div role="status" className="max-w-sm animate-pulse">
                <div className="h-4 w-20 rounded-full bg-gray-200 dark:bg-gray-800"></div>
              </div>
            }
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function DataBoxes() {
  return (
    <ErrorBoundary>
      <DataBoxesContent />
    </ErrorBoundary>
  );
}

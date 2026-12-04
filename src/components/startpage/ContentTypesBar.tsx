import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorBoundary } from "@/components/shared/feedback/ErrorBoundary";
import React from "react";
import { ctMappings } from "@/pages/api/contentTypes.json";

interface ContentTypeItem {
  "skos:prefLabel": string;
  "dc:thingCountWithoutSubtree": number;
  "dc:thingCountWithSubtree": number;
  "touristOpenData"?: number;
}

function ContentTypesBarContent() {
  const [data, setData] = React.useState<ContentTypeItem[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(true);
    fetch("/api/contentTypes.json")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="mx-auto my-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {[0, 1, 2, 3, 4, 5].map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="h-16 rounded-lg bg-gray-200 dark:bg-gray-800"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto grid grid-cols-2 gap-2 md:gap-4 text-gray-900 dark:text-white sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-6">
      {data.map((item, index) => (
        <Card key={index} className="flex flex-col items-center justify-center rounded-md p-2 hover:p-0 hover:shadow-sm">
          <CardHeader className="py-1">
            <CardTitle className="mb-0! text-lg">{item["dc:thingCountWithoutSubtree"].toLocaleString("de-DE")}</CardTitle>
          </CardHeader>
          <CardContent className="py-1">
            <p className="text-center text-sm text-muted-foreground 2xl:text-base">{ctMappings[item["skos:prefLabel"]]}</p>
          </CardContent>
        </Card>
      ))}

      {/* "More" placeholder card */}
      <Card className="flex flex-col items-center justify-center rounded-md p-2 hover:p-0 hover:shadow-sm">
        <CardHeader className="py-1">
          <CardTitle className="mb-0! text-lg">...</CardTitle>
        </CardHeader>
        <CardContent className="py-1">
          <p className="text-center text-sm text-muted-foreground 2xl:text-base"></p>
        </CardContent>
      </Card>
    </div>
  );
}

export function ContentTypesBar() {
  return (
    <ErrorBoundary>
      <ContentTypesBarContent />
    </ErrorBoundary>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorBoundary } from "@/components/shared/feedback/ErrorBoundary";
import { contentClassifications } from "@/lib/utils";
import React from "react";
import { DataQualityInfo } from "./DataQualityInfo";

interface QualityLevel {
  label: string;
  description: string;
  range: string;
  min: number;
  max: number;
  bgColor: string;
}

const QUALITY_LEVELS: QualityLevel[] = [
  {
    label: "Sehr gute Datenqualität",
    description: "ContentScore 90 und höher",
    range: "90-100",
    min: 90,
    max: 100,
    bgColor: "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900",
  },
  {
    label: "Ausreichende Datenqualität",
    description: "ContentScore zwischen 70 und 89",
    range: "70-89",
    min: 70,
    max: 89,
    bgColor: "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-900",
  },
  {
    label: "Geringe Datenqualität",
    description: "ContentScore kleiner als 70",
    range: "<70",
    min: 0,
    max: 69,
    bgColor: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900",
  },
];

function QualityLevelCard({ level, classification, total }: { level: QualityLevel; classification: string; total: number }) {
  const [count, setCount] = React.useState<number | null>(null);

  React.useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await fetch(`/api/content-score.json`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({ classification, min: level.min, max: level.max }),
        });
        const result = await response.json();
        setCount(result.data || 0);
      } catch (error) {
        console.error("Error fetching count:", error);
        setCount(0);
      }
    };

    fetchCount();
  }, [classification, level.min, level.max]);

  const percentage = count !== null && total > 0 ? ((count * 100) / total).toFixed(1) : "0";

  return (
    <Card className={`flex flex-col justify-between ${level.bgColor} transition-shadow hover:shadow-md`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">{level.label}</CardTitle>
        <CardDescription className="text-xs">{level.description}</CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        {count === null ?
          <div className="text-sm text-muted-foreground">Laden...</div>
        : <div className="flex flex-col items-center gap-1">
            <p className="text-4xl font-semibold text-foreground">{count.toLocaleString("de-DE")}</p>
            <p className="text-sm font-medium text-muted-foreground">{percentage}% der Datensätze</p>
          </div>
        }
      </CardContent>
    </Card>
  );
}

function ContentScoresAllContent() {
  const idString = Object.values(contentClassifications).join(",");
  const [total, setTotal] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchTotal = async () => {
      try {
        const response = await fetch(`/api/content-score.json`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({ classification: idString, min: 0, max: 100 }),
        });
        const result = await response.json();
        setTotal(result.data);
      } catch (error) {
        console.error("Error fetching total content score:", error);
        setTotal(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTotal();
  }, [idString]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Datenqualität</CardTitle>
        <CardDescription>Ermittelt anhand von Inhaltstypen mit vorhandenem ContentScore</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          {isLoading ?
            <div className="flex h-32 items-center justify-center">
              <p className="text-sm text-muted-foreground">Lädt Daten...</p>
            </div>
          : total === 0 ?
            <div className="flex h-32 items-center justify-center">
              <p className="text-sm text-muted-foreground">Keine Daten verfügbar</p>
            </div>
          : <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {QUALITY_LEVELS.map((level) => (
                <QualityLevelCard key={level.range} level={level} classification={idString} total={total} />
              ))}
            </div>
          }
        </div>

        <div className="py-2">
          <DataQualityInfo />
        </div>
      </CardContent>
    </Card>
  );
}

export function ContentScoresAll() {
  return (
    <ErrorBoundary>
      <ContentScoresAllContent />
    </ErrorBoundary>
  );
}

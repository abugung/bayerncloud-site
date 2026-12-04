import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const TIMELINE_ITEMS = [
  {
    date: "September 2022",
    title: "Start der BCT",
    description: "Projektstart mit ersten Datenbeständen",
    status: "completed",
  },
  {
    date: "Früh 2023",
    title: "Erste Schnittstellenintegrationen",
    description: "Solider Grundstein für kontinuierliche Erweiterung gelegt",
    status: "completed",
  },
  {
    date: "April - Mai 2023",
    title: "Beschleunigter Datenzuwachs",
    description: "Bemerkenswerter Anstieg durch Förderprogramm und mehrere neue Schnittstellenintegrationen",
    status: "completed",
  },
  {
    date: "Laufend",
    title: "Qualitätsverbesserungen",
    description: "Maßnahmen zur Datenqualität, Deduplizierung und kontinuierliche Überwachung",
    status: "completed",
  },
];

export function DevelopmentTimeline() {
  return (
    <div className="w-full">
      <div className="relative space-y-8">
        {/* Vertical line */}
        <div className="absolute left-[14px] top-0 bottom-0 w-1 bg-linear-to-b from-bayern-himmelblau to-bayern-himmelblau/20" />

        {/* Timeline items */}
        <div className="space-y-8">
          {TIMELINE_ITEMS.map((item, index) => (
            <div key={index} className="relative pl-16">
              {/* Circle marker */}
              <div className="absolute left-0 top-0 flex items-center justify-center">
                <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background border-2 border-bayern-himmelblau">
                  <CheckCircle2 className="h-4 w-4 text-bayern-himmelblau" />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-bayern-himmelblau uppercase tracking-wide">{item.date}</p>
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";

interface ConfigItem {
  title: string;
  description: string;
}

interface Tab {
  name: string;
  configItems?: ConfigItem[];
  [key: string]: any;
}

interface WidgetConfigTabsWithImagesProps {
  tabs: Tab[];
  images: any[];
}

export function WidgetConfigTabsWithImages({ tabs, images }: WidgetConfigTabsWithImagesProps) {
  return (
    <Tabs defaultValue="tab-0">
      <TabsList>
        {tabs.map((tab, idx) => (
          <TabsTrigger key={idx} value={`tab-${idx}`}>
            {tab.name}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((tab, idx) => (
        <TabsContent key={idx} value={`tab-${idx}`} className="space-y-6 mt-6">
          {images[idx] && (
            <div className="rounded-lg border border-border overflow-hidden">
              <img src={images[idx].src} alt={`${tab.name} Konfiguration`} className="w-full h-auto" />
            </div>
          )}

          {tab.configItems && tab.configItems.length > 0 && (
            <div className="space-y-4 mt-8">
              {tab.configItems.map((item: ConfigItem, itemIdx: number) => (
                <Card key={itemIdx} className="p-4 border border-border bg-background">
                  <h4 className="font-semibold text-base mb-2">{item.title}</h4>
                  <p className="text-base text-muted-foreground leading-relaxed">{item.description}</p>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface WidgetTab {
  name: string;
  description?: string;
  options?: Array<{
    key: string;
    description: string;
  }>;
}

interface WidgetConfigTabsProps {
  tabs: WidgetTab[];
}

export function WidgetConfigTabs({ tabs }: WidgetConfigTabsProps) {
  return (
    <Tabs defaultValue="tab-0" className="w-full">
      <TabsList>
        {tabs.map((tab, idx) => (
          <TabsTrigger key={idx} value={`tab-${idx}`}>
            {tab.name}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((tab, idx) => (
        <TabsContent key={idx} value={`tab-${idx}`} className="mt-6">
          {tab.name === "Allgemein" ?
            <div className="space-y-4">
              {tab.options?.map((option) => (
                <Card key={option.key}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{option.key}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          : <Card>
              <CardHeader>
                <CardTitle>{tab.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{tab.description}</p>
              </CardContent>
            </Card>
          }
        </TabsContent>
      ))}
    </Tabs>
  );
}

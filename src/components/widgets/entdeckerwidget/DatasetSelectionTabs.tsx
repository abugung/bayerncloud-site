import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Search, BookOpen, Image } from "lucide-react";
import { DatasetSelectionAccordion } from "./DatasetSelectionAccordion";

interface DatasetSelectionTabsProps {
  options: Array<{
    label: string;
    description: string;
    details?: string;
    steps?: string[];
    link?: string;
    example?: {
      image: any;
      alt: string;
      title?: string;
    };
    linkExample?: {
      image: any;
      alt: string;
    };
  }>;
}

export function DatasetSelectionTabs({ options }: DatasetSelectionTabsProps) {
  const renderTabContent = (option: any) => (
    <Card>
      <CardHeader>
        <CardTitle>{option.label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-base text-muted-foreground">{option.description}</p>
        <div className="rounded-lg bg-muted p-4">
          <p className="text-base font-semibold text-muted-foreground">{option.details}</p>
        </div>
        <ol className="list-decimal list-outside ml-6 space-y-2 text-base text-muted-foreground">
          {option.steps?.map((step: string, index: number) => (
            <li key={index} className="whitespace-pre-line pl-1">
              {step}
            </li>
          ))}
        </ol>
        {option.link && (
          <div className="pt-2">
            {option.linkExample ?
              <DatasetSelectionAccordion
                icon={<BookOpen size={18} />}
                title={`Anleitung: ${option.label === "Inhaltssammlung" ? "Inhaltssammlung erstellen" : "Filtern & Speichern von Inhalten"}`}
              >
                <div className="space-y-4">
                  <div className="rounded-lg overflow-hidden border border-border">
                    <img
                      src={option.linkExample.image.src || option.linkExample.image}
                      alt={option.linkExample.alt}
                      className="w-full h-auto"
                    />
                  </div>
                  <a href={option.link} className="block text-left text-base text-bayern-himmelblau hover:underline">
                    Vollständige Anleitung lesen
                  </a>
                </div>
              </DatasetSelectionAccordion>
            : <a href={option.link} className="flex items-center gap-2 text-left text-base text-bayern-himmelblau hover:underline">
                <BookOpen size={16} />
                <span>
                  Anleitung: {option.label === "Inhaltssammlung" ? "Inhaltssammlung erstellen" : "Filtern & Speichern von Inhalten"}
                </span>
              </a>
            }
          </div>
        )}
        {option.example && (
          <div className="mt-4">
            <DatasetSelectionAccordion icon={<Image size={18} />} title={option.example.title}>
              <div className="rounded-lg overflow-hidden border border-border">
                <img src={option.example.image.src || option.example.image} alt={option.example.alt} className="w-full h-auto" />
              </div>
            </DatasetSelectionAccordion>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Tabs defaultValue="inhaltssammlung">
      <TabsList className="grid grid-cols-2 gap-2 p-4 h-auto bg-gray-100 dark:bg-gray-800 rounded-lg mb-6">
        <TabsTrigger value="inhaltssammlung" className="flex items-center justify-center gap-2 text-base font-semibold py-4 px-4 h-full">
          <Package size={22} />
          {options[0]?.label}
        </TabsTrigger>
        <TabsTrigger value="gespeicherte-suche" className="flex items-center justify-center gap-2 text-base font-semibold py-4 px-4 h-full">
          <Search size={22} />
          {options[1]?.label}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="inhaltssammlung" className="mt-6">
        {renderTabContent(options[0])}
      </TabsContent>

      <TabsContent value="gespeicherte-suche" className="mt-6">
        {renderTabContent(options[1])}
      </TabsContent>
    </Tabs>
  );
}

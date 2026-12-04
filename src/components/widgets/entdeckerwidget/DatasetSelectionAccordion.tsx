import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface DatasetSelectionAccordionProps {
  children: React.ReactNode;
  title?: string;
  icon?: React.ReactNode;
}

export function DatasetSelectionAccordion({
  children,
  title = "Beispiel: Gespeicherte Suche erstellen",
  icon,
}: DatasetSelectionAccordionProps) {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="suche-example" className="text-left">
        <AccordionTrigger className="flex items-center gap-2 justify-start text-base">
          {icon && <span className="shrink-0">{icon}</span>}
          <span>{title}</span>
        </AccordionTrigger>
        <AccordionContent className="text-left pl-0">
          <div className="mt-4 text-left">{children}</div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

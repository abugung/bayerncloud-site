import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface PrivacyNoticeProps {
  content: string;
  textProposal: string;
  privacyLink: string;
}

export function PrivacyNoticeAccordion({ content, textProposal, privacyLink }: PrivacyNoticeProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="privacy">
        <AccordionTrigger className="text-lg font-semibold">Datenschutzfolgen beachten</AccordionTrigger>
        <AccordionContent className="space-y-4">
          <p className="text-base text-muted-foreground">{content}</p>

          <div className="rounded-lg bg-muted/60 p-4">
            <p className="text-base font-semibold mb-3">Textvorschlag für Datenschutzerklärung:</p>
            <p className="text-base text-muted-foreground leading-relaxed">{textProposal}</p>
            <p className="text-sm text-muted-foreground mt-4">
              <a href={privacyLink} target="_blank" rel="noopener noreferrer" className="text-bayern-himmelblau hover:underline">
                Datenschutzrichtlinie der BayernCloud Tourismus
              </a>
            </p>
          </div>

          <div className="rounded-lg bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 p-4">
            <p className="text-base text-yellow-900 dark:text-yellow-100">
              <strong>Hinweis:</strong> Der Textvorschlag wird ohne Gewähr zur Verfügung gestellt. Es liegt in deiner Verantwortung, den
              Text rechtlich zu prüfen und an deine spezifischen Umstände anzupassen.
            </p>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

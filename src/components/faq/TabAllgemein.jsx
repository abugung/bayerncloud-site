import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqAllgemein } from "@/data/faq/allgemein";
import { parseMarkdown } from "./parseMarkdown";

export const TabAllgemein = () => {
  return (
    <Accordion type="single" collapsible>
      {faqAllgemein.map((item, index) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger className="grid! grid-cols-[auto_1fr_auto]! gap-3! items-start!">
            <span className="shrink-0">{index + 1}.</span>
            <span className="text-left">{item.question}</span>
          </AccordionTrigger>
          <AccordionContent className="font-extralight lg:text-base">{parseMarkdown(item.answer)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const DQAccordion = () => {
  return (
    <Accordion type='single' collapsible>
      <AccordionItem value='item-1'>
        <AccordionTrigger className='text-bayern-himmelblau'>1. Werden alle wichtigen Informationen im Datensatz erfasst?</AccordionTrigger>
        <AccordionContent>
          <>
            <p className=''>
              <span className='font-medium'>Beispiel:</span> Für einen Datensatz liegen nur Beschreibungstext und Geo-Information vor.
              Bilder und aktuelle Öffnungszeiten sind nicht vorhanden. Die Gäste müssen deshalb auf weiteren Seiten zeitaufwändig
              recherchieren.
            </p>
            <p className='mt-1'>
              <span className='font-medium'>Lösung:</span> Reichert die Datensätze mit weiteren Informationen an, wie z.B. mit Titel,
              Beschreibung, Geo-Information, Kontaktdaten, Bild, etc. In der nachfolgenden Bewertungsmatrix findet ihr die relevanten
              Datenkategorien mit den jeweiligen Bewertungskriterien.{' '}
            </p>
          </>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='item-2'>
        <AccordionTrigger className='text-bayern-himmelblau'>2. Liegen die Daten im benötigten Format vor?</AccordionTrigger>
        <AccordionContent>
          <>
            <p className='mt-2 text-foreground'>
              <span className='font-medium'>Beispiel:</span> Gebt die Daten bitte nur in die dafür vorgesehen Felder in eurem
              Destinations-Management-System ein. Nur so sind die Daten standardisiert und maschinenlesbar und fließen in die Bewertung
              durch den ContentScore ein.
            </p>
            <p className='mt-2 text-foreground'>
              <span className='font-medium'>Lösung:</span> Die Angaben der Öffnungszeiten sollten im dafür definierten Feld "Öffnungszeiten"
              gepflegt werden und nicht im Beschreibungstext integriert sein.
            </p>
          </>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='item-3'>
        <AccordionTrigger className='text-bayern-himmelblau'>
          <span>3. CC BY oder CC BY SA-Lizenz: Habt ihr vergessen den Rechteinhaber/Urheber zu benennen?</span>
        </AccordionTrigger>
        <AccordionContent>
          <p className=''>
            Dann ergänzt diesen unbedingt. Denn bei diesen beiden Lizenzen ist die Namensnennung Pflicht und wenn ihr diese Angabe vergessen
            habt, ist der ContentScore automatisch 0.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='item-4'>
        <AccordionTrigger className='text-bayern-himmelblau'>
          4. Definiert einen kontinuierlichen Prozess zur Sicherung der Datenqualität.
        </AccordionTrigger>
        <AccordionContent>
          <p className=''>
            Ernennt eine Kontaktperson aus dem Team, die verantwortlich für die Datenpflege ist. Die Anforderungen aus der Matrix können
            auch nicht immer zu 100 % erfüllt werden. Dennoch: je vollständiger, fehlerfreier und aktueller die Daten gesammelt und gepflegt
            werden, desto besser ist die Datenqualität.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='item-5' className='mb-0! '>
        <AccordionTrigger className='text-bayern-himmelblau'>
          5. Gibt es Attribute, die das Angebot beschreiben und angereichert werden können?
        </AccordionTrigger>
        <AccordionContent>
          <p className=''>
            Eine wertvolle Ergänzung eines Datensatzes ist die Vergabe von Attributen. Je mehr Attribute, wie "barrierefrei", "Hunde
            erlaubt" oder "kinderwagengeeignet" zugeordnet werden, desto besser und informativer ist ein Datensatz.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { getLink } from '@/lib/links-utils';

type FaqItem = {
  value: string;
  question: string;
  paragraphs: (string | React.ReactNode)[];
};

const faqItems: FaqItem[] = [
  {
    value: 'faq-1',
    question: '1. Wie kommen meine Daten in die App?',
    paragraphs: [
      'Die zentrale Datenquelle der entdecke.bayern App ist die BayernCloud Tourismus. Damit Ihre Daten in der App angezeigt werden können, muss zunächst eine funktionierende Datenschnittstelle zwischen Ihrem System und der BayernCloud bestehen. Ohne diese technische Anbindung ist eine Ausspielung nicht möglich.',
      <>Darüber hinaus spielt die Qualität der Daten eine entscheidende Rolle. Ein Datensatz muss einen <a href={getLink('internal-daten-in-bct-datenqualitaetskriterien')} className="text-bayern-himmelblau underline hover:opacity-80">Content Score</a> von mindestens 70 Punkten erreichen, um grundsätzlich in der App berücksichtigt zu werden. Für eine Ausspielung auf der Startseite ist zusätzlich mindestens ein Bild erforderlich. Auch die Aktualität der Daten ist wichtig. Wenn es mehrere inhaltlich gleiche Einträge gibt, wird in der Regel der aktuellere Datensatz bevorzugt.</>,
    ],
  },
  {
    value: 'faq-2',
    question: '2. Nach welchen Kriterien werden Daten in der App ausgewählt?',
    paragraphs: [
      'Das wichtigste Kriterium für die Ausspielung von Daten in der App ist eine gute Datenqualität mit einem Content Score von mindestens 70 Punkten. Nur Datensätze, die diese Mindestanforderung erfüllen, werden angezeigt.',
      'Ob ein Inhalt zusätzlich auf der Startseite hervorgehoben wird, hängt davon ab, ob ein Bild vorhanden ist und ob der Eintrag touristisch relevant ist. Besonders relevante Inhalte mit Bild werden thematisch sortiert auf der Startseite sowie unter den gewählten Präferenzen der Nutzer angezeigt.',
      'In der Standardansicht der Karte werden ausschließlich touristisch besonders relevante Sehenswürdigkeiten dargestellt. Dazu zählen Inhalte aus den Kategorien Natur und Outdoor, Kultur, Geschichte, Wellness, Sport und Freizeit, Urlaub mit Kindern sowie Essen und Trinken. Unterkünfte, Geschäfte, Dienstleistungen, Infrastruktur oder Parkplätze werden in der regulären Kartenansicht nicht angezeigt. Diese Inhalte sollen künftig über einen separaten Filter optional einblendbar sein.',
    ],
  },
  {
    value: 'faq-3',
    question: '3. Wie wird mit Dubletten umgegangen?',
    paragraphs: [
      'Dubletten werden in einem zweistufigen Verfahren in der Bayern Cloud behandelt. Zunächst werden potenzielle Mehrfacheinträge erkannt. Dafür werden Titel, Adresse und Geokoordinaten mit einer gewissen Toleranz miteinander verglichen. Wenn zwei oder mehr Datensätze als Dubletten identifiziert werden, erfolgt im nächsten Schritt eine Bewertung anhand der Datenqualität und der Aktualität. Mit Aktualität ist dabei das Datum der letzten inhaltlichen Aktualisierung in der BayernCloud Tourismus beziehungsweise im angebundenen Quellsystem (z. B. einem Destinationsmanagement-System) gemeint.',
      'Grundsätzlich wird der Datensatz mit dem höheren Content Score bevorzugt. Wenn mehrere Dubletten den gleichen Score aufweisen, wird der aktuellere Datensatz übernommen. In Einzelfällen können Datensätze mit niedriger Qualität zu einem neuen, gemeinsamen Datensatz zusammengeführt werden. Da es eine größere Anzahl an Dubletten gibt, erfolgt die Bereinigung schrittweise nach einer festgelegten Priorisierung.',
    ],
  },
  {
    value: 'faq-4',
    question: '4. Wie werden die Destinationsprofile angelegt?',
    paragraphs: [
      'Die Destinationsprofile für Urlaubsorte und Urlaubsregionen wurden zunächst redaktionell in der BayernCloud Tourismus angelegt, um rechtzeitig Inhalte für den Start der App bereitzustellen.',
      <>Wenn Sie Inhalte Ihrer Destination aktualisieren oder verändern möchten, wenden Sie sich bitte an <a href={getLink('contact-bayerncloud-info')} className="text-bayern-himmelblau underline hover:opacity-80">bayerncloud@bayern.info</a>. Unser Ziel ist es, alle Destinationen in Bayern möglichst vorteilhaft und korrekt in der App darzustellen. Deshalb freuen wir uns über Ihre Hinweise und Ihre aktive Mitwirkung.</>,
    ],
  },
  {
    value: 'faq-5',
    question: '5. Wie kommen Meldungen in die App?',
    paragraphs: [
      'Meldungen wie Reisehinweise, Ausflugstipps, Sperrungen oder Informationen zur Auslastung von Parkplätzen und Sehenswürdigkeiten werden tagesaktuell über ein Partner-Meldenetzwerk eingepflegt. Dieses Netzwerk besteht aus den offiziellen Destinationsmanagement-Organisationen der bayerischen Urlaubsregionen und Ferienorte.',
      'Für das Jahr 2026 ist die Einführung eines zusätzlichen Melde-Tools geplant. Ziel ist es, die Abdeckung weiter auszubauen und die Aktualität der Meldungen zu erhöhen, damit die Nutzerinnen und Nutzer der App noch umfassender informiert werden können.',
    ],
  },
  {
    value: 'faq-6',
    question: '6. Kann ich beeinflussen, welche Veranstaltungen und Attraktionen meiner Destination angezeigt werden?',
    paragraphs: [
      'Die Zuordnung von Veranstaltungen und Attraktionen zu einer Destination erfolgt automatisch anhand der hinterlegten geografischen Gebietsabgrenzung, der sogenannten Geo-Shape. Innerhalb dieses Gebiets werden die Inhalte nach dem Zufallsprinzip ausgespielt.',
      'Sollten Sie feststellen, dass eine Veranstaltung oder Attraktion geografisch nicht korrekt zugeordnet ist, kontaktieren Sie uns bitte. Wir prüfen den Sachverhalt und gleichen die Daten gegebenenfalls im System ab.',
    ],
  },
  {
    value: 'faq-7',
    question: '7. Kann ich die Reihenfolge der angezeigten Inhalte beeinflussen?',
    paragraphs: [
      'Die Reihenfolge der Inhalte kann nicht individuell beeinflusst werden. Um eine faire Sichtbarkeit aller Datensätze zu gewährleisten, werden die Inhalte nach dem Zufallsprinzip angezeigt. Bei jedem Aufruf einer Seite wird die Reihenfolge neu generiert, sodass die Einträge regelmäßig durchmischt werden und keine dauerhafte Bevorzugung einzelner Inhalte erfolgt.',
    ],
  },
];

export default function EntdeckeBayernFaq() {
  return (
    <Accordion type="single" collapsible className="mb-6">
      {faqItems.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 text-muted-foreground pr-4">
              {item.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

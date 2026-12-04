import { ShadCard } from '@/components/shared/data-display/ShadCard';

export const prerender = true;

export const TodoList = () => {
  return (
    <ShadCard title="" subtitle="" className="h-full">
      <div className="col-span-2 flex h-full flex-col justify-center gap-3 text-sm font-extralight leading-normal">
        <div>
          <div>
            <h4 className="text-lg font-semibold 2xl:text-xl">
              Alle Datensätze sollten sich im besten Fall im grünen Bereich befinden. In eurer Destination sind
              Datensätze im roten Bereich?
            </h4>
            <p className="mt-4 text-base font-semibold 2xl:text-lg">
              Dann solltet ihr unbedingt die Datensätze mit weiteren Informationen anreichern!
            </p>
          </div>
          <p className="mt-4">
            In eurer Destination sind auch Datensätze im orangenen Bereich? Dann besteht ebenfalls noch Handlungsbedarf,
            denn nur hochwertige Daten haben einen Nutzen für Gäste.
          </p>
          <p className="mt-1">
            Dann solltet ihr zukünftig bereits bei der Auftragserteilung von Bildern eine CC-Lizenzierung bei
            Fotograf*innen anfordern, bereits bestehende Bilder nachlizenzieren oder selbst Bilder anfertigen.
          </p>
          <p className="mt-1">Stellt euch bei der Verbesserung der Datenqualität die folgenden Fragen:</p>
        </div>
        <div>
          <h4 className="mt-6 font-semibold">1. Werden alle wichtigen Informationen im Datensatz erfasst?</h4>
          <p className="mt-2">
            <span className="font-medium">Beispiel:</span> Für einen Datensatz liegen nur Beschreibungstext und
            Geo-Information vor. Bilder und aktuelle Öffnungszeiten sind nicht vorhanden. Die Gäste müssen deshalb auf
            weiteren Seiten zeitaufwändig recherchieren.
          </p>
          <p className="mt-2">
            <span className="font-medium">Lösung:</span> Reichert die Datensätze mit weiteren Informationen an, wie z.B.
            mit Titel, Beschreibung, Geo-Information, Kontaktdaten, Bild, etc. In der nachfolgenden Bewertungsmatrix
            findet ihr die relevanten Datenkategorien mit den jeweiligen Bewertungskriterien.{' '}
          </p>
        </div>
        <div>
          <h4 className="mt-6 font-semibold">2. Liegen die Daten im benötigten Format vor?</h4>
          <p className="mt-2">
            Gebt die Daten bitte nur in die dafür vorgesehen Felder in eurem Destinations-Management-System ein. Nur so
            sind die Daten standardisiert und maschinenlesbar und fließen in die Bewertung durch den ContentScore ein.
            Beispiel: Die Angaben der Öffnungszeiten sollten im dafür definierten Feld "Öffnungszeiten" gepflegt werden
            und nicht im Beschreibungstext integriert sein.
          </p>
        </div>
        <div>
          <h4 className="mt-6 font-semibold">
            3. Habt ihr bei einer CC BY oder CC BY SA-Lizenz vergessen den Rechteinhaber / Urheber zu benennen?
          </h4>
          <p className="mt-2">
            Dann ergänzt diesen unbedingt. Denn bei diesen beiden Lizenzen ist die Namensnennung Pflicht und wenn ihr
            diese Angabe vergessen habt, ist der ContentScore automatisch 0.
          </p>
        </div>
        <div>
          <h4 className="mt-6 font-semibold">
            4. Definiert einen kontinuierlichen Prozess zur Sicherung der Datenqualität.
          </h4>
          <p className="mt-2">
            Ernennt eine Kontaktperson aus dem Team, die verantwortlich für die Datenpflege ist. Die Anforderungen aus
            der Matrix können auch nicht immer zu 100 % erfüllt werden. Dennoch: je vollständiger, fehlerfreier und
            aktueller die Daten gesammelt und gepflegt werden, desto besser ist die Datenqualität
          </p>
        </div>
      </div>
    </ShadCard>
  );
};

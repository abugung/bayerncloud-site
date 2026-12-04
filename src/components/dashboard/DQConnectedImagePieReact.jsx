import { LoaderReact } from '@/components/shared/feedback/LoaderReact';
import { PieReChartComponent } from '@/components/shared/data-display/PieReChartComponent';
import { LinkKontakt } from '@/components/widgets/LinkKontakt';
import { LinkExternal } from '@/components/widgets/LinkExternal';
import { contentClassifications, epUrl } from '@/lib/utils';
import { useEffect, useState } from 'react';

export const prerender = true;

export const DQConnectedImagePieReact = ({ collection, desc1, desc2 }) => {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (collection) {
      setIsLoading(true);

      let contentClassificationsTmp = { ...contentClassifications };
      delete contentClassificationsTmp['Bild'];
      delete contentClassificationsTmp['Parkauslastung'];
      delete contentClassificationsTmp['Ladestation'];

      const allData = fetch(epUrl(collection, false), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: {
            size: 1,
            number: 1
          },
          filter: {
            classifications: {
              in: {
                withSubtree: [Object.values(contentClassificationsTmp).join(',')]
              }
            }
          },
          fields: '@id'
        })
      });

      const opendataFetch = fetch(epUrl(collection, false), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: {
            size: 1,
            number: 1
          },
          filter: {
            classifications: {
              in: {
                withSubtree: [Object.values(contentClassificationsTmp).join(',')]
              }
            },
            linked: {
              image: {
                'dc:classification': {
                  in: {
                    withSubtree: ['5ccc11a8-75cc-4fd5-ba03-1b6d638ce998']
                  }
                }
              }
            }
          },
          fields: '@id'
        })
      });

      Promise.all([allData, opendataFetch])
        .then((responses) => {
          return Promise.all(
            responses.map((response) => {
              return response.json();
            })
          );
        })
        .then((data) => {
          setData({ total: data[0]['meta']['total'], opendata: data[1]['meta']['total'] });
        })
        .catch((error) => console.log(error))
        .finally(() => setIsLoading(false));
    }
  }, [collection]);

  return (
    <div className='flex flex-col gap-8'>
      <div className='grid grid-cols-1 items-center gap-6 lg:grid-cols-5'>
        <div className='relative flex min-h-[300px] w-full flex-col items-center justify-center lg:col-span-2'>
          {isLoading ? (
            <div role='status' className='absolute top-[50%] flex w-full items-center justify-center'>
              <LoaderReact />
            </div>
          ) : (
            <PieReChartComponent allData={data.total} otherData={data.opendata} desc1={desc1} desc2={desc2} />
          )}
        </div>
        <div className='flex flex-col gap-3 text-sm text-muted-foreground leading-relaxed lg:col-span-3'>
          <p>
            Qualitativ gute touristische Datensätze brauchen frei zugängliche Bilder mit einer Open Data-Lizenz. Denn in den Anwendungen, in
            denen die Daten genutzt werden sollen, benötigt es Datensätze mit Bild. Nur dann sind die Daten für eine App, einen
            Veranstaltungskalender oder digitale Infostelen gut geeignet.
          </p>
          <p>
            Denn der Gast lässt sich vor allem durch Bilder inspirieren und verschafft sich dadurch vor und während der Reise einen Eindruck
            über die Sehenswürdigkeiten und touristischen Angebote.
          </p>
          <p>
            Daher sollte jeder Datensatz mindestens ein Bild mit einer offenen Lizenz besitzen. Bei euch ist das nicht der Fall und der Anteil
            der Datensätze mit Open Data-Bild erreicht keine 100% ?
          </p>
        </div>
      </div>

      <div className='rounded-lg border bg-muted/50 p-6'>
        <p className='mb-3 text-sm font-semibold text-foreground'>Das sind unsere Tipps:</p>
        <ul className='list-disc space-y-2 pl-6 text-sm text-muted-foreground leading-relaxed'>
          <li>Pro Datensatz mind. ein Bild mit einer offenen Lizenz hochladen</li>
          <li>
            Bei zukünftig geplanten Fotoshootings das Thema Open Data berücksichtigen und bereits bei der Ausschreibung die Anforderung an
            Open Data-Bildmaterial aufnehmen oder lasst bereits bestehendes Bildmaterial bei Fotografinnen und Fotografen nachlizenzieren
          </li>
          <li>
            Bilder für die Open Data-Plattformen, wie bspw. der BayernCloud Tourismus, selbst machen oder von Teammitgliedern erstellen
            lassen
          </li>
        </ul>
        <p className='mt-4 text-sm text-muted-foreground leading-relaxed'>
          Für Musterverträge zur offenen Lizenzierung von Bildern oder Texten <LinkKontakt reason='mustervertraege' text='kontaktiert' />{' '}
          uns gerne.
        </p>
        <p className='mt-1 text-sm text-muted-foreground leading-relaxed'>
          Weitere Informationen gibt es unter{' '}
          <LinkExternal link='https://tourismus.bayern/artikel/open-data-bayern' text='Open Data Bayern' /> oder in unserem Artikel{' '}
          <LinkExternal
            link='https://tourismus.bayern/artikel/open-data-und-bildrechte-im-tourismus'
            text='Open Data und Bildrechte im Tourismus'
          />
        </p>
      </div>
    </div>
  );
};

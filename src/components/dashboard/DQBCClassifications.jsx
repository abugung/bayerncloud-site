import { DQBCDoughnut } from '@/components/dashboard/DQBCDoughnut.jsx';
import { BCSubclassifications } from '@/components/shared/data-display/BCSubclassifications';
import { Grid } from '@/components/shared/layout/Grid';
import { ShadCard } from '@/components/shared/data-display/ShadCard';
import { LinkMail } from '@/components/widgets/LinkMail.jsx';
import { bcClassificationsMappings } from '@/lib/bcClassificationsMappings';
import { epUrl } from '@/lib/utils';
import { useEffect, useState } from 'react';

export const prerender = true;

export const DQBCClassifications = ({ collection }) => {
  const facetId = '46b5ba65-a569-42ae-9b31-6e57f011e344';
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const jsonBody = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      fields: 'skos:prefLabel,dc:thingCountWithSubtree',
      page: {
        size: 9999
      }
    })
  };

  const classificationNames = bcClassificationsMappings.map((item) => item.name);
  const classificationColorCodes = bcClassificationsMappings.map((item) => item.colorCode);

  const doFetch = async () => {
    setIsLoading(true);
    const res = await fetch(epUrl(collection, facetId), jsonBody);
    let json = await res.json();

    json = json['@graph'].filter((item) => {
      if (classificationNames.indexOf(item['skos:prefLabel']) !== -1) {
        return {
          label: item['skos:prefLabel'],
          count: item['dc:thingCountWithSubtree']
        };
      }
    });
    setData(json);
    setIsLoading(false);
  };

  useEffect(() => {
    (async () => {
      await doFetch();
    })();
  }, [collection]);

  const GData = data.map((item, index) => ({
    name: item['skos:prefLabel'] || classificationNames[index],
    value: item['dc:thingCountWithSubtree'],
    fill: classificationColorCodes[classificationNames.indexOf(item['skos:prefLabel'])] || classificationColorCodes[index]
  }));

  return (
    <Grid className='grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-6'>
      <ShadCard title='BayernCloud-Klassifizierungen' subtitle='Übersicht der obersten Ebene'>
        <div className='mb-12 max-w-(--breakpoint-2xl) text-sm font-extralight 2xl:text-base'>
          <p>
            Für die BayernCloud Tourismus wurde ein Klassifizierungsbaum entwickelt. Dieser Baum dient dazu, importierte Datensätze in
            vordefinierte Kategorien zu sortieren, da die Datenlieferanten unterschiedliche Klassifizierungssysteme verwenden und keine
            einheitliche Struktur vorliegt.
          </p>
          <p className='mt-2'>
            Dies führt zum Aufbau einer standardisierten und einheitlichen Datenbasis, die als Grundlage für innovative Anwendungen und
            Geschäftsmodelle dienen kann.
          </p>
        </div>

        <div className='grid w-full grid-cols-1 items-start justify-center text-sm font-extralight sm:grid-cols-2 2xl:text-base'>
          <DQBCDoughnut data={GData} isLoading={isLoading} />
          <p className='mt-8 sm:mt-2'>
            Euch fehlt eine Kategorie oder euch ist aufgefallen, dass Datensätze aus eurem System einer falschen Kategorie in der
            BayernCloud Tourismus zugeordnet wurden? Dann meldet euch bitte bei uns unter <LinkMail />
          </p>
        </div>
      </ShadCard>
      <ShadCard>
        <div className='mt-8 size-full xl:mt-0'>
          <BCSubclassifications />
        </div>
      </ShadCard>
    </Grid>
  );
};

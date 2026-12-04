import { LoaderReact } from '@/components/shared/feedback/LoaderReact';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDarkMode } from '@/hooks/useDarkMode';
import { epUrl } from '@/lib/utils';
import React from 'react';
import { Bar, BarChart, CartesianGrid, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const allowedContentTypes = ['Bild', 'POI', 'Veranstaltung', 'Tour', 'Unterkunft', 'Gastronomischer Betrieb', 'Skigebiet'];

const DEFAULT_DOMAIN_MAX = 5000;

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          backgroundColor: '#1f2937',
          border: 'none',
          borderRadius: '6px',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          padding: '8px',
        }}
      >
        <p style={{ color: '#fff', fontWeight: 600, marginBottom: '4px' }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: '#fff', margin: '0' }}>
            {entry.name}:{' '}
            {entry.name === 'Gesamtdaten'
              ? entry.payload.GesamtdatenReal.toLocaleString("de-DE")
              : entry.payload.OpenDataReal.toLocaleString("de-DE")}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function DQTotalAndOpenData({ collection }) {
  const facetId = '352dd6c0-f481-402d-a494-8d30929d0c94';
  const isDark = useDarkMode();

  const [chartData, setChartData] = React.useState([]);
  const [domainMax, setDomainMax] = React.useState(undefined);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    const jsonBody = {
      page: { size: 10000 },
      fields: 'skos:prefLabel,dc:thingCountWithoutSubtree',
    };

    const opendataBody = {
      ...jsonBody,
      filter: {
        classifications: {
          in: { withSubtree: ['5ccc11a8-75cc-4fd5-ba03-1b6d638ce998'] },
        },
      },
    };

    const allFetch = fetch(epUrl(collection, facetId), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jsonBody),
    });

    const opendataFetch = fetch(epUrl(collection, facetId), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(opendataBody),
    });

    setIsLoading(true);
    Promise.all([allFetch, opendataFetch])
      .then((responses) => Promise.all(responses.map((r) => r.json())))
      .then((data) => {
        let graphs = [data[0]['@graph'], data[1]['@graph']];

        graphs[0] = graphs[0].filter(
          (item) => allowedContentTypes.includes(item['skos:prefLabel']) && item['dc:thingCountWithoutSubtree'] > 0
        );
        graphs[1] = graphs[1].filter(
          (item) => allowedContentTypes.includes(item['skos:prefLabel']) && item['dc:thingCountWithoutSubtree'] > 0
        );

        const mergedData = graphs[0].map((item) => {
          const gesamtReal = item['dc:thingCountWithoutSubtree'];
          const openReal =
            graphs[1].find((od) => od?.['skos:prefLabel'] === item?.['skos:prefLabel'])?.['dc:thingCountWithoutSubtree'] ?? 0;
          return {
            name: item['skos:prefLabel'],
            GesamtdatenReal: gesamtReal,
            OpenDataReal: openReal,
          };
        });

        const maxValue = Math.max(...mergedData.map((d) => Math.max(d.GesamtdatenReal, d.OpenDataReal)), 0);
        const needsCap = maxValue > DEFAULT_DOMAIN_MAX;
        setDomainMax(needsCap ? DEFAULT_DOMAIN_MAX : undefined);

        setChartData(
          mergedData.map((d) => ({
            ...d,
            Gesamtdaten: needsCap ? Math.min(d.GesamtdatenReal, DEFAULT_DOMAIN_MAX) : d.GesamtdatenReal,
            OpenData: needsCap ? Math.min(d.OpenDataReal, DEFAULT_DOMAIN_MAX) : d.OpenDataReal,
          }))
        );
      })
      .catch((error) => console.log(error))
      .finally(() => setIsLoading(false));
  }, [collection]);

  return (
    <Card id='total-data' className='scroll-mt-6'>
      <CardHeader>
        <CardTitle className='text-lg'>Anzahl Datensätze Gesamt/Open Data</CardTitle>
        <CardDescription>Sortiert anhand ausgewählter Inhaltstypen</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div role='status' className='flex w-full items-center justify-center py-16'>
            <LoaderReact />
          </div>
        ) : (
          <div style={{ width: '100%', height: '325px' }}>
            {chartData.length === 0 ? (
              <div className='flex h-full items-center justify-center text-sm text-muted-foreground'>
                Keine Daten verfügbar
              </div>
            ) : (
              <ResponsiveContainer width='100%' height='100%'>
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray='3 3' opacity={isDark ? 0.25 : 0.5} vertical={false} />
                  <XAxis
                    dataKey='name'
                    angle={-15}
                    textAnchor='end'
                    height={80}
                    dy={10}
                    tick={{ fontSize: '0.7rem' }}
                    interval='preserveStartEnd'
                  />
                  <YAxis
                    type='number'
                    allowDataOverflow={false}
                    domain={domainMax ? [0, domainMax] : [0, 'auto']}
                    style={{ fontSize: '0.7rem' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => value.toLocaleString("de-DE")}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                  <Legend
                    verticalAlign='top'
                    height={36}
                    wrapperStyle={{
                      paddingTop: '0px',
                      bottom: '1px',
                      fontSize: '16px',
                    }}
                  />
                  <Bar dataKey='Gesamtdaten' fill={isDark ? '#008ecf' : '#001f47'}>
                    <LabelList
                      position='top'
                      offset={8}
                      className='fill-foreground'
                      fontSize={11}
                      dataKey='GesamtdatenReal'
                      formatter={(value) => value.toLocaleString("de-DE")}
                    />
                  </Bar>
                  <Bar dataKey='OpenData' fill='#21b5ea'>
                    <LabelList
                      position='top'
                      offset={8}
                      className='fill-foreground'
                      fontSize={11}
                      dataKey='OpenDataReal'
                      formatter={(value) => value.toLocaleString("de-DE")}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        )}

        <div className='mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2'>
          <div className='flex flex-col gap-1 text-sm text-muted-foreground leading-relaxed'>
            <p className='font-semibold text-foreground'>
              Sind das alle touristisch relevanten Datensätze aus eurer Destination? Sind alle Datensätze einer Datenkategorie erfasst?
            </p>
            <p>
              <span className='font-medium'>Beispiel:</span> Die Destination verfügt über 100 POI. In der Datenbank sind allerdings nur 50
              POI erfasst.
            </p>
            <p>
              <span className='font-medium'>Lösung:</span> Erfasst für das digitale Schaufenster einer Destination nicht nur die Leuchttürme
              der Region, sondern nehmt auch die weniger bekannten Ausflugsziele auf und denkt an Datensätze zur Infrastruktur. Denn für
              Gäste sind bspw. auch öffentliche Toiletten oder Apotheken wichtig.
            </p>
          </div>
          <div className='flex flex-col gap-1 text-sm text-muted-foreground leading-relaxed'>
            <p className='font-semibold text-foreground'>Sind alle Datensätze Open Data?</p>
            <p>
              Wenn Touristikerinnen und Touristiker Daten über die BayernCloud Tourismus bereitstellen wollen, empfehlen wir die Bilder oder
              Texte vorher mit der Zustimmung der werkschöpfenden Person offen lizenziert zu haben.
            </p>
            <p>
              Denn nur Datensätze mit den Lizenzen CC 0, CC BY oder CC BY SA werden als Open Data an die BayernCloud Tourismus übermittelt
              und profitieren von einer höheren Reichweite, weil sie an verschiedene Ausspielkanäle (Apps, Webseiten, Infoterminals etc.)
              weiter verteilt werden dürfen.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

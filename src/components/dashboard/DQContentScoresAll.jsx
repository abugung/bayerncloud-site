import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { contentClassifications } from '@/lib/utils';
import { useCallback, useEffect, useState } from 'react';
import { DQAccordion } from '@/components/dashboard/DQAccordion';

export const prerender = true;

const QUALITY_LEVELS = [
  {
    label: 'Sehr gute Datenqualität',
    description: 'ContentScore 90 und höher',
    range: '90-100',
    min: 90,
    max: 100,
    bgColor: 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900',
  },
  {
    label: 'Ausreichende Datenqualität',
    description: 'ContentScore zwischen 70 und 89',
    range: '70-89',
    min: 70,
    max: 89,
    bgColor: 'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-900',
  },
  {
    label: 'Geringe Datenqualität',
    description: 'ContentScore kleiner als 70',
    range: '<70',
    min: 0,
    max: 69,
    bgColor: 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900',
  },
];

const QualityLevelCard = ({ level, collection, whitelist, total }) => {
  const [count, setCount] = useState(null);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch('/api/dq-content-score.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ collection, min: level.min, max: level.max, whitelist }),
        });
        const result = await res.json();
        setCount(result.data || 0);
      } catch (error) {
        console.error('Error fetching count:', error);
        setCount(0);
      }
    };
    fetchCount();
  }, [collection, level.min, level.max, whitelist]);

  const percentage = count !== null && total > 0 ? ((count * 100) / total).toFixed(1) : '0';

  return (
    <Card className={`flex flex-col justify-between ${level.bgColor} transition-shadow hover:shadow-md`}>
      <CardHeader className='pb-4'>
        <CardTitle className='text-lg'>{level.label}</CardTitle>
        <CardDescription className='text-xs'>{level.description}</CardDescription>
      </CardHeader>
      <CardContent className='pb-6'>
        {count === null ? (
          <div className='text-sm text-muted-foreground'>Laden...</div>
        ) : (
          <div className='flex flex-col items-center gap-1'>
            <p className='text-4xl font-semibold text-foreground'>{count.toLocaleString("de-DE")}</p>
            <p className='text-sm font-medium text-muted-foreground'>{percentage}% der Datensätze</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export const DQContentScoresAll = ({ collection }) => {
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const idString = Object.values(contentClassifications).join(',');

  if (!collection) return;

  const fetchTotal = useCallback(async () => {
    try {
      const res = await fetch('/api/dq-content-score.json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ collection, min: 0, max: 100, whitelist: idString }),
      });
      const result = await res.json();
      setTotal(result.data || 0);
    } catch (error) {
      console.error('Error fetching total content score:', error);
      setTotal(0);
    } finally {
      setIsLoading(false);
    }
  }, [collection]);

  useEffect(() => {
    fetchTotal();
  }, [fetchTotal]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg'>Datenqualität</CardTitle>
        <CardDescription>Ermittelt anhand des ContentScores (exkl. Bilder)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='mb-4'>
          {isLoading ? (
            <div className='flex h-32 items-center justify-center'>
              <p className='text-sm text-muted-foreground'>Lädt Daten...</p>
            </div>
          ) : total === 0 ? (
            <div className='flex h-32 items-center justify-center'>
              <p className='text-sm text-muted-foreground'>Keine Daten verfügbar</p>
            </div>
          ) : (
            <div className='grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
              {QUALITY_LEVELS.map((level) => (
                <QualityLevelCard key={level.range} level={level} collection={collection} whitelist={idString} total={total} />
              ))}
            </div>
          )}
        </div>

        <div className='py-2'>
          <div className='flex flex-col gap-3 text-sm text-muted-foreground leading-relaxed'>
            <p>
              Zur Bewertung der Datenqualität in der BayernCloud Tourismus betrachten wir, gemessen anhand einer Bewertungsmatrix, wie
              vollständig die Datensätze sind. Je mehr Informationen vorhanden sind, umso besser ist die Datenqualität des Datensatzes. Es
              ist jedoch nicht immer möglich, alle Anforderungen der Bewertungsmatrix zu erfüllen. Daher sollte das Ziel für jeden Datensatz
              sein, dass alle bekannten Informationen zusammen mit einem Beschreibungstext gepflegt sind und als Open Data zur Verfügung
              stehen. Außerdem sollte jeder Datensatz mindestens ein Open Data-Bild enthalten.
            </p>
            <p>
              <span className='font-medium'>Beispiel:</span> Ein Spielplatz wird anhand der Kriterien für einen POI nach seiner
              Vollständigkeit bewertet. Ein Spielplatz hat in der Regel aber keine Öffnungszeiten. Deswegen kann der Datensatz gar keine 100
              Punkte erreichen. Das ist jedoch nicht problematisch, da Datensätze bereits mit einem Score von 70 als gut bewertet werden und
              die Anforderungen für die Weiterleitung an den Knowledge Graph der DZT erfüllen.
            </p>
            <p>Stellt euch bei der Verbesserung der Datenqualität die folgenden Fragen:</p>
            <DQAccordion />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

import { DQAnchorNav } from './DQAnchorNav';
import { AllThingsReact } from '@/components/dashboard/DQAllThingsReact.jsx';
import { DQConnectedImagePieReact } from '@/components/dashboard/DQConnectedImagePieReact.jsx';
import { DQContentScoresAll } from '@/components/dashboard/DQContentScoresAll.jsx';
import { MainContentTypes } from '@/components/dashboard/DQMainContentTypes.jsx';
import { LinkExternal } from '@/components/shared/links/LinkExternal';
import { Grid } from '@/components/shared/layout/Grid';
import { ScoreMatrix } from '@/components/shared/data-display/ScoreMatrixReact';
import { ShadCard } from '@/components/shared/data-display/ShadCard';
import { LinkInternalBlank } from '@/components/widgets/LinkInternalBlank.jsx';
import { useEffect, useState } from 'react';
import { DQBCClassifications } from './DQBCClassifications';
import { CollectionSearchForm } from './DQCollectionSearchForm';
import { DQDataBoxes } from './DQDataBoxes';
import { DQTotalAndOpenData } from './DQTotalAndOpenData';
import { DQChartDataProgress } from './DQChartDataProgress';
import { LandPlot } from 'lucide-react';

export const prerender = true;

export const DashboardComponent = () => {
  const searchParams = new URLSearchParams(document.location.search);
  const debug = searchParams.get('debugme');

  const [collectionId, setCollectionId] = useState(null);
  const [collectionName, setCollectionName] = useState('');
  const [shortId, setShortId] = useState(() => {
    const params = new URLSearchParams(document.location.search);
    return params.get('id') || '';
  });
  const [lookupError, setLookupError] = useState('');
  const [isResolving, setIsResolving] = useState(false);

  const resolveShortId = (id) => {
    if (!id) return;
    setIsResolving(true);
    setLookupError('');

    fetch(`/api/dashboard-id.json?shortId=${encodeURIComponent(id)}`)
      .then((res) => {
        if (!res.ok) {
          return res.json().then((json) => {
            throw new Error(json.error || 'Dashboard-ID not found');
          });
        }
        return res.json();
      })
      .then((json) => {
        const collection = json.data.collection ?? json.data;

        setCollectionId(collection.collectionId);
        setCollectionName(collection.name);
        setShortId(id);

        const url = new URL(window.location);
        url.searchParams.set('id', id);
        window.history.replaceState({}, '', url);
      })
      .catch((error) => {
        setLookupError(error.message || 'Dashboard-ID not found');
        setCollectionId(null);
        setCollectionName('');
      })
      .finally(() => setIsResolving(false));
  };

  // Auto-resolve shortId from URL on mount
  useEffect(() => {
    if (shortId) {
      resolveShortId(shortId);
    }
  }, []);

  const handleSearchClick = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const inputId = fd.get('collection_id');
    resolveShortId(inputId);
  };

  return (
    <>
      <CollectionSearchForm
        handleSearchClick={handleSearchClick}
        lookupError={lookupError}
        setLookupError={setLookupError}
        isResolving={isResolving}
        defaultValue={shortId}
      />

      {collectionId && (
        <>
          <div className='mt-12'>
            <div className='inline-flex flex-row items-center gap-6 bg-gray-50 px-6 py-4 text-2xl dark:bg-slate-800'>
              <LandPlot className='size-8 shrink-0 text-gray-600 transition-transform duration-200 dark:text-[whitesmoke]' />
              <span className=''>{collectionName}</span>
            </div>
          </div>
          <DQAnchorNav />
          <Grid className='mt-4 grid-cols-1 xl:mt-6'>
            <DQDataBoxes collection={collectionId} />
          </Grid>
          <div className='mt-4 flex w-full flex-col gap-4 xl:mt-6 xl:gap-6'>
            <DQTotalAndOpenData collection={collectionId} />

            <section id='bct-classifications' className='scroll-mt-6'>
              <DQBCClassifications collection={collectionId} />
            </section>

            <ShadCard
              id='open-images'
              title='Datensätze mit Open Data-Bild'
              subtitle='Mehrwert schaffen durch Open Data-Bilder'
              className='col-span-1 h-full scroll-mt-6'
            >
              <DQConnectedImagePieReact desc1={'ohne Open Data-Bild'} desc2={'mit Open Data-Bild'} collection={collectionId} />
            </ShadCard>

            <section id='content-scores' className='scroll-mt-6'>
              {collectionId && <DQContentScoresAll collection={collectionId} />}
            </section>

            <section id='data-progress' className='scroll-mt-6'>
              {collectionId && <DQChartDataProgress collectionId={collectionId} />}
            </section>

            {debug && (
              <ShadCard title='Datenverteilung' subtitle='Aufteilung anhand der Inhaltstypen' className='scroll-mt-6'>
                <MainContentTypes collection={collectionId} />
              </ShadCard>
            )}

            <ShadCard
              id='score-matrix'
              title='Bewertungs-Matrix'
              subtitle='Notwendige Informationen für eine hohe Datenqualität'
              className='hidden scroll-mt-6 md:block'
            >
              <div className='mb-8 max-w-(--breakpoint-xl) text-sm text-muted-foreground leading-relaxed'>
                <p>
                  In der Tourismusbranche ist eine verbesserte Datenqualität und -verfügbarkeit entscheidend für eine digitale Zukunft. Es
                  ist nun wichtig, gemeinsam die Datenqualität zu steigern, um dadurch die Sichtbarkeit und Relevanz der bereitgestellten
                  Daten zu erhöhen. Dafür haben wir eine Bewertungsmatrix erstellt, die eine Übersicht über alle notwendigen
                  Dateninformationen bietet, die für die Berechnung des ContentScore verwendet werden. Je ausführlicher die Informationen
                  sind, desto besser schneidet der Datensatz ab.
                </p>
                <p className='mt-2'>
                  Weitere Informationen zur Bewertungsmatrix findet ihr in unserer Anleitung zum{' '}
                  <LinkInternalBlank link='/anleitungen' text='ContentScore' />.
                </p>
              </div>
              <ScoreMatrix />
              <div className='text-sm text-muted-foreground'>
                <p className='mt-8 text-xs'>
                  <span className='text-foreground'>*</span> gilt für CC-lizenzierte Inhalte
                </p>
              </div>
            </ShadCard>

            <ShadCard
              id='descriptions'
              title='Datensätze mit Beschreibungstexten'
              subtitle='Mehrwerte schaffen durch aussagekräftige Texte'
              className='scroll-mt-6 text-sm text-muted-foreground leading-relaxed'
            >
              <p>
                Texte liefern wichtige Informationen über Reiseziele, Sehenswürdigkeiten, Aktivitäten, Unterkünfte, Restaurants usw. Sie
                helfen den Reisenden, sich zu orientieren und fundierte Entscheidungen zu treffen. Texte spielen also eine entscheidende
                Rolle bei der Gestaltung des Reiseerlebnisses und bei der Unterstützung von Reisenden bei der Planung und Buchung und
                sollten deshalb Bestandteil eines jeden Datensatzes in der BayernCloud Tourismus sein.
              </p>
              <p className='mt-3'>
                Bei den Beschreibungstexten unterscheiden wir zwischen einer Kurz- und einer Langbeschreibung. Beide sollen möglichst
                informativ sein.
              </p>
              <p className='mt-3'>
                <span className='font-semibold'>Kurzbeschreibung / Einleitung:</span> Kurz und knapp sollte in einer Kurzbeschreibung
                dargestellt werden was das Besondere am jeweiligen Datensatz ist und welche Informationen für potentielle Gäste besonders
                relevant sind. Grundsätzlich reichen bei der Kurzbeschreibung bereits 50 Wörter.
              </p>
              <p className='mt-3'>
                <span className='font-semibold'>Langbeschreibung:</span> Bei der Langbeschreibung hingegen ist eine detaillierte Ausführung
                des touristischen Angebots notwendig und sollte daher mind. 200 Wörter lang sein. Je nach Art des Datensatzes ist eine
                prägnante Beschreibung wichtig, einschließlich der Geschichte, kulturellen Bedeutung und einzigartigen Merkmale. Es können
                auch Aktivitäten dargestellt werden, die die Gäste vor Ort erleben können. Die Texte sollten auch Attribute, wie
                familienfreundlich oder Hinweise für bestimmte Besuchergruppen (rollstuhlgerecht, etc) enthalten. Diese Informationen sind
                für den Gast von großer Bedeutung und werten den Beschreibungstext auf.
              </p>
              <p className='mt-3'>
                {' '}
                Der Einsatz von KI-Tools ist hier bereits eine große Unterstützung. Mit ChatGPT lassen sich schnell und einfach
                Beschreibungstexte generieren. Eine kurze Anleitung findet ihr{' '}
                <a
                  className='mx-0.5 inline-flex flex-row items-center gap-0 text-primary hover:underline'
                  href='/Prompt_Anleitung_BayTM.pdf'
                  download
                >
                  <span className=''>hier</span>
                  <LinkExternal size={14} />
                </a>
                .
              </p>
              <p className='mt-3'>
                <span className='font-semibold'>Bitte beachten:</span> Öffnungszeiten, Adresse, Preise oder Kontaktdaten sind keine Inhalte
                für einen Beschreibungstext. Diese Angaben müssen in die dafür vorgesehenen Felder im jeweiligen Datenmanagementsystem
                eingepflegt werden, um eine einheitliche und strukturierte Datenbasis nach{' '}
                <LinkInternalBlank
                  link='https://schema.org'
                  text='schema.org'
                  className='mx-0.5 inline-flex flex-row items-center gap-0 text-primary hover:underline'
                />{' '}
                zu schaffen. Dadurch können Suchmaschinen die Bedeutung der Daten verstehen und den Benutzern nützlichere Suchergebnisse
                liefern.
              </p>
            </ShadCard>

            <ShadCard
              id='data-inventory'
              title='Datenbestand'
              subtitle='So kommen die Daten bei uns an.'
              className='scroll-mt-6'
            >
              <div className='mb-8 text-sm text-muted-foreground leading-relaxed'>
                <p>Die Grafik des Datenbestandes bietet eine detaillierte Übersicht über die eigenen Datensätze in der BayernCloud.</p>
                <p>Die Datensätze können mit verschiedenen Filtermöglichkeiten sortiert und gesucht werden.</p>
                <p className='mt-2'>
                  Mit Klick auf die Pfeile kann von oben nach unten oder umgekehrt sortiert werden. Besonders interessant ist dabei der
                  Score, dieser stellt den ContentScore des jeweiligen Datensatzes dar.
                </p>
                <p className='mt-2'>
                  <span className='font-medium'>Beispiel:</span> Befindet sich ein Datensatz bei einem Score von 0 liegt es meist daran,
                  dass der Rechteinhaber nicht angegeben wurde sowie die Lizenz nicht vollständig ist.
                </p>
                <p>
                  <span className='font-medium'>Lösung:</span> Wenn ein Datensatz unter CC BY oder CC BY SA lizenziert ist und kein
                  Rechteinhaber eingetragen ist, sollten die Datensätze im eigenen System überprüft werden. Die Angabe des Rechteinhabers
                  ist bei diesen Lizenzen zwingend erforderlich.
                </p>
              </div>

              <AllThingsReact collection={collectionId} />
            </ShadCard>
          </div>
        </>
      )}
    </>
  );
};

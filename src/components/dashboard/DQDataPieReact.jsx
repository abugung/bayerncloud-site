import { LoaderReact } from '@/components/shared/feedback/LoaderReact';
import { PieReChartComponent } from '@/components/shared/data-display/PieReChartComponent';
import { epUrl } from '@/lib/utils';
import { useEffect, useState } from 'react';

export const prerender = true;

export const DQDataPieReact = ({ uuid, collection, desc1, desc2 }) => {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const allDataUrl = epUrl('widget-data-inhaltstypen-2', false);
  const openDataUrl = epUrl('widget-endpunkt-open-data', false);

  useEffect(() => {
    if (uuid) {
      setIsLoading(true);

      const totalFetch = fetch(`${allDataUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filter: { classifications: { in: { withSubtree: [uuid] } } },
          fields: '@id',
        }),
      });

      const opendataFetch = fetch(`${openDataUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filter: { classifications: { in: { withSubtree: [uuid] } } },
          fields: '@id',
        }),
      });

      Promise.all([totalFetch, opendataFetch])
        .then((responses) => {
          return Promise.all(
            responses.map((response) => {
              return response.json();
            }),
          );
        })
        .then((data) => {
          setData({ total: data[0].meta.total, opendata: data[1].meta.total });
        })
        .catch((error) => console.log(error))
        .finally(() => setIsLoading(false));
    }
  }, [uuid]);

  useEffect(() => {
    if (collection) {
      setIsLoading(true);

      const dataFetch = fetch(epUrl(collection, false), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          page: {
            size: 1,
            number: 1,
          },
          fields: '@id',
        }),
      });

      const openDataFetch = fetch(epUrl(collection, false), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          page: {
            size: 1,
            number: 1,
          },
          filter: {
            classifications: {
              in: {
                withSubtree: ['5ccc11a8-75cc-4fd5-ba03-1b6d638ce998'],
              },
            },
          },
          fields: '@id',
        }),
      });

      Promise.all([dataFetch, openDataFetch])
        .then((responses) => {
          return Promise.all(
            responses.map((response) => {
              return response.json();
            }),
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
    <div className="relative flex min-h-[250px] w-full min-w-[300px] grid-cols-1 flex-col items-center justify-center lg:grid-cols-2">
      {Object.keys(data).length > 0 && (
        <PieReChartComponent allData={data?.total} otherData={data?.opendata} desc1={desc1} desc2={desc2} />
      )}

      {isLoading && (
        <div role="status" className="absolute top-[50%] flex w-full items-center justify-center">
          <LoaderReact />
        </div>
      )}
    </div>
  );
};

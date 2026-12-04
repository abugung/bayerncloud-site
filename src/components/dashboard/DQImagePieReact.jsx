import { LoaderReact } from '@/components/shared/feedback/LoaderReact';
import { PieReChartComponent } from '@/components/shared/data-display/PieReChartComponent';
import { epUrl } from '@/lib/utils';
import { useEffect, useState } from 'react';

export const prerender = true;

export const DQImagePieReact = ({ uuid, collection, desc1, desc2 }) => {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const alldataId = 'd8df2975-ee5c-4f17-892c-fb23946fbd9f';
  const opendataId = 'b7e189df-e263-47fa-b955-8c226ba49fbe';
  const allDataUrl = epUrl(alldataId, false);
  const openDataUrl = epUrl(opendataId, false);

  // uuid
  useEffect(() => {
    if (uuid) {
      setIsLoading(true);

      const allData = fetch(`${allDataUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filter: { classifications: { in: { withSubtree: [uuid] } } },
        }),
      });

      const opendataFetch = fetch(`${openDataUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filter: { classifications: { in: { withSubtree: [uuid] } } },
        }),
      });

      Promise.all([allData, opendataFetch])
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
  }, [uuid]);

  // collection
  useEffect(() => {
    if (collection) {
      setIsLoading(true);

      const allData = fetch(epUrl(collection, false), {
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
              in: { withSubtree: ['d720a96d-11f8-4159-a173-96d17899f79c'] }, // Bild
            },
          },
          fields: '@id',
        }),
      });

      const opendataFetch = fetch(epUrl(collection, false), {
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
              in: { withSubtree: ['5ccc11a8-75cc-4fd5-ba03-1b6d638ce998', 'd720a96d-11f8-4159-a173-96d17899f79c'] }, // Open Data & Bild
            },
          },
          fields: '@id',
        }),
      });

      Promise.all([allData, opendataFetch])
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
    <div className="relative flex min-h-[250px] w-full flex-col items-center justify-center">
      {Object.keys(data).length > 0 && (
        <PieReChartComponent allData={data.total} otherData={data.opendata} desc1={desc1} desc2={desc2} />
      )}

      {isLoading && (
        <div role="status" className="absolute top-[50%] flex w-full items-center justify-center">
          <LoaderReact />
        </div>
      )}
    </div>
  );
};

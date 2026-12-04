import { Grid } from '@/components/shared/layout/Grid';
import { CardContent, CardDescription, CardHeader, CardTitle, Card as SCard } from '@/components/ui/card';
import { epUrl } from '@/lib/utils';
import { useEffect, useState } from 'react';

export const prerender = true;

export const DQDataBoxes = ({ collection }) => {
  const [data, setData] = useState({});

  const totalDataFetch = fetch(epUrl(collection, false), {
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
          notIn: {
            withSubtree: ['2cfb6c23-15ff-4774-9440-0860ee17f4fa'] // Organisation
          }
        }
      },
      fields: '@id'
    })
  });

  const openDataFetch = fetch(epUrl(collection, false), {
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
            withSubtree: ['5ccc11a8-75cc-4fd5-ba03-1b6d638ce998'] // Open Data Lizenzen
          },
          notIn: {
            withSubtree: ['2cfb6c23-15ff-4774-9440-0860ee17f4fa'] // Organisation
          }
        }
      },
      fields: '@id'
    })
  });

  useEffect(() => {
    Promise.all([totalDataFetch, openDataFetch])
      .then((responses) => {
        return Promise.all(
          responses.map((response) => {
            return response.json();
          })
        );
      })
      .then((data) => {
        setData({ total: data[0].meta.total, open: data[1].meta.total });
      })
      .catch((error) => console.log(error));
  }, [collection]);

  return (
    <Grid className='w-full grid-cols-1 gap-4 md:grid-cols-2 xl:gap-6'>
      <SCard>
        <CardHeader>
          <CardTitle className='mb-0! text-lg'>Datensätze gesamt</CardTitle>
          <CardDescription>alle Inhaltstypen (außer Organisationen) inkl. Bilder</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex w-full flex-row items-center justify-end'>
            {data.total > 0 ? (
              <p className='min-w-[140px] text-right text-lg font-semibold text-bayern-himmelblau dark:text-bayern-lichtblau xl:text-xl'>
                {data.total.toLocaleString("de-DE")}
              </p>
            ) : (
              <div role='status' className='max-w-sm animate-pulse'>
                <div className='h-4 w-12 rounded-full bg-gray-200 dark:bg-gray-800'></div>
              </div>
            )}
          </div>
        </CardContent>
      </SCard>

      <SCard>
        <CardHeader>
          <CardTitle className='mb-0! text-lg'>Open Data</CardTitle>
          <CardDescription>alle Inhaltstypen (außer Organisationen) inkl. Bilder</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex flex-row items-center justify-end gap-0 text-bayern-himmelblau dark:text-bayern-lichtblau md:gap-2'>
            {Object.keys(data).length > 0 && data.open > 0 && (
              <span className='text-sm text-gray-500'>{`${((data.open * 100) / data.total).toFixed(1).toLocaleString("de-DE")}%`}</span>
            )}
            {Object.keys(data).length > 0 ? (
              <span className='ml-4 text-right text-lg font-semibold xl:text-xl'>{data?.open ? data.open.toLocaleString("de-DE") : 0}</span>
            ) : (
              <div role='status' className='max-w-sm animate-pulse'>
                <div className='h-4 w-12 rounded-full bg-background dark:bg-gray-800'></div>
              </div>
            )}
          </div>
        </CardContent>
      </SCard>
    </Grid>
  );
};

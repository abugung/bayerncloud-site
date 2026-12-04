import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { epUrl } from '@/lib/utils';
import { useCallback, useEffect, useState } from 'react';

export const prerender = true;

export const MainContentTypes = ({ collection }) => {
  const searchParams = new URLSearchParams(location.search);
  const debug = searchParams.get('debugme');

  const [classifications, setClassifications] = useState([]);

  const do_fetch = useCallback(async () => {
    const res = await fetch(epUrl(collection, '352dd6c0-f481-402d-a494-8d30929d0c94'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        page: {
          size: 9999,
          number: 1
        },
        fields: '@id, dc:thingCountWithoutSubtree, skos:prefLabel'
      })
    });
    const result = await res.json();
    const filtered = result['@graph'].filter((thing) => thing['dc:thingCountWithoutSubtree'] > 0);
    setClassifications(filtered);
  }, [collection]);

  useEffect(() => {
    do_fetch();
  }, [do_fetch, collection]);

  const total = classifications.reduce((acc, curr) => acc + curr['dc:thingCountWithoutSubtree'], 0);

  return (
    debug && (
      <div className='relative w-full overflow-x-auto'>
        {classifications.length ? (
          <Table className='text-sm 2xl:text-base'>
            <TableHeader>
              <TableRow>
                <TableHead className='h-10 px-4! py-1!'>Inhaltstyp</TableHead>
                <TableHead className='h-10 px-4! py-1! text-center'>Anzahl</TableHead>
                <TableHead className='h-10 px-4! py-1! text-center'>%</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {classifications.map((item, index) => {
                return (
                  <GetTableRow
                    content={item['skos:prefLabel']}
                    value={item['dc:thingCountWithoutSubtree'] || '-'}
                    total={total}
                    key={index}
                  />
                );
              })}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={1} className='h-10 px-4! py-1!'>
                  Total
                </TableCell>
                <TableCell colSpan={1} className='h-10 px-4! py-1! text-center'>
                  {total ? total.toLocaleString("de-DE") : '-'}
                </TableCell>
                <TableCell colSpan={1} className='h-10 px-4! py-1!'>{` `}</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        ) : null}
      </div>
    )
  );
};

const GetTableRow = ({ content, value, total }) => {
  return (
    <TableRow>
      <TableCell className='px-4! py-2! font-medium'>{content}</TableCell>
      <TableCell className='px-4! py-2! text-center'>{value.toLocaleString("de-DE")}</TableCell>
      <TableCell className='px-4! py-2! text-center'>
        {value > 0 ? `${((value * 100) / total).toFixed(1)}%` : '-'}
      </TableCell>
    </TableRow>
  );
};

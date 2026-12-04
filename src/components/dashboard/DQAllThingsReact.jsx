import { LoaderReact } from '@/components/shared/feedback/LoaderReact';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { contentClassifications, epUrl } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

export const prerender = true;
const fields =
  '@id, @type, name, dc:contentScore, sdPublisher, copyrightNotice, copyrightHolderOrSdPublisher, copyrightHolder, author';
const include = 'dc:contentScore, sdPublisher, copyrightHolderOrSdPublisher, copyrightHolder, author';

export const AllThingsReact = ({ collection, steps = 20 }) => {
  const [things, setThings] = useState([]);
  const [pages, setPages] = useState(0);
  const [total, setTotal] = useState(0);

  const typeRef = useRef(null);
  const textRef = useRef(null);
  const allThingsNumRef = useRef(1);
  const sortorder = useRef('asc');
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e) => {
    if (e.target.innerText === '>' && allThingsNumRef.current < pages) {
      allThingsNumRef.current = allThingsNumRef.current + 1;
      await handleFilter();
    } else if (e.target.innerText === '>>' && allThingsNumRef.current + 1 < pages) {
      allThingsNumRef.current = pages;
      await handleFilter();
    } else if (e.target.innerText === '<' && allThingsNumRef.current > 1) {
      allThingsNumRef.current = allThingsNumRef.current - 1;
      await handleFilter();
    } else if (e.target.innerText === '<<' && allThingsNumRef.current >= 2) {
      allThingsNumRef.current = 1;
      await handleFilter();
    }
  };

  const handleFilter = async () => {
    const postObj = {
      page: {
        size: steps,
        number: allThingsNumRef.current
      },
      fields,
      include
    };

    if (textRef.current?.value && typeRef.current?.value) {
      postObj['filter'] = {
        q: textRef.current.value,
        classifications: {
          in: {
            withSubtree: [typeRef.current.value]
          }
        }
      };
    } else if (textRef.current?.value) {
      postObj['filter'] = {
        q: textRef.current.value
      };
    } else if (typeRef.current?.value) {
      postObj['filter'] = {
        classifications: {
          in: {
            withSubtree: [typeRef.current.value]
          }
        }
      };
    }

    postObj['sort'] = `${sortorder.current === 'asc' ? '' : '-'}advanced_attribute_internal_content_score`;

    const res = await fetch(epUrl(collection, false), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(postObj)
    });
    let data = await res.json();

    setTotal(data.meta.total);
    setPages(data.meta.pages);
    const newData = addNewType(data['@graph']);
    const newPublisherData = addPublisher(newData);
    setThings(newPublisherData);
    setIsLoading(false);
  };

  const fetchStuff = async (collection, page) => {
    const postObj = {
      page: {
        size: steps,
        number: page
      },
      fields,
      include
    };
    if (textRef.current?.value) {
      postObj['filter'] = {
        q: textRef.current.value
      };
    }
    if (typeRef.current?.value) {
      postObj['filter'] = {
        classifications: {
          in: {
            withSubtree: [typeRef.current.value]
          }
        }
      };
    }
    if (textRef.current?.value && typeRef.current?.value) {
      postObj['filter'] = {
        q: textRef.current.value,
        classifications: {
          in: {
            withSubtree: [typeRef.current.value]
          }
        }
      };
    }

    postObj['sort'] = `${sortorder.current === 'asc' ? '' : '-'}${'advanced_attribute_internal_content_score'}`;
    const res = await fetch(epUrl(collection, false), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(postObj)
    });
    let data = await res.json();

    const newData = addNewType(data['@graph']);
    const newPublisherData = addPublisher(newData);
    setTotal(data.meta.total);
    setPages(data.meta.pages);
    setThings(newPublisherData);
    setIsLoading(false);
  };

  const addNewType = (arr) => {
    return arr.map((item) => {
      item['newType'] = item['type'] || item['@type'][item['@type'].length - 1].split(':')[1];
      return item;
    });
  };

  const sortBy = async () => {
    setIsLoading(true);
    sortorder.current = sortorder.current === 'asc' ? 'desc' : 'asc';
    allThingsNumRef.current = 1;
    await fetchStuff(collection, 1);
  };

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      await fetchStuff(collection, 1);
    })();
  }, [collection]);

  const addPublisher = (data) => {
    return data.map((thing) => {
      thing['pub'] = thing?.sdPublisher
        ? thing?.sdPublisher?.[0]?.name
        : thing?.copyrightHolderOrSdPublisher
          ? thing?.copyrightHolderOrSdPublisher?.[0]?.name
          : thing?.copyrightHolder
            ? thing?.copyrightHolder?.[0]?.name
            : thing?.author
              ? thing?.author?.[0].name
              : '';

      return thing;
    });
  };

  return (
    <div className='w-full'>
      <nav
        className='flex flex-col gap-3 py-2 md:flex-row md:flex-wrap md:items-center md:justify-between'
        aria-label='Table navigation'
      >
        <div className='flex w-full flex-col gap-2 sm:flex-row sm:items-center md:w-auto md:gap-3'>
          <span className='text-sm font-normal text-gray-500 dark:text-gray-400'>
            <span className='font-semibold text-gray-900 dark:text-white'>{`${(allThingsNumRef.current - 1) * steps + 1}-${
              allThingsNumRef.current * steps > total ? total : allThingsNumRef.current * steps
            }`}</span>{' '}
            von <span className='font-semibold text-gray-900 dark:text-white'>{total.toLocaleString("de-DE")}</span>
          </span>

          <select
            ref={typeRef}
            className='w-full rounded-lg border border-gray-300 bg-gray-50 p-1 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 sm:w-auto dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500'
            aria-labelledby='Inhaltstypen'
            onChange={async (e) => {
              e.preventDefault();
              setIsLoading(true);
              allThingsNumRef.current = 1;
              await handleFilter();
            }}
          >
            <option value=''>Alle</option>
            {Object.entries(contentClassifications).map(([key, value]) => {
              return (
                <option key={key} value={value}>
                  {key}
                </option>
              );
            })}
          </select>

          <input
            ref={textRef}
            type='text'
            className='w-full rounded-lg border border-gray-300 bg-gray-50 p-1 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 sm:w-auto dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500'
            placeholder='Filtern nach Name'
            onChange={async (e) => {
              e.preventDefault();
              setIsLoading(true);
              allThingsNumRef.current = 1;
              await handleFilter();
            }}
          />

          {isLoading && <LoaderReact />}
        </div>
        <ul className='inline-flex h-8 -space-x-px self-start text-sm rtl:space-x-reverse md:self-auto'>
          <li>
            <a
              onClick={async (e) => {
                e.preventDefault();
                setIsLoading(true);
                await handleClick(e);
              }}
              href='#'
              className={`ms-0 flex h-8 items-center justify-center rounded-s-lg border border-gray-300 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white`}
            >
              {'<<'}
            </a>
          </li>
          <li>
            <a
              onClick={async (e) => {
                e.preventDefault();
                setIsLoading(true);
                await handleClick(e);
              }}
              href='#'
              className={`ms-0 flex h-8 items-center justify-center border border-gray-300 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white`}
            >
              {'<'}
            </a>
          </li>
          <li>
            <span
              aria-current={'page'}
              className={`flex h-8 items-center justify-center border border-gray-300 bg-white px-3 font-bold leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white`}
            >
              {allThingsNumRef.current}
            </span>
          </li>
          <li>
            <a
              onClick={async (e) => {
                e.preventDefault();
                if (pages > allThingsNumRef.current) {
                  setIsLoading(true);
                  await handleClick(e);
                }
              }}
              href='#'
              className='flex h-8 items-center justify-center border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
            >
              {'>'}
            </a>
          </li>
          <li>
            <a
              onClick={async (e) => {
                e.preventDefault();
                if (pages > allThingsNumRef.current + 1) {
                  setIsLoading(true);
                  await handleClick(e);
                }
              }}
              href='#'
              className='flex h-8 items-center justify-center rounded-e-lg border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
            >
              {'>>'}
            </a>
          </li>
        </ul>
      </nav>

      <Table className='w-full text-sm text-muted-foreground'>
        <TableHeader className='bg-muted/50 text-foreground'>
          <TableRow>
            <TableHead className='px-2! py-1!'>#</TableHead>
            <TableHead className='min-w-[75px] px-2! py-1!'>
              <span className='inline-flex items-center gap-1'>Score
              <a
                href='#'
                className='inline-block hover:cursor-pointer'
                onClick={(e) => {
                  e.preventDefault();
                  sortBy();
                }}
              >
                <svg
                  className='ms-1.5 size-4'
                  aria-hidden='true'
                  xmlns='http://www.w3.org/2000/svg'
                  fill={sortorder.current === 'asc' ? 'currentColor' : 'rgb(160, 201, 109)'}
                  viewBox='0 0 24 24'
                >
                  <path d='M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z' />
                </svg>
              </a></span>
            </TableHead>
            <TableHead className='px-2! py-1!'>Typ</TableHead>
            <TableHead className='px-2! py-1!'>Name</TableHead>
            <TableHead className='hidden px-2! py-1! md:table-cell'>Rechteinhaber</TableHead>
            <TableHead className='hidden px-2! py-1! md:table-cell'>Lizenz</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {things.length > 0 ? (
            things.map((thing, key) => {
              return (
                <TableRow key={key}>
                  <TableCell className='px-2! py-1!'>{(allThingsNumRef.current - 1) * steps + key + 1}</TableCell>
                  <TableCell className='px-2! py-1!'>
                    {'dc:contentScore' in thing && thing['dc:contentScore'].length > 0
                      ? thing['dc:contentScore'][0].value
                      : 0}
                  </TableCell>
                  <TableCell className='px-2! py-1!'>
                    {thing['newType'] === 'Gastronomischer Betrieb' ? 'Gastro' : thing['newType']}
                  </TableCell>
                  <TableCell className='px-2! py-1!'>
                    <a
                      className='text-primary hover:underline'
                      href={`https://data.bayerncloud.digital/things/${thing['@id']}`}
                      target='_blank'
                      rel='noreferrer'
                    >
                      {thing['name']}
                    </a>
                  </TableCell>

                  <TableCell className='hidden px-2! py-1! md:table-cell'>{thing['pub']}</TableCell>
                  <TableCell className='hidden px-2! py-1! md:table-cell'>{thing['copyrightNotice']}</TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan={6} className='p-2!'>
                Keine Daten vorhanden
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

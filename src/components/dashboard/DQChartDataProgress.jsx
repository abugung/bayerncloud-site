import { useState, useEffect } from 'react';
import { Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { epUrl, monthNames } from '@/lib/utils';
import { useDarkMode } from '@/hooks/useDarkMode';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    let lineChartData = [];
    let barChartData = [];

    payload.forEach((entry) => {
      if (entry.dataKey === 'cumulativeNotOpenData' || entry.dataKey === 'cumulativeOpenData') {
        lineChartData.push(entry);
      } else {
        barChartData.push(entry);
      }
    });

    return (
      <div className='rounded-lg border bg-white p-4 shadow-lg'>
        <p className='mb-2 font-bold text-black'>{label}</p>
        {lineChartData.map((entry, index) => {
          const germanName = entry.dataKey === 'cumulativeNotOpenData' ? 'Entwicklung Gesamtdatenbestand' : 'davon Open Data';

          return (
            <p key={`line-${index}`} style={{ color: entry.color }}>
              {germanName}: {entry.value.toLocaleString('de-DE')}
            </p>
          );
        })}
        {barChartData.length > 0 && (
          <>
            <p className='mb-1 mt-2 font-semibold text-black'>Neu in diesem Monat:</p>
            {barChartData.map((entry, index) => {
              const germanName = entry.dataKey === 'notOpendata' ? 'Closed Data' : 'Open Data';
              return (
                <p key={`bar-${index}`} style={{ color: entry.color }}>
                  {germanName}: {entry.value.toLocaleString('de-DE')}
                </p>
              );
            })}
          </>
        )}
      </div>
    );
  }
  return null;
};

export const DQChartDataProgress = ({ collectionId }) => {
  const [data, setData] = useState([]);
  const isDark = useDarkMode();

  const fetchAllPages = async (url, filterParams) => {
    let allResults = [];
    let nextUrl = null;
    let currentPage = 1;

    do {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: { size: 10000, number: currentPage },
          ...filterParams
        })
      });

      const data = await response.json();
      allResults = [...allResults, ...(data['@graph'] || [])];

      if (data.links?.next) {
        try {
          const nextUrlObj = new URL(data.links.next);
          const pageParam = nextUrlObj.searchParams.get('page[number]');
          currentPage = pageParam ? parseInt(pageParam) : currentPage + 1;
          nextUrl = epUrl(collectionId, false);
        } catch (e) {
          nextUrl = null;
        }
      } else {
        nextUrl = null;
      }
    } while (nextUrl);

    return allResults;
  };

  const totalDataFetch = () =>
    fetchAllPages(epUrl(collectionId, false), {
      filter: {
        classifications: {
          notIn: {
            withSubtree: ['2cfb6c23-15ff-4774-9440-0860ee17f4fa'] // Organisation
          }
        }
      },
      fields: '@id, dct:created',
      sort: 'dct:created'
    });

  const openDataFetch = () =>
    fetchAllPages(epUrl(collectionId, false), {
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
      fields: '@id, dct:created',
      sort: 'dct:created'
    });

  useEffect(() => {
    Promise.all([totalDataFetch(), openDataFetch()])
      .then(([totalData, openData]) => {
        let cumulativeOpenData = 0;
        let cumulativeNotOpenData = 0;

        const monthlyData = new Map();

        const getYearMonthKey = (date) => {
          const year = date.getFullYear();
          const month = date.getMonth() + 1;
          return `${year}-${month}`;
        };

        totalData.forEach((item) => {
          const date = new Date(item['dct:created']);
          const key = getYearMonthKey(date);

          if (!monthlyData.has(key)) {
            monthlyData.set(key, {
              year: date.getFullYear(),
              month: date.getMonth() + 1,
              opendata: 0,
              totaldata: 0
            });
          }
          monthlyData.get(key).totaldata++;
        });

        openData.forEach((item) => {
          const date = new Date(item['dct:created']);
          const key = getYearMonthKey(date);

          if (monthlyData.has(key)) {
            monthlyData.get(key).opendata++;
          }
        });

        const combinedData = Array.from(monthlyData.values())
          .sort((a, b) => {
            if (a.year === b.year) {
              return a.month - b.month;
            }
            return a.year - b.year;
          })
          .map((item) => {
            cumulativeOpenData += item.opendata;
            cumulativeNotOpenData += item.totaldata;

            return {
              month: item.month,
              year: item.year,
              monthName: `${monthNames[item.month]} ${item.year}`,
              opendata: item.opendata,
              notOpendata: item.totaldata - item.opendata,
              cumulativeOpenData,
              cumulativeNotOpenData
            };
          });

        setData(combinedData);
      })
      .catch((error) => console.log(error));
  }, [collectionId]);

  return (
    <Card className='flex flex-col'>
      <div className='flex flex-col gap-2 md:flex-row md:items-center md:justify-between'>
        <CardHeader>
          <CardTitle className='mb-0! text-lg'>Entwicklung Gesamtdatenbestand und Open Data</CardTitle>
          <CardDescription>Historie der Datenimporte in die BayernCloud Tourismus</CardDescription>
        </CardHeader>
      </div>

      <CardContent className='px-2 sm:px-6'>
        <p className='mb-8 text-sm font-extralight 2xl:text-base'>
          Die Grafik veranschaulicht die Entwicklung des gesamten Datenbestandes sowie des Open-Data-Bestandes seit Importbeginn in die
          BayernCloud Tourismus. Das integrierte Balkendiagramm gibt zusätzlich einen detaillierten Überblick über den Importstatus in den
          verschiedenen Monaten. Das Diagramm gibt somit eine klare Übersicht darüber, wie sich der Datenbestand entwickelt und welche
          Fortschritte speziell im Bereich Open Data gemacht wurden.
        </p>
        <div className='w-full'>
          {data.length === 0 ? (
            <div className='flex h-full items-center justify-center text-sm text-muted-foreground'>
              Lade...
            </div>
          ) : (
            <ResponsiveContainer width='100%' height={350}>
              <ComposedChart
                data={data}
                margin={{
                  left: 0,
                  right: 12,
                top: 8
              }}
            >
              <CartesianGrid strokeDasharray='3 3' opacity={isDark ? 0.25 : 0.5} vertical={false} />
              <XAxis
                dataKey='monthName'
                style={{
                  fontSize: '0.7rem'
                }}
                tickLine={false}
                axisLine={false}
                angle={-45}
                textAnchor='end'
                height={60}
                interval={0}
                tickFormatter={(value) => {
                  const [month, year] = value.split(' ');
                  return `${month} '${year.slice(2)}`;
                }}
              />
              <YAxis
                style={{
                  fontSize: '0.7rem'
                }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => value.toLocaleString("de-DE")}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type='monotone'
                dataKey='cumulativeNotOpenData'
                stroke={`${isDark ? '#a0c96d' : '#001f47'}`}
                strokeWidth={2}
                name='Entwicklung Gesamtdatenbestand'
                dot={{ r: 2 }}
                activeDot={{ r: 4 }}
              />
              <Area
                type='monotone'
                dataKey='cumulativeOpenData'
                stroke='#21b5ea'
                fill={`${isDark ? '#a0c96d' : '#d3ddf2'}`}
                strokeWidth={2}
                name='davon Open Data'
                dot={{ r: 2 }}
                activeDot={{ r: 4 }}
              />
              <Bar dataKey='notOpendata' stackId='a' fill={`${isDark ? '#a0c96d' : '#001f47'}`} name='Closed Data' />
              <Bar dataKey='opendata' stackId='a' fill='#21b5ea' name='Open Data' />
            </ComposedChart>
          </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const responseExample1 = {
  '@id': 'a8f59aa5-3746-4141-bafc-9f2f3e339c54',
  '@type': ['Intangible', 'dcls:ParkingCapacity'],
  'dc:multilingual': false,
  'dc:translation': ['de'],
  'dc:classification': [
    {
      '@id': 'e6e68052-56f2-4b21-a7ae-45364d16851e',
      '@type': 'skos:Concept'
    }
  ],
  name: 'Wohnmobil Stellplatz Am Pflegerspitz',
  about: [
    {
      '@id': 'e4100eda-3bb7-462b-8e50-4c7246e584ef',
      '@type': ['Place', 'TouristAttraction', 'dcls:POI']
    }
  ],
  'dcls:capacity': {
    '@type': 'dc:timeseries',
    'dc:entityUrl': 'https://data.bayerncloud.digital/api/v4/things/a8f59aa5-3746-4141-bafc-9f2f3e339c54/dcls_capacity/'
  },
  'dcls:occupancy': {
    '@type': 'dc:timeseries',
    'dc:entityUrl': 'https://data.bayerncloud.digital/api/v4/things/a8f59aa5-3746-4141-bafc-9f2f3e339c54/dcls_occupancy/'
  },
  'dcls:occupancyRate': {
    '@type': 'dc:timeseries',
    'dc:entityUrl': 'https://data.bayerncloud.digital/api/v4/things/a8f59aa5-3746-4141-bafc-9f2f3e339c54/dcls_occupancy_rate/'
  },
  'dcls:currentCapacity': 45.0,
  'dcls:currentOccupancy': 10.0,
  'dcls:currentOccupancyRate': 23.0,
  'cc:license': 'https://creativecommons.org/publicdomain/zero/1.0/',
  sdLicense: 'https://creativecommons.org/publicdomain/zero/1.0/',
  copyrightNotice: 'CC0',
  'dc:slug': 'wohnmobil-stellplatz-am-pflegerspitz-1'
};

export const AuslastungsdatenTabs = () => {
  return (
    <Tabs defaultValue='query' className='w-full'>
      <TabsList>
        <TabsTrigger value='query'>Verknüpfte Inhalte</TabsTrigger>
        <TabsTrigger value='query2'>Eingeschränkte Felder</TabsTrigger>
        <TabsTrigger value='timeline'>Zeitreihen einschränken</TabsTrigger>
        <TabsTrigger value='response'>Response Example</TabsTrigger>
      </TabsList>
      <TabsContent value='query'>
        <Card>
          <CardHeader>
            <CardTitle>Abfrage mit verknüpften Inhalten</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className='rounded-lg bg-muted p-4 text-xs'>
              <code className='language-http'>GET BASE_URL/endpoints/list_occupancy?include=about</code>
            </pre>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value='query2'>
        <Card>
          <CardHeader>
            <CardTitle>Abfrage mit eingeschränkten Feldern</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className='rounded-lg bg-muted p-4 text-xs'>
              <code className='language-http'>
                GET
                BASE_URL/endpoints/list_occupancy?fields=name,capacity,dcls:currentOccupancy,about.geo.longitude,about.geo.latitude
              </code>
            </pre>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value='timeline'>
        <Card>
          <CardHeader>
            <CardTitle>Zeitreihen einschränken</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className='rounded-lg bg-muted p-4 text-xs'>
              <code className='language-http'>
                GET BASE_URL/things/ded054a7-489e-4401-8d78-6795a9cbc48a/dcls_occupancy?time[in][min]=2023-11-04T00:00Z&time[in][max]=2023-11-27T23:55Z
              </code>
            </pre>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value='response'>
        <Card>
          <CardHeader>
            <CardTitle>Beispielantwort</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className='rounded-lg bg-muted p-4 text-xs'>
              <code className='language-json'>{JSON.stringify(responseExample1, null, 2)}</code>
            </pre>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};

export const PaginationExample = ({ response }) => {
  return (
    <>
      <h3 className='font-medium'>Beispielantwort mit Pagination:</h3>
      <pre className='mt-3 overflow-x-auto rounded-lg bg-gray-100 p-4 text-xs dark:bg-[#001f47]'>
        <code className='language-json'>{JSON.stringify(response, null, 2)}</code>
      </pre>
    </>
  );
};

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TabAllgemein } from './TabAllgemein';
import { TabDatenlizenzvertrag } from './TabDatenlizenzvertrag';
import { TabDatenmanagement } from './TabDatenmanagement';
import { TabRechtliches } from './TabRechtliches';
import { TabTechnisches } from './TabTechnisches';

export const FaqComponent = () => {
  return <FaqTabs />;
};

const FaqTabs = () => {
  return (
    <Tabs defaultValue='allgemein' className='w-full'>
      <TabsList className='inline-flex h-auto flex-wrap items-center justify-start'>
        <TabsTrigger value='allgemein'>Allgemein</TabsTrigger>
        <TabsTrigger value='datenmanagement'>Datenmanagement</TabsTrigger>
        <TabsTrigger value='rechtliches-und-open-data'>Rechtliches und Open Data</TabsTrigger>
        <TabsTrigger value='datenlizenzvertrag'>Datenlizenzvertrag</TabsTrigger>
        <TabsTrigger value='technische-details'>Technische Details & Datennutzung</TabsTrigger>
      </TabsList>
      <div className='mt-6'>
        <TabsContent value='allgemein'>
          <TabAllgemein />
        </TabsContent>
        <TabsContent value='datenmanagement'>
          <TabDatenmanagement />
        </TabsContent>
        <TabsContent value='rechtliches-und-open-data'>
          <TabRechtliches />
        </TabsContent>
        <TabsContent value='datenlizenzvertrag'>
          <TabDatenlizenzvertrag />
        </TabsContent>
        <TabsContent value='technische-details'>
          <TabTechnisches />
        </TabsContent>
      </div>
    </Tabs>
  );
};

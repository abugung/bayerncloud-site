// @ts-check
import { Button } from '@/components/ui/button';
import { LinkKontakt } from '@/components/widgets/LinkKontakt';
import { Icon } from '@iconify/react';

export const prerender = true;

export const CollectionSearchForm = ({ handleSearchClick, lookupError, setLookupError, isResolving, defaultValue }) => {
  return (
    <form
      method='POST'
      className='mb-8 mt-8 flex max-w-(--breakpoint-xl) flex-1 flex-row items-center gap-2'
      onSubmit={(e) => handleSearchClick(e)}
    >
      <div className='w-full'>
        <label htmlFor='helper-text' className='mb-2 flex flex-row justify-between text-sm font-medium text-gray-900 dark:text-white'>
          <span>Dashboard-ID</span>
        </label>
        <input
          onFocus={() => setLookupError('')}
          type='text'
          name='collection_id'
          id='helper-text'
          aria-describedby='helper-text-explanation'
          className={`block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500  dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500 ${
            lookupError ? 'border-2 border-red-500! focus:border-gray-300' : ''
          }`}
          placeholder='Dashboard-ID'
          defaultValue={defaultValue}
        />
        <div id='helper-text-explanation' className='flex flex-row items-center justify-between'>
          <div className='my-2 flex flex-row gap-1 text-sm text-gray-500 dark:text-gray-400'>
            <Icon icon='mdi:info-outline' width={16} height={16} id='clickable' className='text-foreground' />
            <div className='text-xs'>
              Ihr braucht eine Dashboard-ID zur Auswertung eurer Daten? <LinkKontakt text='Einfach beantragen' />.
            </div>
          </div>
          <div>{lookupError && <span className='text-sm text-red-500'>{lookupError}</span>}</div>
        </div>
      </div>
      <Button type='submit' variant='secondary' disabled={isResolving}>
        {isResolving ? '...' : 'OK'}
      </Button>
    </form>
  );
};

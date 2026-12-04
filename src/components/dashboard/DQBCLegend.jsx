import { bcClassificationsMappings } from '@/lib/bcClassificationsMappings';

export const prerender = true;

export const DQBCLegend = () => {
  return (
    <ul className="mt-12 flex flex-col gap-0 text-sm sm:mt-0">
      {bcClassificationsMappings.map(({ name, colorCode, colorName }) => {
        return (
          <li key={colorCode}>
            <div className="flex flex-row items-center gap-1">
              <span className={`mr-2 inline-block size-4 border border-gray-200 dark:border-gray-700 ${colorName}`} />
              <span className="text-bayern-gray">{name}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

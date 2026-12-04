import { contentScoreAllColors } from '@/lib/utils';
import { useCallback, useEffect, useState } from 'react';

export const prerender = true;

export const DQContentScore = ({ min, max, total, type, collection, whitelist }) => {
  const [count, setCount] = useState(0);

  const fetchScore = useCallback(async () => {
    const json = await fetch(`/api/dq-content-score.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ collection, min, max, whitelist })
    });
    const result = await json.json();
    setCount(result.data);
  }, [collection, min, max]);

  useEffect(() => {
    (async () => {
      await fetchScore();
    })();
  }, [fetchScore]);

  const colorClass = contentScoreAllColors(type);

  return (
    <div
      className={`${colorClass} m-1 rounded-full border border-gray-600 p-2 transition-colors hover:border-gray-300 hover:bg-slate-600 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/30 sm:m-2 md:p-4`}
    >
      <div className={`m-0 flex size-16 flex-col items-center justify-center gap-1 text-sm sm:size-20 md:size-24 lg:size-28`}>
        <span className={`text-lg font-semibold text-white sm:text-xl`}>{count ? count.toLocaleString("de-DE") : 0}</span>
        <span className='text-xs text-[whitesmoke]'>
          {((count * 100) / total).toFixed(1)}
          {'% '}
        </span>
      </div>
    </div>
  );
};

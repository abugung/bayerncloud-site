import { LoaderReact } from '@/components/shared/feedback/LoaderReact';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

export const prerender = true;

export const DQBCDoughnut = ({ data, isLoading }) => {
  return (
    <div className="relative h-[225px] max-w-[375px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={90}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => value.toLocaleString('de-DE')} />
        </PieChart>
      </ResponsiveContainer>
      {isLoading && (
        <div role="status" className="absolute top-[50%] flex w-full items-center justify-center">
          <LoaderReact />
        </div>
      )}
    </div>
  );
};

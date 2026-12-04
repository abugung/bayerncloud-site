import { useDarkMode } from "@/hooks/useDarkMode";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? "start" : "end"} dominantBaseline="central">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length && payload[0]?.payload) {
    return (
      <div className="rounded-md bg-gray-800 px-4 py-2 text-white" key={label}>
        <p className="my-2">{`${payload[0].payload.name}`}</p>
        <p>{payload[0].payload.value.toLocaleString("de-DE")}</p>
      </div>
    );
  }
  return null;
};

export const PieReChartComponent = ({ allData, otherData, desc1, desc2 }) => {
  const isDark = useDarkMode();

  const data = [
    { name: desc1, value: allData - otherData, fill: isDark ? "#008ecf" : "#001f47" },
    { name: desc2, value: otherData, fill: "#21b5ea" },
  ];

  return (
    <div className="flex w-full flex-col items-center">
      {allData === 0 && otherData === 0 ?
        <p className="my-4 text-center text-gray-500 dark:text-gray-400">Keine Daten vorhanden!</p>
      : <ResponsiveContainer width="100%" height="100%" className="min-h-[330px] min-w-[330px]">
          <PieChart width={350} height={250}>
            <Legend
              align="center"
              verticalAlign="bottom"
              wrapperStyle={{ paddingTop: "16px" }}
              formatter={(value) => {
                // Read the number from our own data: the shape of the legend
                // entry's payload differs between recharts versions.
                const payloadValue = data.find((d) => d.name === value)?.value;
                if (typeof payloadValue === "number") {
                  if (value === "mit Open Data-Bild")
                    return (
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        <span>{payloadValue.toLocaleString("de-DE")}</span> {`${value}`}
                      </span>
                    );
                  if (value === "ohne Open Data-Bild")
                    return (
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        <span>{payloadValue.toLocaleString("de-DE")}</span> {`${value}`}
                      </span>
                    );
                }
                return value;
              }}
            />
            <Tooltip cursor={{ fill: "transparent" }} content={CustomTooltip as any} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              startAngle={-270}
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={120}
              fill="red"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      }
    </div>
  );
};

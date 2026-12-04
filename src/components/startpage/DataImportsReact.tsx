import { Area, Bar, ComposedChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { useDarkMode } from "@/hooks/useDarkMode";
import { useEffect, useState } from "react";

const MONTH_NAMES = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sept", "Okt", "Nov", "Dez"];

type Snapshot = {
  year: number;
  month: number;
  day: number;
  totalData: number | null;
};

export function DataImportsReact() {
  const isDark = useDarkMode();
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);

  useEffect(() => {
    fetch(`/api/bct-global.json`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          setSnapshots(json.data);
        }
      })
      .catch(() => {});
  }, []);

  // Aggregate to one entry per month (take last day of each month)
  const monthlyMap = new Map<string, number>();
  for (const s of snapshots) {
    if (s.totalData == null) continue;
    const key = `${s.year}-${String(s.month).padStart(2, "0")}`;
    monthlyMap.set(key, s.totalData);
  }

  const sortedKeys = Array.from(monthlyMap.keys()).sort();
  const chartData = sortedKeys.map((key, index) => {
    const [year, month] = key.split("-");
    const value = monthlyMap.get(key)!;
    const prevValue = index > 0 ? (monthlyMap.get(sortedKeys[index - 1]) ?? value) : value;
    const diff = value - prevValue;
    return {
      name: `${MONTH_NAMES[parseInt(month) - 1]} ${year}`,
      Gesamt: value,
      Differenz: index === 0 || diff < 0 ? 0 : diff,
    };
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-md bg-gray-800 px-4 py-2 text-white" key={label}>
          <p className="mb-2">{`${payload[0].payload.name}`}</p>
          <div className="text-sm">
            <span>Gesamt: </span>
            <span>{payload[0].payload.Gesamt.toLocaleString("de-DE")}</span>
          </div>
          <div className="text-sm">
            <span>Zuwachs: </span>
            <span>{payload[0].payload.Differenz.toLocaleString("de-DE")}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[400px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          width={500}
          height={330}
          data={chartData}
          margin={{
            top: 0,
            right: 10,
            bottom: 30,
            left: -5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" opacity={isDark ? 0.25 : 0.5} vertical={false} />
          <XAxis
            dataKey="name"
            dy={10}
            height={40}
            tick={{ fontSize: "0.7rem" }}
            interval="preserveStartEnd"
            tickFormatter={(value) => {
              const [month, year] = value.split(" ");
              return `${month} ${year.slice(-2)}`;
            }}
          />
          <YAxis
            style={{
              fontSize: "0.7rem",
            }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => value.toLocaleString("de-DE")}
            domain={[0, 500000]}
          />
          <Tooltip cursor={{ fill: "transparent" }} content={CustomTooltip as any} />
          <Legend
            verticalAlign="top"
            height={36}
            wrapperStyle={{
              paddingTop: "10px",
              bottom: "1px",
              fontSize: "16px",
            }}
          />
          <Bar dataKey="Gesamt" barSize={6} fill="#008ecf" />
          <Area type="monotone" dataKey="Differenz" stroke="#007a62" fill="#a0c96d" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

import { LoaderReact } from "@/components/shared/feedback/LoaderReact";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorBoundary } from "@/components/shared/feedback/ErrorBoundary";
import { useDarkMode } from "@/hooks/useDarkMode";
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from "recharts";

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: {
      GesamtdatenReal: number;
      OpenDataReal: number;
    };
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          backgroundColor: "#1f2937",
          border: "none",
          borderRadius: "6px",
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
          padding: "8px",
        }}
      >
        <p style={{ color: "#fff", fontWeight: 600, marginBottom: "4px" }}>{label}</p>
        {payload.map((entry, index: number) => (
          <p key={index} style={{ color: "#fff", margin: "0" }}>
            {entry.name}:{" "}
            {entry.name === "Gesamtdaten" ? entry.payload.GesamtdatenReal.toLocaleString("de-DE") : entry.payload.OpenDataReal.toLocaleString("de-DE")}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function TotalAndOpenDataContent() {
  const isDark = useDarkMode();

  const [chartData, setChartData] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isBrowser, setIsBrowser] = React.useState(false);
  const [maxValue, setMaxValue] = React.useState(65000);

  React.useEffect(() => {
    setIsBrowser(true);
  }, []);

  React.useEffect(() => {
    if (!isBrowser) return;
    setIsLoading(true);
    fetch("/api/totalAndOpenData.json")
      .then((response) => response.json())
      .then((data) => {
        setChartData(data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [isBrowser]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Anzahl Datensätze Gesamt/Open Data</CardTitle>
        <CardDescription>Sortiert anhand ausgewählter Inhaltstypen</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ?
          <div role="status" className="flex w-full items-center justify-center py-16">
            <LoaderReact />
          </div>
        : <div style={{ width: "100%", height: "325px" }}>
            {isBrowser && chartData.length > 0 && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 0, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={isDark ? 0.25 : 0.5} vertical={false} />
                  <XAxis
                    dataKey="name"
                    angle={-15}
                    textAnchor="end"
                    height={80}
                    dy={10}
                    tick={{ fontSize: "0.7rem" }}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    type="number"
                    allowDataOverflow={false}
                    domain={[0, 65000]}
                    style={{
                      fontSize: "0.7rem",
                    }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => value.toLocaleString("de-DE")}
                    ticks={[0, 10000, 20000, 30000, 40000, 50000, 60000, 65000]}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    wrapperStyle={{
                      paddingTop: "0px",
                      bottom: "1px",
                      fontSize: "16px",
                    }}
                  />
                  <Bar dataKey="Gesamtdaten" fill={isDark ? "#008ecf" : "#001f47"}>
                    <LabelList
                      position="top"
                      offset={8}
                      className="fill-foreground"
                      fontSize={11}
                      dataKey="GesamtdatenReal"
                      formatter={(value: any) => value?.toLocaleString?.("de-DE") || "0"}
                    />
                  </Bar>
                  <Bar dataKey="OpenData" fill="#21b5ea">
                    <LabelList
                      position="top"
                      offset={8}
                      className="fill-foreground"
                      fontSize={11}
                      dataKey="OpenDataReal"
                      formatter={(value: any) => value?.toLocaleString?.("de-DE") || "0"}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        }
      </CardContent>
    </Card>
  );
}

export function TotalAndOpenData() {
  return (
    <ErrorBoundary>
      <TotalAndOpenDataContent />
    </ErrorBoundary>
  );
}

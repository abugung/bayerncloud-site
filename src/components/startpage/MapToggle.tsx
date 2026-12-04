import { useState } from "react";
import { LandkreisMap } from "./LandkreisMap";
import { HeatmapLandkreis } from "./HeatmapLandkreis";
import { LoaderReact } from "@/components/shared/feedback/LoaderReact";

export const MapToggle = () => {
  const [activeMap, setActiveMap] = useState("landkreis"); // 'landkreis' or 'heatmap'
  const [isLoading, setIsLoading] = useState(true);
  const [landkreisData, setLandkreisData] = useState<unknown[] | undefined>(undefined);
  const [heatmapData, setHeatmapData] = useState(null);

  const handleMapLoad = (mapType, data) => {
    setIsLoading(false);
    if (mapType === "landkreis") {
      setLandkreisData(data);
    } else if (mapType === "heatmap") {
      setHeatmapData(data);
    }
  };

  return (
    <div className="flex flex-col items-center w-full gap-4">
      <div className="w-full h-full">
        {activeMap === "landkreis" ?
          <LandkreisMap onLoad={handleMapLoad} initialData={landkreisData} />
        : <HeatmapLandkreis onLoad={handleMapLoad} initialData={heatmapData} />}
      </div>
      <div className="flex gap-4 text-center font-normal">
        <button
          onClick={() => {
            !landkreisData && setIsLoading(true);
            setActiveMap("landkreis");
          }}
          className={`hover:text-primary text-sm transition-colors ${
            activeMap === "landkreis" ? "text-primary underline" : "text-muted-foreground"
          }`}
          disabled={isLoading === true}
        >
          <div className="flex items-center gap-2">
            {isLoading && activeMap === "landkreis" && <LoaderReact />}
            Landkreise
          </div>
        </button>
        <span className="text-muted-foreground">|</span>
        <button
          onClick={() => {
            !heatmapData && setIsLoading(true);
            setActiveMap("heatmap");
          }}
          className={`hover:text-primary text-sm transition-colors ${
            activeMap === "heatmap" ? "text-primary underline" : "text-muted-foreground"
          }`}
          disabled={isLoading === true}
        >
          <div className="flex items-center gap-2">
            {isLoading && activeMap === "heatmap" && <LoaderReact />}
            Heatmap
          </div>
        </button>
      </div>
    </div>
  );
};

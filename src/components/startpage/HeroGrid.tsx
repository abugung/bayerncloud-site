import { IntroSection } from "@/components/startpage/IntroSection";
import { MapToggle } from "@/components/startpage/MapToggle";

export function HeroGrid() {
  return (
    <div className="grid grid-cols-1 gap-12 md:gap-16 lg:grid-cols-[45%_51.5%] lg:gap-12 items-center mb-20">
      {/* Left: Intro Section */}
      <div className="flex flex-col justify-start">
        <IntroSection />
      </div>

      {/* Right: Map */}
      <div className="flex flex-col items-center justify-center w-full h-full mt-8">
        <MapToggle />
        <p className="mt-2 text-center text-sm font-light text-muted-foreground">
          nur Datensätze mit Geo-Koordinaten werden berücksichtigt!
        </p>
      </div>
    </div>
  );
}

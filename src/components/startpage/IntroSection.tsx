import { startpageData } from "@/data/startpage-data";

export function IntroSection() {
  const { intro } = startpageData;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{intro.title}</h1>
        <h2 className="text-lg font-light text-muted-foreground md:text-xl">{intro.subtitle}</h2>
      </div>

      <div className="flex flex-col gap-1.5 text-base leading-relaxed text-foreground md:text-lg">
        {intro.paragraphs.map((paragraph, index) => (
          <p key={index} className="mt-2 first:mt-0">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

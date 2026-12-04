import { useRef, useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Play, Pause, X } from 'lucide-react';

type Feature = {
  id: string;
  label: string;
  videoMP4: string;
  videoWebM: string;
  description: string;
  howItWorksLabel: string;
  steps: string[];
};

const features: Feature[] = [
  {
    id: 'praeferenzen',
    label: 'Suche nach Präferenzen',
    videoMP4: '/entdecke-bayern-app/app-suche-preferenzen.mp4',
    videoWebM: '/entdecke-bayern-app/app-suche-preferenzen.webm',
    description:
      'Auf der Entdecken-Seite bieten wir thematisch strukturierte Empfehlungen, um App-Nutzer passend zu ihren Interessen zu inspirieren.',
    howItWorksLabel: 'So funktioniert die Suche nach Präferenzen:',
    steps: [
      'Auf der Entdecken-Seite befindet sich der Bereich „Aktivitäten" mit der Überschrift "Was willst du erleben"',
      'Dort kann der Nutzer sein Interessengebiet auswählen',
      'Anschließend werden alle thematisch passenden Empfehlungen angezeigt und können durch Scrollen erkundet werden',
    ],
  },
  {
    id: 'ort',
    label: 'Suche nach Ort',
    videoMP4: '/entdecke-bayern-app/app-suche-ort.mp4',
    videoWebM: '/entdecke-bayern-app/app-suche-ort.webm',
    description:
      'Die Nutzer unserer App können gezielt nach Orten suchen – sowohl in neuen Städten als auch im eigenen Umfeld, um Highlights und verborgene Attraktionen zu entdecken.',
    howItWorksLabel: 'So funktioniert die Suche nach Ort:',
    steps: [
      'Über das Lupensymbol in der unteren Navigationsleiste oder auf der Entdecken-Seite wird die Suchfunktion geöffnet und der gewünschte Ort eingegeben',
      'Direkt unter dem Suchfeld erscheinen automatisch passende Vorschläge zum eingegebenen Begriff',
      'Durch Auswahl eines Ortes öffnet sich dieser in der Kartenansicht',
      'In der Kartenansicht können die App-Nutzer einzelne Icons antippen oder durch die ergänzende Liste scrollen, um Attraktionen, Touren sowie Gastronomieangebote zu entdecken',
    ],
  },
  {
    id: 'sehenswuerdigkeit',
    label: 'Suche nach POI',
    videoMP4: '/entdecke-bayern-app/app-suche-sehenswuerdigkeit.mp4',
    videoWebM: '/entdecke-bayern-app/app-suche-sehenswuerdigkeit.webm',
    description:
      'Mit der gezielten Suche nach Sehenswürdigkeiten ermöglichen wir den App-Nutzern konkrete Attraktionen oder bekannte Wahrzeichen schnell zu finden und alle relevanten Informationen direkt aufzurufen.',
    howItWorksLabel: 'So funktioniert die Suche nach einer Sehenswürdigkeit:',
    steps: [
      'Über das Lupensymbol in der unteren Navigationsleiste wird der Name der gewünschten Sehenswürdigkeit eingegeben',
      'Passende Vorschläge erscheinen automatisch während der Eingabe',
      'Durch Auswahl eines Eintrags öffnet sich die entsprechende Detailansicht',
    ],
  },
  {
    id: 'favoriten',
    label: 'Favoriten',
    videoMP4: '/entdecke-bayern-app/app-favoriten.mp4',
    videoWebM: '/entdecke-bayern-app/app-favoriten.webm',
    description:
      'Mit der Favoriten-Funktion ermöglichen wir es den Nutzern ausgewählte Inhalte dauerhaft zu speichern und individuelle Sammlungen anzulegen. Dadurch wird die Reiseplanung übersichtlich und personalisiert.',
    howItWorksLabel: 'So funktioniert das Anlegen und Verwalten von Favoriten:',
    steps: [
      'Es empfiehlt sich, vor dem Speichern von Favoriten zunächst einen passenden Themenordner anzulegen. Dafür wechselt der Nutzer in den Reiter „Favoriten" über das Lesezeichensymbol in der unteren Navigationsleiste. Dort kann über das Plus-Symbol oben rechts ein neuer Ordner erstellt werden.',
      'Anschließend kann der Nutzer nach Orten, Sehenswürdigkeiten oder über Präferenzen suchen',
      'Um einen Inhalt als Favorit zu speichern, tippt der Nutzer auf das Lesezeichensymbol oben rechts in der jeweiligen Ansicht (Kachel- oder Detailansicht)',
    ],
  },
];

function VideoDialog({ mp4, webm, label }: { mp4: string; webm: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (open) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      video.currentTime = 0;
      setPlaying(false);
    }
  }, [open]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-md bg-bayern-himmelblau text-white font-semibold hover:opacity-90 transition-opacity">
          <Play className="h-4 w-4" />
          Video ansehen
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-fit p-0 border-none bg-transparent shadow-none [&>button]:hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{label}</DialogTitle>
        </DialogHeader>
        <div className="relative group cursor-pointer" onClick={togglePlay}>
          <video
            ref={videoRef}
            className="max-h-[85vh] w-auto rounded-lg"
            muted
            playsInline
          >
            <source src={mp4} type="video/mp4" />
            <source src={webm} type="video/webm" />
          </video>
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity ${playing ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}
          >
            <div className="rounded-full bg-bayern-himmelblau/90 p-4 text-white shadow-lg backdrop-blur-xs">
              {playing ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
            </div>
          </div>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="absolute -top-3 -right-3 rounded-full bg-background border border-border p-1.5 shadow-md hover:bg-muted transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </DialogContent>
    </Dialog>
  );
}

export default function AppFeatures() {
  const [activeTab, setActiveTab] = useState(features[0].id);

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-20">
      <TabsList className="mb-4">
        {features.map((f) => (
          <TabsTrigger key={f.id} value={f.id}>
            {f.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {features.map((f) => (
        <TabsContent key={f.id} value={f.id}>
          <div className="sm:pl-4">
            <p className="text-lg text-muted-foreground mb-4">{f.description}</p>
            <p className="font-semibold mb-3">{f.howItWorksLabel}</p>
            <ul className="space-y-2">
              {f.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-bayern-himmelblau font-bold">→</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <VideoDialog mp4={f.videoMP4} webm={f.videoWebM} label={f.label} />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

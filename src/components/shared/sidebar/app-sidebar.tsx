import * as React from "react";
import {
  Plus,
  Minus,
  ExternalLink,
  Info,
  Database,
  PenLine,
  Code,
  LayoutGrid,
  Smartphone,
  Megaphone,
  BookOpen,
  FileCode,
  HelpCircle,
  FileText,
  type LucideIcon,
} from "lucide-react";

import logo from "@/images/only-bayern-logo.png";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuAction,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { getLink } from "@/lib/links-utils";

// Original logo file served from public/ (no screenshot, transparent background).
const HEADER_LOGO_SRC = "/bayern-cloud-logo/bayern-cloud-logo_light-b0999ce9.svg";

interface Anleitung {
  title: string;
  slug: string;
}

interface ApiExample {
  title: string;
  slug: string;
}

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  anleitungen?: Anleitung[];
  apiExamples?: ApiExample[];
  pathname?: string;
}

export function AppSidebar({ anleitungen = [], apiExamples = [], pathname = "", ...props }: AppSidebarProps) {
  // This is sample data.
  const getNavData = () => {
    const data = {
      navMain: [
        {
          type: "separator",
          label: "Prolog",
        },
        {
          title: "Über BCT",
          url: "/ueber-bct",
          icon: Info,
          items: [
            {
              title: "Was ist die BCT?",
              url: "https://tourismus.bayern/destinationsentwicklung/digitale-destinationsentwicklung/bayerncloud-tourismus",
            },
            {
              title: "Datenlieferanten",
              url: "https://tourismus.bayern/artikel/datenlieferanten",
            },
            {
              title: "Datenmanagement",
              url: "https://tourismus.bayern/artikel/datenmanagement",
            },
            {
              title: "Open Data",
              url: "https://tourismus.bayern/artikel/open-data-ueberblick/",
            },
            {
              title: "Use Cases",
              url: "https://tourismus.bayern/artikel/datennutzung/",
            },
            {
              title: "Anbindung von Systemen",
              url: "/ueber-bct/anbindung-von-systemen",
            },
          ],
        },
        {
          title: "Daten in BCT",
          url: "/daten-in-bct",
          icon: Database,
          items: [
            {
              title: "Datensatz",
              url: "/daten-in-bct/datensatz",
            },
            {
              title: "Kategoriebaum",
              url: "/daten-in-bct/kategoriebaum",
            },
            {
              title: "Datenqualitätskriterien",
              url: "/daten-in-bct/datenqualitaetskriterien",
            },
            {
              title: "Datenstandards",
              url: "/daten-in-bct/datenstandards",
            },
          ],
        },
        {
          title: "Datenpflege",
          url: "/daten-liefern/datenpflege",
          icon: PenLine,
          items: [
            {
              title: "Datenpflege-Strategie",
              url: "/daten-liefern/datenpflege/datenpflegestrategie",
            },
            {
              title: "Datenqualität für BCT",
              url: "/daten-liefern/datenpflege/datenqualitaet-fuer-bct",
            },
            {
              title: "KI-Beschreibungstexte",
              url: "/daten-liefern/datenpflege/beschreibungstexte",
            },
            {
              title: "Open Data-Bildmaterial",
              url: "/daten-liefern/datenpflege/open-data-bildmaterial",
            },
            {
              title: "Individuelles Dashboard",
              url: "/daten-liefern/dashboard",
            }
          ],
        },
        {
          type: "separator",
          label: "Daten nutzen",
        },
        {
          title: "API-Dokumentation",
          url: "/daten-nutzen/api",
          icon: Code,
          items: [],
        },
        {
          title: "Widgets",
          url: "/daten-nutzen/widgets",
          icon: LayoutGrid,
          items: [
            {
              title: "Veranstaltungswidget",
              url: "/daten-nutzen/widgets/veranstaltungswidget",
            },
            {
              title: "Kartenwidget",
              url: "/daten-nutzen/widgets/kartenwidget",
            },
            {
              title: "Entdeckerwidget",
              url: "/daten-nutzen/widgets/entdeckerwidget",
            },
            {
              title: "Wintersportwidget",
              url: "/daten-nutzen/widgets/wintersportwidget",
            },
          ],
        },
        {
          title: "App - Entdecke Bayern",
          url: "/daten-nutzen/entdecke-bayern-app",
          icon: Smartphone,
        },
        {
          type: "separator",
          label: "Weitere Ressourcen",
        },
        {
          title: "Teilnahme DZT Kampagnen",
          url: "/teilnahme-dzt-kampagnen",
          icon: Megaphone,
          items: [
            {
              title: "Cultureland Germany",
              url: "/teilnahme-dzt-kampagnen/dzt-cultureland",
            },
            {
              title: "Culinary Germany 2026",
              url: "/teilnahme-dzt-kampagnen/culinary-germany-2026",
            },
            {
              title: "Family and Friends in Nature 2026",
              url: "/teilnahme-dzt-kampagnen/family-friends-nature-2026",
            },
            {
              title: "Weihnachtsmärkte 2026",
              url: "/teilnahme-dzt-kampagnen/weihnachtsmaerkte-2026",
            },
          ],
        },
        {
          title: "BCT Anleitungen",
          url: "/docs/anleitungen",
          icon: BookOpen,
          items: [
            ...anleitungen.map((anleitung) => ({
              title: anleitung.title,
              url: `/docs/anleitungen/${anleitung.slug}`,
            })),
            {
              title: "Auslastungsdaten",
              url: "/docs/anleitungen/auslastungsdaten",
            },
          ],
        },
        {
          title: "API Anfrage Beispiele",
          url: "/docs/api-examples",
          icon: FileCode,
          items: apiExamples.map((example) => ({
            title: example.title,
            url: `/docs/api-examples/${example.slug}`,
          })),
        },
        {
          type: "separator",
          label: "Hilfe",
        },
        {
          title: "FAQ",
          url: "/faq",
          icon: HelpCircle,
        },
        {
          title: "Leitfaden",
          url: getLink("pdf-bct-guide"),
          icon: FileText,
        }
      ],
    };
    return data;
  };

  const data = getNavData();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  const [openItems, setOpenItems] = React.useState<Set<string>>(() => {
    const path = pathname || "";
    // Open the section matching the current page
    if (path) {
      const matchingItem = data.navMain.find(
        (item) =>
          item.items?.length &&
          item.url &&
          (path === item.url || path.startsWith(item.url + "/")),
      );
      if (matchingItem?.title) return new Set([matchingItem.title]);
    }
    return new Set();
  });

  // Restore from localStorage after hydration if no path-based match was found
  React.useEffect(() => {
    if (openItems.size === 0) {
      try {
        const saved = localStorage.getItem("sidebar-open-items");
        if (saved) {
          setOpenItems(new Set(JSON.parse(saved)));
        }
      } catch {}
    }
  }, []);

  const [currentPath, setCurrentPath] = React.useState<string>(pathname || "");

  const handleOpenChange = (title: string, isOpen: boolean) => {
    setOpenItems(() => {
      const newSet = new Set<string>();
      if (isOpen) {
        newSet.add(title);
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("sidebar-open-items", JSON.stringify([...newSet]));
      }
      return newSet;
    });
  };

  const isPathActive = (itemPath: string): boolean => {
    if (!currentPath) return false;
    return currentPath === itemPath || currentPath.startsWith(itemPath + "/");
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="h-auto py-2 group-data-[collapsible=icon]:p-0! group-data-[collapsible=icon]:size-auto!">
              <a href="/" className="no-underline! px-0!">
                <div className="flex flex-row items-center">
                  {/* Querformat-Logo (Bildmarke links, Schriftzug rechts), abgenommen in #36.
                      Original-SVG, 3,52 : 1, bei 40 px Höhe 141 px breit. */}
                  <img
                    src={HEADER_LOGO_SRC}
                    alt="BayernCloud Tourismus"
                    width={141}
                    height={40}
                    className="logo-header h-10 w-auto shrink-0 group-data-[collapsible=icon]:hidden"
                  />
                  {/* Eingeklappte Seitenleiste: nur die Bildmarke */}
                  <img
                    src={logo.src}
                    alt="BayernCloud Tourismus"
                    className="logo-mark hidden size-10 shrink-0 group-data-[collapsible=icon]:block"
                  />
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item, index) => {
              // Handle separator items at top level
              if (item.type === "separator") {
                return (
                  <div key={`separator-${item.label}`} className="mt-8 mb-2 px-2 group-data-[collapsible=icon]:hidden">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-2">{item.label}</p>
                  </div>
                );
              }

              // If item has no subitems, render as a direct link
              if (!item.items?.length) {
                return (
                  <SidebarMenuItem key={item.title} className="my-0">
                    <SidebarMenuButton asChild isActive={isPathActive(item.url ?? "")} tooltip={item.title}>
                      <a
                        href={item.url}
                        {...(item.url?.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                        className="flex items-center gap-2"
                      >
                        {item.icon && <item.icon className="size-4" />}
                        <span>{item.title}</span>
                        {item.url?.startsWith("http") && <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              }

              // If item has subitems, render as collapsible
              // When sidebar is collapsed to icons, navigate to parent URL instead
              if (isCollapsed) {
                return (
                  <SidebarMenuItem key={item.title} className="my-0">
                    <SidebarMenuButton asChild isActive={isPathActive(item.url!)} tooltip={item.title}>
                      <a href={item.url} className="flex items-center gap-2">
                        {item.icon && <item.icon className="size-4" />}
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              }

              return (
                <Collapsible
                  key={item.title}
                  open={openItems.has(item.title)}
                  onOpenChange={(isOpen) => handleOpenChange(item.title || "", isOpen)}
                  className="group/collapsible"
                >
                  <SidebarMenuItem className="my-0">
                    <SidebarMenuButton
                      asChild
                      isActive={isPathActive(item.url!)}
                      tooltip={item.title}
                    >
                      <a
                        href={item.url}
                        className="flex items-center gap-2"
                        onClick={() => {
                          // Persist only this section as open before navigation
                          localStorage.setItem("sidebar-open-items", JSON.stringify([item.title || ""]));
                        }}
                      >
                        {item.icon && <item.icon className="size-4" />}
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuAction className="data-[state=open]:rotate-0">
                        <Plus className="group-data-[state=open]/collapsible:hidden" />
                        <Minus className="group-data-[state=closed]/collapsible:hidden" />
                        <span className="sr-only">Toggle</span>
                      </SidebarMenuAction>
                    </CollapsibleTrigger>
                    {item.items?.length ?
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items.map((subItem: any) => {
                            // Handle separator items
                            if (subItem.type === "separator") {
                              return (
                                <div key={subItem.label} className="my-2 px-2">
                                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-2">
                                    {subItem.label}
                                  </p>
                                </div>
                              );
                            }

                            return (
                              <SidebarMenuSubItem key={subItem.title} className={`py-0.5 ${subItem.level === 2 ? "pl-4" : ""}`}>
                                <SidebarMenuSubButton asChild isActive={isPathActive(subItem.url)}>
                                  <a
                                    href={subItem.url}
                                    {...(subItem.url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                                    className="flex items-center gap-2"
                                  >
                                    <span>{subItem.title}</span>
                                    {subItem.url.startsWith("http") && <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />}
                                  </a>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            );
                          })}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    : null}
                  </SidebarMenuItem>
                </Collapsible>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

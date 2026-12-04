import React from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AppSidebar } from "@/components/shared/sidebar/app-sidebar";
import { BreadcrumbNav } from "@/components/shared/navigation/BreadcrumbNav";
import { ThemeToggle } from "@/components/shared/theme/ThemeToggle";
import { BackToTopButton } from "@/components/shared/navigation/BackToTopButton";

interface Anleitung {
  title: string;
  slug: string;
}

interface ApiExample {
  title: string;
  slug: string;
}

interface SidebarProviderWrapperProps {
  children: React.ReactNode;
  pathname?: string;
  anleitungen?: Anleitung[];
  apiExamples?: ApiExample[];
}

export function SidebarProviderWrapper({ children, pathname = "", anleitungen = [], apiExamples = [] }: SidebarProviderWrapperProps) {
  return (
    <SidebarProvider>
      <AppSidebar anleitungen={anleitungen} apiExamples={apiExamples} pathname={pathname} />
      <SidebarInset className="max-h-svh">
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background/90 backdrop-blur-xs transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <SidebarTrigger className="-ml-1 size-5" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <BreadcrumbNav pathname={pathname} />
          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://data.bayerncloud.digital"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center rounded-md bg-background px-3 py-1.5 text-sm font-medium shadow-xs hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              BCT Login
            </a>
            <ThemeToggle />
          </div>
        </header>
        <div id="anchor-nav-portal" />
        <div id="main-content" className="flex-1 overflow-y-auto bg-muted/20">{children}</div>
      </SidebarInset>
      <BackToTopButton />
    </SidebarProvider>
  );
}

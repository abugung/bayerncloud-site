import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export const DQAnchorNav = () => {
  const [activeSection, setActiveSection] = useState('');
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    setPortalTarget(document.getElementById('anchor-nav-portal'));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '0px 0px -80% 0px'
      }
    );

    const sections = document.querySelectorAll('div[id], section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  const links = [
    { href: '#total-data', label: 'Datensätze Gesamt' },
    { href: '#bct-classifications', label: 'Klassifikationen' },
    { href: '#open-images', label: 'Open Data-Bilder' },
    { href: '#content-scores', label: 'Content Scores' },
    { href: '#data-progress', label: 'Datenfortschritt' },
    { href: '#score-matrix', label: 'Bewertungs-Matrix' },
    { href: '#descriptions', label: 'Beschreibungstexte' },
    { href: '#data-inventory', label: 'Datenbestand' }
  ];

  if (!portalTarget) return null;

  return createPortal(
    <nav className='z-40 shrink-0 border-b border-border bg-background/95 px-4 py-2 text-center shadow-xs backdrop-blur-sm supports-backdrop-filter:bg-background/60'>
      <div className='mx-auto flex max-w-(--breakpoint-lg) gap-4 overflow-x-auto'>
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={`whitespace-nowrap text-sm transition-colors ${
              activeSection === href.slice(1) ? 'font-medium text-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(href)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>,
    portalTarget
  );
};

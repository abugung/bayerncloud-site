import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const CONSENT_KEY = 'cookie-consent';
const ANALYTICS_KEY = 'analytics-consent';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function updateGtagConsent(granted: boolean) {
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: granted ? 'granted' : 'denied',
    });
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(CONSENT_KEY)) {
      setVisible(true);
    }
  }, []);

  function acceptAll() {
    localStorage.setItem(CONSENT_KEY, 'true');
    localStorage.setItem(ANALYTICS_KEY, 'granted');
    updateGtagConsent(true);
    setVisible(false);
  }

  function declineAnalytics() {
    localStorage.setItem(CONSENT_KEY, 'true');
    localStorage.setItem(ANALYTICS_KEY, 'denied');
    updateGtagConsent(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4">
      <div className="mx-auto max-w-(--breakpoint-xl) rounded-lg border bg-background p-4 shadow-lg flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm text-muted-foreground flex-1">
          Diese Website verwendet technisch notwendige Cookies sowie Google Analytics
          zur anonymisierten Auswertung der Websitenutzung. Sie können der Analyse
          zustimmen oder sie ablehnen. Weitere Informationen finden Sie in unserer{' '}
          <a href="/datenschutz" className="underline hover:text-foreground">
            Datenschutzerklärung
          </a>
          .
        </p>
        <div className="flex gap-2 shrink-0">
          <Button onClick={declineAnalytics} variant="outline" size="sm">
            Nur notwendige
          </Button>
          <Button onClick={acceptAll} size="sm">
            Alle akzeptieren
          </Button>
        </div>
      </div>
    </div>
  );
}

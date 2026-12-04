/**
 * Centralized registry of all links (internal & external) used in the BayernCloud Tourismus website
 * This file serves as a single source of truth for URLs and helps track link validity
 * Last updated: 2026-02-27
 * 
 * Categories:
 * - Internal: Links within the bayerncloud-website
 * - External: External websites and services
 * - PDF: Document downloads
 * - Contact: Email and contact information
 */

export interface OutboundLink {
  id: string;
  url: string;
  description: string;
  category: 'Internal' | 'External' | 'PDF' | 'Contact' | 'Learning' | 'Standards';
  isExternal: boolean;
  usedIn: Array<{
    page: string;
    section?: string;
    faqQuestionId?: string;
  }>;
  lastChecked?: string;
  status?: 'active' | 'broken' | 'unknown';
  notes?: string;
}

export const outboundLinks: OutboundLink[] = [
  // ============================================================================
  // INTERNAL LINKS - BayernCloud Website Pages
  // ============================================================================

  // Main Navigation Pages
  {
    id: 'internal-home',
    url: '/',
    description: 'Homepage',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-7' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-14' },
    ],
  },
  {
    id: 'internal-kontakt',
    url: '/kontakt',
    description: 'Contact Form',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Allgemein', faqQuestionId: 'item-1' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-4' },
      { page: 'FAQ Rechtliches', faqQuestionId: 'item-5' },
    ],
  },
  {
    id: 'internal-kontakt-dashboard',
    url: '/kontakt?reason=dashboardid',
    description: 'Contact Form - Dashboard ID Request',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-12' },
    ],
  },

  // Data Supply Section
  {
    id: 'internal-anbindung-systeme',
    url: '/ueber-bct/anbindung-von-systemen',
    description: 'System Integration Overview',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-10' },
      { page: 'ueber-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-anbindung-systeme-systeme',
    url: '/ueber-bct/anbindung-von-systemen#systeme',
    description: 'Connected Systems List',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-4' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-6' },
    ],
  },
  {
    id: 'internal-anbindung-systeme-voraussetzungen',
    url: '/ueber-bct/anbindung-von-systemen#technische-voraussetzung',
    description: 'Technical Requirements for System Integration',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-5' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-6' },
    ],
  },
  {
    id: 'internal-anbindung-systeme-requirements',
    url: '/ueber-bct/anbindung-von-systemen#technische-voraussetzung',
    description: 'Technical Requirements for System Integration (alias)',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-5' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-6' },
    ],
  },

  {
    id: 'external-data-bayerncloud-login',
    url: 'https://data.bayerncloud.digital/users/sign_in',
    description: 'BayernCloud Data Portal - User Account',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-7' },
    ],
  },

  // Data Usage Section
  {
    id: 'internal-daten-nutzen-api',
    url: '/daten-nutzen/api',
    description: 'API Documentation',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-7' },
      { page: 'daten-nutzen', section: 'main' },
    ],
  },
  {
    id: 'internal-daten-nutzen-entdecke-bayern-app',
    url: '/daten-nutzen/entdecke-bayern-app',
    description: 'entdecke.bayern App - Use Case and Information',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'daten-nutzen', section: 'main' },
    ],
  },
  {
    id: 'internal-daten-nutzen-widgets',
    url: '/daten-nutzen/widgets',
    description: 'Available Widgets',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-7' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-15' },
      { page: 'daten-nutzen', section: 'main' },
    ],
  },

  // Data Supply/Feed Section
  {
    id: 'internal-datenqualitaet-fuer-bct',
    url: '/daten-in-bct/datenqualitaetskriterien#content-score-berechnung',
    description: 'Data Quality Criteria & Content Score Calculation',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-14' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-16' },
    ],
  },
  {
    id: 'internal-datenqualitaet-wie-guter-score',
    url: '/daten-in-bct/datenqualitaetskriterien#guter-content-score',
    description: 'How to Achieve Good Content Score',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-13' },
    ],
  },
  {
    id: 'internal-datenqualitaet-mehrwert',
    url: '/daten-in-bct/datenqualitaetskriterien#content-score-mehrwert',
    description: 'Content Score Benefits & Value',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-13' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-15' },
    ],
  },
  {
    id: 'internal-daten-in-bct',
    url: '/daten-in-bct',
    description: 'Data in BayernCloud Tourismus',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'ueber-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-daten-in-bct-datenqualitaetskriterien',
    url: '/daten-in-bct/datenqualitaetskriterien',
    description: 'Data Quality Criteria',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'daten-in-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-daten-in-bct-datensatz',
    url: '/daten-in-bct/datensatz',
    description: 'Dataset Structure and Components',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'daten-in-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-daten-in-bct-datenstandards',
    url: '/daten-in-bct/datenstandards',
    description: 'Data Standards and Technical Specifications',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'daten-in-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-daten-in-bct-kategoriebaum',
    url: '/daten-in-bct/kategoriebaum',
    description: 'Category Structure and Classification',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'daten-in-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-ueber-bct-datenqualitaetskriterien',
    url: '/daten-in-bct/datenqualitaetskriterien',
    description: 'Data Quality Criteria',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'ueber-bct', section: 'main' },
      { page: 'daten-in-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-ueber-bct-datensatz',
    url: '/daten-in-bct/datensatz',
    description: 'Dataset Structure and Components',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'ueber-bct', section: 'main' },
      { page: 'daten-in-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-ueber-bct-datenstandards',
    url: '/daten-in-bct/datenstandards',
    description: 'Data Standards and Technical Specifications',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'ueber-bct', section: 'main' },
      { page: 'daten-in-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-ueber-bct-kategoriebaum',
    url: '/daten-in-bct/kategoriebaum',
    description: 'Category Structure and Classification',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'ueber-bct', section: 'main' },
      { page: 'daten-in-bct', section: 'main' },
    ],
  },
  {
    id: 'internal-datenpflege-strategie',
    url: '/daten-liefern/datenpflege/datenpflegestrategie',
    description: 'Data Maintenance Strategy',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-2' },
    ],
  },

  // Data Supply Section
  {
    id: 'internal-daten-liefern-datenpflege',
    url: '/daten-liefern/datenpflege',
    description: 'Data Maintenance & Care Resources',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'daten-liefern', section: 'main' },
    ],
  },

  // Knowledge Base / Guides
  {
    id: 'internal-anleitungen',
    url: '/docs/anleitungen',
    description: 'Tutorials and How-To Guides',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-14' },
    ],
  },
  {
    id: 'internal-api-examples',
    url: '/docs/api-examples',
    description: 'API Examples and Code Samples',
    category: 'Internal',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-7' },
    ],
  },

  // ============================================================================
  // EXTERNAL LINKS - Third-Party Websites
  // ============================================================================

  // Standards & Specifications
  {
    id: 'external-schema-org',
    url: 'https://schema.org',
    description: 'Schema.org - Structured Data Standard',
    category: 'Standards',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-1' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-9' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-10' },
    ],
  },

  // BayernCloud & Bayern Tourismus
  {
    id: 'external-baytm-home',
    url: 'https://tourismus.bayern',
    description: 'Bayern Tourismus Marketing Main Website',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-2' },
    ],
  },
  {
    id: 'external-data-bayerncloud',
    url: 'https://data.bayerncloud.digital/users/sign_in',
    description: 'BayernCloud Tourismus Data Platform - Login',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-7' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-1' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-3' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-6' },
    ],
  },
  {
    id: 'external-baytm-data-providers',
    url: 'https://tourismus.bayern/artikel/datenlieferanten',
    description: 'Information for Data Providers',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Allgemein', faqQuestionId: 'item-3' },
    ],
  },
  {
    id: 'external-baytm-data-usage',
    url: 'https://tourismus.bayern/artikel/datennutzung/#Usecases',
    description: 'Data Usage & Use Cases',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-13' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-14' },
    ],
  },

  // Legal & Regulations
  {
    id: 'external-creativecommons-net',
    url: 'https://de.creativecommons.net/',
    description: 'Creative Commons Germany',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-15' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-1' },
    ],
  },
  {
    id: 'external-open-data-germany-legal',
    url: 'https://open-data-germany.org/die-rechtlichen-auswirkungen-von-open-data',
    description: 'Legal Implications of Open Data (DZT)',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Rechtliches', faqQuestionId: 'item-4' },
    ],
  },
  {
    id: 'external-open-data-germany',
    url: 'https://open-data-germany.org',
    description: 'Open Data Germany (DZT Initiative)',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Allgemein', faqQuestionId: 'item-7' },
    ],
  },
  {
    id: 'external-datennutzung-usecases',
    url: 'https://tourismus.bayern/artikel/datennutzung/#Usecases',
    description: 'Data Usage Use Cases',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-13' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-14' },
    ],
  },

  // ============================================================================
  // PDF DOCUMENTS
  // ============================================================================

  {
    id: 'pdf-bct-guide',
    url: 'https://tourismus.bayern/wp-content/uploads/2023/07/Leitfaden_BCT_Gesamt_ES.pdf',
    description: 'BayernCloud Tourismus Guide (PDF)',
    category: 'PDF',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-9' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-5' },
    ],
  },
  {
    id: 'pdf-sensorikdaten-webhook',
    url: '/Sensorikdaten_können_über_Webhooks_an_die_BayernCloud_übermittelt_werden.pdf',
    description: 'Sensor Data via Webhooks Documentation',
    category: 'PDF',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-8' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-11' },
    ],
  },
  {
    id: 'pdf-datenmanager-stellenausschreibung',
    url: '/faq/Mustervorlage_Stellenausschreibung_für_Datenmanager_einer_Destination.pdf',
    description: 'Data Manager Job Description Template',
    category: 'PDF',
    isExternal: false,
    usedIn: [
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-1' },
    ],
  },

  // ============================================================================
  // CONTACT INFORMATION
  // ============================================================================

  {
    id: 'contact-bayerncloud-info',
    url: 'mailto:bayerncloud@bayern.info',
    description: 'BayernCloud General Information & Support',
    category: 'Contact',
    isExternal: true,
    usedIn: [
      { page: 'FAQ Technisches', faqQuestionId: 'item-5' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-6' },
      { page: 'FAQ Technisches', faqQuestionId: 'item-7' },
      { page: 'FAQ Allgemein', faqQuestionId: 'item-1' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-3' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-5' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-6' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-12' },
      { page: 'FAQ Datenmanagement', faqQuestionId: 'item-15' },
      { page: 'Entdecke Bayern FAQ', faqQuestionId: 'faq-4' },
    ],
  },

  // ============================================================================
  // ENTDECKE.BAYERN APP & EXTERNAL APPLICATIONS
  // ============================================================================

  {
    id: 'external-entdecke-bayern-app-appstore',
    url: 'https://apps.apple.com/de/app/entdecke-bayern/id6695744142',
    description: 'entdecke.bayern App - Apple App Store',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'entdecke-bayern-app', section: 'download' },
    ],
  },
  {
    id: 'external-entdecke-bayern-app-playstore',
    url: 'https://play.google.com/store/apps/details?id=com.entdeckebayern.app&hl=de',
    description: 'entdecke.bayern App - Google Play Store',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'entdecke-bayern-app', section: 'download' },
    ],
  },
  {
    id: 'external-erlebe-bayern-service-app',
    url: 'https://erlebe.bayern/service/app/',
    description: 'erlebe.bayern - entdecke.bayern App Service Page',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'entdecke-bayern-app', section: 'cta' },
    ],
  },
  {
    id: 'external-bayerncloud-digital',
    url: 'https://bayerncloud.digital',
    description: 'BayernCloud Tourismus - Official Website',
    category: 'External',
    isExternal: true,
    usedIn: [
      { page: 'entdecke-bayern-app', section: 'info' },
    ],
  },
];

/**
 * Get links by category
 */
export function getLinksByCategory(
  category: 'Internal' | 'External' | 'PDF' | 'Contact' | 'Learning' | 'Standards'
): OutboundLink[] {
  return outboundLinks.filter((link) => link.category === category);
}

/**
 * Get links used in a specific page
 */
export function getLinksByPage(page: string): OutboundLink[] {
  return outboundLinks.filter((link) =>
    link.usedIn.some((usage) => usage.page === page)
  );
}

/**
 * Get all unique categories
 */
export function getCategories(): Array<'Internal' | 'External' | 'PDF' | 'Contact' | 'Learning' | 'Standards'> {
  return Array.from(new Set(outboundLinks.map((link) => link.category))) as Array<'Internal' | 'External' | 'PDF' | 'Contact' | 'Learning' | 'Standards'>;
}

/**
 * Check if a URL exists in the registry
 */
export function linkExists(url: string): boolean {
  return outboundLinks.some((link) => link.url === url);
}

/**
 * Get link by ID - PRIMARY HELPER FOR FAQ INTEGRATION
 */
export function getLinkById(id: string): OutboundLink | undefined {
  return outboundLinks.find((link) => link.id === id);
}

/**
 * Get URL by ID - SHORTHAND FOR FAQ INTEGRATION
 * Usage: getLinkUrl('internal-daten-nutzen-api') returns '/daten-nutzen/api'
 */
export function getLinkUrl(id: string): string | undefined {
  const link = getLinkById(id);
  return link?.url;
}

/**
 * Get all external (http/https & mailto) links
 */
export function getExternalLinks(): OutboundLink[] {
  return outboundLinks.filter((link) => link.isExternal);
}

/**
 * Get all internal site links
 */
export function getInternalLinks(): OutboundLink[] {
  return outboundLinks.filter((link) => !link.isExternal && link.category !== 'Contact');
}

/**
 * Get all email contacts
 */
export function getEmailLinks(): OutboundLink[] {
  return outboundLinks.filter((link) => link.url.startsWith('mailto:'));
}

/**
 * Validate that all links in a FAQ page are registered
 * Returns array of missing URLs
 */
export function validateFaqLinksForPage(page: string, links: string[]): string[] {
  const registeredUrls = new Set(outboundLinks.map((link) => link.url));
  return links.filter((url) => !registeredUrls.has(url));
}

/**
 * Get all links for a specific FAQ question
 */
export function getLinksForFaqQuestion(
  page: string,
  faqQuestionId: string
): OutboundLink[] {
  return outboundLinks.filter((link) =>
    link.usedIn.some(
      (usage) => usage.page === page && usage.faqQuestionId === faqQuestionId
    )
  );
}

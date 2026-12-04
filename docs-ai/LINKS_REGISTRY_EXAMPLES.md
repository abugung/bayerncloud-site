/**
 * Example: How to integrate the links registry with FAQ components
 * This shows before/after refactoring patterns
 */

import { getLink } from '@/data/links-utils';

/**
 * EXAMPLE 1: Simple Markdown Links in FAQ
 */

// BEFORE: Hardcoded URL
export const faqTechniscesBefore = {
  id: 'item-2',
  question: 'Was ist schema.org?',
  answer: [
    '[schema.org](https://schema.org) ist ein Vokabular...',
  ],
};

// AFTER: Using registry
export const faqTechnischesAfter = {
  id: 'item-2',
  question: 'Was ist schema.org?',
  answer: [
    `[schema.org](${getLink('schema-org')}) ist ein Vokabular...`,
  ],
};

/**
 * EXAMPLE 2: Multiple Links in One Answer
 */

// BEFORE: Multiple hardcoded URLs
export const multiLinkBefore = {
  id: 'item-7',
  question: 'Wie kann ich feststellen, ob mein System die technischen Anforderungen erfüllt?',
  answer: [
    'Alternativ könnt ihr die technische Dokumentation unter [https://tourismus.bayern/artikel/api-schema-bct/](https://tourismus.bayern/artikel/api-schema-bct/) einsehen.',
  ],
};

// AFTER: Using registry
export const multiLinkAfter = {
  id: 'item-7',
  question: 'Wie kann ich feststellen, ob mein System die technischen Anforderungen erfüllt?',
  answer: [
    `Alternativ könnt ihr die technische Dokumentation unter [${getLink('bct-api-schema')}](${getLink('bct-api-schema')}) einsehen.`,
  ],
};

/**
 * EXAMPLE 3: PDF Links
 */

// BEFORE: Hardcoded PDF URL
export const pdfLinkBefore = {
  id: 'item-3',
  question: 'Welche Datensätze sollen von mir gepflegt werden?',
  answer: [
    'Das [Leitfaden](https://tourismus.bayern/wp-content/uploads/2023/07/Leitfaden_BCT_final_Doppelseiten.pdf) unterstützt euch...',
  ],
};

// AFTER: Using registry
export const pdfLinkAfter = {
  id: 'item-3',
  question: 'Welche Datensätze sollen von mir gepflegt werden?',
  answer: [
    `Das [Leitfaden](${getLink('bct-guide-pdf')}) unterstützt euch...`,
  ],
};

/**
 * EXAMPLE 4: Email Links (mailto)
 */

// BEFORE: Hardcoded mailto link
export const emailLinkBefore = {
  id: 'item-17',
  question: 'Wie können wir genau unsere Verträge gestalten?',
  answer: [
    '[wendet euch dazu gerne an Team Digitalisierung](mailto:bayerncloud@bayern.info).',
  ],
};

// AFTER: Using registry
export const emailLinkAfter = {
  id: 'item-17',
  question: 'Wie können wir genau unsere Verträge gestalten?',
  answer: [
    `[wendet euch dazu gerne an Team Digitalisierung](${getLink('email-bayerncloud-info')}).`,
  ],
};

/**
 * EXAMPLE 5: React Component with Links
 */

import React from 'react';

interface FAQItemProps {
  question: string;
  answer: string[];
}

// Component that safely renders links (if using a link utility)
export function FAQItemWithLinks({ question, answer }: FAQItemProps) {
  const renderAnswer = (text: string) => {
    // Parse markdown links and render them
    return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, text, url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
    });
  };

  return (
    <div>
      <h3>{question}</h3>
      {answer.map((line, idx) => (
        <p
          key={idx}
          dangerouslySetInnerHTML={{ __html: renderAnswer(line) }}
        />
      ))}
    </div>
  );
}

/**
 * EXAMPLE 6: Building Links Programmatically
 */

import { buildMarkdownLink, buildHtmlLink, getLinkData } from '@/data/links-utils';

// Generate markdown link
const schemaLink = buildMarkdownLink('schema-org');
// Result: "[Schema.org vocabulary for structured data](https://schema.org)"

// Generate HTML link
const bctLink = buildHtmlLink('bct-api-schema', 'API Documentation', {
  target: '_blank',
  rel: 'noopener noreferrer',
  class: 'external-link',
});
// Result: '<a href="https://tourismus.bayern/artikel/api-schema-bct/" target="_blank" rel="noopener noreferrer" class="external-link">API Documentation</a>'

// Get full link data
const linkData = getLinkData('bct-guide-pdf');
console.log(linkData?.description);
// Output: "BayernCloud Tourismus Guide/Leitfaden (PDF)"

/**
 * EXAMPLE 7: Querying the Registry
 */

import {
  getLinksByCategory,
  getLinksByPage,
  getCategories,
  getProblemLinks,
} from '@/data/outbound-links';

// Get all links in a category
const learningLinks = getLinksByCategory('Learning Courses');

// Get all links used in a specific page
const technicsFAQLinks = getLinksByPage('FAQ Technisches');

// Get all available categories
const allCategories = getCategories();
// Output: ['Standards', 'BayernCloud Tourismus', 'Learning Courses', ...]

// Get problem links (broken or unknown)
const brokenLinks = getProblemLinks();

/**
 * EXAMPLE 8: Refactoring an Entire FAQ File
 */

import { getLink } from '@/data/links-utils';

// This is how a full FAQ refactor would look:
export const refactoredFAQ = [
  {
    id: 'item-1',
    question: 'Was ist schema.org?',
    answer: [
      `[schema.org](${getLink('schema-org')}) ist ein Vokabular, das von World Wide Web Consortium (W3C) gefördert wird...`,
    ],
  },
  {
    id: 'item-2',
    question: 'Was ist die Open Data Tourism Alliance (ODTA)?',
    answer: [
      `Die [Open Data Tourism Alliance (ODTA)](${getLink('odta-alliance')}) ist eine Gruppe von nationalen und regionalen Tourismusorganisationen...`,
    ],
  },
  {
    id: 'item-3',
    question: 'Welche Systemanbieter sind bereits an die BCT angebunden?',
    answer: [
      `Die Liste der angebundenen Systemanbieter findet ihr [hier](${getLink('bct-system-providers')}).`,
    ],
  },
  {
    id: 'item-4',
    question: 'Wo finde ich die technische Dokumentation und API-Spezifikation?',
    answer: [
      `Die technische Dokumentation und API-Spezifikation findet ihr [hier](${getLink('bct-api-schema')}). Falls ihr Fragen zur API habt, könnt ihr diese unter [api@tourismus.bayern](${getLink('email-api-support')}) stellen.`,
    ],
  },
  {
    id: 'item-5',
    question: 'Wie oft sollte ich meine Daten aktualisieren?',
    answer: [
      'Statische Daten müssen nicht täglich aktualisiert werden. Dynamische Daten sollten aber regelmäßig aktualisiert werden.',
      `Weitere Hinweise findet ihr [hier](${getLink('course-data-management')}). Für spezifische Fragen: [Team kontaktieren](${getLink('email-bayerncloud-info')}).`,
    ],
  },
];

export default {
  faqTechniscesBefore,
  faqTechnischesAfter,
  multiLinkBefore,
  multiLinkAfter,
  pdfLinkBefore,
  pdfLinkAfter,
  emailLinkBefore,
  emailLinkAfter,
  FAQItemWithLinks,
  refactoredFAQ,
};

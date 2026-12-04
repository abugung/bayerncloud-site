import { getLinkById } from '@/data/outbound-links';

/**
 * FAQLink format: Replace [text](@link:id) with [text](url)
 * Supports gradual migration from hardcoded URLs to link registry
 */
export interface FAQLinkMatch {
  original: string;
  linkId: string;
  text: string;
  url: string;
}

/**
 * Parse FAQ content and replace @link references with actual URLs
 * Format: [text](@link:link-id) -> [text](url)
 */
export function resolveFaqLinks(content: string): string {
  return content.replace(
    /\[([^\]]+)\]\(@link:([a-z0-9\-]+)\)/g,
    (match, text, linkId) => {
      const link = getLinkById(linkId);
      if (!link) {
        console.warn(
          `FAQ Link not found in registry: @link:${linkId} in text "${text}"`
        );
        return `[${text}](#missing-link)`;
      }
      return `[${text}](${link.url})`;
    }
  );
}

/**
 * Extract all @link references from FAQ content
 * Useful for validation and auditing
 */
export function extractLinkReferences(content: string): FAQLinkMatch[] {
  const matches = [] as FAQLinkMatch[];
  const regex = /\[([^\]]+)\]\(@link:([a-z0-9\-]+)\)/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    const text = match[1];
    const linkId = match[2];
    const link = getLinkById(linkId);

    matches.push({
      original: match[0],
      linkId,
      text,
      url: link?.url || '#missing',
    });
  }

  return matches;
}

/**
 * Validate that all link references exist in registry
 * Returns array of missing IDs
 */
export function validateFaqLinkReferences(content: string): string[] {
  const references = extractLinkReferences(content);
  return references
    .filter((ref) => !getLinkById(ref.linkId))
    .map((ref) => ref.linkId);
}

/**
 * Convert FAQ answer array to resolvable string
 */
export function parseFaqAnswers(answers: string[]): string {
  return answers.join('\n\n').replace(/\n{3,}/g, '\n\n');
}

/**
 * Resolve all links in FAQ answer array
 */
export function resolveFaqAnswers(answers: string[]): string[] {
  return answers.map((answer) => resolveFaqLinks(answer));
}

/**
 * Utility functions for working with outbound links
 * Provides helpers to reference links by ID instead of hardcoding URLs
 */

import { outboundLinks, type OutboundLink } from '../data/outbound-links';

/**
 * Get a link by ID and return just the URL
 * Usage: getLink('schema-org') => 'https://schema.org'
 */
export function getLink(linkId: string): string {
  const link = outboundLinks.find((l) => l.id === linkId);
  if (!link) {
    console.warn(`Link with ID "${linkId}" not found in registry`);
    return '';
  }
  return link.url;
}

/**
 * Get full link object by ID
 */
export function getLinkData(linkId: string): OutboundLink | null {
  return outboundLinks.find((l) => l.id === linkId) || null;
}

/**
 * Get link with validation
 */
export function getLinkChecked(linkId: string): { url: string; exists: boolean } {
  const link = outboundLinks.find((l) => l.id === linkId);
  return {
    url: link?.url || '',
    exists: !!link,
  };
}

/**
 * Get all broken/unknown links
 */
export function getProblemLinks(): OutboundLink[] {
  return outboundLinks.filter((link) => link.status === 'broken' || link.status === 'unknown');
}

/**
 * Get recently checked links
 */
export function getRecentlyCheckedLinks(): OutboundLink[] {
  return outboundLinks
    .filter((link) => link.lastChecked)
    .sort(
      (a, b) =>
        new Date(b.lastChecked!).getTime() - new Date(a.lastChecked!).getTime()
    );
}

/**
 * Build a markdown link
 */
export function buildMarkdownLink(
  linkId: string,
  displayText?: string
): string {
  const link = outboundLinks.find((l) => l.id === linkId);
  if (!link) return '';
  const text = displayText || link.description;
  return `[${text}](${link.url})`;
}

/**
 * Build an HTML anchor tag
 */
export function buildHtmlLink(
  linkId: string,
  displayText?: string,
  additionalAttrs?: Record<string, string>
): string {
  const link = outboundLinks.find((l) => l.id === linkId);
  if (!link) return '';
  const text = displayText || link.description;
  const attrs = Object.entries(additionalAttrs || {})
    .map(([key, value]) => `${key}="${value}"`)
    .join(' ');
  return `<a href="${link.url}" ${attrs}>${text}</a>`;
}

/**
 * Validate link exists
 */
export function validateLink(linkId: string): boolean {
  return outboundLinks.some((l) => l.id === linkId);
}

/**
 * Get all available link IDs
 */
export function getAllLinkIds(): string[] {
  return outboundLinks.map((l) => l.id);
}

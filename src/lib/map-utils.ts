/**
 * Utility functions for map components
 */

export const mapUrl = (endpoint: string, facet?: string): string => {
  const route = "/api/bct/endpoints/";

  return facet ? `${route}${endpoint}/facets/${facet}` : `${route}${endpoint}`;
};

/**
 * Format numbers to German locale
 */
export const formatNumberDE = (num: number): string => {
  return num.toLocaleString("de-DE");
};

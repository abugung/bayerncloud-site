// Fallback mappings with color assignments
// IDs are fetched from API: https://data.bayerncloud.digital/api/v4/concept_schemes/46b5ba65-a569-42ae-9b31-6e57f011e344/concepts
const colorMappings = {
  'Attraktionen': { colorCode: '#21b5ea', colorName: 'bg-blue-400' },
  'Einkauf & Dienstleistungen': { colorCode: '#d3ddf2', colorName: 'bg-blue-100' },
  'Essen & Trinken': { colorCode: '#008ecf', colorName: 'bg-blue-500' },
  'Mobilität & Infrastruktur': { colorCode: '#001f47', colorName: 'bg-blue-900' },
  'Natur': { colorCode: '#a0c96d', colorName: 'bg-green-300' },
  'Touren': { colorCode: '#007a62', colorName: 'bg-green-700' },
  'Unterkünfte': { colorCode: '#708197', colorName: 'bg-gray-400' },
  'Veranstaltungen & Erlebnisse': { colorCode: '#aea693', colorName: 'bg-amber-200' }
};

// Fallback IDs for backwards compatibility
const fallbackIds = [
  { id: "23ed060a-e655-4073-9c2d-0cd31d8b26fb", name: "Attraktionen" },
  { id: "ec9e6155-569b-47fb-9ed8-159078ee29a6", name: "Einkauf & Dienstleistungen" },
  { id: "fd5468de-d517-46ba-ad8b-55da91a19657", name: "Essen & Trinken" },
  { id: "2867d2e5-7fdb-40ec-938c-5ff0e7ebb41c", name: "Mobilität & Infrastruktur" },
  { id: "473e5892-8db0-42cf-a710-e031e9585eb0", name: "Natur" },
  { id: "33f99496-c754-465c-bcb5-1dc771b9212c", name: "Touren" },
  { id: "27d5e943-13de-47d2-9d63-b94d891607b4", name: "Unterkünfte" },
  { id: "d2f663f6-0502-4a53-81ad-1f5f27804cc8", name: "Veranstaltungen & Erlebnisse" }
];

/**
 * Fetches top-level classifications from the /api/loadToplevelBctConcepts route
 * Falls back to hardcoded values if API is unavailable
 */
export async function fetchTopLevelClassifications() {
  try {
    const response = await fetch('/api/loadToplevelBctConcepts.json');

    if (!response.ok) {
      console.warn('Failed to fetch classifications from API, using fallback values');
      return buildClassificationsMappings(fallbackIds);
    }

    const concepts = await response.json();

    // Transform to our expected format
    const mappings = concepts.map(concept => ({
      id: concept['@id'],
      name: concept['skos:prefLabel'] || 'Unknown',
    }));

    return buildClassificationsMappings(mappings);
  } catch (error) {
    console.warn('Error fetching classifications:', error.message, 'using fallback values');
    return buildClassificationsMappings(fallbackIds);
  }
}

/**
 * Builds the full classifications mappings with colors and IDs
 */
function buildClassificationsMappings(classificationsList) {
  return classificationsList.map(classification => ({
    name: classification.name,
    id: classification.id,
    colorCode: colorMappings[classification.name]?.colorCode || '#cccccc',
    colorName: colorMappings[classification.name]?.colorName || 'bg-gray-300'
  }));
}

/**
 * Returns top-level classification IDs in order
 */
export async function getTopLevelClassificationIds() {
  const mappings = await fetchTopLevelClassifications();
  return mappings.map(m => m.id);
}

// Export static versions for backwards compatibility
export const bcClassificationsMappings = buildClassificationsMappings(fallbackIds);
export const topLevelClassifications = fallbackIds.map(f => f.id);

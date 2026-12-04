# Outbound Links Registry

This system provides a centralized management solution for all outbound links used throughout the BayernCloud Tourismus website.

## Files

- **`src/data/outbound-links.ts`** - Central registry of all external links
- **`src/data/links-utils.ts`** - Utility functions to access and manage links
- **`scripts/validate-links.js`** - Automated link validation script
- **`link-validation-report.json`** - Generated report from the last validation run

## Why This Matters

Previously, links were scattered throughout FAQ files and components, making it difficult to:
- Track which links are used and where
- Check if links are still valid
- Update broken links centrally
- Monitor link status over time

This registry solves all of these issues.

## Usage

### 1. Finding a Link

**In TypeScript/React components:**

```typescript
import { getLink, getLinkData } from '@/data/links-utils';

// Get just the URL
const apiDocUrl = getLink('bct-api-schema');

// Get full link data including description
const linkData = getLinkData('bct-api-schema');
console.log(linkData.description); // "Technical documentation and API specification"
```

**In Markdown/FAQ content:**

Instead of hardcoding URLs, reference them by ID:

```typescript
// OLD WAY (scattered links):
"Dokumentation findet ihr [hier](https://tourismus.bayern/artikel/api-schema-bct/)"

// NEW WAY (centralized registry):
"Dokumentation findet ihr [hier](" + getLink('bct-api-schema') + ")"
```

### 2. Building Links

**Markdown links:**

```typescript
import { buildMarkdownLink } from '@/data/links-utils';

const link = buildMarkdownLink('schema-org', 'Schema.org documentation');
// Result: [Schema.org documentation](https://schema.org)
```

**HTML anchors:**

```typescript
import { buildHtmlLink } from '@/data/links-utils';

const link = buildHtmlLink('bct-guide-pdf', 'Download Guide', {
  target: '_blank',
  rel: 'noopener noreferrer',
});
// Result: <a href="https://tourismus.bayern/..." target="_blank" rel="noopener noreferrer">Download Guide</a>
```

### 3. Adding New Links

Edit `src/data/outbound-links.ts` and add a new entry to the `outboundLinks` array:

```typescript
{
  id: 'my-new-link',
  url: 'https://example.com',
  description: 'Description of what this link is about',
  category: 'BayernCloud Tourismus', // or other existing category
  usedIn: [
    { page: 'FAQ Technisches', faqQuestionId: 'item-5' },
    { page: 'Some Other Page', section: 'Introduction' },
  ],
}
```

### 4. Validating Links

Run the validation script to check all external links:

```bash
# Check all external links
node scripts/validate-links.js

# Verbose output
node scripts/validate-links.js --verbose

# Check specific category
node scripts/validate-links.js --category="BayernCloud Tourismus" --verbose

# Generate report
node scripts/validate-links.js > link-validation-$(date +%Y%m%d).txt
```

The script will:
- Check the status of each external URL (http/https)
- Skip email links (mailto:) and internal links (/)
- Generate a `link-validation-report.json` with results
- Exit with code 1 if any broken links are found (useful for CI/CD)

### 5. Query Links Programmatically

```typescript
import {
  outboundLinks,
  getLinksByCategory,
  getLinksByPage,
  getExternalLinks,
  getEmailLinks,
  getCategories,
} from '@/data/outbound-links';

// Get all BayernCloud URLs
const bctLinks = getLinksByCategory('BayernCloud Tourismus');

// Get links used in FAQ Technisches
const techLinks = getLinksByPage('FAQ Technisches');

// Get all external links
const externalLinks = getExternalLinks();

// Get all email contacts
const emails = getEmailLinks();

// Get available categories
const categories = getCategories();
// ['Standards', 'BayernCloud Tourismus', 'Learning Courses', ...]
```

## Link Categories

Current categories used in the registry:

- **Standards** - Web standards and specifications (schema.org, ODTA, etc.)
- **BayernCloud Tourismus** - Official BCT resources and documentation
- **Learning Courses** - Training and educational resources
- **External Systems** - Third-party integrations
- **Legal Resources** - Legal documents and information
- **Image Resources** - Image databases and repositories
- **Contact** - Email addresses and contact information

## Integration Checklist

When you want to refactor existing links to use this registry:

- [ ] Add link to `src/data/outbound-links.ts`
- [ ] Import `getLink` from `src/data/links-utils.ts`
- [ ] Replace hardcoded URL with `getLink('link-id')`
- [ ] Update the `usedIn` field in the registry
- [ ] Test the link works correctly
- [ ] Run validation script to verify

## Example: Refactoring FAQ Content

**Before:**

```typescript
{
  id: "item-2",
  question: "Was ist schema.org?",
  answer: [
    "[schema.org](https://schema.org) ist ein Vokabular...",
  ],
}
```

**After:**

```typescript
import { getLink } from '@/data/links-utils';

{
  id: "item-2",
  question: "Was ist schema.org?",
  answer: [
    `[schema.org](${getLink('schema-org')}) ist ein Vokabular...`,
  ],
}
```

## Monitoring

The JSON report generated by the validation script tracks:

- Last check timestamp
- Response status codes
- Redirect chains
- Error messages
- Which pages use each link

This helps identify:
- Permanent redirects that might need updating
- Links that went permanently offline
- New errors in previously working links

## CI/CD Integration

Add to your CI pipeline to catch broken links automatically:

```yaml
# Example GitHub Actions
- name: Validate outbound links
  run: node scripts/validate-links.js
```

The script exits with code 1 if any broken links are found, failing the build.

## Questions?

For questions about a specific link, check:

1. The `description` field - explains what the link is about
2. The `usedIn` field - shows where it's referenced
3. The latest `link-validation-report.json` - shows current status

---

**Last Updated:** 25. Februar 2026

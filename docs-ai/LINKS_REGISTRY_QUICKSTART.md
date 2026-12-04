# Outbound Links Registry - Quick Start Guide

## 📋 Solution Overview

I've created a complete centralized link management system with 4 files:

### Core Files Created

1. **`src/data/outbound-links.ts`** (Main Registry)
   - Defines all 25+ external links used in your FAQ
   - Organized by category (Standards, BayernCloud, Learning, Legal, etc.)
   - Contains metadata: where each link is used, validation status, etc.
   - Provides utility functions to query links

2. **`src/data/links-utils.ts`** (Utility Functions)
   - `getLink(id)` → Get URL by ID
   - `getLinkData(id)` → Get full link object
   - `getLinksByCategory(name)` → Filter by category
   - `buildMarkdownLink()` → Generate markdown links
   - And 6+ more helper functions

3. **`scripts/validate-links.js`** (Validation Script)
   - Automatically checks all external links
   - Generates `link-validation-report.json`
   - Can be run manually or in CI/CD
   - Runs with `npm run validate-links`

4. **`LINKS_REGISTRY.md`** (Full Documentation)
   - Complete reference guide
   - Integration examples
   - API documentation

5. **Updated `package.json`**
   - Added `npm run validate-links` command
   - Added `npm run validate-links:verbose` for detailed output

## ✅ What's Currently Tracked

The registry includes **28 outbound links** organized into:

- **Standards** (2): schema.org, ODTA
- **BayernCloud Tourismus** (8): API docs, guides, article pages
- **Learning Courses** (3): Data management, quality, image rights courses
- **External Systems** (1): destination.one integration
- **Legal Resources** (3): GDPR, Creative Commons, Open Data Germany
- **Image Resources** (2): BayTM & Allgäu image databases
- **Contact** (2): API support, BayernCloud info

## 🚀 Quick Start

### 1. Check All Links (Manual)

```bash
npm run validate-links
# or with verbose output:
npm run validate-links:verbose
```

This will:
- ✓ Check all external URLs (except mailto: and /)
- ✓ Generate a detailed JSON report
- ✓ Show which links are broken
- ✓ Exit with error code if problems found (for CI/CD)

### 2. Use Links in Your Code

**Before (scattered hardcoded URLs):**
```typescript
// In FAQ files:
answer: ["[API Docs](https://tourismus.bayern/artikel/api-schema-bct/)"]
```

**After (centralized registry):**
```typescript
import { getLink } from '@/data/links-utils';

answer: [`[API Docs](${getLink('bct-api-schema')})`]
```

### 3. Find Where Links Are Used

Query the registry:
```typescript
import { getLinksByPage, outboundLinks } from '@/data/outbound-links';

// Get all links used in FAQ Technisches
const techLinks = getLinksByPage('FAQ Technisches');

// Get all broken links
const broken = outboundLinks.filter(l => l.status === 'broken');

// Get all external links
const external = getExternalLinks();
```

## 📊 Example: FAQ Integration

Currently, links in FAQ are hardcoded. Here's how to integrate:

**File: `src/data/faq/technisches.ts`**

Add at the top:
```typescript
import { getLink } from '@/data/links-utils';

export const faqTechnisches = [
  {
    id: "item-2",
    question: "Was ist schema.org?",
    answer: [
      // Instead of: "[schema.org](https://schema.org) ist..."
      `[schema.org](${getLink('schema-org')}) ist...`,
    ],
  },
  // ... more items
];
```

## 🔍 Validation Report Example

Running `npm run validate-links` generates:

```json
{
  "timestamp": "2026-02-25T10:30:00Z",
  "summary": {
    "total": 25,
    "active": 23,
    "broken": 1,
    "timeout": 0,
    "error": 1,
    "skipped": 5
  },
  "results": [
    {
      "id": "schema-org",
      "url": "https://schema.org",
      "category": "Standards",
      "status": "active",
      "statusCode": 200,
      "usedIn": [
        { "page": "FAQ Technisches", "faqQuestionId": "item-2" }
      ]
    }
  ]
}
```

## 🎯 Next Steps

### Immediate (Manual)
1. ✓ Registry created with all FAQ links extracted
2. ✓ Validation script ready to use
3. → Run `npm run validate-links` to check all links now

### Short Term (Optional)
- Integrate registry into FAQ files (replace hardcoded URLs)
- Add link validation to CI/CD pipeline
- Set up monthly link checks

### Medium Term (Enhancement)
- Auto-generate link documentation
- Add link health monitoring dashboard
- Track which links get the most clicks

## 📍 File Locations

```
.
├── LINKS_REGISTRY.md                          ← Full documentation
├── link-validation-report.json                ← Generated report
├── package.json                               ← Updated with npm scripts
├── scripts/
│   └── validate-links.js                      ← Validation script
└── src/data/
    ├── outbound-links.ts                      ← Main registry
    ├── links-utils.ts                         ← Helper functions
    ├── faq/
    │   ├── technisches.ts
    │   ├── allgemein.ts
    │   ├── datenmanagement.ts
    │   ├── rechtliches.ts
    │   └── datenlizenzvertrag.ts
    └── [other data files...]
```

## 💡 Pro Tips

1. **Check links monthly** → `npm run validate-links` (add to calendar)
2. **Fix broken links** → Update URL in `outbound-links.ts` (one place!)
3. **Track new links** → Always add to registry before using
4. **Use link IDs** → Safer than URLs, easier to maintain
5. **CI/CD integration** → Script exits with error code on broken links

## ❓ Common Questions

**Q: What if I find a broken link?**
A: Update the URL in `src/data/outbound-links.ts`, and it's fixed everywhere it's used.

**Q: How do I add a new link?**
A: Add entry to `outboundLinks` array in `outbound-links.ts`, then use `getLink('id')` where needed.

**Q: Can this check internal links?**
A: Not yet, but the script skips them (starts with `/`). Could be extended.

**Q: How often should I validate?**
A: Monthly is recommended. You can also run before major releases.

**Q: Do I need to refactor all FAQ files now?**
A: No - it's optional. The registry works as-is, refactoring is gradual.

## 🔗 Example Links Already in Registry

```typescript
// Use these IDs instead of hardcoding URLs:
getLink('schema-org')                    // https://schema.org
getLink('bct-api-schema')                // https://tourismus.bayern/artikel/api-schema-bct/
getLink('bct-guide-pdf')                 // Guide PDF
getLink('course-data-quality')           // Learning course
getLink('email-bayerncloud-info')        // mailto:bayerncloud@bayern.info
```

---

**Need help?** See [LINKS_REGISTRY.md](LINKS_REGISTRY.md) for detailed documentation.

#!/usr/bin/env node

/**
 * Link Validation Script
 * Validates all outbound links registered in src/data/outbound-links.ts
 * Usage: node scripts/validate-links.js [--verbose] [--fix] [--category CATEGORY]
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dynamic import since the file is TypeScript
// We'll read and parse it manually or compile on the fly
async function loadOutboundLinks() {
  const linksPath = path.join(__dirname, '../src/data/outbound-links.ts');

  try {
    const { outboundLinks, getExternalLinks } = await import(
      '../src/data/outbound-links.ts'
    );
    return { outboundLinks, getExternalLinks };
  } catch (error) {
    console.error(
      'Error loading outbound-links.ts. Make sure you have TypeScript support or compile the file first.'
    );
    console.error(error);
    process.exit(1);
  }
}

/**
 * Check if a URL is reachable
 */
async function checkUrl(url, timeout = 10000) {
  // Skip email and internal links
  if (url.startsWith('mailto:') || url.startsWith('/')) {
    return { status: 'skipped', reason: 'mailto or internal link' };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    const response = await fetch(url, {
      method: 'HEAD',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; LinkValidator/1.0; +http://tourismus.bayern)',
      },
      redirect: 'follow',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    return {
      status: response.ok ? 'active' : 'broken',
      statusCode: response.status,
      url: response.url, // Final URL after redirects
    };
  } catch (error) {
    if (error.name === 'AbortError') {
      return { status: 'timeout', error: 'Request timeout' };
    }
    return { status: 'error', error: error.message };
  }
}

/**
 * Format the report
 */
function formatReport(results) {
  console.log('\n' + '='.repeat(80));
  console.log('LINK VALIDATION REPORT');
  console.log('='.repeat(80) + '\n');

  const summary = {
    total: results.length,
    active: results.filter((r) => r.result.status === 'active').length,
    broken: results.filter((r) => r.result.status === 'broken').length,
    timeout: results.filter((r) => r.result.status === 'timeout').length,
    error: results.filter((r) => r.result.status === 'error').length,
    skipped: results.filter((r) => r.result.status === 'skipped').length,
  };

  console.log(`Total Links Checked: ${summary.total}`);
  console.log(`✓ Active: ${summary.active}`);
  console.log(`✗ Broken: ${summary.broken}`);
  console.log(`⏱ Timeout: ${summary.timeout}`);
  console.log(`⚠ Error: ${summary.error}`);
  console.log(`⊘ Skipped: ${summary.skipped}`);
  console.log('\n' + '-'.repeat(80) + '\n');

  // Show broken/error links
  const problemLinks = results.filter(
    (r) =>
      r.result.status === 'broken' ||
      r.result.status === 'timeout' ||
      r.result.status === 'error'
  );

  if (problemLinks.length > 0) {
    console.log('ISSUES FOUND:\n');
    problemLinks.forEach((item) => {
      console.log(`ID: ${item.id}`);
      console.log(`URL: ${item.url}`);
      console.log(`Category: ${item.category}`);
      console.log(
        `Status: ${item.result.status}${item.result.statusCode ? ` (${item.result.statusCode})` : ''
        }`
      );
      if (item.result.error) {
        console.log(`Error: ${item.result.error}`);
      }
      console.log(`Used in: ${item.usedIn.map((u) => u.page).join(', ')}`);
      console.log('-'.repeat(40));
    });
  } else {
    console.log('✓ All links are valid!\n');
  }

  return summary;
}

/**
 * Main validation function
 */
async function validateLinks() {
  const args = process.argv.slice(2);
  const verbose = args.includes('--verbose');
  const category = args.find((arg) => arg.startsWith('--category='))?.split('=')[1];

  console.log('Loading links registry...');
  const { outboundLinks, getExternalLinks } = await loadOutboundLinks();

  let linksToCheck = category
    ? outboundLinks.filter((link) => link.category === category)
    : getExternalLinks();

  console.log(`Checking ${linksToCheck.length} external links...\n`);

  const results = [];

  for (const link of linksToCheck) {
    if (verbose) {
      process.stdout.write(`[${results.length + 1}/${linksToCheck.length}] Checking ${link.id}... `);
    }

    const result = await checkUrl(link.url);
    results.push({
      id: link.id,
      url: link.url,
      category: link.category,
      description: link.description,
      usedIn: link.usedIn,
      result,
    });

    if (verbose) {
      console.log(`${result.status}${result.statusCode ? ` (${result.statusCode})` : ''}`);
    } else {
      process.stdout.write('.');
    }

    // Add delay to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  console.log('\n');
  const summary = formatReport(results);

  // Generate a report file
  const reportPath = path.join(__dirname, '../link-validation-report.json');
  fs.writeFileSync(
    reportPath,
    JSON.stringify(
      {
        timestamp: new Date().toISOString(),
        summary,
        results: results.map((r) => ({
          id: r.id,
          url: r.url,
          category: r.category,
          status: r.result.status,
          statusCode: r.result.statusCode,
          usedIn: r.usedIn,
        })),
      },
      null,
      2
    )
  );

  console.log(`Report saved to: ${reportPath}\n`);

  process.exit(summary.broken > 0 || summary.error > 0 ? 1 : 0);
}

// Run validation
validateLinks().catch((error) => {
  console.error('Validation failed:', error);
  process.exit(1);
});

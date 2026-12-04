import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

async function collectFiles(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (/\.(ts|tsx|css|html|sql)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

describe('UN Digital Hub Brand, Logo & Theme Requirements', () => {
  it('excludes forbidden brands, Selected Works, founder photo, and service pricing', async () => {
    const root = process.cwd();
    const filesToCheck = [
      path.join(root, 'index.html'),
      ...(await collectFiles(path.join(root, 'src'))),
      ...(await collectFiles(path.join(root, 'api'))),
      ...(await collectFiles(path.join(root, 'supabase'))),
    ];

    const forbiddenTerms = [
      'rvg bakes',
      'lifex',
      'personal brand',
      'selected work',
      'founder-portrait',
      '₹',
    ];

    for (const file of filesToCheck) {
      const content = (await fs.readFile(file, 'utf-8')).toLowerCase();
      for (const term of forbiddenTerms) {
        assert.equal(
          content.includes(term),
          false,
          `Forbidden term "${term}" found in ${file}`,
        );
      }
    }
  });

  it('includes official brand assets and all 6 Indigo + Digital Cyan theme colours', async () => {
    const root = process.cwd();
    const requiredAssets = [
      'public/favicon.png',
      'public/assets/un-logo.png',
      'public/assets/suj-logo-light.png',
      'public/assets/suj-logo-dark.png',
    ];

    for (const asset of requiredAssets) {
      const stat = await fs.stat(path.join(root, asset));
      assert.ok(stat.size > 1000, `Asset ${asset} should be a non-empty image file`);
    }

    const css = await fs.readFile(path.join(root, 'src/styles/index.css'), 'utf-8');
    for (const hex of ['#101329', '#171B3B', '#343D78', '#55E6D0', '#F2F4FF', '#A9B2D8']) {
      assert.ok(css.includes(hex), `Missing Indigo + Cyan colour token ${hex} in src/styles/index.css`);
    }
  });
});

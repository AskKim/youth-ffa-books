// SPDX-FileCopyrightText: 2024-2026 AskKim
// SPDX-License-Identifier: AGPL-3.0-or-later

import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import { PLUGIN_MANIFEST } from '../dist/index.js';

const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('manifest matches package.json name and version', () => {
  assert.equal(PLUGIN_MANIFEST.packageName, pkg.name);
  assert.equal(PLUGIN_MANIFEST.version, pkg.version);
  assert.equal(PLUGIN_MANIFEST.defaultStatus, 'hidden');
});

test('all listed source files exist in src/plugin', () => {
  assert.equal(PLUGIN_MANIFEST.sourceFileCount, PLUGIN_MANIFEST.sourceFiles.length);
  for (const rel of PLUGIN_MANIFEST.sourceFiles) {
    assert.equal(fs.existsSync(new URL(`../src/plugin/${rel}`, import.meta.url)), true, rel);
  }
});

test('youth book helpers filter by FFA', async () => {
  const mod = await import('../dist/index.js');
  assert.equal(mod.YOUTH_BOOK_ORG, 'FFA');
  const books = [
    { id: '1', organization: '4-H' },
    { id: '2', organization: 'FFA' },
    { id: '3', organization: 'Other' },
  ];
  const filtered = mod.filterYouthBooks(books);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].organization, 'FFA');
  assert.match(mod.formatYouthBookHeading('create'), /FFA/);
});

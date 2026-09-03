/**
 * @license
 * Copyright 2026 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { brandI18nVariables } from '@/common/config/brand';

const LOCALES_ROOT = join(__dirname, '../../../packages/desktop/src/renderer/services/i18n/locales');
const FORBIDDEN = /\bAionUi\b|\bAion CLI\b|\bAionCore\b/;

function walkStrings(value: unknown, path: string, hits: string[]): void {
  if (typeof value === 'string') {
    if (FORBIDDEN.test(value)) hits.push(`${path}: ${value}`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkStrings(item, `${path}[${index}]`, hits));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      walkStrings(nested, `${path}.${key}`, hits);
    }
  }
}

describe('locale brand placeholders', () => {
  it('does not hardcode AionUi, Aion CLI, or AionCore in locale values', () => {
    const hits: string[] = [];
    for (const locale of readdirSync(LOCALES_ROOT)) {
      const localeDir = join(LOCALES_ROOT, locale);
      for (const file of readdirSync(localeDir).filter((name) => name.endsWith('.json'))) {
        const json = JSON.parse(readFileSync(join(localeDir, file), 'utf8')) as unknown;
        walkStrings(json, `${locale}/${file}`, hits);
      }
    }
    expect(hits).toEqual([]);
  });
});

describe('locale brand interpolation', () => {
  it('renders Wework / Wework Agent from i18n defaultVariables', async () => {
    const i18n = (await import('i18next')).default;
    const login = JSON.parse(readFileSync(join(LOCALES_ROOT, 'en-US/login.json'), 'utf8')) as { brand: string };
    const settings = JSON.parse(readFileSync(join(LOCALES_ROOT, 'en-US/settings.json'), 'utf8')) as {
      customModelSupportNote: string;
    };
    const isolated = i18n.createInstance();
    await isolated.init({
      lng: 'en-US',
      resources: {
        'en-US': {
          translation: {
            login,
            settings,
          },
        },
      },
      interpolation: { escapeValue: false, defaultVariables: brandI18nVariables },
    });
    expect(isolated.t('login.brand')).toBe('Wework');
    expect(isolated.t('settings.customModelSupportNote')).toContain('Wework Agent');
  });
});

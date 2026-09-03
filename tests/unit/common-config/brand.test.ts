/**
 * @license
 * Copyright 2026 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, expect, it } from 'vitest';
import { brand, brandI18nVariables } from '@/common/config/brand';

describe('brand config', () => {
  it('exposes the Wework product and agent display names', () => {
    expect(brand.productName).toBe('Wework');
    expect(brand.agentDisplayName).toBe('Wework Agent');
    expect(brandI18nVariables).toEqual({
      productName: 'Wework',
      agentDisplayName: 'Wework Agent',
    });
  });

  it('keeps website and contact URLs configurable and OfficeCLI install empty', () => {
    expect(brand.websiteUrl).toBe('https://www.aionui.com');
    expect(brand.contactUrl).toBe('https://x.com/WailiVery');
    expect(brand.officeCliInstallUrl).toBe('');
    expect(brand.logo.appFile).toContain('logos/brand');
  });
});

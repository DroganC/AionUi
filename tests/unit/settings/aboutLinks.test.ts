/**
 * @license
 * Copyright 2026 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, expect, it } from 'vitest';
import { brand } from '@/common/config/brand';
import { aboutLinks } from '@/renderer/components/settings/SettingsModal/contents/aboutLinks';

describe('aboutLinks', () => {
  it('defaults to in-app feedback, contact, and website — no GitHub entries', () => {
    expect(aboutLinks.map((item) => item.id)).toEqual(['bugReport', 'contact', 'website']);
    expect(aboutLinks[0]).toEqual({ id: 'bugReport', titleKey: 'settings.bugReport', kind: 'bugReport' });
    expect(aboutLinks[1]).toMatchObject({ id: 'contact', kind: 'url', url: brand.contactUrl });
    expect(aboutLinks[2]).toMatchObject({ id: 'website', kind: 'url', url: brand.websiteUrl });
    expect(JSON.stringify(aboutLinks).toLowerCase()).not.toContain('github');
  });
});

/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import { brand } from '@/common/config/brand';
import type { I18nKey } from '@/renderer/services/i18n/i18n-keys';

export type AboutLink =
  | { id: string; titleKey: I18nKey; kind: 'bugReport' }
  | { id: string; titleKey: I18nKey; kind: 'url'; url: string };

export const aboutLinks: readonly AboutLink[] = [
  { id: 'bugReport', titleKey: 'settings.bugReport', kind: 'bugReport' },
  { id: 'contact', titleKey: 'settings.contactMe', kind: 'url', url: brand.contactUrl },
  { id: 'website', titleKey: 'settings.officialWebsite', kind: 'url', url: brand.websiteUrl },
];

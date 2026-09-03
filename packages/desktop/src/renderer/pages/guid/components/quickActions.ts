/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import type { I18nKey } from '@/renderer/services/i18n/i18n-keys';

export type QuickActionKind = 'bugReport' | 'webui' | 'openUrl';

export type QuickAction = {
  id: string;
  kind: QuickActionKind;
  labelKey: I18nKey;
  url?: string;
};

export const quickActions: readonly QuickAction[] = [
  { id: 'bugReport', kind: 'bugReport', labelKey: 'conversation.welcome.quickActionFeedback' },
  { id: 'webui', kind: 'webui', labelKey: 'settings.webui' },
];

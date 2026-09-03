/**
 * @license
 * Copyright 2026 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, expect, it } from 'vitest';
import { quickActions } from '@/renderer/pages/guid/components/quickActions';

describe('quickActions', () => {
  it('defaults to feedback and webui without a GitHub star action', () => {
    expect(quickActions.map((item) => item.id)).toEqual(['bugReport', 'webui']);
    expect(quickActions.every((item) => item.kind !== 'openUrl')).toBe(true);
    expect(JSON.stringify(quickActions).toLowerCase()).not.toContain('github');
  });
});

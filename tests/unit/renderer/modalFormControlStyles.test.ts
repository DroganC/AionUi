/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 *
 * Modal idle-input overrides use `border-color: var(--border-base) !important`.
 * Error/warning states must also use a defined token with !important, or the
 * validation border disappears into the dialog surface.
 */

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  path.resolve(__dirname, '../../../packages/desktop/src/renderer/styles/arco-override.css'),
  'utf8'
);

describe('modal form control borders', () => {
  it('keeps error borders visible against dialog fill', () => {
    expect(css).toMatch(/arco-form-item-status-error/);
    expect(css).toMatch(
      /\.arco-modal\s+\.arco-form-item-status-error\s+\.arco-input:not\(\.arco-input-disabled\)[\s\S]*border-color:\s*var\(--danger\)\s*!important/
    );
    expect(css).toMatch(/\.arco-modal[\s\S]*arco-input-error[\s\S]*border-color:\s*var\(--danger\)\s*!important/);
  });
});

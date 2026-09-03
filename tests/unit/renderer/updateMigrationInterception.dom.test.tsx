/**
 * @license
 * Copyright 2026 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock('@/renderer/utils/platform', () => ({
  isElectronDesktop: vi.fn(() => true),
  openExternalUrl: vi.fn(() => Promise.resolve()),
}));

vi.mock('@/renderer/components/settings/SettingsModal/settingsViewContext', () => ({
  useSettingsViewMode: () => 'modal',
}));

vi.mock('@/renderer/components/settings/SettingsModal/contents/FeedbackReportModal', () => ({
  default: () => null,
}));

import AboutModalContent from '@/renderer/components/settings/SettingsModal/contents/AboutModalContent';

describe('About panel in discontinued build', () => {
  afterEach(() => {
    cleanup();
  });

  it('does not expose check-for-updates', () => {
    vi.stubGlobal('__APP_VERSION__', '2.1.40');
    render(<AboutModalContent />);
    expect(screen.queryByText('settings.checkForUpdates')).toBeNull();
    vi.unstubAllGlobals();
  });
});

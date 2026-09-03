/**
 * @license
 * Copyright 2026 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { brand } from '@/common/config/brand';

const mocks = vi.hoisted(() => ({
  openExternalUrl: vi.fn(),
  setShowFeedback: vi.fn(),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock('@/renderer/utils/platform', () => ({
  isElectronDesktop: () => true,
  openExternalUrl: mocks.openExternalUrl,
}));

vi.mock('@/renderer/components/settings/SettingsModal/settingsViewContext', () => ({
  useSettingsViewMode: () => 'modal',
}));

vi.mock('@/renderer/components/settings/SettingsModal/contents/FeedbackReportModal', () => ({
  default: ({ visible }: { visible: boolean }) =>
    visible ? <div data-testid='feedback-report-modal'>feedback</div> : null,
}));

import AboutModalContent from '@/renderer/components/settings/SettingsModal/contents/AboutModalContent';

describe('AboutModalContent', () => {
  beforeEach(() => {
    vi.stubGlobal('__APP_VERSION__', '2.1.13');
    mocks.openExternalUrl.mockResolvedValue(undefined);
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it('shows the configurable product name and version without GitHub or check-update', () => {
    render(<AboutModalContent />);

    expect(screen.getByText(brand.productName)).toBeInTheDocument();
    expect(screen.getByText('v2.1.13')).toBeInTheDocument();
    expect(screen.queryByText('settings.checkForUpdates')).toBeNull();
    expect(screen.queryByText('settings.includePrereleaseUpdates')).toBeNull();
    expect(screen.queryByText('settings.helpDocumentation')).toBeNull();
    expect(screen.queryByText('settings.updateLog')).toBeNull();
  });

  it('opens configured website and contact URLs and in-app feedback', () => {
    render(<AboutModalContent />);

    fireEvent.click(screen.getByText('settings.officialWebsite'));
    expect(mocks.openExternalUrl).toHaveBeenCalledWith(brand.websiteUrl);

    fireEvent.click(screen.getByText('settings.contactMe'));
    expect(mocks.openExternalUrl).toHaveBeenCalledWith(brand.contactUrl);

    fireEvent.click(screen.getByText('settings.bugReport'));
    expect(screen.getByTestId('feedback-report-modal')).toBeInTheDocument();
  });
});

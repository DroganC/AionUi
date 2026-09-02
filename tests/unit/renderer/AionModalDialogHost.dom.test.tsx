/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 *
 * Imperative AionModal.confirm must use the same standard chrome as JSX
 * dialogs when AionModalDialogHost is mounted — not Arco's native confirm.
 */

import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { ConfigProvider } from '@arco-design/web-react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (k: string) => k, i18n: { language: 'en' } }),
}));
vi.mock('@/renderer/hooks/context/ThemeContext', () => ({
  useThemeContext: () => ({ theme: 'light', fontScale: 1 }),
}));

import AionModal, { AionModalDialogHost } from '@/renderer/components/base/AionModal';

afterEach(() => {
  cleanup();
});

describe('AionModalDialogHost', () => {
  it('renders AionModal.confirm with standard chrome', async () => {
    render(
      <ConfigProvider>
        <AionModalDialogHost />
      </ConfigProvider>
    );

    act(() => {
      AionModal.confirm({
        title: '永久删除?',
        content: '“demo”将被永久删除，此操作无法撤销。',
        okText: '删除',
        cancelText: '取消',
      });
    });

    await waitFor(() => {
      expect(document.querySelector('.aionui-modal-standard')).toBeTruthy();
      expect(document.querySelector('.aionui-modal-confirm')).toBeTruthy();
    });
    expect(screen.getByText('永久删除?')).toBeTruthy();
    expect(screen.getByRole('button', { name: '删除' })).toHaveClass('arco-btn-primary');
    expect(screen.getByRole('button', { name: '取消' })).toBeTruthy();
    expect(document.querySelector('.arco-modal-confirm-body')).toBeNull();
  });
});

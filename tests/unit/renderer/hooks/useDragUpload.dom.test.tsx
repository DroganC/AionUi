/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useDragUpload } from '@/renderer/hooks/file/useDragUpload';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('@arco-design/web-react', () => ({
  Message: { error: vi.fn(), success: vi.fn() },
}));

const dragEvent = (relatedTarget: EventTarget | null = null) =>
  ({
    preventDefault() {},
    stopPropagation() {},
    relatedTarget,
    currentTarget: document.body,
  }) as unknown as React.DragEvent;

describe('useDragUpload', () => {
  it('clears the drag highlight after enter+over when the file is dragged back out', () => {
    const { result } = renderHook(() => useDragUpload({}));

    act(() => {
      result.current.dragHandlers.onDragEnter?.(dragEvent());
      result.current.dragHandlers.onDragOver?.(dragEvent());
    });
    expect(result.current.isFileDragging).toBe(true);

    act(() => {
      result.current.dragHandlers.onDragLeave?.(dragEvent(null));
    });
    expect(result.current.isFileDragging).toBe(false);
  });

  it('keeps the highlight while nested enter/leave events stay inside the drop zone', () => {
    const { result } = renderHook(() => useDragUpload({}));

    act(() => {
      result.current.dragHandlers.onDragEnter?.(dragEvent());
      result.current.dragHandlers.onDragEnter?.(dragEvent());
      result.current.dragHandlers.onDragOver?.(dragEvent());
    });
    expect(result.current.isFileDragging).toBe(true);

    act(() => {
      result.current.dragHandlers.onDragLeave?.(dragEvent(null));
    });
    expect(result.current.isFileDragging).toBe(true);

    act(() => {
      result.current.dragHandlers.onDragLeave?.(dragEvent(null));
    });
    expect(result.current.isFileDragging).toBe(false);
  });
});

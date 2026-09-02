/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ChatFileRef } from '@/common/types/chatFile';

export type GuidComposerDraft = {
  input: string;
  files: ChatFileRef[];
  dir: string;
};

let guidComposerDraft: GuidComposerDraft = { input: '', files: [], dir: '' };

export const readGuidComposerDraft = (): GuidComposerDraft => guidComposerDraft;

export const writeGuidComposerDraft = (next: Partial<GuidComposerDraft>): void => {
  guidComposerDraft = { ...guidComposerDraft, ...next };
};

/** Clears the Guid composer so a later remount does not restore another session's draft. */
export const clearGuidComposerDraft = (): void => {
  guidComposerDraft = { input: '', files: [], dir: '' };
};

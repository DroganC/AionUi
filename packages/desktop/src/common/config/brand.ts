/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * User-visible product identity. Change this file to rebrand the desktop app.
 * Internal IDs (aionrs, AIONUI_*, appId, protocol scheme) stay elsewhere.
 */
export const brand = {
  productName: 'Wework',
  agentDisplayName: 'Wework Agent',
  logo: {
    /** Login / about mark. Replace the file; keep this path. */
    appFile: 'packages/desktop/src/renderer/assets/logos/brand/app.png',
    markFile: 'packages/desktop/src/renderer/assets/logo.svg',
  },
  websiteUrl: 'https://www.aionui.com',
  contactUrl: 'https://x.com/WailiVery',
  /** Empty hides the OfficeCLI install link. */
  officeCliInstallUrl: '',
} as const;

export type BrandConfig = typeof brand;

/** Injected into every i18next `t()` call as {{productName}} / {{agentDisplayName}}. */
export const brandI18nVariables = {
  productName: brand.productName,
  agentDisplayName: brand.agentDisplayName,
} as const;

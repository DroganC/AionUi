/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  classifyConfigSetError,
  type AcpConfigOptionsPort,
  useAcpConfigOptions,
} from '@/renderer/hooks/agent/useAcpConfigOptions';
import type { AgentModeOption } from '@/renderer/utils/model/agentTypes';
import { useLayoutContext } from '@/renderer/hooks/context/LayoutContext';
import { ipcBridge } from '@/common';
import { Dropdown, Menu, Message, Tooltip } from '@arco-design/web-react';
import { Down } from '@icon-park/react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import RuntimeSelectorPill from './RuntimeSelectorPill';

const configErrorMessageKey = (error: unknown) => {
  const errorKind = classifyConfigSetError(error);
  if (errorKind === 'command_ack') return 'agent.config.commandAck';
  if (errorKind === 'confirmation_timeout') return 'agent.config.timeout';
  if (errorKind === 'config_update_in_progress') return 'agent.config.busy';
  if (errorKind === 'preset_locked') return 'agent.preset.lockedError';
  return 'agent.config.failed';
};

export interface AgentPresetSelectorProps {
  conversation_id?: string;
  compact?: boolean;
  compactLeadingIcon?: React.ReactNode;
  compactLabelPrefix?: string;
  initialPreset?: string;
  onPresetSelect?: (preset: string) => void;
  dynamicPresets?: AgentModeOption[];
  disabled?: boolean;
  disabledTooltip?: string;
  beforeRuntimeSync?: () => Promise<void>;
  beforeRuntimeSet?: () => Promise<void>;
  configOptionsPort?: AcpConfigOptionsPort;
}

const AgentPresetSelector: React.FC<AgentPresetSelectorProps> = ({
  conversation_id,
  compact = true,
  compactLeadingIcon,
  compactLabelPrefix,
  initialPreset,
  onPresetSelect,
  dynamicPresets,
  disabled,
  disabledTooltip,
  beforeRuntimeSync,
  beforeRuntimeSet,
  configOptionsPort,
}) => {
  const { t } = useTranslation();
  const layout = useLayoutContext();
  const isMobile = Boolean(layout?.isMobile);
  const runtimeConfig = useAcpConfigOptions({
    conversation_id: conversation_id ?? '',
    prepareRuntime: beforeRuntimeSync,
    prepareSetRuntime: beforeRuntimeSet ?? beforeRuntimeSync,
    configOptionsPort,
    enabled: Boolean(conversation_id),
  });
  const runtimePreset = runtimeConfig.agentPreset;
  const runtimePresets = useMemo(
    () =>
      runtimePreset?.options.map((item) => ({
        value: item.value,
        label: item.label,
        description: item.description ?? undefined,
      })) ?? [],
    [runtimePreset?.options]
  );
  const presets = useMemo(() => {
    if (runtimePresets.length > 0) return runtimePresets;
    if (dynamicPresets && dynamicPresets.length > 0) return dynamicPresets;
    return [];
  }, [runtimePresets, dynamicPresets]);
  const defaultPreset = presets[0]?.value ?? initialPreset ?? 'standard';
  const validInitial =
    initialPreset && presets.some((p) => p.value === initialPreset) ? initialPreset : defaultPreset;
  const [currentPreset, setCurrentPreset] = useState<string>(validInitial);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const locked =
    disabled || runtimePreset?.description === 'locked' || runtimePreset?.options?.length === 0;
  const runtimePending = Boolean(conversation_id) && !runtimeConfig.isRuntimeReady;
  const canInteract =
    presets.length > 0 && !locked && !runtimePending && Boolean(conversation_id || onPresetSelect);
  const isSetting = runtimeConfig.setStatus.state === 'setting';

  useEffect(() => {
    if (conversation_id && runtimePreset?.currentValue) {
      setCurrentPreset(runtimePreset.currentValue);
    }
  }, [conversation_id, runtimePreset?.currentValue]);

  useEffect(() => {
    if (!conversation_id && initialPreset && presets.some((p) => p.value === initialPreset)) {
      setCurrentPreset(initialPreset);
    }
  }, [conversation_id, initialPreset, presets]);

  const getCurrentLabel = () => {
    const option = presets.find((p) => p.value === currentPreset);
    return option?.label ?? currentPreset;
  };

  const handleSelect = useCallback(
    async (preset: string) => {
      setDropdownVisible(false);
      if (preset === currentPreset || locked) return;

      if (!conversation_id) {
        setCurrentPreset(preset);
        onPresetSelect?.(preset);
        return;
      }

      try {
        await runtimeConfig.setConfigOption(runtimePreset?.id ?? 'agent_preset', preset);
        setCurrentPreset(preset);
        // Persist into conversation.extra so remount / conversation switch restores
        // this choice (Guid create only writes the initial seed; mid-session
        // switches previously left extra stale and AcpSendBox re-applied it).
        try {
          await ipcBridge.conversation.update.invoke({
            id: conversation_id,
            updates: { extra: { agent_preset: preset } },
            merge_extra: true,
          });
        } catch (persistError) {
          console.warn('[AgentPresetSelector] Failed to persist agent_preset into conversation.extra:', persistError);
        }
        Message.success(t('agent.preset.switchSuccess', { defaultValue: 'Agent preset updated' }));
      } catch (error) {
        console.error('[AgentPresetSelector] Failed to switch preset:', error);
        Message.error(t(configErrorMessageKey(error)));
      }
    },
    [conversation_id, currentPreset, locked, onPresetSelect, runtimeConfig, runtimePreset?.id, t]
  );

  if (presets.length === 0) return null;

  const compactLabel =
    compactLabelPrefix && !isMobile ? `${compactLabelPrefix} · ${getCurrentLabel()}` : getCurrentLabel();

  const dropdownMenu = (
    <Menu onClickMenuItem={(key) => void handleSelect(String(key))}>
      {presets.map((preset) => (
        <Menu.Item key={preset.value} className={currentPreset === preset.value ? '!bg-2' : ''}>
          <div className='flex items-center gap-8px' data-preset-value={preset.value}>
            <span aria-hidden='true' className='w-16px shrink-0 text-primary'>
              {currentPreset === preset.value ? '✓' : ''}
            </span>
            {preset.description ? (
              <Tooltip content={preset.description} position='right'>
                <span className='min-w-0 truncate'>{preset.label}</span>
              </Tooltip>
            ) : (
              <span className='min-w-0 truncate'>{preset.label}</span>
            )}
          </div>
        </Menu.Item>
      ))}
    </Menu>
  );

  const pill = (
    <span data-testid='preset-selector' data-current-preset={currentPreset} className='inline-flex'>
      <RuntimeSelectorPill
        testId='agent-preset-selector'
        className={`sendbox-model-btn agent-mode-compact-pill ${canInteract ? '' : 'agent-mode-compact-pill--readonly'}`}
        label={compactLabel}
        leading={
          compactLeadingIcon ? (
            <span className='shrink-0 inline-flex items-center'>{compactLeadingIcon}</span>
          ) : undefined
        }
        trailing={canInteract ? <Down size={12} className='text-t-tertiary shrink-0' /> : null}
        loading={isSetting}
        disabled={isSetting || !canInteract}
        onClick={canInteract ? () => !isSetting && setDropdownVisible((visible) => !visible) : undefined}
        style={{
          opacity: isSetting ? 0.6 : 1,
          transition: 'opacity 0.2s',
          cursor: canInteract ? 'pointer' : 'default',
        }}
      />
    </span>
  );

  const wrappedPill =
    locked && disabledTooltip ? (
      <Tooltip content={disabledTooltip}>{pill}</Tooltip>
    ) : runtimePending ? (
      <Tooltip content={t('agent.preset.runtimePending', { defaultValue: 'Loading preset catalog…' })}>{pill}</Tooltip>
    ) : (
      pill
    );

  if (!compact || !canInteract) {
    return wrappedPill;
  }

  return (
    <Dropdown
      trigger='click'
      popupVisible={dropdownVisible}
      onVisibleChange={(visible) => !isSetting && setDropdownVisible(visible)}
      droplist={dropdownMenu}
    >
      {wrappedPill}
    </Dropdown>
  );
};

export default AgentPresetSelector;

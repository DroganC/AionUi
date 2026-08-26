/**
 * Shipped DeepSeek Harness agent presets (Guid fallback before ACP runtime advertises catalog).
 */
import type { AgentModeOption } from '@/renderer/utils/model/agentTypes';

export const DSH_AGENT_PRESET_OPTIONS: AgentModeOption[] = [
  { value: 'standard', label: 'Standard', description: 'Full coding agent with tools, skills, and subagents' },
  { value: 'minimal', label: 'Minimal', description: 'Persistent bash and str_replace_editor only' },
  { value: 'code', label: 'Code', description: 'Code-mode focused composition' },
  { value: 'cordis', label: 'Cordis', description: 'Cordis plugin development preset' },
];

export function isDeepseekHarnessBackend(backend?: string): boolean {
  return backend === 'deepseek';
}

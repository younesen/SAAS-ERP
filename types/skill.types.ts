// types/skill.types.ts
export interface Skill {
  id: string;
  name: string;
  description: string;
  category: 'sales' | 'support' | 'analytics' | 'marketing';
  enabled: boolean;
  version: string;
  parameters?: SkillParameters;
}

export interface SkillParameters {
  [key: string]: any;
}

export interface AgentSkillConfig {
  skillId: string;
  enabled: boolean;
  parameters?: SkillParameters;
}

export interface SkillExecutionResult {
  success: boolean;
  output: any;
  executionTime: number;
  error?: string;
}
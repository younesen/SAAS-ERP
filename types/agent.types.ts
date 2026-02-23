export interface Agent {
  id: string;
  name: string;
  type: 'sales' | 'support' | 'analytics';
  description: string;
  icon: string;
  color: string;
  endpoint: string;
  capabilities: string[];
  status: 'active' | 'inactive' | 'training';
  lastExecution?: Date;
  successRate?: number;
}

export interface AgentExecution {
  id: string;
  agentId: string;
  agentType: string;
  input: Record<string, any>;
  output: Record<string, any>;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: Date;
  completedAt?: Date;
  executionTime?: number;
}
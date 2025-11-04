
export interface Article {
  id: number;
  source_url: string;
  title: string;
  summary: string;
  category: string;
  created_at: string;
  quality: 'high' | 'low' | 'spam';
}

export type AgentStatus = 'running' | 'paused' | 'error';

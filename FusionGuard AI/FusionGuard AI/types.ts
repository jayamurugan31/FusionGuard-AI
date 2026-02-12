
export enum Severity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum Page {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  MODERATION = 'MODERATION',
  ANALYTICS = 'ANALYTICS',
  ADMIN = 'ADMIN',
  REPORTS = 'REPORTS',
  SETTINGS = 'SETTINGS'
}

export interface ModerationResult {
  hateScore: number;
  emotion: string;
  severity: Severity;
  confidence: number;
  explanation: string;
  isFlagged: boolean;
}

export interface FlaggedItem {
  id: string;
  text: string;
  timestamp: string;
  severity: Severity;
  status: 'PENDING' | 'APPROVED' | 'OVERRIDDEN';
}

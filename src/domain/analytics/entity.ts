export interface AnalyticsActivityEntity {
  id: string;
  userId: string;
  eventType: string; // e.g. "view_resource", "complete_quiz"
  metadata?: Record<string, unknown>;
  createdAt: Date;
}
export interface UserSessionSummaryEntity {
  userId: string;
  totalTimeSeconds: number;
  lastActive: Date;
}

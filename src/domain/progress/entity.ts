export interface ProgressEntity {
  id: string;
  userId: string;
  resourceId: string;
  completed: boolean;
  score?: number; // for practice quizzes
  lastAccessedAt: Date;
  updatedAt: Date;
}

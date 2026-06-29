export interface SearchHistoryEntity {
  id: string;
  userId: string;
  query: string;
  filters?: Record<string, unknown>;
  createdAt: Date;
}
export interface SearchResultEntity {
  resourceId: string;
  score: number; // match weight
}

import { ProgressEntity } from "@/domain/progress/entity";

export interface IProgressRepository {
  findByUserAndResource(userId: string, resourceId: string): Promise<ProgressEntity | null>;
  save(
    progress: Omit<ProgressEntity, "id" | "lastAccessedAt" | "updatedAt">
  ): Promise<ProgressEntity>;
}

export class ProgressRepository implements IProgressRepository {
  async findByUserAndResource(userId: string, resourceId: string): Promise<ProgressEntity | null> {
    return {
      id: "prog-1",
      userId,
      resourceId,
      completed: true,
      score: 95,
      lastAccessedAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async save(
    progress: Omit<ProgressEntity, "id" | "lastAccessedAt" | "updatedAt">
  ): Promise<ProgressEntity> {
    return {
      ...progress,
      id: "prog-generated",
      lastAccessedAt: new Date(),
      updatedAt: new Date(),
    };
  }
}

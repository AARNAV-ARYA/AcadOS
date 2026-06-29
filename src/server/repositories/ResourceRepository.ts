import { ResourceEntity } from "@/domain/resource/entity";

export interface IResourceRepository {
  findById(id: string): Promise<ResourceEntity | null>;
  findBySubjectId(subjectId: string): Promise<ResourceEntity[]>;
  create(resource: Omit<ResourceEntity, "id" | "createdAt" | "updatedAt">): Promise<ResourceEntity>;
}

export class ResourceRepository implements IResourceRepository {
  async findById(id: string): Promise<ResourceEntity | null> {
    return {
      id,
      title: "Lecture 1 Notes",
      description: "Introductory lecture on software engineering concepts",
      url: "https://acados.org/notes/lecture1.pdf",
      type: "document",
      authorId: "user-1",
      subjectId: "subj-1",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async findBySubjectId(subjectId: string): Promise<ResourceEntity[]> {
    return [
      {
        id: "res-1",
        title: "Lecture 1 Notes",
        description: "Introductory lecture notes",
        url: "https://acados.org/notes/lecture1.pdf",
        type: "document",
        authorId: "user-1",
        subjectId,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  }

  async create(
    resource: Omit<ResourceEntity, "id" | "createdAt" | "updatedAt">
  ): Promise<ResourceEntity> {
    return {
      ...resource,
      id: "res-generated",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
}

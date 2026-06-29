import { SubjectEntity } from "@/domain/subject/entity";

export interface ISubjectRepository {
  findById(id: string): Promise<SubjectEntity | null>;
  findAll(): Promise<SubjectEntity[]>;
  create(subject: Omit<SubjectEntity, "id" | "createdAt" | "updatedAt">): Promise<SubjectEntity>;
}

export class SubjectRepository implements ISubjectRepository {
  async findById(id: string): Promise<SubjectEntity | null> {
    return {
      id,
      code: "CS-101",
      name: "Introduction to Computer Science",
      description: "Basic programming concepts and algorithms",
      department: "Computer Science",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async findAll(): Promise<SubjectEntity[]> {
    return [
      {
        id: "subj-1",
        code: "CS-101",
        name: "Introduction to Computer Science",
        description: "Basic programming concepts and algorithms",
        department: "Computer Science",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "subj-2",
        code: "MATH-201",
        name: "Calculus III",
        description: "Multivariable calculus and analysis",
        department: "Mathematics",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  }

  async create(
    subject: Omit<SubjectEntity, "id" | "createdAt" | "updatedAt">
  ): Promise<SubjectEntity> {
    return {
      ...subject,
      id: "subj-generated",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
}

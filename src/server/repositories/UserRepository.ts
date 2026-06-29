import { UserEntity } from "@/domain/user/entity";

export interface IUserRepository {
  findById(id: string): Promise<UserEntity | null>;
  findByEmail(email: string): Promise<UserEntity | null>;
  create(user: Omit<UserEntity, "id" | "createdAt" | "updatedAt">): Promise<UserEntity>;
  update(id: string, user: Partial<UserEntity>): Promise<UserEntity>;
  delete(id: string): Promise<boolean>;
}

export class UserRepository implements IUserRepository {
  // Prisma will be injected or imported here in Sprint 2.
  // Currently returning mock structures to build the pipeline.

  async findById(id: string): Promise<UserEntity | null> {
    return {
      id,
      email: "mock@acados.org",
      name: "Mock User",
      role: "Student",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return {
      id: "mock-id-123",
      email,
      name: "Mock User",
      role: "Student",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async create(user: Omit<UserEntity, "id" | "createdAt" | "updatedAt">): Promise<UserEntity> {
    return {
      ...user,
      id: "generated-uuid",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async update(id: string, user: Partial<UserEntity>): Promise<UserEntity> {
    return {
      id,
      email: user.email || "mock@acados.org",
      name: user.name || "Mock User",
      role: user.role || "Student",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async delete(id: string): Promise<boolean> {
    return true;
  }
}

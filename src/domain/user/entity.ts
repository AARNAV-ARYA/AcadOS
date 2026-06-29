export interface UserEntity {
  id: string;
  email: string;
  name: string;
  role: "Student" | "Faculty" | "Moderator" | "Admin" | "Super Admin";
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfileEntity {
  userId: string;
  bio?: string;
  avatarUrl?: string;
  institution?: string;
}

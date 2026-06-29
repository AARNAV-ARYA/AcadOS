export interface ResourceEntity {
  id: string;
  title: string;
  description: string;
  url: string;
  type: "document" | "video" | "link" | "quiz" | "exam";
  authorId: string;
  subjectId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubjectEntity {
  id: string;
  code: string; // e.g. CS-101
  name: string;
  description: string;
  department: string;
  createdAt: Date;
  updatedAt: Date;
}

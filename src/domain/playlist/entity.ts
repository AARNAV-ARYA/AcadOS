export interface PlaylistEntity {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  resourceIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

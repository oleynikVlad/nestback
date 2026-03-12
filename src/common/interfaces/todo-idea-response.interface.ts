export interface TodoIdeaResponse {
  id: string;
  title: string;
  description: string;
  author: { id: string; username: string; displayName: string; avatar: string };
  likes: number;
  liked: boolean;
  category: string;
  createdAt: string;
}

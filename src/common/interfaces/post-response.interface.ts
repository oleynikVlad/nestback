export interface PostResponse {
  id: string;
  slug: string;
  title: string;
  preview: string;
  content: string;
  coverImage: string;
  author: { id: string; username: string; displayName: string; avatar: string };
  category: string;
  tags: string[];
  readingTime: number;
  likes: number;
  views: number;
  liked: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

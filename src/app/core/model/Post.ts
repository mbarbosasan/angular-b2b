export type Post = {
  id: number;
  title: string;
  body: string;
  author: string;
  userId: number;
  createdAt: string;
  likes: number;
  views: number;
}

export type Comment = {
  id: number;
  postId: number;
  author: string;
  email: string;
  body: string;
  createdAt: string;
  likes: number;
}

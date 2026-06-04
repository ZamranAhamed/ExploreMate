export type Post = {
  id: string;
  title: string;
  content: string;
  experience: string;
  imageUrl: string;
  location: string;
  suggestedLocation?: string;
  tags: string[];
  createdAt: string;
  author: {
    id: string;
    name: string;
    username: string;
    avatar: string;
  };
  likes: number;
  liked?: boolean;
  comments: {
    id: string;
    content: string;
    createdAt: string;
    author: {
      id: string;
      name: string;
      username: string;
      avatar: string;
    };
  }[];
};
export interface Model {
  name: string;
  provider: string;
  desc: string;
  ctx: string;
  price: string;
  speed: string;
  color: string;
}

export interface Article {
  id?: number;
  title: string;
  date: string;
  img: string;
  excerpt: string;
  content?: string;
  author?: string;
  category?: string;
}

export interface ModelPageTag {
  label: string;
  color: string;
  num: number;
}

export interface ModelPageItem {
  id: string;
  name: string;
  provider: string;
  date: string;
  context: string;
  inputPrice: string;
  outputPrice: string;
  tokens: string;
  tokensFull: string;
  category: string;
  tags: ModelPageTag[];
  iconBg: string;
  iconText: string;
  desc: string;
}

export interface AdminBlog {
  id: number;
  title: string;
  author: string;
  date: string;
  content: string;
  headerImage: string;
  category?: string;
}

export interface AdminModel {
  id: number;
  provider: string;
  name: string;
  desc: string;
  context: string;
  inputPrice: string;
  outputPrice: string;
  tags: string;
  date: string;
}

export interface ChatRoom {
  id: number;
  title: string;
  lastMsg: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  typing?: boolean;
}

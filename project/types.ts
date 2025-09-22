export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  discount?: number;
  images: string[];
  sizes: string[];
  category: string;
  inStock: boolean;
}

export interface Message {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  type: 'text' | 'product' | 'poll';
  timestamp: Date;
  productId?: string;
  pollData?: Poll;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  createdBy: string;
  createdAt: Date;
}

export interface PollOption {
  id: string;
  text: string;
  productId?: string;
  votes: string[]; // user IDs who voted for this option
}

export interface Room {
  id: string;
  name: string;
  members: User[];
  messages: Message[];
  sharedCart: CartItem[];
  moodboard: string[]; // product IDs
  isPublic?: boolean;
  createdBy: string;
  description?: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  size: string;
  addedBy: string;
  addedAt: Date;
}
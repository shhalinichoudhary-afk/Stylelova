export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar: string;
  bio?: string;
  phone?: string;
}

export type PortfolioCategory = 'logo' | 'branding' | 'graphics' | 'clothing' | 'sketches' | 'client';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  image: string;
  client?: string;
  date: string;
  beforeImage?: string;
  afterImage?: string;
  likes: number;
}

export type ServiceCategory = 'illustration' | 'graphics' | 'clothing' | 'consultation';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  priceRange: string;
  deliverables: string[];
  iconName: string;
}

export type BlogCategory = 'trends' | 'branding' | 'styling' | 'color' | 'tips';

export interface Comment {
  id: string;
  userName: string;
  userAvatar: string;
  content: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: BlogCategory;
  author: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
  image: string;
  likes: number;
  comments: Comment[];
}

export type RequestStatus = 'review' | 'progress' | 'concept' | 'completed';

export interface DesignRequest {
  id: string;
  userId: string;
  userName: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  deadline: string;
  description: string;
  status: RequestStatus;
  fileName?: string;
  feedback?: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  image?: string;
  isFeatured: boolean;
}

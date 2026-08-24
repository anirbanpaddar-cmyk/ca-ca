export type EventType = 
  | 'Wedding'
  | 'Birthday'
  | 'Rice Ceremony'
  | 'Kitty Party'
  | 'Anniversary'
  | 'Engagement'
  | 'Puja'
  | 'Corporate'
  | 'Family Function'
  | 'Other';

export type FoodCategory =
  | 'Bengali'
  | 'Starter'
  | 'Main Course'
  | 'Fish'
  | 'Chicken'
  | 'Mutton'
  | 'Rice'
  | 'Dessert'
  | 'Beverage';

export interface MenuItem {
  id: string;
  bengaliName: string;
  englishName: string;
  category: FoodCategory;
  description: string;
  isVegetarian: boolean;
  isSignature?: boolean;
  image: string;
  priceNote?: string;
  tags?: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  bengaliTitle: string;
  subtitle: string;
  description: string;
  includes: string[];
  ctaText: string;
  image: string;
  featuredBadge?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  bengaliTitle: string;
  category: 'Wedding' | 'Birthday' | 'Rice Ceremony' | 'Kitty Party' | 'Corporate' | 'Puja';
  image: string;
  guestCount?: string;
  location?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  bengaliTitle: string;
  eventType: string;
  problem: string;
  planning: string;
  menu: string;
  execution: string;
  delivery: string;
  result: string;
  image: string;
  guestCount: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  eventType: string;
  bengaliEventType: string;
  location: string;
  rating: number;
  quote: string;
  date: string;
  avatarImage?: string;
  isPlaceholder?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface EnquiryData {
  name: string;
  phone: string;
  eventType: EventType;
  eventDate: string;
  eventLocation: string;
  guestCount: string;
  foodPreference: string;
  serviceType: string;
  approxBudget: string;
  additionalRequirements: string;
  selectedDishes?: string[];
}

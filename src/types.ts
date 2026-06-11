/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "Electronics" | "Fashion" | "Accessories" | "Lifestyle";
  price: number;
  discountPrice: number; // Sale price
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  description: string;
  shortDescription: string;
  specifications: Specification[];
  stock: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  tag?: string; // e.g., "Flash Sale", "Summer special"
  reviews: Review[];
  features: string[];
  colors?: string[];
  sizes?: string[];
  material?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  minSpend: number;
  description: string;
  expiryDate: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  tax: number;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  trackingSteps: {
    title: string;
    description: string;
    date: string;
    completed: boolean;
  }[];
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    addressLine: string;
    city: string;
    postalCode: string;
  };
  paymentMethod: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  postalCode: string;
  avatar: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  type: "order" | "offer" | "system";
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  time: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  replied: boolean;
}

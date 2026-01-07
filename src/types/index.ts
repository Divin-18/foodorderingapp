// User types
export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  address?: Address;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  instructions?: string;
}

// Category types
export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
}

// MenuItem types
export interface MenuItem {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string | Category;
  ingredients: string[];
  nutritionInfo?: NutritionInfo;
  sizes?: Size[];
  addons?: Addon[];
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  spicyLevel: 0 | 1 | 2 | 3;
  rating: number;
  numReviews: number;
  isAvailable: boolean;
  isFeatured: boolean;
  preparationTime: number;
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Size {
  name: string;
  price: number;
}

export interface Addon {
  name: string;
  price: number;
}

// Cart types
export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedSize?: Size;
  selectedAddons?: Addon[];
  subtotal: number;
}

// Order types
export interface OrderItem {
  menuItem: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  addons?: string[];
  subtotal: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out-for-delivery' | 'delivered' | 'cancelled';
export type PaymentMethod = 'card' | 'cash' | 'wallet';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface Order {
  _id: string;
  orderNumber: string;
  user: string | User;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  deliveryAddress: Address;
  estimatedDeliveryTime: string;
  actualDeliveryTime?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

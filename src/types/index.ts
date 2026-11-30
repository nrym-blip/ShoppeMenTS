export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
  rating: number;
  sizes: string[];
  colors: string[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
}

export interface Address {
  id: string;
  city: string;
  street: string;
  house: string;
  apartment: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: string;
  address: string;
  paymentMethod: string;
}
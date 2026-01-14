export interface Product {
  id: number;
  name: string;
  description: string;
  price: string | number; // API doc says 999.99, likely number, but sometimes string in JSON
  stock: number;
  image: string; // URL from cloudinary
  categoryId: number;
  sellerId: number;
  createdAt?: string;
  updatedAt?: string;
  Category?: Category;
  Seller?: Seller;
  category?: any;
  seller?: any;
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface Seller {
  id: number;
  name: string;
  email: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'customer' | 'seller'; // Admin is usually seller in this context or separate
}

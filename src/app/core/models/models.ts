export interface User {
  name: string;
  email: string;
  role: 'customer' | 'admin';
}

export interface Product {
  id: number | string;
  seed: number;
  name: string;
  brand?: string;
  collection: string;
  price: number;
  stock: number;
  caseSize: string;
  movement: string;
  water: string;
  strap: string;
  description: string;
  image?: string;
  images?: string[];  // multiple gallery images
}

export interface CartLine extends Product {
  qty: number;
}

export interface Order {
  id: string;
  date: string;
  customer: {
    name: string;
    email: string;
    address: string;
    city: string;
    phone: string;
  };
  items: {
    id: number | string;
    name: string;
    price: number;
    qty: number;
  }[];
  total: number;
  status: string;
}

export interface PromoCode {
  id?: number | string;
  code: string;
  discount: number;
}

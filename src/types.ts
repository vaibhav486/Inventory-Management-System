export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  price: number;
  cost: number;
  supplier: string;
  location: string;
  minStock: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface StockTransaction {
  id: string;
  productId: string;
  productName: string;
  type: 'ADD' | 'UPDATE' | 'DELETE' | 'RESTOCK' | 'DISPATCH';
  quantityChange: number;
  newQuantity: number;
  timestamp: string;
  note?: string;
}

export type ProductFormData = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
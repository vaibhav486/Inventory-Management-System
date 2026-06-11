import { createContext, useContext, useState, ReactNode } from 'react';
import { Product, Category, StockTransaction } from '../types';

interface InventoryContextType {
  products: Product[];
  categories: Category[];
  transactions: StockTransaction[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  clearTransactions: () => void;
  resetInventory: () => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

const initialCategories: Category[] = [
  { id: '1', name: 'Electronics', color: 'bg-blue-500' },
  { id: '2', name: 'Clothing', color: 'bg-green-500' },
  { id: '3', name: 'Food & Beverages', color: 'bg-orange-500' },
  { id: '4', name: 'Tools', color: 'bg-purple-500' },
  { id: '5', name: 'Office Supplies', color: 'bg-pink-500' },
];

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Mouse',
    sku: 'ELEC-001',
    category: 'Electronics',
    quantity: 150,
    price: 29.99,
    cost: 15.50,
    supplier: 'TechCorp',
    location: 'A1-B2',
    minStock: 50,
    description: 'Ergonomic wireless mouse with 2.4GHz connectivity',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Running Shoes',
    sku: 'CLTH-002',
    category: 'Clothing',
    quantity: 25,
    price: 89.99,
    cost: 45.00,
    supplier: 'SportWear Inc',
    location: 'B3-C1',
    minStock: 30,
    description: 'Lightweight running shoes for athletes',
    createdAt: '2024-01-16',
    updatedAt: '2024-01-20',
  },
  {
    id: '3',
    name: 'Organic Coffee Beans',
    sku: 'FOOD-003',
    category: 'Food & Beverages',
    quantity: 200,
    price: 12.99,
    cost: 8.00,
    supplier: 'BeanThere Coffee',
    location: 'D2-A1',
    minStock: 100,
    description: 'Premium organic coffee beans, 1lb bag',
    createdAt: '2024-01-17',
    updatedAt: '2024-01-17',
  },
  {
    id: '4',
    name: 'Hammer',
    sku: 'TOOL-004',
    category: 'Tools',
    quantity: 8,
    price: 19.99,
    cost: 12.00,
    supplier: 'BuildRight Tools',
    location: 'E1-F2',
    minStock: 20,
    description: 'Heavy-duty claw hammer',
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18',
  },
  {
    id: '5',
    name: 'Notebook Set',
    sku: 'OFF-005',
    category: 'Office Supplies',
    quantity: 500,
    price: 4.99,
    cost: 2.50,
    supplier: 'PaperPlus',
    location: 'A3-B1',
    minStock: 100,
    description: 'Pack of 10 spiral notebooks',
    createdAt: '2024-01-19',
    updatedAt: '2024-01-19',
  },
];

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = localStorage.getItem('inventory_products');
    return stored ? JSON.parse(stored) : initialProducts;
  });
  const [categories, setCategories] = useState<Category[]>(() => {
    const stored = localStorage.getItem('inventory_categories');
    return stored ? JSON.parse(stored) : initialCategories;
  });
  const [transactions, setTransactions] = useState<StockTransaction[]>(() => {
    const stored = localStorage.getItem('inventory_transactions');
    return stored ? JSON.parse(stored) : [];
  });

  const updateProductsState = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('inventory_products', JSON.stringify(newProducts));
  };

  const updateCategoriesState = (newCategories: Category[]) => {
    setCategories(newCategories);
    localStorage.setItem('inventory_categories', JSON.stringify(newCategories));
  };

  const updateTransactionsState = (newTransactions: StockTransaction[]) => {
    setTransactions(newTransactions);
    localStorage.setItem('inventory_transactions', JSON.stringify(newTransactions));
  };

  const addProduct = (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    updateProductsState([...products, newProduct]);

    const newTx: StockTransaction = {
      id: Date.now().toString() + '-tx',
      productId: newProduct.id,
      productName: newProduct.name,
      type: 'ADD',
      quantityChange: newProduct.quantity,
      newQuantity: newProduct.quantity,
      timestamp: new Date().toLocaleString(),
      note: `Added product. Initial stock: ${newProduct.quantity} units.`,
    };
    updateTransactionsState([newTx, ...transactions]);
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    let tx: StockTransaction | null = null;
    const updatedProducts = products.map((p) => {
      if (p.id === id) {
        const qtyDiff = (updatedFields.quantity !== undefined) ? (updatedFields.quantity - p.quantity) : 0;
        if (qtyDiff !== 0) {
          tx = {
            id: Date.now().toString() + '-tx',
            productId: p.id,
            productName: updatedFields.name || p.name,
            type: qtyDiff > 0 ? 'RESTOCK' : 'DISPATCH',
            quantityChange: qtyDiff,
            newQuantity: updatedFields.quantity!,
            timestamp: new Date().toLocaleString(),
            note: qtyDiff > 0 ? `Restocked ${qtyDiff} units.` : `Dispatched ${Math.abs(qtyDiff)} units.`,
          };
        } else {
          // Check if any other fields were modified
          const changedFields = Object.keys(updatedFields).filter(
            (key) => updatedFields[key as keyof Product] !== p[key as keyof Product]
          );
          if (changedFields.length > 0) {
            tx = {
              id: Date.now().toString() + '-tx',
              productId: p.id,
              productName: updatedFields.name || p.name,
              type: 'UPDATE',
              quantityChange: 0,
              newQuantity: p.quantity,
              timestamp: new Date().toLocaleString(),
              note: `Updated: ${changedFields.join(', ')}.`,
            };
          }
        }
        return {
          ...p,
          ...updatedFields,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      }
      return p;
    });

    updateProductsState(updatedProducts);

    if (tx) {
      updateTransactionsState([tx, ...transactions]);
    }
  };

  const deleteProduct = (id: string) => {
    const deletedProduct = products.find((p) => p.id === id);
    if (!deletedProduct) return;

    updateProductsState(products.filter((p) => p.id !== id));

    const newTx: StockTransaction = {
      id: Date.now().toString() + '-tx',
      productId: id,
      productName: deletedProduct.name,
      type: 'DELETE',
      quantityChange: -deletedProduct.quantity,
      newQuantity: 0,
      timestamp: new Date().toLocaleString(),
      note: `Removed product from system. Was ${deletedProduct.quantity} units.`,
    };
    updateTransactionsState([newTx, ...transactions]);
  };

  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    };
    updateCategoriesState([...categories, newCategory]);
  };

  const updateCategory = (id: string, category: Partial<Category>) => {
    updateCategoriesState(
      categories.map((c) => (c.id === id ? { ...c, ...category } : c))
    );
  };

  const deleteCategory = (id: string) => {
    updateCategoriesState(categories.filter((c) => c.id !== id));
  };

  const clearTransactions = () => {
    updateTransactionsState([]);
  };

  const resetInventory = () => {
    localStorage.removeItem('inventory_products');
    localStorage.removeItem('inventory_categories');
    localStorage.removeItem('inventory_transactions');
    setProducts(initialProducts);
    setCategories(initialCategories);
    setTransactions([]);
  };

  return (
    <InventoryContext.Provider
      value={{
        products,
        categories,
        transactions,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        clearTransactions,
        resetInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return context;
}
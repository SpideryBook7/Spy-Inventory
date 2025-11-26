import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, Sale, Movement, Supplier } from '../types';

interface AppState {
    products: Product[];
    sales: Sale[];
    movements: Movement[];
    suppliers: Supplier[];

    addProduct: (product: Product) => void;
    updateProduct: (id: string, product: Partial<Product>) => void;
    deleteProduct: (id: string) => void;

    addSale: (sale: Sale) => void;
    addMovement: (movement: Movement) => void;

    addSupplier: (supplier: Supplier) => void;
    updateSupplier: (id: string, supplier: Partial<Supplier>) => void;
    deleteSupplier: (id: string) => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            products: [],
            sales: [],
            movements: [],
            suppliers: [],

            addProduct: (product) => set((state) => ({
                products: [...state.products, product]
            })),

            updateProduct: (id, updatedProduct) => set((state) => ({
                products: state.products.map((p) =>
                    p.id === id ? { ...p, ...updatedProduct } : p
                )
            })),

            deleteProduct: (id) => set((state) => ({
                products: state.products.filter((p) => p.id !== id)
            })),

            addSale: (sale) => set((state) => ({
                sales: [sale, ...state.sales]
            })),

            addMovement: (movement) => set((state) => ({
                movements: [movement, ...state.movements]
            })),

            addSupplier: (supplier) => set((state) => ({
                suppliers: [...state.suppliers, supplier]
            })),

            updateSupplier: (id, updatedSupplier) => set((state) => ({
                suppliers: state.suppliers.map((s) =>
                    s.id === id ? { ...s, ...updatedSupplier } : s
                )
            })),

            deleteSupplier: (id) => set((state) => ({
                suppliers: state.suppliers.filter((s) => s.id !== id)
            })),
        }),
        {
            name: 'spy-invent-storage',
        }
    )
);

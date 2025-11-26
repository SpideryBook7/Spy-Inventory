import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, Sale, Movement } from '../types';

interface AppState {
    products: Product[];
    sales: Sale[];
    movements: Movement[];

    addProduct: (product: Product) => void;
    updateProduct: (id: string, product: Partial<Product>) => void;
    deleteProduct: (id: string) => void;

    addSale: (sale: Sale) => void;
    addMovement: (movement: Movement) => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            products: [],
            sales: [],
            movements: [],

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
        }),
        {
            name: 'spy-invent-storage',
        }
    )
);

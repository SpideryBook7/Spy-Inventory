import { create } from 'zustand';
import type { Product, Sale, Movement, Supplier } from '../types';

interface AppState {
    products: Product[];
    sales: Sale[];
    movements: Movement[];
    suppliers: Supplier[];
    loading: boolean;
    error: string | null;

    fetchData: () => Promise<void>;

    addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
    updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
    deleteProduct: (id: string) => Promise<void>;

    addSale: (sale: Omit<Sale, 'id'>) => Promise<void>;
    addMovement: (movement: Omit<Movement, 'id' | 'date'>) => Promise<void>;

    addSupplier: (supplier: Omit<Supplier, 'id'>) => Promise<void>;
    updateSupplier: (id: string, supplier: Partial<Supplier>) => Promise<void>;
    deleteSupplier: (id: string) => Promise<void>;
}

const API_URL = 'http://localhost:3001/api';

export const useAppStore = create<AppState>((set, get) => ({
    products: [],
    sales: [],
    movements: [],
    suppliers: [],
    loading: false,
    error: null,

    fetchData: async () => {
        set({ loading: true });
        try {
            const [productsRes, salesRes, movementsRes, suppliersRes] = await Promise.all([
                fetch(`${API_URL}/products`),
                fetch(`${API_URL}/sales`),
                fetch(`${API_URL}/movements`),
                fetch(`${API_URL}/suppliers`)
            ]);

            const products = await productsRes.json();
            const sales = await salesRes.json();
            const movements = await movementsRes.json();
            const suppliers = await suppliersRes.json();

            set({ products, sales, movements, suppliers, loading: false });
        } catch (error) {
            set({ error: 'Error fetching data', loading: false });
        }
    },

    addProduct: async (product) => {
        try {
            const res = await fetch(`${API_URL}/products`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product),
            });
            const newProduct = await res.json();
            set((state) => ({ products: [...state.products, newProduct] }));
        } catch (error) {
            console.error(error);
        }
    },

    updateProduct: async (id, updatedProduct) => {
        try {
            const res = await fetch(`${API_URL}/products/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedProduct),
            });
            const product = await res.json();
            set((state) => ({
                products: state.products.map((p) => p.id === id ? product : p)
            }));
        } catch (error) {
            console.error(error);
        }
    },

    deleteProduct: async (id) => {
        try {
            await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
            set((state) => ({
                products: state.products.filter((p) => p.id !== id)
            }));
        } catch (error) {
            console.error(error);
        }
    },

    addSale: async (sale) => {
        try {
            const res = await fetch(`${API_URL}/sales`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(sale),
            });
            const newSale = await res.json();
            set((state) => ({ sales: [newSale, ...state.sales] }));
        } catch (error) {
            console.error(error);
        }
    },

    addMovement: async (movement) => {
        try {
            const res = await fetch(`${API_URL}/movements`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(movement),
            });
            const newMovement = await res.json();
            set((state) => ({ movements: [newMovement, ...state.movements] }));
        } catch (error) {
            console.error(error);
        }
    },

    addSupplier: async (supplier) => {
        try {
            const res = await fetch(`${API_URL}/suppliers`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(supplier),
            });
            const newSupplier = await res.json();
            set((state) => ({ suppliers: [...state.suppliers, newSupplier] }));
        } catch (error) {
            console.error(error);
        }
    },

    updateSupplier: async (id, updatedSupplier) => {
        try {
            const res = await fetch(`${API_URL}/suppliers/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedSupplier),
            });
            const supplier = await res.json();
            set((state) => ({
                suppliers: state.suppliers.map((s) => s.id === id ? supplier : s)
            }));
        } catch (error) {
            console.error(error);
        }
    },

    deleteSupplier: async (id) => {
        try {
            await fetch(`${API_URL}/suppliers/${id}`, { method: 'DELETE' });
            set((state) => ({
                suppliers: state.suppliers.filter((s) => s.id !== id)
            }));
        } catch (error) {
            console.error(error);
        }
    },
}));

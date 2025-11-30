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

    clearData: () => void;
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
        // Obtener userId del auth store (localStorage)
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        if (!userId) return;

        set({ loading: true });
        try {
            const headers = { 'x-user-id': userId };
            const [productsRes, salesRes, movementsRes, suppliersRes] = await Promise.all([
                fetch(`${API_URL}/products`, { headers }),
                fetch(`${API_URL}/sales`, { headers }),
                fetch(`${API_URL}/movements`, { headers }),
                fetch(`${API_URL}/suppliers`, { headers })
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
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        try {
            const res = await fetch(`${API_URL}/products`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-user-id': userId },
                body: JSON.stringify(product),
            });
            const newProduct = await res.json();
            set((state) => ({ products: [...state.products, newProduct] }));
        } catch (error) {
            console.error(error);
        }
    },

    updateProduct: async (id, updatedProduct) => {
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        try {
            const res = await fetch(`${API_URL}/products/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'x-user-id': userId },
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
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        try {
            await fetch(`${API_URL}/products/${id}`, {
                method: 'DELETE',
                headers: { 'x-user-id': userId }
            });
            set((state) => ({
                products: state.products.filter((p) => p.id !== id)
            }));
        } catch (error) {
            console.error(error);
        }
    },

    addSale: async (sale) => {
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        try {
            const res = await fetch(`${API_URL}/sales`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-user-id': userId },
                body: JSON.stringify(sale),
            });
            const newSale = await res.json();
            set((state) => ({ sales: [newSale, ...state.sales] }));
        } catch (error) {
            console.error(error);
        }
    },

    addMovement: async (movement) => {
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        try {
            const res = await fetch(`${API_URL}/movements`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-user-id': userId },
                body: JSON.stringify(movement),
            });
            const newMovement = await res.json();
            set((state) => ({ movements: [newMovement, ...state.movements] }));
        } catch (error) {
            console.error(error);
        }
    },

    addSupplier: async (supplier) => {
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        try {
            const res = await fetch(`${API_URL}/suppliers`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-user-id': userId },
                body: JSON.stringify(supplier),
            });
            const newSupplier = await res.json();
            set((state) => ({ suppliers: [...state.suppliers, newSupplier] }));
        } catch (error) {
            console.error(error);
        }
    },

    updateSupplier: async (id, updatedSupplier) => {
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        try {
            const res = await fetch(`${API_URL}/suppliers/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'x-user-id': userId },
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
        const authStorage = localStorage.getItem('spy-invent-auth');
        if (!authStorage) return;
        const { state } = JSON.parse(authStorage);
        const userId = state.user?.id;

        try {
            await fetch(`${API_URL}/suppliers/${id}`, {
                method: 'DELETE',
                headers: { 'x-user-id': userId }
            });
            set((state) => ({
                suppliers: state.suppliers.filter((s) => s.id !== id)
            }));
        } catch (error) {
            console.error(error);
        }
    },

    clearData: () => {
        set({
            products: [],
            sales: [],
            movements: [],
            suppliers: [],
            error: null,
        });
    },
}));

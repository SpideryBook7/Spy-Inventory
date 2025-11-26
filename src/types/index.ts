export interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    price: number;
    cost: number;
    stock: number;
    minStock: number;
    image?: string;
    createdAt: string;
    updatedAt: string;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface Sale {
    id: string;
    items: CartItem[];
    total: number;
    date: string;
    paymentMethod: 'cash' | 'card' | 'transfer';
}

export interface Movement {
    id: string;
    productId: string;
    type: 'in' | 'out' | 'adjustment';
    quantity: number;
    reason: string;
    date: string;
export interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    price: number;
    cost: number;
    stock: number;
    minStock: number;
    image?: string;
    createdAt: string;
    updatedAt: string;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface Sale {
    id: string;
    items: CartItem[];
    total: number;
    date: string;
    paymentMethod: 'cash' | 'card' | 'transfer';
}

export interface Movement {
    id: string;
    productId: string;
    type: 'in' | 'out' | 'adjustment';
    quantity: number;
    reason: string;
    date: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user';
}

export interface ChecklistItem {
    id: string;
    text: string;
    isChecked: boolean;
}

export interface Checklist {
    id: string;
    title: string;
    items: ChecklistItem[];
    type: 'opening' | 'closing' | 'cleaning' | 'safety';
}

export interface Inspection {
    id: string;
    checklistId: string;
    userId: string;
    date: string;
    items: ChecklistItem[];
    status: 'completed' | 'pending';
    notes?: string;
}

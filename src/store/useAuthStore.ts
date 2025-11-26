import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    updateUser: (data: Partial<User> & { password?: string; newPassword?: string }) => Promise<void>;
    error: string | null;
}

const API_URL = 'http://localhost:3001/api/auth';

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            error: null,

            login: async (email, password) => {
                try {
                    const res = await fetch(`${API_URL}/login`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email, password }),
                    });

                    if (!res.ok) {
                        const error = await res.json();
                        throw new Error(error.error || 'Error al iniciar sesión');
                    }

                    const user = await res.json();
                    set({ user, isAuthenticated: true, error: null });
                } catch (error: any) {
                    set({ error: error.message });
                    throw error;
                }
            },

            register: async (name, email, password) => {
                try {
                    const res = await fetch(`${API_URL}/register`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, email, password }),
                    });

                    if (!res.ok) {
                        const error = await res.json();
                        throw new Error(error.error || 'Error al registrarse');
                    }

                    const user = await res.json();
                    set({ user, isAuthenticated: true, error: null });
                } catch (error: any) {
                    set({ error: error.message });
                    throw error;
                }
            },

            logout: () => set({ user: null, isAuthenticated: false }),

            updateUser: async (data) => {
                const currentUser = get().user;
                if (!currentUser) return;

                try {
                    const res = await fetch(`${API_URL}/update`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ ...data, id: currentUser.id }),
                    });

                    if (!res.ok) {
                        const error = await res.json();
                        throw new Error(error.error || 'Error al actualizar perfil');
                    }

                    const updatedUser = await res.json();
                    set({ user: updatedUser, error: null });
                } catch (error: any) {
                    set({ error: error.message });
                    throw error;
                }
            },
        }),
        {
            name: 'spy-invent-auth',
        }
    )
);

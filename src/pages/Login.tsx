import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Lock, Mail } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';

export const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuthStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Simulación de login
        if (email && password.length >= 6) {
            login({
                id: '1',
                name: 'Usuario Demo',
                email: email,
                role: 'admin',
            });
            navigate('/');
        } else {
            setError('Credenciales inválidas. La contraseña debe tener al menos 6 caracteres.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
                <div className="text-center mb-8">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                        <LogIn size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Bienvenido de nuevo</h1>
                    <p className="text-gray-500 mt-2">Ingresa a tu cuenta para continuar</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Correo Electrónico"
                        type="email"
                        placeholder="tu@email.com"
                        icon={Mail}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        label="Contraseña"
                        type="password"
                        placeholder="••••••••"
                        icon={Lock}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full py-3">
                        Iniciar Sesión
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    ¿No tienes una cuenta?{' '}
                    <Link to="/register" className="text-blue-600 font-medium hover:underline">
                        Regístrate aquí
                    </Link>
                </div>
            </div>
        </div>
    );
};

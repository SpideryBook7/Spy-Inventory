import { useState } from 'react';
import { Search, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import type { CartItem } from '../types';

export const POS = () => {
    const { products, addSale, updateProduct } = useAppStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [cart, setCart] = useState<CartItem[]>([]);

    const filteredProducts = products.filter(p =>
        (p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.sku.toLowerCase().includes(searchTerm.toLowerCase())) &&
        p.stock > 0
    );

    const addToCart = (product: typeof products[0]) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                if (existing.quantity >= product.stock) return prev;
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId: string, delta: number) => {
        setCart(prev => {
            return prev.map(item => {
                if (item.id === productId) {
                    const newQuantity = item.quantity + delta;
                    if (newQuantity <= 0) return item;
                    if (newQuantity > item.stock) return item;
                    return { ...item, quantity: newQuantity };
                }
                return item;
            });
        });
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleCheckout = () => {
        if (cart.length === 0) return;

        const sale = {
            items: cart,
            total,
            date: new Date().toISOString(),
            paymentMethod: 'cash' as const,
        };

        addSale(sale);

        // Update stock
        cart.forEach(item => {
            updateProduct(item.id, { stock: item.stock - item.quantity });
        });

        setCart([]);
        alert('Venta realizada con éxito!');
    };

    return (
        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
            {/* Products Grid */}
            <div className="flex-1 flex flex-col gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <Input
                        placeholder="Buscar productos..."
                        icon={Search}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex-1 overflow-y-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredProducts.map(product => (
                            <button
                                key={product.id}
                                onClick={() => addToCart(product)}
                                className="flex flex-col items-start p-4 rounded-xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-left group"
                            >
                                <div className="w-full aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center text-gray-400 group-hover:text-blue-500">
                                    <ShoppingCart size={24} />
                                </div>
                                <h3 className="font-medium text-gray-900 line-clamp-2">{product.name}</h3>
                                <p className="text-sm text-gray-500 mb-2">{product.sku}</p>
                                <div className="mt-auto flex items-center justify-between w-full">
                                    <span className="font-bold text-blue-600">
                                        {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(product.price)}
                                    </span>
                                    <span className="text-xs text-gray-400">Stock: {product.stock}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cart */}
            <div className="w-full lg:w-96 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <ShoppingCart className="text-blue-600" />
                        Carrito de Venta
                    </h2>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-2">
                            <ShoppingCart size={48} className="opacity-20" />
                            <p>El carrito está vacío</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl">
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900 line-clamp-1">{item.name}</h4>
                                    <p className="text-blue-600 font-medium">
                                        {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(item.price * item.quantity)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 p-1">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="p-1 hover:bg-gray-100 rounded"
                                        aria-label="Disminuir cantidad"
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="p-1 hover:bg-gray-100 rounded"
                                        aria-label="Aumentar cantidad"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                    aria-label="Eliminar del carrito"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-100 rounded-b-2xl space-y-4">
                    <div className="flex items-center justify-between text-lg font-bold text-gray-900">
                        <span>Total</span>
                        <span>{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(total)}</span>
                    </div>
                    <Button
                        className="w-full py-3 text-lg"
                        onClick={handleCheckout}
                        disabled={cart.length === 0}
                    >
                        Completar Venta
                    </Button>
                </div>
            </div>
        </div>
    );
};

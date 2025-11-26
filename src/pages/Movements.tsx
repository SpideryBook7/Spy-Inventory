import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Search, Calendar } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Modal } from '../components/common/Modal';
import type { Movement } from '../types';

export const Movements = () => {
    const { products, movements, addMovement, updateProduct } = useAppStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState<{
        productId: string;
        type: 'in' | 'out' | 'adjustment';
        quantity: string;
        reason: string;
    }>({
        productId: '',
        type: 'in',
        quantity: '',
        reason: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const product = products.find(p => p.id === formData.productId);
        if (!product) return;

        const quantity = parseInt(formData.quantity);

        // Registrar movimiento
        addMovement({
            id: crypto.randomUUID(),
            productId: formData.productId,
            type: formData.type,
            quantity: quantity,
            reason: formData.reason,
            date: new Date().toISOString(),
        });

        // Actualizar stock
        let newStock = product.stock;
        if (formData.type === 'in') {
            newStock += quantity;
        } else {
            newStock -= quantity;
        }

        updateProduct(product.id, { stock: newStock });

        setIsModalOpen(false);
        setFormData({
            productId: '',
            type: 'in',
            quantity: '',
            reason: '',
        });
    };

    const filteredMovements = movements.filter(m => {
        const product = products.find(p => p.id === m.productId);
        return product?.name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Movimientos de Inventario</h1>
                    <p className="text-gray-500 mt-1">Registra entradas, salidas y ajustes de stock</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} icon={ArrowDownLeft}>
                    Nuevo Movimiento
                </Button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                    <div className="max-w-md">
                        <Input
                            placeholder="Buscar por producto..."
                            icon={Search}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">Fecha</th>
                                <th className="px-6 py-4">Producto</th>
                                <th className="px-6 py-4">Tipo</th>
                                <th className="px-6 py-4">Cantidad</th>
                                <th className="px-6 py-4">Motivo</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredMovements.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                                        No hay movimientos registrados
                                    </td>
                                </tr>
                            ) : (
                                filteredMovements.map((movement) => {
                                    const product = products.find(p => p.id === movement.productId);
                                    return (
                                        <tr key={movement.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 text-gray-500">
                                                {new Date(movement.date).toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 font-medium text-gray-900">
                                                {product?.name || 'Producto Eliminado'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${movement.type === 'in'
                                                        ? 'bg-green-100 text-green-700'
                                                        : movement.type === 'out'
                                                            ? 'bg-red-100 text-red-700'
                                                            : 'bg-orange-100 text-orange-700'
                                                    }`}>
                                                    {movement.type === 'in' ? <ArrowDownLeft size={12} /> : <ArrowUpRight size={12} />}
                                                    {movement.type === 'in' ? 'Entrada' : movement.type === 'out' ? 'Salida' : 'Ajuste'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 font-medium">
                                                {movement.quantity}
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">
                                                {movement.reason}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Registrar Movimiento"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Producto</label>
                        <select
                            className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:text-sm"
                            value={formData.productId}
                            onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                            required
                        >
                            <option value="">Seleccionar producto...</option>
                            {products.map(p => (
                                <option key={p.id} value={p.id}>{p.name} (Stock: {p.stock})</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Movimiento</label>
                        <select
                            className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:text-sm"
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                            required
                        >
                            <option value="in">Entrada (Compra)</option>
                            <option value="out">Salida (Venta/Uso)</option>
                            <option value="adjustment">Ajuste (Inventario)</option>
                        </select>
                    </div>

                    <Input
                        label="Cantidad"
                        type="number"
                        min="1"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        required
                    />

                    <Input
                        label="Motivo / Referencia"
                        placeholder="Ej: Compra Factura #123"
                        value={formData.reason}
                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                        required
                    />

                    <div className="flex justify-end gap-3 mt-6">
                        <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
                            Cancelar
                        </Button>
                        <Button type="submit">
                            Registrar Movimiento
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

import { useAppStore } from '../store/useAppStore';

export const SalesHistory = () => {
    const { sales } = useAppStore();

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Historial de Ventas</h1>
                <p className="text-gray-500 mt-1">Registro completo de transacciones</p>
            </header>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">ID Venta</th>
                                <th className="px-6 py-4">Fecha</th>
                                <th className="px-6 py-4">Productos</th>
                                <th className="px-6 py-4">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {sales.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                                        No hay historial disponible
                                    </td>
                                </tr>
                            ) : (
                                sales.map((sale) => (
                                    <tr key={sale.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-mono text-xs text-gray-500">
                                            {sale.id}
                                        </td>
                                        <td className="px-6 py-4 text-gray-900">
                                            {new Date(sale.date).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {sale.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                                        </td>
                                        <td className="px-6 py-4 font-bold text-green-600">
                                            ${sale.total.toFixed(2)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

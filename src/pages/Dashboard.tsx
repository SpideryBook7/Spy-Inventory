import { DollarSign, Package, ShoppingBag, TrendingUp } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

export const Dashboard = () => {
    const { products, sales } = useAppStore();

    const totalProducts = products.length;
    const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
    const inventoryValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
    const totalSales = sales.reduce((acc, s) => acc + s.total, 0);
    const todaySales = sales
        .filter(s => new Date(s.date).toDateString() === new Date().toDateString())
        .reduce((acc, s) => acc + s.total, 0);

    const stats = [
        {
            label: 'Ventas Totales',
            value: `$${totalSales.toFixed(2)}`,
            icon: DollarSign,
            color: 'bg-green-500',
            trend: '+12.5%',
        },
        {
            label: 'Ventas Hoy',
            value: `$${todaySales.toFixed(2)}`,
            icon: TrendingUp,
            color: 'bg-blue-500',
            trend: 'Hoy',
        },
        {
            label: 'Productos',
            value: totalProducts,
            icon: Package,
            color: 'bg-purple-500',
            trend: `${totalStock} en stock`,
        },
        {
            label: 'Valor Inventario',
            value: `$${inventoryValue.toFixed(2)}`,
            icon: ShoppingBag,
            color: 'bg-orange-500',
            trend: 'Estimado',
        },
    ];

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">Resumen general de tu negocio</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className={cn("p-3 rounded-xl text-white", stat.color)}>
                                <stat.icon size={24} />
                            </div>
                            <span className="text-xs font-medium px-2 py-1 bg-gray-50 text-gray-600 rounded-lg">
                                {stat.trend}
                            </span>
                        </div>
                        <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Ventas Recientes</h2>
                    <div className="space-y-4">
                        {sales.length === 0 ? (
                            <p className="text-gray-400 text-center py-8">No hay ventas registradas</p>
                        ) : (
                            sales.slice(0, 5).map(sale => (
                                <div key={sale.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                    <div>
                                        <p className="font-medium text-gray-900">Venta #{sale.id.slice(0, 8)}</p>
                                        <p className="text-sm text-gray-500">{new Date(sale.date).toLocaleDateString()}</p>
                                    </div>
                                    <span className="font-bold text-green-600">+${sale.total.toFixed(2)}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Productos con Stock Bajo</h2>
                    <div className="space-y-4">
                        {products.filter(p => p.stock <= p.minStock).length === 0 ? (
                            <p className="text-gray-400 text-center py-8">Todo en orden</p>
                        ) : (
                            products
                                .filter(p => p.stock <= p.minStock)
                                .slice(0, 5)
                                .map(product => (
                                    <div key={product.id} className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-100">
                                        <div>
                                            <p className="font-medium text-red-900">{product.name}</p>
                                            <p className="text-sm text-red-600">SKU: {product.sku}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-red-700">{product.stock} un.</p>
                                            <p className="text-xs text-red-500">Mín: {product.minStock}</p>
                                        </div>
                                    </div>
                                ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

import { useState } from 'react';
import { Users, Plus, Search, Edit, Trash2, Phone, Mail, MapPin } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Modal } from '../components/common/Modal';
import type { Supplier } from '../types';

export const Suppliers = () => {
    const { suppliers, addSupplier, updateSupplier, deleteSupplier } = useAppStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

    const [formData, setFormData] = useState<Partial<Supplier>>({
        name: '',
        contact: '',
        phone: '',
        email: '',
        address: '',
    });

    const filteredSuppliers = suppliers.filter((supplier) =>
        supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.contact.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const openModal = (supplier?: Supplier) => {
        if (supplier) {
            setEditingSupplier(supplier);
            setFormData(supplier);
        } else {
            setEditingSupplier(null);
            setFormData({
                name: '',
                contact: '',
                phone: '',
                email: '',
                address: '',
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingSupplier(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingSupplier) {
            updateSupplier(editingSupplier.id, formData);
        } else {
            addSupplier({
                name: formData.name!,
                contact: formData.contact!,
                phone: formData.phone!,
                email: formData.email!,
                address: formData.address,
            });
        }
        closeModal();
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Proveedores</h1>
                    <p className="text-gray-500 mt-1">Gestiona tu lista de proveedores y contactos</p>
                </div>
                <Button onClick={() => openModal()} icon={Plus}>
                    Nuevo Proveedor
                </Button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                    <div className="max-w-md">
                        <Input
                            placeholder="Buscar proveedor o contacto..."
                            icon={Search}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                    {filteredSuppliers.length === 0 ? (
                        <div className="col-span-full text-center py-12 text-gray-400">
                            No se encontraron proveedores
                        </div>
                    ) : (
                        filteredSuppliers.map((supplier) => (
                            <div key={supplier.id} className="bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                            <Users size={20} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{supplier.name}</h3>
                                            <p className="text-sm text-gray-500">{supplier.contact}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            aria-label={`Editar proveedor ${supplier.name}`}
                                            onClick={() => openModal(supplier)}
                                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            aria-label={`Eliminar proveedor ${supplier.name}`}
                                            onClick={() => deleteSupplier(supplier.id)}
                                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2 text-sm text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Phone size={14} className="text-gray-400" />
                                        {supplier.phone}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Mail size={14} className="text-gray-400" />
                                        {supplier.email}
                                    </div>
                                    {supplier.address && (
                                        <div className="flex items-center gap-2">
                                            <MapPin size={14} className="text-gray-400" />
                                            {supplier.address}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingSupplier ? 'Editar Proveedor' : 'Nuevo Proveedor'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Nombre de la Empresa"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <Input
                        label="Persona de Contacto"
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Teléfono"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                        />
                        <Input
                            label="Email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <Input
                        label="Dirección"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                    <div className="flex justify-end gap-3 mt-6">
                        <Button type="button" variant="ghost" onClick={closeModal}>
                            Cancelar
                        </Button>
                        <Button type="submit">
                            {editingSupplier ? 'Guardar Cambios' : 'Crear Proveedor'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

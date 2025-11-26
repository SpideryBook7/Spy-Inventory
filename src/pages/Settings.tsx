import React from 'react';
import { User, Bell, Shield, Moon } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';

export const Settings = () => {
    const { user, updateUser } = useAuthStore();
    const [name, setName] = React.useState(user?.name || '');

    const handleUpdateProfile = () => {
        updateUser({ name });
        alert('Perfil actualizado correctamente');
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Configuración</h1>
                <p className="text-gray-500 mt-1">Administra tu cuenta y preferencias</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    {/* Perfil */}
                    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <User className="text-blue-600" size={20} />
                            Información del Perfil
                        </h2>
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Nombre Completo"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                                <Input label="Correo Electrónico" defaultValue={user?.email} disabled />
                            </div>
                            <Button onClick={async () => {
                                try {
                                    await updateUser({ name });
                                    alert('Perfil actualizado correctamente');
                                } catch (e: any) {
                                    alert(e.message);
                                }
                            }}>Guardar Cambios</Button>
                        </div>
                    </section>

                    {/* Seguridad */}
                    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Shield className="text-blue-600" size={20} />
                            Seguridad
                        </h2>
                        <form onSubmit={async (e) => {
                            e.preventDefault();
                            const form = e.target as HTMLFormElement;
                            const currentPassword = (form.elements.namedItem('currentPassword') as HTMLInputElement).value;
                            const newPassword = (form.elements.namedItem('newPassword') as HTMLInputElement).value;

                            try {
                                await updateUser({ password: currentPassword, newPassword });
                                alert('Contraseña actualizada correctamente');
                                form.reset();
                            } catch (e: any) {
                                alert(e.message);
                            }
                        }} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input name="currentPassword" label="Contraseña Actual" type="password" required />
                                <Input name="newPassword" label="Nueva Contraseña" type="password" required />
                            </div>
                            <Button type="submit" variant="secondary">Actualizar Contraseña</Button>
                        </form>
                    </section>
                </div>

                <div className="space-y-6">
                    {/* Preferencias */}
                    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Preferencias</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <Bell size={18} className="text-gray-600" />
                                    </div>
                                    <span className="font-medium text-gray-700">Notificaciones</span>
                                </div>
                                <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                                    <input type="checkbox" name="toggle" id="toggle" aria-label="Activar notificaciones" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer" />
                                    <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <Moon size={18} className="text-gray-600" />
                                    </div>
                                    <span className="font-medium text-gray-700">Modo Oscuro</span>
                                </div>
                                <span className="text-xs text-gray-400">Próximamente</span>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

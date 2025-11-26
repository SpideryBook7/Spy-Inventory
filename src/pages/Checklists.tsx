import { useState } from 'react';
import { ClipboardCheck, CheckSquare, Plus, Calendar } from 'lucide-react';
import { useChecklistStore } from '../store/useChecklistStore';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../components/common/Button';
import { cn } from '../utils/cn';
import type { Checklist, ChecklistItem } from '../types';

export const Checklists = () => {
    const { checklists, inspections, addInspection } = useChecklistStore();
    const { user } = useAuthStore();
    const [selectedChecklist, setSelectedChecklist] = useState<Checklist | null>(null);
    const [currentItems, setCurrentItems] = useState<ChecklistItem[]>([]);

    const handleStartInspection = (checklist: Checklist) => {
        setSelectedChecklist(checklist);
        setCurrentItems(checklist.items.map(item => ({ ...item, isChecked: false })));
    };

    const toggleItem = (itemId: string) => {
        setCurrentItems(prev => prev.map(item =>
            item.id === itemId ? { ...item, isChecked: !item.isChecked } : item
        ));
    };

    const handleComplete = () => {
        if (!selectedChecklist || !user) return;

        addInspection({
            id: crypto.randomUUID(),
            checklistId: selectedChecklist.id,
            userId: user.id,
            date: new Date().toISOString(),
            items: currentItems,
            status: 'completed',
        });

        setSelectedChecklist(null);
        setCurrentItems([]);
    };

    const progress = currentItems.length > 0
        ? Math.round((currentItems.filter(i => i.isChecked).length / currentItems.length) * 100)
        : 0;

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Inspecciones y Checklists</h1>
                <p className="text-gray-500 mt-1">Gestiona las tareas operativas diarias</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Lista de Checklists Disponibles */}
                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <ClipboardCheck className="text-blue-600" />
                        Disponibles
                    </h2>
                    {checklists.map(checklist => (
                        <div
                            key={checklist.id}
                            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-500 transition-colors cursor-pointer"
                            onClick={() => handleStartInspection(checklist)}
                        >
                            <h3 className="font-bold text-gray-900">{checklist.title}</h3>
                            <p className="text-sm text-gray-500 mt-1">{checklist.items.length} tareas</p>
                            <div className="mt-3 flex items-center justify-between">
                                <span className={cn(
                                    "text-xs px-2 py-1 rounded-full font-medium",
                                    checklist.type === 'opening' ? "bg-green-100 text-green-700" :
                                        checklist.type === 'closing' ? "bg-orange-100 text-orange-700" :
                                            "bg-gray-100 text-gray-700"
                                )}>
                                    {checklist.type === 'opening' ? 'Apertura' :
                                        checklist.type === 'closing' ? 'Cierre' : 'General'}
                                </span>
                                <Button size="sm" variant="ghost" icon={Plus}>Iniciar</Button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Área de Inspección Activa */}
                <div className="lg:col-span-2">
                    {selectedChecklist ? (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">{selectedChecklist.title}</h2>
                                    <p className="text-gray-500 text-sm">Inspección en curso</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-2xl font-bold text-blue-600">{progress}%</span>
                                    <p className="text-xs text-gray-400">Completado</p>
                                </div>
                            </div>

                            <div className="space-y-3 mb-8">
                                {currentItems.map(item => (
                                    <div
                                        key={item.id}
                                        onClick={() => toggleItem(item.id)}
                                        className={cn(
                                            "flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all",
                                            item.isChecked
                                                ? "bg-blue-50 border-blue-200"
                                                : "bg-white border-gray-100 hover:bg-gray-50"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                            item.isChecked
                                                ? "bg-blue-600 border-blue-600 text-white"
                                                : "border-gray-300"
                                        )}>
                                            {item.isChecked && <CheckSquare size={14} />}
                                        </div>
                                        <span className={cn(
                                            "font-medium",
                                            item.isChecked ? "text-blue-900" : "text-gray-700"
                                        )}>
                                            {item.text}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                                <Button variant="ghost" onClick={() => setSelectedChecklist(null)}>Cancelar</Button>
                                <Button onClick={handleComplete} disabled={progress < 100}>
                                    Completar Inspección
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Calendar className="text-blue-600" />
                                Inspecciones Recientes
                            </h2>
                            <div className="space-y-4">
                                {inspections.length === 0 ? (
                                    <p className="text-center text-gray-400 py-8">No hay inspecciones registradas</p>
                                ) : (
                                    inspections.map(inspection => (
                                        <div key={inspection.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                            <div>
                                                <p className="font-medium text-gray-900">
                                                    {checklists.find(c => c.id === inspection.checklistId)?.title || 'Checklist Eliminado'}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {new Date(inspection.date).toLocaleString()}
                                                </p>
                                            </div>
                                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                                Completado
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

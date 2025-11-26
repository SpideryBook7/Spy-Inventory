import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Checklist, Inspection } from '../types';

interface ChecklistState {
    checklists: Checklist[];
    inspections: Inspection[];

    addChecklist: (checklist: Checklist) => void;
    deleteChecklist: (id: string) => void;

    addInspection: (inspection: Inspection) => void;
}

export const useChecklistStore = create<ChecklistState>()(
    persist(
        (set) => ({
            checklists: [
                {
                    id: '1',
                    title: 'Apertura de Tienda',
                    type: 'opening',
                    items: [
                        { id: '1', text: 'Desactivar alarma', isChecked: false },
                        { id: '2', text: 'Encender luces', isChecked: false },
                        { id: '3', text: 'Verificar fondo de caja', isChecked: false },
                        { id: '4', text: 'Encender equipos', isChecked: false },
                    ]
                },
                {
                    id: '2',
                    title: 'Cierre de Tienda',
                    type: 'closing',
                    items: [
                        { id: '1', text: 'Arqueo de caja', isChecked: false },
                        { id: '2', text: 'Apagar equipos', isChecked: false },
                        { id: '3', text: 'Apagar luces', isChecked: false },
                        { id: '4', text: 'Activar alarma', isChecked: false },
                    ]
                }
            ],
            inspections: [],

            addChecklist: (checklist) => set((state) => ({
                checklists: [...state.checklists, checklist]
            })),

            deleteChecklist: (id) => set((state) => ({
                checklists: state.checklists.filter((c) => c.id !== id)
            })),

            addInspection: (inspection) => set((state) => ({
                inspections: [inspection, ...state.inspections]
            })),
        }),
        {
            name: 'spy-invent-checklists',
        }
    )
);

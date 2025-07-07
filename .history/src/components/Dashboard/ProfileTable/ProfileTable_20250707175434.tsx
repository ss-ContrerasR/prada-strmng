'use client';

import { useEffect, useState, useMemo } from "react";
import {
  Card, CardHeader, CardTitle, CardContent
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  UserIcon, AlertTriangle, Search, Edit, ChevronLeft, ChevronRight
} from "lucide-react";
import { Dialog } from '@headlessui/react';
import { toast } from "sonner";

interface Cuenta {
  id: number;
  correo: string;
  usuarios: string;
}

interface PerfilItem {
  id: number;
  email: string;
  perfiles: string[];
}

export const ProfileTable = () => {
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<PerfilItem | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(0); // <== CAMBIO: 0-indexed
  const itemsPerPage = 5;

  const userId = typeof window !== 'undefined' ? localStorage.getItem('userId') : null;

  const fetchCuentas = async () => {
    if (!userId) return;
    setIsLoading(true);
    try {
      const res = await fetch(`http://3.135.185.205:8000/menu/${userId}`);
      if (!res.ok) throw new Error("Error al obtener cuentas");
      const data = await res.json();
      setCuentas(data.cuentas || []);
    } catch (e) {
      toast.error("Error cargando cuentas: " + (e as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCuentas();
  }, []);

  const perfilItems = useMemo<PerfilItem[]>(() =>
    cuentas.map(c => ({
      id: c.id,
      email: c.correo,
      perfiles: c.usuarios ? c.usuarios.split(',').map(s => s.trim()).filter(Boolean) : []
    }))
    , [cuentas]);

  const filtered = perfilItems.filter(item =>
    item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedItems = filtered.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  const openEdit = (item: PerfilItem) => {
    setSelectedItem(item);
    setEditModalOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedItem) return;
    try {
      const res = await fetch(`http://3.135.185.205:8000/cuentas/cuentas/${selectedItem.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuarios: selectedItem.perfiles.join(', ') }),
      });
      if (!res.ok) throw new Error("Error actualizando perfiles");
      toast.success("Perfiles actualizados");
      setEditModalOpen(false);
      fetchCuentas();
    } catch (e) {
      toast.error("Error: " + (e as Error).message);
    }
  };

  const handleDelete = (item: PerfilItem) => {
    setSelectedItem(item);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedItem) return;
    setCuentas(prev => prev.filter(c => c.id !== selectedItem.id));
    setDeleteConfirmOpen(false);
    toast.success("Cuenta eliminada (solo localmente)");
  };

  return (
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/40 dark:border-slate-700 shadow-xl transition-shadow">
      <CardHeader className="flex justify-between items-center pb-4">
        <CardTitle className="text-2xl flex items-center gap-2 text-slate-800 dark:text-white">
          <UserIcon className="h-7 w-7 text-purple-600" />
          Perfiles Asociados
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-2.5 text-slate-400 dark:text-slate-500" />
          <Input
            placeholder="Buscar correo..."
            className="pl-10 text-base dark:bg-slate-800 dark:text-white"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(0); // <== reset pagination
            }}
          />
        </div>

        {isLoading ? (
          <p className="text-slate-600 dark:text-slate-300">Cargando...</p>
        ) : (
          <>
            <div className="overflow-auto rounded-lg border border-slate-200 dark:border-slate-700">
              <table className="w-full text-sm text-left text-slate-700 dark:text-slate-300">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  <tr>
                    <th className="px-6 py-4">Correo</th>
                    <th className="px-6 py-4">Perfiles</th>
                    <th className="px-6 py-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedItems.map(item => (
                    <motion.tr
                      key={item.id}
                      whileHover={{ backgroundColor: 'rgba(148,163,184,0.1)' }}
                      className="border-t dark:border-slate-700"
                    >
                      <td className="px-6 py-4">{item.email}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {item.perfiles.map((p, i) => (
                            <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-xs">
                              {p}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Button
                          variant="ghost" size="sm"
                          onClick={() => openEdit(item)}
                          className="text-blue-600 dark:text-blue-400"
                        >
                          <Edit className="h-4 w-4 mr-1" /> Editar
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginación actualizada */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-6">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(p => Math.max(p - 1, 0))}
                  disabled={currentPage === 0}
                >
                  Anterior
                </Button>
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  Página {currentPage + 1} de {totalPages}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages - 1))}
                  disabled={currentPage >= totalPages - 1}
                >
                  Siguiente
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>

      {/* Edit Modal */}
      <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-lg p-6 max-w-md w-full border border-slate-300 dark:border-slate-700">
            <Dialog.Title className="text-lg font-semibold text-slate-800 dark:text-white">
              Editar Perfiles
            </Dialog.Title>

            <div className="mt-4 space-y-3 max-h-[50vh] overflow-y-auto pr-1">
              {selectedItem?.perfiles.map((perfil, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <Input
                    className="flex-1 dark:bg-slate-800 dark:text-white"
                    value={perfil}
                    onChange={(e) => {
                      const newPerfiles = [...(selectedItem?.perfiles || [])];
                      newPerfiles[index] = e.target.value;
                      setSelectedItem(prev =>
                        prev ? { ...prev, perfiles: newPerfiles } : null
                      );
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      const newPerfiles = selectedItem?.perfiles.filter((_, i) => i !== index) || [];
                      setSelectedItem(prev =>
                        prev ? { ...prev, perfiles: newPerfiles } : null
                      );
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    ✕
                  </Button>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Button
                variant="outline"
                onClick={() =>
                  setSelectedItem(prev =>
                    prev ? { ...prev, perfiles: [...prev.perfiles, ''] } : null
                  )
                }
              >
                + Agregar perfil
              </Button>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEditModalOpen(false)}>Cancelar</Button>
              <Button onClick={handleSaveEdit}>Guardar</Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>


      {/* Delete Modal */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/40" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-lg p-6 max-w-sm w-full border border-slate-300 dark:border-slate-700">
            <Dialog.Title className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertTriangle className="h-5 w-5" />
              Confirmar Eliminación
            </Dialog.Title>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              ¿Quieres eliminar la cuenta <strong>{selectedItem?.email}</strong>?
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setDeleteConfirmOpen(false)}>Cancelar</Button>
              <Button className="bg-red-600 text-white hover:bg-red-700" onClick={confirmDelete}>Eliminar</Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Card>
  );
};

'use client';

import { useEffect, useState, useMemo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon, TrashIcon, EditIcon } from "@/components/icons";
import { motion } from "framer-motion";
import { UserIcon, AlertTriangle, Search } from "lucide-react";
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

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const userId = typeof window !== "undefined" ? localStorage.getItem('userId') : null;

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
  const currentItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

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
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border shadow-xl">
      <CardHeader className="flex justify-between items-center pb-4">
        <CardTitle className="text-2xl flex items-center gap-2">
          <UserIcon className="h-7 w-7 text-purple-600" />
          Perfiles Asociados
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Search input */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Buscar correo..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {isLoading ? (
          <p>Cargando...</p>
        ) : (
          <>
            {/* Table (desktop) */}
            <div className="overflow-auto rounded-lg border hidden md:block">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left">Correo</th>
                    <th className="px-6 py-4">Perfiles</th>
                    <th className="px-6 py-4">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.map(item => (
                    <motion.tr key={item.id} whileHover={{ backgroundColor: 'rgba(241,245,249,0.5)' }}>
                      <td className="px-6 py-4">{item.email}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {item.perfiles.map((p, i) => (
                            <span key={i} className="px-3 py-1 bg-purple-100 rounded-full text-sm">
                              {p}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => openEdit(item)} className="text-blue-600">
                          <EditIcon className="w-4 h-4 mr-1" /> Editar
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Responsive cards (mobile) */}
            <div className="md:hidden space-y-4">
              {currentItems.map(item => (
                <Card key={item.id} className="p-4 border bg-white dark:bg-slate-900">
                  <div className="mb-2">
                    <strong>Correo:</strong> {item.email}
                  </div>
                  <div className="mb-2">
                    <strong>Perfiles:</strong>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {item.perfiles.map((perfil, i) => (
                        <span key={i} className="px-3 py-1 bg-purple-100 rounded-full text-sm">
                          {perfil}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => openEdit(item)} className="text-blue-600 mt-2">
                    <EditIcon className="w-4 h-4 mr-1" /> Editar
                  </Button>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Anterior
                </Button>
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  Página {currentPage} de {totalPages}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Siguiente
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>

      {/* Modal edición */}
      <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-lg p-6 max-w-md w-full">
            <Dialog.Title className="text-lg font-bold">Editar perfiles</Dialog.Title>
            <Input
              placeholder="pepe, Juan, Sergio"
              value={selectedItem?.perfiles.join(', ') || ''}
              onChange={(e) =>
                setSelectedItem(prev =>
                  prev ? { ...prev, perfiles: e.target.value.split(',').map(s => s.trim()) } : null
                )
              }
              className="mt-4"
            />
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEditModalOpen(false)}>Cancelar</Button>
              <Button onClick={handleSaveEdit}>Guardar</Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>

      {/* Modal eliminar */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/40" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-lg p-6 max-w-sm w-full">
            <Dialog.Title className="flex items-center gap-2">
              <AlertTriangle className="text-red-500" /> Confirmar Eliminación
            </Dialog.Title>
            <p className="mt-2">¿Quieres eliminar la cuenta <strong>{selectedItem?.email}</strong>?</p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setDeleteConfirmOpen(false)}>Cancelar</Button>
              <Button className="bg-red-600 text-white" onClick={confirmDelete}>Eliminar</Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Card>
  );
};

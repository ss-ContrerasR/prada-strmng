'use client';

import { useEffect, useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SearchIcon, TrashIcon, EditIcon } from '@/components/icons';
import { motion } from 'framer-motion';
import { UserIcon, AlertTriangle } from 'lucide-react';
import { Dialog } from '@headlessui/react';

interface Usuario {
  id: number;
  usuario: string;
}

interface Cuenta {
  id: number;
  correo: string;
  usuarios: string; // "1,2,3"
}

interface ApiResponse {
  usuarios: Usuario[];
  cuentas: Cuenta[];
}

interface PerfilItem {
  email: string;
  perfiles: string[];
}

export const ProfileTable = () => {
  const [data, setData] = useState<PerfilItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<PerfilItem | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const stored = localStorage.getItem('userData');
        if (!stored) return;

        const { id } = JSON.parse(stored);
        const res = await fetch(`http://3.135.185.205:8000/menu/${id}`);
        if (!res.ok) throw new Error('Error al obtener datos');

        const response: ApiResponse = await res.json();

        const mapped: PerfilItem[] = response.cuentas.map((cuenta) => {
          const perfilIds = cuenta.usuarios
            .split(',')
            .map((idStr) => parseInt(idStr.trim(), 10))
            .filter((id) => !isNaN(id));

          const perfiles = perfilIds
            .map((pid) => {
              const perfil = response.usuarios.find((u) => u.id === pid);
              return perfil?.usuario || null;
            })
            .filter((nombre): nombre is string => nombre !== null);

          return {
            email: cuenta.correo,
            perfiles
          };
        });

        setData(mapped);
      } catch (error) {
        console.error('Error al cargar perfiles:', error);
      }
    };

    fetchData();
  }, []);

  const filteredData = data.filter((item) =>
    item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const handleDelete = (item: PerfilItem) => {
    setSelectedItem(item);
    setDeleteConfirmOpen(true);
  };

  const handleEdit = (item: PerfilItem) => {
    setSelectedItem(item);
    setEditModalOpen(true);
  };

  return (
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/40 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <CardTitle className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <UserIcon className="h-7 w-7 text-purple-600" />
            Perfiles Asociados
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="relative group max-w-md">
          <SearchIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 dark:text-slate-300 group-focus-within:text-purple-500" />
          <Input
            placeholder="Buscar perfiles..."
            className="pl-10 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm h-11 text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Tabla para pantallas grandes */}
        <div className="rounded-lg border border-slate-200/40 dark:border-slate-700 overflow-hidden hidden md:block">
          <table className="w-full">
            <thead className="bg-slate-50/80 dark:bg-slate-800">
              <tr>
                <th className="px-6 py-4 text-left text-slate-600 dark:text-slate-300 font-semibold">Correo Electrónico</th>
                <th className="px-6 py-4 text-left text-slate-600 dark:text-slate-300 font-semibold">Perfiles Asociados</th>
                <th className="px-6 py-4 text-left text-slate-600 dark:text-slate-300 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item, index) => (
                <motion.tr
                  key={index}
                  whileHover={{ backgroundColor: 'rgba(241,245,249,0.5)' }}
                  className="border-t border-slate-100/60 dark:border-slate-700/60"
                >
                  <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-100">{item.email}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {item.perfiles.map((perfil, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-purple-100/80 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm"
                        >
                          {perfil}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 flex-wrap">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        onClick={() => handleEdit(item)}
                      >
                        <EditIcon className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                        onClick={() => handleDelete(item)}
                      >
                        <TrashIcon className="h-4 w-4 mr-1" />
                        Eliminar
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Vista responsive para móviles */}
        <div className="md:hidden space-y-4">
          {currentItems.map((item, index) => (
            <Card key={index} className="p-4 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
              <div className="text-sm text-slate-600 dark:text-slate-300">
                <strong className="block text-slate-800 dark:text-white">Correo:</strong>
                {item.email}
              </div>
              <div className="mt-2">
                <strong className="block text-slate-800 dark:text-white">Perfiles:</strong>
                <div className="flex flex-wrap gap-2 mt-1">
                  {item.perfiles.map((perfil, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-purple-100/80 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm"
                    >
                      {perfil}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                  onClick={() => handleEdit(item)}
                >
                  <EditIcon className="h-4 w-4 mr-1" />
                  Editar
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                  onClick={() => handleDelete(item)}
                >
                  <TrashIcon className="h-4 w-4 mr-1" />
                  Eliminar
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Paginación */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 pt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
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
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Siguiente
            </Button>
          </div>
        )}

        {/* Modal de eliminación */}
        <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 max-w-sm w-full border border-slate-200 dark:border-slate-700">
              <Dialog.Title className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
                <AlertTriangle className="text-red-500" />
                Confirmar Eliminación
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-slate-600 dark:text-slate-300">
                ¿Estás seguro de que deseas eliminar el perfil <strong>{selectedItem?.email}</strong>?
              </Dialog.Description>
              <div className="mt-6 flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setDeleteConfirmOpen(false)}>Cancelar</Button>
                <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => setDeleteConfirmOpen(false)}>
                  Eliminar
                </Button>
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>

        {/* Modal de edición */}
        <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 max-w-sm w-full border border-slate-200 dark:border-slate-700">
              <Dialog.Title className="text-lg font-semibold text-slate-900 dark:text-white">
                Editar Perfil
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-slate-600 dark:text-slate-300">
                Aquí puedes editar los datos del perfil: <strong>{selectedItem?.email}</strong>
              </Dialog.Description>
              <div className="mt-6 flex justify-end">
                <Button onClick={() => setEditModalOpen(false)}>Cerrar</Button>
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>
      </CardContent>
    </Card>
  );
};

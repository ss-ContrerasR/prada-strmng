'use client';

import { useEffect, useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog } from '@headlessui/react';
import { motion } from 'framer-motion';
import { UserIcon, EditIcon, TrashIcon, SearchIcon } from '@/components/icons';
import { AlertTriangle } from 'lucide-react';

type PerfilItem = {
  email: string;
  perfiles: string[];
};

type ApiResponse = {
  cuentas: {
    id: number;
    correo: string;
    usuarios: string;
  }[];
  usuarios: {
    id: number;
    usuario: string;
  }[];
};

export const ProfileTable = () => {
  const [data, setData] = useState<PerfilItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<PerfilItem | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Obtener datos desde API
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
          // IDs separados por coma: "1,2,3"
          const perfilIds = cuenta.usuarios
            .split(',')
            .map((idStr) => parseInt(idStr.trim(), 10))
            .filter((id) => !isNaN(id));

          const perfiles = perfilIds
            .map((pid) => {
              const perfil = response.usuarios.find((u) => u.id === pid);
              return perfil?.usuario || null;
            })
            .filter((nombre): nombre is string => nombre !== null); // solo strings válidos

          return {
            email: cuenta.correo,
            perfiles,
          };
        });

        setData(mapped);
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchData();
  }, []);


  // Filtro y paginación
  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage]);

  const handleDelete = (item: PerfilItem) => {
    setSelectedItem(item);
    setShowDeleteModal(true);
  };

  const handleEdit = (item: PerfilItem) => {
    setSelectedItem(item);
    setShowEditModal(true);
  };

  return (
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/40 dark:border-slate-700 shadow-lg">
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
          <SearchIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 dark:text-slate-300" />
          <Input
            placeholder="Buscar perfiles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-11 text-base bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700"
          />
        </div>

        {/* Tabla para escritorio */}
        <div className="hidden md:block rounded-lg border border-slate-200/40 dark:border-slate-700 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50/80 dark:bg-slate-800">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-slate-600 dark:text-slate-300">Correo</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-600 dark:text-slate-300">Perfiles</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-600 dark:text-slate-300">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item, idx) => (
                <motion.tr
                  key={idx}
                  whileHover={{ backgroundColor: 'rgba(243,244,246,0.4)' }}
                  className="border-t border-slate-100 dark:border-slate-700"
                >
                  <td className="px-6 py-4 text-slate-800 dark:text-white">{item.email}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {item.perfiles.map((perfil, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-sm bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-full"
                        >
                          {perfil}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 space-x-2">
                    <Button size="sm" variant="ghost" onClick={() => handleEdit(item)} className="text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20">
                      <EditIcon className="w-4 h-4 mr-1" />
                      Editar
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(item)} className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20">
                      <TrashIcon className="w-4 h-4 mr-1" />
                      Eliminar
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Responsive: tarjetas para móvil */}
        <div className="md:hidden space-y-4">
          {paginatedData.map((item, idx) => (
            <div key={idx} className="border rounded-lg p-4 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
              <div className="text-sm text-slate-700 dark:text-slate-200">
                <strong className="block">Correo:</strong>
                {item.email}
              </div>
              <div className="mt-2">
                <strong className="block">Perfiles:</strong>
                <div className="flex flex-wrap gap-2 mt-1">
                  {item.perfiles.map((perfil, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-full"
                    >
                      {perfil}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="ghost" onClick={() => handleEdit(item)} className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/20">
                  <EditIcon className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button size="sm" variant="ghost" onClick={() => handleDelete(item)} className="text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/20">
                  <TrashIcon className="w-4 h-4 mr-1" />
                  Eliminar
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Paginación */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
          <Button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white"
          >
            Anterior
          </Button>
          <span className="text-sm text-slate-600 dark:text-slate-300">
            Página {currentPage} de {totalPages}
          </span>
          <Button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white"
          >
            Siguiente
          </Button>
        </div>

        {/* Modal eliminar */}
        <Dialog open={showDeleteModal} onClose={() => setShowDeleteModal(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-lg p-6 max-w-sm w-full shadow-lg border border-slate-200 dark:border-slate-700">
              <Dialog.Title className="flex items-center gap-2 text-lg font-semibold text-slate-800 dark:text-white">
                <AlertTriangle className="text-red-500" />
                Confirmar eliminación
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-slate-600 dark:text-slate-300">
                ¿Seguro que deseas eliminar el perfil <strong>{selectedItem?.email}</strong>?
              </Dialog.Description>
              <div className="mt-6 flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>Cancelar</Button>
                <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => setShowDeleteModal(false)}>
                  Eliminar
                </Button>
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>

        {/* Modal editar */}
        <Dialog open={showEditModal} onClose={() => setShowEditModal(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-lg p-6 max-w-sm w-full shadow-lg border border-slate-200 dark:border-slate-700">
              <Dialog.Title className="text-lg font-semibold text-slate-800 dark:text-white">Editar perfil</Dialog.Title>
              <Dialog.Description className="mt-2 text-slate-600 dark:text-slate-300">
                Aquí puedes editar el perfil <strong>{selectedItem?.email}</strong>
              </Dialog.Description>
              <div className="mt-6 flex justify-end">
                <Button onClick={() => setShowEditModal(false)}>Cerrar</Button>
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>
      </CardContent>
    </Card>
  );
};

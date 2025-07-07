'use client';

import { useEffect, useMemo, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon, TrashIcon, EditIcon } from "@/components/icons";
import { motion } from "framer-motion";
import { UserIcon, AlertTriangle } from "lucide-react";
import { Dialog } from "@headlessui/react";
import axios from "axios";

interface PerfilItem {
  email: string;
  perfiles: string[];
}

interface ApiResponse {
  cuentas: {
    id: number;
    correo: string;
    usuarios: string;
  }[];
  usuarios: {
    id: number;
    usuario: string;
  }[];
}

export const ProfileTable = () => {
  const [data, setData] = useState<PerfilItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<PerfilItem | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const userData = localStorage.getItem("userData");
    if (!userData) return;

    const { id } = JSON.parse(userData);

    axios.get<ApiResponse>(`http://3.135.185.205:8000/menu/${id}`)
      .then((response) => {
        const { cuentas, usuarios } = response.data;

        const mappedData: PerfilItem[] = cuentas.map(cuenta => {
          const userIds = cuenta.usuarios
            .split(',')
            .map(id => parseInt(id.trim()))
            .filter(id => !isNaN(id));

          const perfiles = usuarios
            .filter(user => userIds.includes(user.id))
            .map(user => user.usuario);

          return {
            email: cuenta.correo,
            perfiles,
          };
        });

        setData(mappedData);
      })
      .catch((error) => {
        console.error("Error al cargar datos:", error);
      });
  }, []);

  const filtered = useMemo(() => {
    return data.filter(item =>
      item.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, data]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage]);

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

        {/* Tabla para pantallas md+ */}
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
              {paginatedItems.map((item, index) => (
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

        {/* Tabla responsive para pantallas pequeñas */}
        <div className="md:hidden space-y-4">
          {paginatedItems.map((item, index) => (
            <Card
              key={index}
              className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4"
            >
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
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-6">
          <Button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            Anterior
          </Button>
          <span className="text-sm text-slate-700 dark:text-slate-300">
            Página {currentPage} de {totalPages}
          </span>
          <Button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            Siguiente
          </Button>
        </div>

        {/* Modal de confirmación para eliminar */}
        <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)} className="relative z-50">
          <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" />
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
          <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 max-w-sm w-full border border-slate-200 dark:border-slate-700">
              <Dialog.Title className="text-lg font-semibold text-slate-900 dark:text-white">Editar Perfil</Dialog.Title>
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

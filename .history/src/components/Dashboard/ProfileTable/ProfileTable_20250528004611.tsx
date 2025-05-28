import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon, TrashIcon, EditIcon } from "@/components/icons";
import { motion } from "framer-motion";
import { UserIcon, ClipboardList, X, CheckCircle, AlertTriangle } from "lucide-react";
import { Dialog } from '@headlessui/react';

export const ProfileTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const sampleData = [
    { email: 'admin@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'ventas@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'soporte@disney.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'marketing@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'dev@disney.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
  ];

  const filteredData = sampleData.filter(item =>
    item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const handleDelete = (item: any) => {
    setSelectedItem(item);
    setDeleteConfirmOpen(true);
  };

  const handleEdit = (item: any) => {
    setSelectedItem(item);
    setEditModalOpen(true);
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <UserIcon className="h-7 w-7 text-purple-600" />
            Perfiles Asociados
          </CardTitle>
          <Button onClick={() => setIsModalOpen(true)} className="w-full md:w-auto bg-purple-600 hover:bg-purple-700">
            <ClipboardList className="mr-2 h-4 w-4" />
            Mostrar Todo
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="relative group w-full">
          <SearchIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-purple-500" />
          <Input
            placeholder="Buscar perfiles..."
            className="pl-10 border-slate-300 bg-white shadow-sm h-11 text-base w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200/40">
          <table className="w-full min-w-[600px]">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="px-6 py-4 text-left text-slate-600 font-semibold">Correo Electrónico</th>
                <th className="px-6 py-4 text-left text-slate-600 font-semibold">Perfiles Asociados</th>
                <th className="px-6 py-4 text-left text-slate-600 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item, index) => (
                <motion.tr
                  key={index}
                  whileHover={{ backgroundColor: '#f8fafc' }}
                  className="border-t border-slate-100/60"
                >
                  <td className="px-6 py-4 font-medium text-slate-700">{item.email}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {item.perfiles.map((perfil, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-purple-100/80 text-purple-700 rounded-full text-sm"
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
                        className="text-blue-600 hover:bg-blue-50"
                        onClick={() => handleEdit(item)}
                      >
                        <EditIcon className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:bg-red-50"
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

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <span className="text-slate-600">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredData.length)} de {filteredData.length}
          </span>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Anterior
            </Button>
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              disabled={indexOfLastItem >= filteredData.length}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Siguiente
            </Button>
          </div>
        </div>
      </CardContent>

      {/* Modal Mostrar Todo */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl p-6 overflow-x-auto">
            <div className="flex justify-between items-center mb-6 flex-col sm:flex-row gap-4 sm:gap-0">
              <Dialog.Title className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <ClipboardList className="h-6 w-6 text-purple-600" />
                Todos los Perfiles
              </Dialog.Title>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full"
              >
                <X className="h-6 w-6 text-slate-500" />
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full min-w-[600px]">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">Correo</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">Perfiles</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sampleData.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-slate-800">{item.email}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {item.perfiles.map((perfil, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-purple-100/80 text-purple-700 rounded-full text-sm"
                            >
                              {perfil}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 flex-wrap">
                          <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
                            <EditIcon className="h-4 w-4 mr-1" />
                            Editar
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50">
                            <TrashIcon className="h-4 w-4 mr-1" />
                            Eliminar
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>

      {/* Modal Confirmación Eliminar */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-xl p-6">
            <div className="flex flex-col items-center text-center">
              <AlertTriangle className="h-12 w-12 text-red-500 mb-4" />
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                ¿Eliminar registro?
              </h3>
              <p className="text-slate-500 mb-6">
                Estás por eliminar el perfil asociado a:<br />
                <span className="font-medium">{selectedItem?.email}</span>
              </p>
              <div className="flex gap-3 flex-col sm:flex-row w-full sm:w-auto">
                <Button
                  variant="destructive"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    // Lógica para eliminar
                    setDeleteConfirmOpen(false);
                  }}
                >
                  Confirmar Eliminar
                </Button>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => setDeleteConfirmOpen(false)}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>

      {/* Modal Editar */}
      <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-xl bg-white rounded-xl p-6 overflow-x-auto">
            <div className="flex justify-between items-center mb-6 flex-col sm:flex-row gap-4 sm:gap-0">
              <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <EditIcon className="h-6 w-6 text-blue-500" />
                Editar Perfiles
              </h3>
              <button onClick={() => setEditModalOpen(false)}>
                <X className="h-6 w-6 text-slate-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Correo Electrónico
                </label>
                <Input
                  value={selectedItem?.email || ''}
                  className="w-full"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Perfiles Asociados
                </label>
                <div className="flex flex-wrap gap-2">
                  {selectedItem?.perfiles?.map((perfil: string, i: number) => (
                    <div key={i} className="flex items-center gap-1 bg-purple-100 px-3 py-1 rounded-full">
                      <span className="text-purple-700 text-sm">{perfil}</span>
                      <button className="text-purple-400 hover:text-purple-600">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6 flex-col sm:flex-row">
                <Button variant="outline" onClick={() => setEditModalOpen(false)} className="w-full sm:w-auto">
                  Cancelar
                </Button>
                <Button className="w-full sm:w-auto">
                  Guardar Cambios
                </Button>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Card>
  );
};

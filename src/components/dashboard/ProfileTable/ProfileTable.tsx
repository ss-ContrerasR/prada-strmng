import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon, TrashIcon, EditIcon } from "@/components/icons";
import { motion } from "framer-motion";
import { UserIcon, ClipboardList, X, AlertTriangle } from "lucide-react";
import { Dialog } from '@headlessui/react';

interface PerfilItem {
  email: string;
  perfiles: string[];
}

export const ProfileTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PerfilItem | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const sampleData: PerfilItem[] = [
    { email: 'admin@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'ventas@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'soporte@disney.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'marketing@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'dev@disney.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
  ];

  const handleDelete = (item: PerfilItem) => {
    setSelectedItem(item);
    setDeleteConfirmOpen(true);
  };

  const handleEdit = (item: PerfilItem) => {
    setSelectedItem(item);
    setEditModalOpen(true);
  };
  const filteredData = sampleData.filter(item =>
    item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // const handleDelete = (item: any) => {
  //   setSelectedItem(item);
  //   setDeleteConfirmOpen(true);
  // };

  // const handleEdit = (item: any) => {
  //   setSelectedItem(item);
  //   setEditModalOpen(true);
  // };

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <UserIcon className="h-7 w-7 text-purple-600" />
            Perfiles Asociados
          </CardTitle>
          <Button onClick={() => setIsModalOpen(true)} className="bg-purple-600 hover:bg-purple-700 whitespace-nowrap">
            <ClipboardList className="mr-2 h-4 w-4" />
            Mostrar Todo
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="relative group max-w-md">
          <SearchIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-purple-500" />
          <Input
            placeholder="Buscar perfiles..."
            className="pl-10 border-slate-300 bg-white shadow-sm h-11 text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Tabla para pantallas md+ */}
        <div className="rounded-lg border border-slate-200/40 overflow-hidden hidden md:block">
          <table className="w-full">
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

        {/* Lista tipo cards para pantallas pequeñas */}
        <div className="space-y-4 md:hidden">
          {currentItems.length === 0 && (
            <p className="text-center text-slate-500">No se encontraron perfiles.</p>
          )}
          {currentItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="border border-slate-200 rounded-lg p-4 bg-white shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-slate-800 break-all">{item.email}</h3>
                <div className="flex gap-2">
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
              </div>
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
            </motion.div>
          ))}
        </div>

        {/* Paginación */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-slate-600 text-sm sm:text-base">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredData.length)} de {filteredData.length}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Anterior
            </Button>
            <Button
              variant="outline"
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
          <Dialog.Panel className="w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <Dialog.Title className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <ClipboardList className="h-6 w-6 text-purple-600" />
                Todos los Perfiles
              </Dialog.Title>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full"
                aria-label="Cerrar modal"
              >
                <X className="h-6 w-6 text-slate-500" />
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full">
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
                      <td className="px-6 py-4 text-sm font-medium text-slate-800 break-all">{item.email}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {item.perfiles.map((perfil, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-purple-100/80 text-purple-700 rounded-full text-xs"
                            >
                              {perfil}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">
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
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
            <div className="flex flex-col items-center text-center gap-4">
              <AlertTriangle className="text-red-600 h-12 w-12" />
              <h3 className="text-lg font-semibold text-slate-800">¿Estás seguro de eliminar este perfil?</h3>
              <p className="text-slate-600 break-words">{selectedItem?.email}</p>
              <div className="flex gap-4 pt-4">
                <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>Cancelar</Button>
                <Button
                  className="bg-red-600 hover:bg-red-700"
                  onClick={() => {
                    // Aquí iría la lógica de eliminar
                    setDeleteConfirmOpen(false);
                    setSelectedItem(null);
                  }}
                >
                  Eliminar
                </Button>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>

      {/* Modal Editar */}
      <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <Dialog.Title className="text-xl font-bold text-slate-800">Editar Perfil</Dialog.Title>
              <button
                onClick={() => setEditModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full"
                aria-label="Cerrar modal"
              >
                <X className="h-6 w-6 text-slate-500" />
              </button>
            </div>

            {/* Aquí iría el formulario para editar perfil */}
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico</label>
                <Input type="email" defaultValue={selectedItem?.email || ''} disabled className="cursor-not-allowed bg-slate-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Perfiles</label>
                <Input type="text" defaultValue={selectedItem?.perfiles.join(', ') || ''} />
                <p className="text-xs text-slate-500 mt-1">Separe los perfiles por coma</p>
              </div>
              <div className="flex justify-end gap-4 pt-2">
                <Button variant="outline" onClick={() => setEditModalOpen(false)}>Cancelar</Button>
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    // lógica para guardar cambios
                    setEditModalOpen(false);
                    setSelectedItem(null);
                  }}
                >
                  Guardar
                </Button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Card>
  );
};

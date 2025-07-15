'use client';

import { useMemo, useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { X, Search, Trash2, Mail, User, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

interface Correo {
  id: number;
  correo: string;
}

interface UserEmailsModalProps {
  userId: number;
  userName: string;
}

export const UserEmailsModal = ({ userId, userName }: UserEmailsModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [correos, setCorreos] = useState<Correo[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [isDueno, setIsDueno] = useState(false); // Nuevo estado para isDueno
  
  const itemsPerPage = 5;
  const currentUserId = typeof window !== 'undefined' ? Number(localStorage.getItem("userId")) : null;

  useEffect(() => {
    if (isOpen) {
      const rawUserData = localStorage.getItem('userData');
      if (rawUserData) {
        try {
          const userData = JSON.parse(rawUserData);
          setIsDueno(!!userData?.dueno);
        } catch (err) {
          console.error("Error parsing userData:", err);
        }
      }
    }
  }, [isOpen]);

  const fetchCorreos = async () => {
    try {
      setLoading(true);
      const res = await fetch(`https://backcode.space/menu/${userId}`);
      const data = await res.json();

      if (Array.isArray(data.cuentas)) {
        setCorreos(data.cuentas);
      } else {
        console.error("El campo 'cuentas' no es un arreglo", data);
        setCorreos([]);
        toast.error("Error al cargar los correos");
      }
    } catch (err) {
      console.error("Error al obtener correos:", err);
      setCorreos([]);
      toast.error("Error al cargar los correos");
    } finally {
      setLoading(false);
    }
  };

  const correosFiltrados = useMemo(() => {
    return correos.filter((c) =>
      c.correo.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, correos]);

  const totalPages = Math.ceil(correosFiltrados.length / itemsPerPage);
  const correosPaginados = correosFiltrados.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handleOpen = () => {
    setIsOpen(true);
    fetchCorreos();
    setSelected([]);
    setCurrentPage(0);
  };

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    const visibleIds = correosPaginados.map((c) => c.id);
    const areAllSelected = visibleIds.every((id) => selected.includes(id));
    setSelected(areAllSelected ? selected.filter(id => !visibleIds.includes(id)) : [...selected, ...visibleIds]);
  };

  // Método de eliminación actualizado
  const eliminarCuenta = async (id: number) => {
    if (!currentUserId) {
      toast.error("ID de usuario no encontrado");
      return false;
    }

    const correoObj = correos.find(c => c.id === id);
    if (!correoObj) {
      toast.error("Cuenta no encontrada");
      return false;
    }

    try {
      const queryParams = new URLSearchParams({ dueno: String(isDueno) });
      const payload = {
        correo: correoObj.correo,
        creador: currentUserId,
        dueno: 0
      };

      const res = await fetch(`https://backcode.space/cuentas/eliminar/?${queryParams}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        let errorMsg = `Error eliminando ${correoObj.correo}`;
        
        if (errorData.detail) {
          if (Array.isArray(errorData.detail)) {
            errorMsg = errorData.detail.map((e: any) => e.msg).join('; ');
          } else {
            errorMsg = errorData.detail;
          }
        }
        
        throw new Error(errorMsg);
      }
      
      return true;
    } catch (error) {
      console.error("Error al eliminar cuenta:", error);
      toast.error(error instanceof Error ? error.message : "Error al eliminar cuenta");
      return false;
    }
  };

  const handleDelete = async () => {
    if (selected.length === 0 || !currentUserId) return;

    setDeleting(true);
    try {
      const deletionPromises = selected.map(id => eliminarCuenta(id));
      const results = await Promise.all(deletionPromises);
      const successCount = results.filter(Boolean).length;

      if (successCount > 0) {
        toast.success(`${successCount} cuenta(s) eliminada(s) correctamente`);
        fetchCorreos();
        setSelected([]);
      }
    } catch (err) {
      console.error("Error en eliminación masiva:", err);
    } finally {
      setDeleting(false);
    }
  };

  const handleSingleDelete = async (id: number) => {
    setDeleting(true);
    try {
      const success = await eliminarCuenta(id);
      if (success) {
        toast.success("Cuenta eliminada correctamente");
        fetchCorreos();
      }
    } catch (error) {
      console.error("Error en eliminación individual:", error);
    } finally {
      setDeleting(false);
    }
  };

  // Resto del código sin cambios...
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={handleOpen}
        className="text-sm text-purple-600 border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors"
      >
        <Mail className="h-4 w-4 mr-2" />
        Ver correos
      </Button>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" />
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50 overflow-auto">
          <Dialog.Panel className="w-full max-w-4xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl shadow-xl p-6 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <Dialog.Title className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                  <User className="h-5 w-5 mr-2 text-purple-600" />
                  Correos de {userName}
                </Dialog.Title>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {correos.length} correos registrados
                </p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </button>
            </div>

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Buscar correo..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(0);
                  }}
                  className="h-11 pl-10 w-full"
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="secondary" 
                  onClick={selectAll}
                  className="flex items-center"
                >
                  {correosPaginados.every(c => selected.includes(c.id)) ? "Deseleccionar todos" : "Seleccionar todos"}
                </Button>
                <Button
                  disabled={selected.length === 0 || deleting}
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  {deleting ? "Eliminando..." : `Eliminar (${selected.length})`}
                </Button>
              </div>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Skeleton className="h-5 w-5 rounded" />
                      <Skeleton className="h-4 w-64 rounded" />
                    </div>
                    <Skeleton className="h-9 w-20 rounded-md" />
                  </div>
                ))}
              </div>
            ) : correosPaginados.length > 0 ? (
              <>
                {/* Vista de escritorio */}
                <div className="hidden md:block">
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="bg-slate-50 dark:bg-slate-900 grid grid-cols-[50px_1fr_120px] px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                      <div className="flex items-center">
                        <Checkbox
                          checked={correosPaginados.length > 0 && correosPaginados.every(c => selected.includes(c.id))}
                          onCheckedChange={selectAll}
                        />
                      </div>
                      <div>Correo</div>
                      <div>Acciones</div>
                    </div>
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {correosPaginados.map((correo) => (
                        <div 
                          key={correo.id} 
                          className="grid grid-cols-[50px_1fr_120px] px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                        >
                          <div className="flex items-center">
                            <Checkbox
                              checked={selected.includes(correo.id)}
                              onCheckedChange={() => toggleSelect(correo.id)}
                            />
                          </div>
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 mr-2 text-purple-600" />
                            <span className="truncate">{correo.correo}</span>
                          </div>
                          <div>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleSingleDelete(correo.id)}
                              className="w-full"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Eliminar
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Vista móvil */}
                <div className="md:hidden space-y-3">
                  {correosPaginados.map((correo) => (
                    <div 
                      key={correo.id} 
                      className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center">
                          <Checkbox
                            checked={selected.includes(correo.id)}
                            onCheckedChange={() => toggleSelect(correo.id)}
                            className="mr-3"
                          />
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 mr-2 text-purple-600" />
                            <span className="font-medium">{correo.correo}</span>
                          </div>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleSingleDelete(correo.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex justify-between items-center text-sm text-slate-500 dark:text-slate-400">
                        <span>ID: {correo.id}</span>
                        <Badge variant="secondary">Asignado</Badge>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Paginación */}
                {totalPages > 1 && (
                  <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      Mostrando {Math.min(correosPaginados.length, itemsPerPage)} de {correosFiltrados.length} correos
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))}
                        disabled={currentPage === 0}
                        className="flex items-center"
                      >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Anterior
                      </Button>
                      <div className="px-3 py-1 text-sm bg-slate-100 dark:bg-slate-800 rounded-md">
                        {currentPage + 1} / {totalPages}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages - 1))}
                        disabled={currentPage >= totalPages - 1}
                        className="flex items-center"
                      >
                        Siguiente
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Mail className="h-16 w-16 text-slate-300 dark:text-slate-700 mb-4" />
                <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">
                  {search ? "No se encontraron resultados" : "Sin correos registrados"}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md">
                  {search 
                    ? "No hay correos que coincidan con tu búsqueda. Intenta con otros términos."
                    : `El usuario ${userName} aún no tiene correos asociados.`}
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <Button
                onClick={() => setIsOpen(false)}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                Cerrar
              </Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
};
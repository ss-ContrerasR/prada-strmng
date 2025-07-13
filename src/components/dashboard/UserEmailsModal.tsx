'use client';

import { useEffect, useMemo, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { X } from "lucide-react";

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
  const itemsPerPage = 5;

  const currentUserId = typeof window !== 'undefined' ? Number(localStorage.getItem("userId")) : null;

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
      }
    } catch (err) {
      console.error("Error al obtener correos:", err);
      setCorreos([]);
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
    setCurrentPage(0); // Reiniciar paginación al abrir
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

  const handleDelete = async () => {
    if (selected.length === 0 || !currentUserId) return;

    setDeleting(true);
    try {
      const requests = selected.map((correoId) =>
        fetch(`https://backcode.space/cuentas/cuentas/${correoId}/dueno`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nuevo_dueno_id: currentUserId }),
        })
      );

      await Promise.all(requests);
      alert("Cuenta(s) eliminada(s) correctamente.");
      fetchCorreos();
      setSelected([]);
    } catch (err) {
      console.error("Error al eliminar cuentas:", err);
      alert("Error al eliminar cuentas.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={handleOpen}
        className="text-sm text-purple-600 border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900"
      >
        Ver correos
      </Button>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50 overflow-auto">
          <Dialog.Panel className="w-full max-w-2xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <Dialog.Title className="text-lg font-bold text-slate-800 dark:text-white">
                Correos de {userName}
              </Dialog.Title>
              <button onClick={() => setIsOpen(false)}>
                <X className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </button>
            </div>

            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Input
                placeholder="Buscar correo..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(0);
                }}
                className="h-10 sm:w-1/2"
              />
              <div className="flex gap-2">
                <Button variant="secondary" onClick={selectAll}>
                  {correosPaginados.every(c => selected.includes(c.id)) ? "Deseleccionar todos" : "Seleccionar todos"}
                </Button>
                <Button
                  disabled={selected.length === 0 || deleting}
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  {deleting ? "Eliminando..." : `Eliminar (${selected.length})`}
                </Button>
              </div>
            </div>

            {loading ? (
              <p className="text-center text-sm text-slate-500">Cargando correos...</p>
            ) : correosPaginados.length > 0 ? (
              <>
                <table className="w-full table-auto text-sm mt-2">
                  <thead className="bg-slate-100 dark:bg-slate-800">
                    <tr>
                      <th className="px-4 py-2 text-left">Seleccionar</th>
                      <th className="px-4 py-2 text-left">Correo</th>
                      <th className="px-4 py-2 text-left">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {correosPaginados.map((correo) => (
                      <tr key={correo.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                        <td className="px-4 py-2">
                          <Checkbox
                            checked={selected.includes(correo.id)}
                            onCheckedChange={() => toggleSelect(correo.id)}
                          />
                        </td>
                        <td className="px-4 py-2">{correo.correo}</td>
                        <td className="px-4 py-2">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={async () => {
                              if (!currentUserId) return;
                              try {
                                await fetch(`https://backcode.space/cuentas/cuentas/${correo.id}/dueno`, {
                                  method: "PATCH",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ nuevo_dueno_id: currentUserId }),
                                });
                                alert("Cuenta eliminada.");
                                fetchCorreos();
                              } catch (error) {
                                alert("Error al eliminar cuenta.");
                              }
                            }}
                          >
                            Eliminar
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Paginación */}
                {totalPages > 1 && (
                  <div className="mt-4 flex justify-between items-center">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))}
                      disabled={currentPage === 0}
                    >
                      Anterior
                    </Button>
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      Página {currentPage + 1} de {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages - 1))}
                      disabled={currentPage >= totalPages - 1}
                    >
                      Siguiente
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-slate-500">
                {search
                  ? "No se encontraron resultados."
                  : "Este usuario no tiene correos registrados."}
              </p>
            )}

            <div className="mt-6 text-right">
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

'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon, TrashIcon } from "@/components/icons";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface Cuenta {
  id: number;
  correo: string;
  usuarios: string; // <- directamente los nombres de usuarios
}

export const SearchCard = () => {
  const [search, setSearch] = useState('');
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [resultados, setResultados] = useState<Cuenta[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch cuentas al montar
  useEffect(() => {
    const fetchCuentas = async () => {
      try {
        setLoading(true);
        const userDataRaw = localStorage.getItem("userData");
        if (!userDataRaw) throw new Error("No se encontró userData");

        const userData = JSON.parse(userDataRaw);
        const userId = userData?.id;
        if (!userId || typeof userId !== 'number') throw new Error("ID inválido");

        const res = await fetch(`https://backcode.space/menu/${userId}`);
        if (!res.ok) throw new Error("Error al obtener cuentas");

        const data = await res.json();
        setCuentas(data?.cuentas || []);
      } catch (err: any) {
        toast.error("Error: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCuentas();
  }, []);

  // Buscar múltiples correos separados por espacio o coma
  const handleBuscar = () => {
    if (!search.trim()) {
      setResultados([]);
      return;
    }

    const terms = search
      .toLowerCase()
      .split(/[\s,]+/)
      .filter(Boolean);

    const matches = cuentas.filter(c =>
      terms.includes(c.correo.toLowerCase())
    );

    setResultados(matches);
  };

  const toggleSeleccion = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const seleccionarTodos = () => {
    const allIds = resultados.map(c => c.id);
    if (selectedIds.length === resultados.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allIds);
    }
  };

  const eliminarSeleccionados = async () => {
    if (selectedIds.length === 0) {
      toast.warning("No hay cuentas seleccionadas.");
      return;
    }

    try {
      setLoading(true);
      for (const id of selectedIds) {
        const res = await fetch(`https://backcode.space/cuentas/${id}`, {
          method: 'DELETE',
        });
        if (!res.ok) throw new Error(`Error al eliminar cuenta con ID ${id}`);
      }

      toast.success("Cuentas eliminadas correctamente.");
      setCuentas(prev => prev.filter(c => !selectedIds.includes(c.id)));
      setResultados(prev => prev.filter(c => !selectedIds.includes(c.id)));
      setSelectedIds([]);
    } catch (err: any) {
      toast.error("Error al eliminar cuentas: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/40 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-shadow w-full">
      <CardHeader>
        <CardTitle className="text-slate-700 dark:text-white text-lg sm:text-xl">
          Buscador
        </CardTitle>
        <CardDescription className="text-slate-500 dark:text-slate-300 text-sm sm:text-base">
          Búsqueda y eliminación rápida de cuentas
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Input de búsqueda */}
        <div className="relative group">
          <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-slate-400 dark:text-slate-300 group-focus-within:text-purple-500" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar correos separados por espacio o coma..."
            className="pl-10 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm w-full h-11 text-base"
          />
        </div>

        {/* Botones */}
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-stretch sm:items-center w-full">
          <Button
            onClick={handleBuscar}
            disabled={loading}
            className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white shadow-sm"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Buscar"}
          </Button>

          <Button
            onClick={eliminarSeleccionados}
            variant="destructive"
            disabled={loading}
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white shadow-sm"
          >
            <TrashIcon className="mr-2 h-4 w-4" />
            Eliminar
          </Button>

          {resultados.length > 0 && (
            <Button
              onClick={seleccionarTodos}
              className="w-full sm:w-auto bg-gray-500 hover:bg-gray-600 text-white shadow-sm"
            >
              {/* Texto diferente según tamaño de pantalla */}
              <span className="block sm:hidden">
                {selectedIds.length === resultados.length ? "Deseleccionar" : "Seleccionar"}
              </span>
              <span className="hidden sm:block">
                {selectedIds.length === resultados.length ? "Deseleccionar todos" : "Seleccionar todos"}
              </span>
            </Button>
          )}
        </div>


        {/* Resultados */}
        {resultados.length > 0 && (
          <div className="space-y-4 max-h-[300px] overflow-y-auto mt-4">
            {resultados.map((cuenta) => (
              <div
                key={cuenta.id}
                className="border border-slate-200 dark:border-slate-700 rounded-md p-3 flex justify-between items-start gap-4 bg-slate-50 dark:bg-slate-800"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800 dark:text-white break-words">
                    📧 {cuenta.correo}
                  </p>
                  {/* <p className="text-xs text-slate-600 dark:text-slate-300 break-words">
                    Dueños: {cuenta.usuarios || "Ninguno"}
                  </p> */}
                </div>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(cuenta.id)}
                  onChange={() => toggleSeleccion(cuenta.id)}
                  className="h-4 w-4 mt-1 cursor-pointer"
                />
              </div>
            ))}
          </div>
        )}

        {/* Sin resultados */}
        {resultados.length === 0 && search.trim() && !loading && (
          <p className="text-slate-500 dark:text-slate-400 text-sm text-center mt-4">
            No se encontraron resultados para <strong>"{search}"</strong>.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

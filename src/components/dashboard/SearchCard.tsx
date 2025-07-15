'use client';

import {
  Card, CardHeader, CardTitle, CardContent, CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SearchIcon } from '@/components/icons';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface Dueno {
  usuario: string;
}

interface CuentaRaw {
  id: number;
  correo: string;
  duenos?: Dueno[];
}

interface Cuenta {
  id: number;
  correo: string;
  usuarios: string[]; // dueños (nombres)
}

interface ErrorDetail {
  loc?: (string | number)[];
  msg: string;
  [key: string]: unknown;
}

export const SearchCard = () => {
  const [search, setSearch] = useState('');
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [resultados, setResultados] = useState<Cuenta[]>([]);
  const [selectedCorreos, setSelectedCorreos] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);
  const [isDueno, setIsDueno] = useState<boolean>(false);

  useEffect(() => {
    const fetchCuentas = async () => {
      try {
        setLoading(true);
        const rawUserData = localStorage.getItem('userData');
        if (!rawUserData) throw new Error('No se encontró userData');

        const userData = JSON.parse(rawUserData);
        const id = userData?.id;
        if (!id || typeof id !== 'number') throw new Error('ID inválido');
        setUserId(id);
        setIsDueno(!!userData?.dueno);

        const res = await fetch(`https://backcode.space/menu/${id}`);
        if (!res.ok) throw new Error('Error al obtener cuentas');

        const data = await res.json();

        const cuentasTransformadas: Cuenta[] = (data?.cuentas || []).map((cuenta: CuentaRaw) => ({
          id: cuenta.id,
          correo: cuenta.correo,
          usuarios: cuenta.duenos?.map((d: Dueno) => d.usuario) || [],
        }));

        setCuentas(cuentasTransformadas);
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : 'Error inesperado al cargar datos');
      } finally {
        setLoading(false);
      }
    };

    fetchCuentas();
  }, []);

  const handleBuscar = () => {
    if (!search.trim()) {
      setResultados([]);
      return;
    }

    const terms = search.toLowerCase().split(/[\s,]+/).filter(Boolean);

    const matches = cuentas.filter((cuenta) =>
      terms.includes(cuenta.correo.toLowerCase())
    );

    setResultados(matches);
  };

  const toggleSeleccion = (correo: string) => {
    setSelectedCorreos((prev) =>
      prev.includes(correo)
        ? prev.filter((c) => c !== correo)
        : [...prev, correo]
    );
  };

  const seleccionarTodos = () => {
    const all = resultados.map((c) => c.correo);
    if (selectedCorreos.length === resultados.length) {
      setSelectedCorreos([]);
    } else {
      setSelectedCorreos(all);
    }
  };

  const eliminarSeleccionados = async () => {
    if (!userId) return toast.error('ID de usuario no encontrado');

    if (selectedCorreos.length === 0) {
      toast.warning('No hay cuentas seleccionadas.');
      return;
    }

    try {
      setLoading(true);

      for (const correo of selectedCorreos) {
        const queryParams = new URLSearchParams({ dueno: String(isDueno) });

        const payload = {
          correo,
          creador: userId,
          dueno: 0,
        };

        const res = await fetch(`https://backcode.space/cuentas/eliminar/?${queryParams}`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const errorData = await res.json();
          if (Array.isArray(errorData.detail)) {
            const msg = errorData.detail.map((e: ErrorDetail) => `${e.loc?.join('.')}: ${e.msg}`).join('\n');
            throw new Error(msg);
          }
          throw new Error(errorData.detail || `Error eliminando ${correo}`);
        }
      }

      toast.success('Cuentas eliminadas correctamente.');

      setCuentas(prev => prev.filter(c => !selectedCorreos.includes(c.correo)));
      setResultados(prev => prev.filter(c => !selectedCorreos.includes(c.correo)));
      setSelectedCorreos([]);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error al eliminar cuentas.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/40 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-shadow w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="text-slate-700 dark:text-white text-lg sm:text-xl">
          Buscador
        </CardTitle>
        <CardDescription className="text-slate-500 dark:text-slate-300 text-sm sm:text-base">
          Búsqueda y eliminación rápida de cuentas
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="relative group">
          <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-slate-400 dark:text-slate-300 group-focus-within:text-purple-500" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar correos separados por espacio o coma..."
            className="pl-10 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm w-full h-11 text-base"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full">
          <Button
            onClick={handleBuscar}
            disabled={loading}
            className="flex-1 min-w-[120px] bg-purple-600 hover:bg-purple-700 text-white shadow-sm"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Buscar'}
          </Button>

          {resultados.length > 0 && (
            <>
              <Button
                onClick={seleccionarTodos}
                className="flex-1 min-w-[160px] bg-gray-500 hover:bg-gray-600 text-white shadow-sm"
              >
                {selectedCorreos.length === resultados.length ? 'Deseleccionar todos' : 'Seleccionar todos'}
              </Button>

              <Button
                onClick={eliminarSeleccionados}
                disabled={loading}
                variant="destructive"
                className="flex-1 min-w-[160px]"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Eliminar seleccionados'}
              </Button>
            </>
          )}
        </div>

        {resultados.length > 0 && (
          <div className="space-y-4 max-h-[300px] overflow-y-auto mt-4 pr-2">
            {resultados.map((cuenta) => (
              <div
                key={cuenta.id}
                className="border border-slate-200 dark:border-slate-700 rounded-md p-3 flex justify-between items-start gap-4 bg-slate-50 dark:bg-slate-800"
              >
                <div className="flex-1 space-y-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                    📧 {cuenta.correo}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                    👤 Dueño(s): {cuenta.usuarios?.join(', ') || 'Sin asignar'}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={selectedCorreos.includes(cuenta.correo)}
                  onChange={() => toggleSeleccion(cuenta.correo)}
                  className="h-4 w-4 mt-1 cursor-pointer flex-shrink-0"
                />
              </div>
            ))}
          </div>
        )}

        {resultados.length === 0 && search.trim() && !loading && (
          <p className="text-slate-500 dark:text-slate-400 text-sm text-center mt-4">
            No se encontraron resultados para <strong>{search}</strong>.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

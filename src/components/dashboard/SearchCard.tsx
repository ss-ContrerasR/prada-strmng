'use client';

import {
  Card, CardHeader, CardTitle, CardContent, CardDescription,
} from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { SearchIcon } from '@/components/icons';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Loader2, RefreshCw, ChevronDown, ChevronUp, User, Mail, X, List, User as UserIcon, Phone, MessageSquare, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Textarea } from '../ui/textarea';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Dueno {
  id: number;
  usuario: string;
  celular?: string;
  id_telegram?: string;
}

interface CuentaRaw {
  id: number;
  correo: string;
  duenos?: Dueno[];
}

interface Cuenta {
  id: number;
  correo: string;
  usuarios: Dueno[];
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
  const [selectedUsuario, setSelectedUsuario] = useState<Dueno | null>(null);
  const [loading, setLoading] = useState(false);
  const [reloading, setReloading] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);
  const [expandedCuentas, setExpandedCuentas] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState('cuentas');
  const [deletingCuentas, setDeletingCuentas] = useState<Record<string, boolean>>({});
  const [confirmacionEliminar, setConfirmacionEliminar] = useState<{
    open: boolean;
    correo?: string;
    usuarioId?: number;
  }>({ open: false });

  const fetchCuentas = async () => {
    try {
      setReloading(true);
      const rawUserData = localStorage.getItem('userData');
      if (!rawUserData) throw new Error('No se encontró userData');

      const userData = JSON.parse(rawUserData);
      const id = userData?.id;
      if (!id || typeof id !== 'number') throw new Error('ID inválido');
      setUserId(id);

      const res = await fetch(`https://backcode.space/menu/${id}`);
      if (!res.ok) throw new Error('Error al obtener cuentas');

      const data = await res.json();

      const cuentasTransformadas: Cuenta[] = (data?.cuentas || []).map((cuenta: CuentaRaw) => ({
        id: cuenta.id,
        correo: cuenta.correo,
        usuarios: cuenta.duenos?.map((d: Dueno) => d) || [],
      }));

      setCuentas(cuentasTransformadas);
      toast.success("Datos recargados correctamente.");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error inesperado al cargar datos');
    } finally {
      setReloading(false);
    }
  };

  useEffect(() => {
    fetchCuentas();
  }, []);

  const toggleExpand = (id: number) => {
    setExpandedCuentas(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleBuscar = () => {
    if (!search.trim()) {
      setResultados([]);
      return;
    }

    const terms = search.toLowerCase().split(/[\s,]+/).filter(Boolean);

    const matches = cuentas.filter((cuenta) =>
      terms.some(term =>
        cuenta.correo.toLowerCase().includes(term) ||
        cuenta.usuarios.some(u =>
          u.usuario.toLowerCase().includes(term) ||
          (u.celular && u.celular.includes(term)) ||
          (u.id_telegram && u.id_telegram.toLowerCase().includes(term))
        )
      ));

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

  const clearSearch = () => {
    setSearch('');
    setResultados([]);
    setSelectedCorreos([]);
    setSelectedUsuario(null);
  };

  const solicitarConfirmacionEliminar = (correo: string, usuarioId: number) => {
    setConfirmacionEliminar({
      open: true,
      correo,
      usuarioId
    });
  };

  const confirmarEliminacion = async () => {
    if (!confirmacionEliminar.correo || !confirmacionEliminar.usuarioId) return;
    
    try {
      setDeletingCuentas(prev => ({ ...prev, [`${confirmacionEliminar.correo}-${confirmacionEliminar.usuarioId}`]: true }));
      setConfirmacionEliminar({ open: false });

      const payload = {
        correo: confirmacionEliminar.correo,
        creador: confirmacionEliminar.usuarioId,
        dueno: 0
      };

      const res = await fetch(`https://backcode.space/cuentas/eliminar/`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || 'Error al eliminar cuenta del usuario');
      }

      toast.success('Cuenta eliminada del usuario correctamente.');

      // Actualizar estado local
      setCuentas(prev => prev.map(cuenta => {
        if (cuenta.correo === confirmacionEliminar.correo) {
          return {
            ...cuenta,
            usuarios: cuenta.usuarios.filter(u => u.id !== confirmacionEliminar.usuarioId)
          };
        }
        return cuenta;
      }));

      setResultados(prev => prev.map(cuenta => {
        if (cuenta.correo === confirmacionEliminar.correo) {
          return {
            ...cuenta,
            usuarios: cuenta.usuarios.filter(u => u.id !== confirmacionEliminar.usuarioId)
          };
        }
        return cuenta;
      }));

    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error al eliminar cuenta del usuario');
    } finally {
      setDeletingCuentas(prev => ({ ...prev, [`${confirmacionEliminar.correo}-${confirmacionEliminar.usuarioId}`]: false }));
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

      const deletePromises = selectedCorreos.map(correo => {
        const payload = {
          correo,
          creador: userId,
          dueno: 0
        };

        return fetch(`https://backcode.space/cuentas/eliminar/`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      });

      const responses = await Promise.all(deletePromises);

      const allOk = responses.every(res => res.ok);
      if (!allOk) {
        const errorResponses = await Promise.all(responses.map(res => res.json()));
        const errorMessages = errorResponses.map(err =>
          Array.isArray(err.detail)
            ? err.detail.map((e: ErrorDetail) => e.msg).join(', ')
            : err.detail || 'Error desconocido'
        ).join('; ');

        throw new Error(`Algunas cuentas no se pudieron eliminar: ${errorMessages}`);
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

  const verDetallesUsuario = (usuario: Dueno) => {
    setSelectedUsuario(usuario);
    setActiveTab('detalles');
  };

  const volverALista = () => {
    setSelectedUsuario(null);
    setActiveTab('cuentas');
  };

  return (
    <>
      <Card className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-xl rounded-xl w-full max-w-4xl mx-auto max-h-[90vh] overflow-hidden flex flex-col">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <CardTitle className="text-slate-800 dark:text-white text-xl font-bold flex items-center gap-2">
                <SearchIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                Buscador
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-300 text-sm mt-1">
                Busca y gestiona cuentas
              </CardDescription>
            </div>

            <div className="flex gap-2 mt-2 sm:mt-0 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                className="text-sm flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={clearSearch}
              >
                <X className="h-4 w-4" />
                Limpiar
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-sm flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={fetchCuentas}
                disabled={reloading}
              >
                <RefreshCw className={cn("h-4 w-4", reloading && "animate-spin")} />
                {reloading ? 'Recargando...' : 'Recargar'}
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 flex-1 flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-2 bg-slate-100 dark:bg-slate-800 h-10">
              <TabsTrigger value="cuentas" className="flex items-center gap-2 py-0 hover:bg-slate-200 dark:hover:bg-slate-700">
                <Mail className="h-4 w-4" /> Cuentas
              </TabsTrigger>
              <TabsTrigger
                value="detalles"
                className="flex items-center gap-2 py-0 hover:bg-slate-200 dark:hover:bg-slate-700"
                disabled={!selectedUsuario}
              >
                <UserIcon className="h-4 w-4" /> Detalles
              </TabsTrigger>
            </TabsList>

            <TabsContent value="cuentas" className="flex-1 flex flex-col">
              <div className="space-y-4 flex-1 flex flex-col">
                <div className="relative">
                  <div className="flex items-center gap-2 mb-1">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Buscar cuentas
                    </label>
                    {resultados.length > 0 && (
                      <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded">
                        {resultados.length} resultado{resultados.length !== 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  <div className="relative group flex items-center">
                    <SearchIcon className="absolute left-3 h-5 w-5 text-slate-400 dark:text-slate-400 group-focus-within:text-purple-500" />
                    <Textarea
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Buscar por correo, nombre, teléfono o Telegram..."
                      className="pl-10 pr-10 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm w-full h-10 text-sm"
                      onKeyDown={(e) => e.key === 'Enter' && handleBuscar()}
                    />
                    {search && (
                      <X
                        className="absolute right-3 h-4 w-4 text-slate-400 cursor-pointer hover:text-slate-600 dark:hover:text-slate-200"
                        onClick={clearSearch}
                      />
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    onClick={handleBuscar}
                    disabled={reloading}
                    className="flex-1 min-w-[120px] bg-purple-600 hover:bg-purple-700 text-white shadow-sm h-10"
                  >
                    {reloading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Buscar'}
                  </Button>

                  {resultados.length > 0 && (
                    <div className="flex flex-wrap gap-2 w-full">
                      <Button
                        onClick={seleccionarTodos}
                        className="flex-1 min-w-[140px] bg-slate-600 hover:bg-slate-700 text-white shadow-sm h-9"
                      >
                        {selectedCorreos.length === resultados.length ? 'Deseleccionar' : 'Seleccionar todos'}
                      </Button>

                      <Button
                        onClick={eliminarSeleccionados}
                        disabled={loading || reloading}
                        variant="destructive"
                        className="flex-1 min-w-[140px] h-9 hover:bg-red-700 dark:hover:bg-red-700"
                      >
                        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Eliminar'}
                      </Button>
                    </div>
                  )}
                </div>

                {reloading ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400">
                    <Loader2 className="h-10 w-10 animate-spin mb-3 text-purple-600" />
                    <p>Cargando datos...</p>
                  </div>
                ) : resultados.length > 0 ? (
                  <div className="flex-1 space-y-3 overflow-y-auto mt-2 pr-1 max-h-[40vh]">
                    {resultados.map((cuenta) => {
                      const isExpanded = expandedCuentas.includes(cuenta.id);
                      return (
                        <div
                          key={cuenta.id}
                          className={cn(
                            "border rounded-lg overflow-hidden transition-all text-sm",
                            selectedCorreos.includes(cuenta.correo)
                              ? "border-purple-500 dark:border-purple-500 bg-purple-50/30 dark:bg-purple-900/20"
                              : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                          )}
                        >
                          <div
                            className="p-3 flex justify-between items-center gap-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-colors"
                            onClick={() => toggleExpand(cuenta.id)}
                          >
                            <div className="flex items-center gap-2 truncate min-w-0">
                              <div>
                                {isExpanded ?
                                  <ChevronUp className="h-4 w-4 text-slate-500" /> :
                                  <ChevronDown className="h-4 w-4 text-slate-500" />
                                }
                              </div>
                              <Mail className="h-4 w-4 text-slate-500 flex-shrink-0" />
                              <span className="font-medium text-slate-800 dark:text-white truncate">
                                {cuenta.correo}
                              </span>
                              <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">
                                ({cuenta.usuarios.length})
                              </span>
                            </div>

                            <div className="bg-slate-100 dark:bg-slate-700 rounded w-6 h-6 flex items-center justify-center flex-shrink-0">
                              <input
                                type="checkbox"
                                checked={selectedCorreos.includes(cuenta.correo)}
                                onChange={(e) => {
                                  e.stopPropagation();
                                  toggleSeleccion(cuenta.correo);
                                }}
                                className="h-3.5 w-3.5 cursor-pointer"
                                onClick={(e) => e.stopPropagation()}
                              />
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="p-2 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80">
                              <ul className="space-y-2 max-h-60 overflow-y-auto">
                                {cuenta.usuarios.map((usuario, index) => (
                                  <li
                                    key={index}
                                    className="text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/40 rounded px-2 py-1 flex items-center justify-between gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                  >
                                    <div 
                                      className="flex items-center gap-2 truncate min-w-0 flex-1 cursor-pointer"
                                      onClick={() => verDetallesUsuario(usuario)}
                                    >
                                      <div className="bg-purple-100 dark:bg-purple-900/30 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                                        <User className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                                      </div>
                                      <span className="font-medium truncate">{usuario.usuario}</span>
                                    </div>
                                    <div className="flex gap-1">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="text-xs h-6 px-1.5 hover:bg-slate-200 dark:hover:bg-slate-700"
                                        onClick={() => verDetallesUsuario(usuario)}
                                      >
                                        Ver
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="destructive"
                                        className="text-xs h-6 px-1.5 hover:bg-red-700 dark:hover:bg-red-700"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          solicitarConfirmacionEliminar(cuenta.correo, usuario.id);
                                        }}
                                        disabled={deletingCuentas[`${cuenta.correo}-${usuario.id}`]}
                                      >
                                        {deletingCuentas[`${cuenta.correo}-${usuario.id}`] ? (
                                          <Loader2 className="h-3 w-3 animate-spin" />
                                        ) : (
                                          <Trash2 className="h-3 w-3" />
                                        )}
                                      </Button>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center py-4 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50/50 dark:bg-slate-800/30">
                    <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                      <SearchIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-base font-medium text-slate-800 dark:text-white mb-1">
                      {search.trim() ? "No se encontraron resultados" : "Buscar cuentas"}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-center text-sm max-w-xs">
                      {search.trim()
                        ? "No encontramos coincidencias con tu búsqueda"
                        : "Ingresa términos para encontrar cuentas o usuarios"}
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="detalles" className="flex-1">
              {selectedUsuario ? (
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                      <UserIcon className="h-5 w-5 text-purple-600" />
                      Detalles del Usuario
                    </h2>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-8 px-2 flex items-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-700"
                      onClick={volverALista}
                    >
                      <List className="h-3.5 w-3.5" />
                      Volver
                    </Button>
                  </div>

                  <div className="flex-1 overflow-y-auto">
                    <div className="mb-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-purple-100 dark:bg-purple-900/30 w-10 h-10 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800 dark:text-white">{selectedUsuario.usuario}</h3>
                          <p className="text-slate-500 dark:text-slate-400 text-xs">ID: {selectedUsuario.id}</p>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        {selectedUsuario.celular && (
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded px-3 py-2">
                            <Phone className="h-4 w-4 text-slate-500 flex-shrink-0" />
                            <span className="truncate">{selectedUsuario.celular}</span>
                          </div>
                        )}
                        {selectedUsuario.id_telegram && (
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded px-3 py-2">
                            <MessageSquare className="h-4 w-4 text-slate-500 flex-shrink-0" />
                            <span className="truncate">@{selectedUsuario.id_telegram}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Cuentas asociadas
                      </h3>
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {cuentas
                          .filter(cuenta => cuenta.usuarios.some(u => u.id === selectedUsuario.id))
                          .map(cuenta => (
                            <div
                              key={cuenta.id}
                              className="flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 rounded px-3 py-2 text-sm"
                            >
                              <div className="flex items-center gap-2 truncate min-w-0">
                                <Mail className="h-4 w-4 text-slate-500 flex-shrink-0" />
                                <span className="truncate">{cuenta.correo}</span>
                              </div>
                              <Button
                                size="sm"
                                variant="destructive"
                                className="text-xs h-6 px-1.5 hover:bg-red-700 dark:hover:bg-red-700"
                                onClick={() => solicitarConfirmacionEliminar(cuenta.correo, selectedUsuario.id)}
                                disabled={deletingCuentas[`${cuenta.correo}-${selectedUsuario.id}`]}
                              >
                                {deletingCuentas[`${cuenta.correo}-${selectedUsuario.id}`] ? (
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                ) : (
                                  <Trash2 className="h-3 w-3" />
                                )}
                              </Button>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center py-4 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50/50 dark:bg-slate-800/30">
                  <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                    <UserIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-base font-medium text-slate-800 dark:text-white mb-1">
                    Selecciona un usuario
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-center text-sm max-w-xs">
                    Haz clic en un usuario de la lista para ver sus detalles
                  </p>
                  <Button
                    className="mt-3 flex items-center gap-1 text-xs h-8 px-3 hover:bg-slate-100 dark:hover:bg-slate-700"
                    onClick={volverALista}
                  >
                    <List className="h-3.5 w-3.5" />
                    Volver a cuentas
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <AlertDialog open={confirmacionEliminar.open} onOpenChange={(open) => setConfirmacionEliminar(prev => ({ ...prev, open }))}>
        <AlertDialogContent className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-slate-800 dark:text-white">
              ¿Estás seguro?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-slate-600 dark:text-slate-300">
              Esta acción eliminará la cuenta <span className="font-semibold">{confirmacionEliminar.correo}</span> del usuario seleccionado.
              ¿Deseas continuar?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="hover:bg-slate-100 dark:hover:bg-slate-700">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmarEliminacion}
              className="bg-red-600 text-white hover:bg-red-700 dark:hover:bg-red-700"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
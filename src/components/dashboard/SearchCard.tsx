'use client';

import {
  Card, CardHeader, CardTitle, CardContent, CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { SearchIcon } from '@/components/icons';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Loader2, RefreshCw, ChevronDown, ChevronUp, User, X, List, Trash2, CheckSquare, Square } from 'lucide-react';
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

interface UsuarioResultado {
  usuario: Dueno;
  correos: string[];
}

interface ItemSeleccionado {
  correo: string;
  usuarioId: number;
}

export const SearchCard = () => {
  const [search, setSearch] = useState('');
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [resultados, setResultados] = useState<UsuarioResultado[]>([]);
  const [expandedUsuarios, setExpandedUsuarios] = useState<number[]>([]);
  const [selectedUsuario, setSelectedUsuario] = useState<Dueno | null>(null);
  const [reloading, setReloading] = useState(false);
  const [activeTab, setActiveTab] = useState('usuarios');
  const [deletingCuentas, setDeletingCuentas] = useState<Record<string, boolean>>({});
  const [seleccionados, setSeleccionados] = useState<ItemSeleccionado[]>([]);
  const [confirmacionEliminar, setConfirmacionEliminar] = useState<{
    open: boolean;
    correo?: string;
    usuarioId?: number;
    multiple?: boolean;
  }>({ open: false });

  const fetchCuentas = async () => {
    try {
      setReloading(true);
      const rawUserData = localStorage.getItem('userData');
      if (!rawUserData) throw new Error('No se encontró userData');

      const userData = JSON.parse(rawUserData);
      const id = userData?.id;
      if (!id || typeof id !== 'number') throw new Error('ID inválido');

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

  const toggleExpandUsuario = (id: number) => {
    setExpandedUsuarios(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleBuscar = () => {
    if (!search.trim()) {
      setResultados([]);
      setSeleccionados([]);
      return;
    }

    const terms = search.toLowerCase().split(/[\s,]+/).filter(Boolean);
    const usuariosMap = new Map<number, UsuarioResultado>();

    cuentas.forEach(cuenta => {
      const correoCoincide = terms.some(term =>
        cuenta.correo.toLowerCase().includes(term)
      );
      if (correoCoincide) {
        cuenta.usuarios.forEach(u => {
          if (!usuariosMap.has(u.id)) {
            usuariosMap.set(u.id, { usuario: u, correos: [] });
          }
          usuariosMap.get(u.id)!.correos.push(cuenta.correo);
        });
      }
    });

    const nuevosResultados = Array.from(usuariosMap.values());
    setResultados(nuevosResultados);
    // Limpiar selecciones cuando se realiza una nueva búsqueda
    setSeleccionados([]);
  };

  const clearSearch = () => {
    setSearch('');
    setResultados([]);
    setSelectedUsuario(null);
    setSeleccionados([]);
  };

  // Función para seleccionar/deseleccionar un item individual
  const toggleSeleccionarItem = (correo: string, usuarioId: number) => {
    setSeleccionados(prev => {
      const existe = prev.find(item => item.correo === correo && item.usuarioId === usuarioId);
      if (existe) {
        return prev.filter(item => !(item.correo === correo && item.usuarioId === usuarioId));
      } else {
        return [...prev, { correo, usuarioId }];
      }
    });
  };

  // Función para seleccionar todos los items visibles
  const seleccionarTodos = () => {
    const todosLosItems: ItemSeleccionado[] = [];

    resultados.forEach(({ usuario, correos }) => {
      correos.forEach(correo => {
        todosLosItems.push({ correo, usuarioId: usuario.id });
      });
    });

    setSeleccionados(todosLosItems);
  };

  // Función para deseleccionar todos
  const deseleccionarTodos = () => {
    setSeleccionados([]);
  };

  // Verificar si un item está seleccionado
  const estaSeleccionado = (correo: string, usuarioId: number): boolean => {
    return seleccionados.some(item => item.correo === correo && item.usuarioId === usuarioId);
  };

  // Verificar si todos los items están seleccionados
  const todosSeleccionados = (): boolean => {
    if (resultados.length === 0) return false;

    const totalItems = resultados.reduce((total, { correos }) => total + correos.length, 0);
    return seleccionados.length === totalItems && totalItems > 0;
  };

  const solicitarConfirmacionEliminar = (correo: string, usuarioId: number) => {
    setConfirmacionEliminar({ open: true, correo, usuarioId, multiple: false });
  };

  const solicitarConfirmacionEliminarMultiples = () => {
    if (seleccionados.length === 0) {
      toast.error('No hay elementos seleccionados para eliminar');
      return;
    }
    setConfirmacionEliminar({ open: true, multiple: true });
  };

  const confirmarEliminacion = async () => {
    if (confirmacionEliminar.multiple) {
      // Eliminación múltiple
      await eliminarMultiplesCuentas();
    } else {
      // Eliminación individual
      await eliminarCuentaIndividual();
    }
  };

  const eliminarCuentaIndividual = async () => {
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
      setCuentas(prev =>
        prev.map(cuenta =>
          cuenta.correo === confirmacionEliminar.correo
            ? { ...cuenta, usuarios: cuenta.usuarios.filter(u => u.id !== confirmacionEliminar.usuarioId) }
            : cuenta
        )
      );

      setResultados(prev =>
        prev.map(r =>
          r.usuario.id === confirmacionEliminar.usuarioId
            ? { ...r, correos: r.correos.filter(c => c !== confirmacionEliminar.correo) }
            : r
        ).filter(r => r.correos.length > 0)
      );

      // Remover de seleccionados si estaba seleccionado
      setSeleccionados(prev =>
        prev.filter(item => !(item.correo === confirmacionEliminar.correo && item.usuarioId === confirmacionEliminar.usuarioId))
      );

    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error al eliminar cuenta del usuario');
    } finally {
      setDeletingCuentas(prev => ({ ...prev, [`${confirmacionEliminar.correo}-${confirmacionEliminar.usuarioId}`]: false }));
    }
  };

  const eliminarMultiplesCuentas = async () => {
    try {
      setConfirmacionEliminar({ open: false });

      // Deshabilitar todos los items que se van a eliminar
      const deletingState: Record<string, boolean> = {};
      seleccionados.forEach(item => {
        deletingState[`${item.correo}-${item.usuarioId}`] = true;
      });
      setDeletingCuentas(prev => ({ ...prev, ...deletingState }));

      // Eliminar cada cuenta individualmente
      const promises = seleccionados.map(async (item) => {
        const payload = {
          correo: item.correo,
          creador: item.usuarioId,
          dueno: 0
        };

        const res = await fetch(`https://backcode.space/cuentas/eliminar/`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(`Error al eliminar ${item.correo}: ${errorData.detail || 'Error desconocido'}`);
        }

        return item;
      });

      const resultados = await Promise.allSettled(promises);

      const exitosos = resultados.filter(r => r.status === 'fulfilled').length;
      const fallidos = resultados.filter(r => r.status === 'rejected').length;

      if (fallidos > 0) {
        toast.error(`${exitosos} cuentas eliminadas, ${fallidos} fallaron`);
      } else {
        toast.success(`${exitosos} cuentas eliminadas correctamente`);
      }

      // Recargar datos para reflejar cambios
      await fetchCuentas();

      // Limpiar selecciones
      setSeleccionados([]);

    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error al eliminar cuentas');
    } finally {
      // Limpiar estados de eliminación
      setDeletingCuentas({});
    }
  };

  const verDetallesUsuario = (usuario: Dueno) => {
    setSelectedUsuario(usuario);
    setActiveTab('detalles');
  };

  const volverALista = () => {
    setSelectedUsuario(null);
    setActiveTab('usuarios');
  };

  return (
    <>
      <Card className="bg-white/95 dark:bg-slate-900/95 border rounded-xl shadow-lg w-full max-w-4xl mx-auto max-h-[90vh] flex flex-col">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 mb-2">
                <SearchIcon className="h-5 w-5 text-purple-500" />
                <div className='text-xl font-bold text-black dark:text-white'>
                  Buscador
                </div>
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Busca personas por sus correos
              </CardDescription>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button variant="outline" size="sm" onClick={clearSearch} className="hover:bg-red-50">
                <X className="h-4 w-4" /> Limpiar
              </Button>
              <Button variant="outline" size="sm" onClick={fetchCuentas} disabled={reloading}>
                <RefreshCw className={cn("h-4 w-4", reloading && "animate-spin")} />
                {reloading ? 'Recargando...' : 'Recargar'}
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col space-y-4 overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="usuarios">Usuarios</TabsTrigger>
              <TabsTrigger value="detalles" disabled={!selectedUsuario}>Detalles</TabsTrigger>
            </TabsList>

            {/* TAB DE USUARIOS */}
            <TabsContent value="usuarios" className="flex-1 flex flex-col overflow-hidden">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Buscar por correo</label>
                <div className="relative flex items-center">
                  <SearchIcon className="absolute left-3 h-5 w-5 text-slate-400" />
                  <Textarea
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Introduce uno o varios correos..."
                    className="pl-10 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md resize-none max-h-32 min-h-[60px] overflow-y-auto"
                    onKeyDown={(e) => e.key === 'Enter' && handleBuscar()}
                  />
                  {search && <X className="absolute right-3 h-4 w-4 cursor-pointer text-slate-400" onClick={clearSearch} />}
                </div>
                <Button onClick={handleBuscar} className="bg-purple-600 hover:bg-purple-700 text-white">
                  Buscar
                </Button>
              </div>

              {/* Controles de selección múltiple */}
              {resultados.length > 0 && (
                <div className="flex flex-wrap justify-between items-center gap-3 mt-4 p-4 bg-slate-100 dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      variant="outline"
                      size="default"
                      onClick={todosSeleccionados() ? deseleccionarTodos : seleccionarTodos}
                      className="flex items-center gap-2 min-w-[180px]"
                    >
                      {todosSeleccionados() ? (
                        <CheckSquare className="h-5 w-5" />
                      ) : (
                        <Square className="h-5 w-5" />
                      )}
                      {todosSeleccionados() ? 'Deseleccionar todos' : 'Seleccionar todos'}
                    </Button>

                    <span className="text-base text-slate-700 dark:text-slate-300 font-medium">
                      {seleccionados.length} seleccionados
                    </span>
                  </div>

                  {seleccionados.length > 0 && (
                    <Button
                      variant="destructive"
                      size="default"
                      onClick={solicitarConfirmacionEliminarMultiples}
                      className="flex items-center gap-2 min-w-[140px]"
                    >
                      <Trash2 className="h-5 w-5" />
                      Eliminar ({seleccionados.length})
                    </Button>
                  )}
                </div>

              )}

              {resultados.length > 0 ? (
                <div className="flex-1 overflow-y-auto mt-3 space-y-3 pr-1">
                  {resultados.map(({ usuario, correos }) => {
                    const isExpanded = expandedUsuarios.includes(usuario.id);
                    return (
                      <div key={usuario.id} className="border rounded-lg bg-slate-50 dark:bg-slate-800">
                        <div
                          className="p-3 flex justify-between items-center cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700"
                          onClick={() => toggleExpandUsuario(usuario.id)}
                        >
                          <div className="flex items-center gap-2">
                            {isExpanded ? <ChevronUp /> : <ChevronDown />}
                            <User className="h-4 w-4 text-purple-500" />
                            <span>{usuario.usuario}</span>
                            <span className="text-xs text-slate-500">({correos.length})</span>
                          </div>
                          <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); verDetallesUsuario(usuario); }}>
                            Ver
                          </Button>
                        </div>
                        {isExpanded && (
                          <div className="p-2 border-t space-y-1">
                            {correos.map((correo, i) => (
                              <div key={i} className="flex items-center justify-between bg-white dark:bg-slate-700 rounded px-3 py-2">
                                <div className="flex items-center gap-2 flex-1">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleSeleccionarItem(correo, usuario.id);
                                    }}
                                    className="flex items-center justify-center w-4 h-4 border border-slate-300 rounded"
                                  >
                                    {estaSeleccionado(correo, usuario.id) && (
                                      <div className="w-2 h-2 bg-purple-600 rounded-sm" />
                                    )}
                                  </button>
                                  <span className="break-all">{correo}</span>
                                </div>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => solicitarConfirmacionEliminar(correo, usuario.id)}
                                  disabled={deletingCuentas[`${correo}-${usuario.id}`]}
                                >
                                  {deletingCuentas[`${correo}-${usuario.id}`]
                                    ? <Loader2 className="h-3 w-3 animate-spin" />
                                    : <Trash2 className="h-3 w-3" />}
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-slate-500">
                  {search.trim() ? "No se encontraron usuarios" : "Realiza una búsqueda"}
                </div>
              )}
            </TabsContent>

            {/* TAB DE DETALLES */}
            <TabsContent value="detalles" className="flex-1 overflow-y-auto">
              {selectedUsuario ? (
                <div>
                  <Button size="sm" variant="outline" onClick={volverALista}>
                    <List className="h-4 w-4" /> Volver
                  </Button>
                  <h2 className="mt-3 font-bold text-slate-700 dark:text-slate-200">{selectedUsuario.usuario}</h2>
                  <p>ID: {selectedUsuario.id}</p>
                  {selectedUsuario.celular && <p>Teléfono: {selectedUsuario.celular}</p>}
                  {selectedUsuario.id_telegram && <p>Telegram: @{selectedUsuario.id_telegram}</p>}
                  <h3 className="mt-3 font-bold">Cuentas asociadas</h3>
                  <ul className="space-y-1 mt-1">
                    {cuentas
                      .filter(c => c.usuarios.some(u => u.id === selectedUsuario.id))
                      .map(c => (
                        <li key={c.id} className="flex justify-between bg-white dark:bg-slate-700 rounded px-3 py-2">
                          {c.correo}
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => solicitarConfirmacionEliminar(c.correo, selectedUsuario.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </li>
                      ))}
                  </ul>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center">Selecciona un usuario</div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* MODAL DE CONFIRMACIÓN */}
      <AlertDialog open={confirmacionEliminar.open} onOpenChange={(open) => setConfirmacionEliminar(prev => ({ ...prev, open }))}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirmacionEliminar.multiple ? '¿Eliminar cuentas seleccionadas?' : '¿Estás seguro?'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {confirmacionEliminar.multiple
                ? `Se eliminarán ${seleccionados.length} cuentas. Esta acción no se puede deshacer.`
                : `Se eliminará la cuenta ${confirmacionEliminar.correo} del usuario.`
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmarEliminacion} className="bg-red-600 text-white">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
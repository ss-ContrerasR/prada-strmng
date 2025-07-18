'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Card, CardHeader, CardTitle, CardContent, CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Mail, ClipboardList, RefreshCcw, Phone, Search, X, Users,
  User, Trash2
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { UsuariosModal } from '@/components/dashboard/UsuariosModal';
import { UserEmailsModal } from '@/components/dashboard/UserEmailsModal';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';

interface Usuario {
  id: number;
  usuario: string;
  contrasena: string;
  celular: string;
  id_telegram: string;
  administrator: boolean;
  dueno: boolean;
  cliente: boolean;
}

interface Props {
  userId?: number | string | null;
}

export const UserManagementSection = ({ userId }: Props) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUsuariosModal, setShowUsuariosModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: 'usuario', direction: 'ascending' });
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [userToDelete, setUserToDelete] = useState<Usuario | null>(null);

  const fetchData = useCallback(async () => {
    setRefreshing(true);
    setIsLoading(true);
    setError('');
    try {
      const id = userId
        ? (typeof userId === 'string' ? parseInt(userId) : userId)
        : Number(localStorage.getItem('userId'));
      if (!id) throw new Error('ID de usuario inválido');

      const res = await fetch(`https://backcode.space/menu/${id}`);
      if (!res.ok) throw new Error(`Error al obtener datos: ${res.status}`);
      const data = await res.json();
      setUsuarios(data.usuarios || []);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDeleteUser = async () => {
    if (!userToDelete) return;

    try {
      const res = await fetch(`https://backcode.space/usuarios/eliminar/${userToDelete.id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Error al eliminar usuario');
      }

      toast.success(`Usuario ${userToDelete.usuario} eliminado correctamente`);
      setUsuarios(usuarios.filter(u => u.id !== userToDelete.id));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al eliminar usuario');
    } finally {
      setShowDeleteDialog(false);
      setUserToDelete(null);
    }
  };

  const openDeleteDialog = (user: Usuario) => {
    setUserToDelete(user);
    setShowDeleteDialog(true);
  };

  // Ordenar usuarios alfabéticamente
  const sortedUsuarios = [...usuarios].sort((a, b) => {
    if (sortConfig.key === 'usuario') {
      return sortConfig.direction === 'ascending'
        ? a.usuario.localeCompare(b.usuario)
        : b.usuario.localeCompare(a.usuario);
    }
    return 0;
  });

  const filtered = sortedUsuarios.filter(u =>
    u.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (u.celular || '').includes(searchTerm) ||
    (u.id_telegram || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight - 50) {
      setVisibleCount((prev) => prev + 10);
    }
  };

  const toggleSort = () => {
    setSortConfig(prev => ({
      key: 'usuario',
      direction: prev.direction === 'ascending' ? 'descending' : 'ascending'
    }));
  };

  function UserRoleBadge({ dueno, cliente, administrator }: { dueno: boolean; cliente: boolean; administrator: boolean }) {
    return (
      <div className="flex flex-wrap gap-1">
        {dueno && <Badge variant="secondary" className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200">Dueño</Badge>}
        {cliente && <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200">Cliente</Badge>}
        {administrator && <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200">Admin</Badge>}
      </div>
    );
  }

  return (
    <>
      <Card className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border shadow-xl">
        <CardHeader className="py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
          <div>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Users className="text-purple-600" /> Gestión de Usuarios
            </CardTitle>
            <CardDescription className="mt-1">Administra usuarios y sus correos asociados</CardDescription>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button 
              onClick={() => setShowUsuariosModal(true)} 
              variant="outline"
              className="flex items-center gap-2 bg-white dark:bg-slate-800"
            >
              <ClipboardList className="h-4 w-4" /> Ver Todos
            </Button>
            <Button 
              onClick={fetchData} 
              disabled={refreshing} 
              variant="outline"
              className="flex items-center gap-2 bg-white dark:bg-slate-800"
            >
              <RefreshCcw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} /> Recargar
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="relative mb-6">
            <div className="relative">
              <Search className="absolute top-3 left-3 text-slate-400" />
              <Input
                placeholder="Buscar por nombre, teléfono o telegram..."
                className="pl-10 h-11"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setVisibleCount(10);
                }}
              />
              {searchTerm && (
                <Button 
                  size="icon" 
                  onClick={() => setSearchTerm('')} 
                  className="absolute top-2 right-2 h-7 w-7"
                  variant="ghost"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            
            <div className="mt-3 flex justify-between items-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {filtered.length} usuarios encontrados
              </p>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={toggleSort}
                className="text-sm flex items-center gap-1"
              >
                Orden: {sortConfig.direction === 'ascending' ? 'A-Z' : 'Z-A'}
              </Button>
            </div>
          </div>

          <div
            className="max-h-[600px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100 dark:scrollbar-thumb-slate-700 dark:scrollbar-track-slate-900"
            onScroll={handleScroll}
          >
            {isLoading ? (
              <div className="space-y-3">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="h-24 w-full rounded-xl" />
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-8 border rounded-lg bg-slate-50 dark:bg-slate-800">
                <p className="text-red-600 mb-4">{error}</p>
                <Button onClick={fetchData}>Reintentar</Button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed rounded-xl bg-slate-50 dark:bg-slate-800">
                <Search className="h-12 w-12 text-slate-300 dark:text-slate-700 mb-4" />
                <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">
                  No se encontraron usuarios
                </h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md">
                  {searchTerm 
                    ? "No hay usuarios que coincidan con tu búsqueda. Intenta con otros términos."
                    : "No hay usuarios registrados en este momento."}
                </p>
              </div>
            ) : (
              filtered.slice(0, visibleCount).map((user) => (
                <div
                  key={user.id}
                  className="mb-4 p-4 border rounded-xl bg-white dark:bg-slate-800 shadow-sm transition-all border-slate-200 dark:border-slate-700"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg">
                        <User className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="font-semibold text-lg">{user.usuario}</h4>
                          <UserRoleBadge
                            dueno={user.dueno}
                            cliente={user.cliente}
                            administrator={user.administrator}
                          />
                        </div>
                        
                        <div className="mt-2 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                          {user.celular && (
                            <div className="flex items-center">
                              <Phone className="mr-2" size={16} />
                              <span>{user.celular}</span>
                            </div>
                          )}
                          {user.id_telegram && (
                            <div className="flex items-center">
                              <Mail className="mr-2" size={16} />
                              <span>@{user.id_telegram}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-end gap-2">
                      <UserEmailsModal userId={user.id} userName={user.usuario} />
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => openDeleteDialog(user)}
                        className="flex items-center gap-1"
                      >
                        <Trash2 className="h-4 w-4" />
                        Eliminar
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>

        {showUsuariosModal && (
          <UsuariosModal
            isOpen={showUsuariosModal}
            onClose={() => setShowUsuariosModal(false)}
            usuarios={usuarios}
          />
        )}
      </Card>

      {/* Diálogo de confirmación para eliminar usuario */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro de eliminar este usuario?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El usuario {userToDelete?.usuario} será eliminado permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteUser}
              className="bg-red-600 hover:bg-red-700"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
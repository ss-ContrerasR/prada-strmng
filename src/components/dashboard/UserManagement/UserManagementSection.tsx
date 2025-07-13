'use client';

import { useState, useEffect } from 'react';
import {
  Card, CardHeader, CardTitle, CardContent, CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Mail, ClipboardList, RefreshCcw, Phone, Search, X, Users,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { UsuariosModal } from '@/components/dashboard/UsuariosModal';
import { UserEmailsModal } from '@/components/dashboard/UserEmailsModal';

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

interface Correo {
  id: number;
  correo: string;
  dueno: number;
}

interface Props {
  userId?: number | string | null;
}

export const UserManagementSection = ({ userId }: Props) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [correos, setCorreos] = useState<Correo[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUsuariosModal, setShowUsuariosModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [visibleCount, setVisibleCount] = useState(10);

  const fetchData = async () => {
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
      setCorreos(data.cuentas || []);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  const filtered = usuarios.filter(u =>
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

  function UserRoleBadge({ dueno, cliente, administrator }: { dueno: boolean; cliente: boolean; administrator: boolean }) {
    return (
      <div className="flex flex-wrap gap-1 mt-1">
        {dueno && <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2 py-1 rounded">Dueño</span>}
        {cliente && <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">Cliente</span>}
        {administrator && <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">Admin</span>}
      </div>
    );
  }

  return (
    <Card className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border shadow-xl">
      <CardHeader className="py-5 flex justify-between items-center">
        <div>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Users /> Gestión de Usuarios
          </CardTitle>
          <CardDescription>Administra usuarios y correos asociados.</CardDescription>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowUsuariosModal(true)} variant="outline">
            <ClipboardList className="mr-2" /> Ver Todos
          </Button>
          <Button onClick={fetchData} disabled={refreshing} variant="outline">
            <RefreshCcw className={`${refreshing ? 'animate-spin' : ''} mr-2`} /> Recargar
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="relative mb-6">
          <Search className="absolute top-3 left-3 text-slate-400" />
          <Input
            placeholder="Buscar por nombre, teléfono o telegram..."
            className="pl-10 h-10"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(10);
            }}
          />
          {searchTerm && (
            <Button size="icon" onClick={() => setSearchTerm('')} className="absolute top-2 right-2">
              <X />
            </Button>
          )}
        </div>

        <div
          className="max-h-[600px] overflow-y-auto pr-1"
          onScroll={handleScroll}
        >
          {isLoading ? (
            [...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-20 w-full mb-4 rounded" />
            ))
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-600">{error}</p>
              <Button onClick={fetchData}>Reintentar</Button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-10">
              <p>No se encontraron usuarios.</p>
            </div>
          ) : (
            filtered.slice(0, visibleCount).map((user) => (
              <div
                key={user.id}
                className="mb-4 p-4 border rounded-lg bg-white dark:bg-slate-800 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-lg">{user.usuario}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      <Phone className="inline mr-1" size={14} />
                      {user.celular || '—'} &nbsp;&nbsp;
                      <Mail className="inline mr-1" size={14} />
                      @{user.id_telegram || '—'}
                    </p>
                    <UserRoleBadge
                      dueno={user.dueno}
                      cliente={user.cliente}
                      administrator={user.administrator}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <UserEmailsModal userId={user.id} userName={user.usuario} />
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
  );
};

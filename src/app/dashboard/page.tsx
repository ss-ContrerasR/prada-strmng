'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import HeaderSection from '@/components/dashboard/HeaderSection';
import { StatCard } from '@/components/dashboard/StatCard';
import { AddUserSection } from '@/components/dashboard/AddUserSection';
import { UserManagementSection } from '@/components/dashboard/UserManagement/UserManagementSection';
import { SearchCard } from '@/components/dashboard/SearchCard';
import { UserEditSection } from '@/components/dashboard/UserEditSection';
import { PlatformKeyItem } from '@/components/dashboard/PlatformKeyItem';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import {
  LayoutPanelLeft,
  CircleUserRound,
} from 'lucide-react';
import { ThemeProvider } from 'next-themes';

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

interface Cuenta {
  id: number;
  correo: string;
  usuarios: string;
}

function Dashboard() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) throw new Error('No userId found in localStorage');
        const res = await fetch(`https://backcode.space/menu/${userId}`);
        if (!res.ok) throw new Error('Error al obtener datos del servidor');
        const data = await res.json();
        setUsuarios(data.usuarios || []);
        setCuentas(data.cuentas || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const totalAdministradores = usuarios.filter((u) => u.administrator).length;
  const totalCuentas = cuentas.length;

  const filtered = usuarios
    .filter(
      (u) =>
        u.usuario.toLowerCase().includes(search.toLowerCase()) ||
        u.celular?.includes(search) ||
        u.id_telegram?.toLowerCase().includes(search)
    )
    .sort((a, b) => a.usuario.localeCompare(b.usuario));

  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 p-4 sm:p-6 md:p-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-8">
          <HeaderSection />

          {/* Estadísticas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Clientes con Panel"
              value={isLoading ? '...' : totalAdministradores.toString()}
              icon={
                <LayoutPanelLeft className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              }
            />
            <div onClick={() => setModalOpen(true)} className="cursor-pointer">
              <StatCard
                title="Cuentas en el Sistema"
                value={isLoading ? '...' : totalCuentas.toString()}
                icon={
                  <CircleUserRound className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                }
              />
            </div>
          </div>

          {/* Contenido principal */}
          <div className="flex flex-col lg:flex-row lg:space-x-6 gap-6">
            {/* Sección principal */}
            <div className="flex flex-col space-y-6 lg:flex-1 lg:max-w-[66%]">
              <AddUserSection />
              <UserManagementSection />
            </div>

            {/* Sidebar */}
            <div className="flex flex-col space-y-6 lg:flex-1 lg:max-w-[34%]">
              <SearchCard />
              <UserEditSection />
              <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                    Palabras Clave por Plataforma
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <PlatformKeyItem platform="Netflix" />
                  <PlatformKeyItem platform="Disney+" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de usuarios */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Lista de Usuarios</DialogTitle>
          </DialogHeader>

          <div className="mb-4">
            <Input
              placeholder="Buscar por nombre, teléfono o telegram"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <ScrollArea className="h-[60vh] pr-2">
            <table className="w-full text-sm border rounded overflow-hidden">
              <thead className="bg-gray-100 dark:bg-slate-800">
                <tr>
                  <th className="text-left p-2">Nombre</th>
                  <th className="text-left p-2">Teléfono</th>
                  <th className="text-left p-2">Telegram</th>
                  <th className="text-left p-2">Roles</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center p-4">
                      No se encontraron usuarios.
                    </td>
                  </tr>
                ) : (
                  filtered.slice(0, 10).map((u) => (
                    <tr
                      key={u.id}
                      className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      <td className="p-2 font-medium">{u.usuario}</td>
                      <td className="p-2">{u.celular || '—'}</td>
                      <td className="p-2">{u.id_telegram || '—'}</td>
                      <td className="p-2">
                        {u.dueno && (
                          <span className="text-amber-600 mr-2">Dueño</span>
                        )}
                        {u.cliente && (
                          <span className="text-blue-600 mr-2">Cliente</span>
                        )}
                        {u.administrator && (
                          <span className="text-green-600">Admin</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </ThemeProvider>
  );
}

export default Dashboard;

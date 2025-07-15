'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
  RefreshCw,
} from 'lucide-react'; // Añadimos RefreshCw
import { ThemeProvider } from 'next-themes';
import { Button } from '@/components/ui/button'; // Añadimos Button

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
  const [isRefreshing, setIsRefreshing] = useState(false); // Nuevo estado para el spinner
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');

  const fetchData = async () => {
    try {
      setIsLoading(true);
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
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Función para manejar la recarga
  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchData();
  };

  const totalAdministradores = usuarios.filter((u) => u.administrator).length;
  const totalCuentas = cuentas.length;

  const cuentasFiltradas = cuentas
    .filter((c) => c.correo.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.correo.localeCompare(b.correo));

  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 p-4 sm:p-6 md:p-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-8">
          <HeaderSection />

          {/* Sección de estadísticas con botón de recarga */}
          <div className="flex justify-between items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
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
          </div>

          {/* Contenido principal */}
          <div className="flex flex-col lg:flex-row lg:space-x-6 gap-6">
            <div className="flex flex-col space-y-6 lg:flex-1 lg:max-w-[66%]">
              <AddUserSection />
              <UserManagementSection />
            </div>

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

      {/* Modal de correos */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Correos en el Sistema</DialogTitle>
            <DialogDescription>Lista de correos vinculados a tu usuario</DialogDescription>
          </DialogHeader>

          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <Input
              placeholder="Buscar por correo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-grow"
            />
            <Button
              onClick={handleRefresh}
              disabled={isRefreshing}
              variant="default"
              size="sm"
              className="flex items-center gap-2"
            >
              {isRefreshing ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              Recargar
            </Button>
          </div>

          <ScrollArea className="h-[60vh] pr-2">
            <table className="w-full text-sm border rounded overflow-hidden">
              <thead className="bg-gray-100 dark:bg-slate-800">
                <tr>
                  <th className="text-left p-2">Correo</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td className="text-center p-4">Cargando cuentas...</td>
                  </tr>
                ) : cuentasFiltradas.length === 0 ? (
                  <tr>
                    <td className="text-center p-4">No se encontraron cuentas.</td>
                  </tr>
                ) : (
                  cuentasFiltradas.map((cuenta) => (
                    <tr
                      key={cuenta.id}
                      className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      <td className="p-2 font-medium">{cuenta.correo}</td>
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
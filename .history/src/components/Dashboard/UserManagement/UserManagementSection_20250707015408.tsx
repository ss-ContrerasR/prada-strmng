'use client';

import { useState, useEffect } from 'react';
import {
  ClipboardList,
  Eye,
  RefreshCcw,
  Mail,
  Crown,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { CorreosModal } from "@/components/dashboard/CorreosModal";
import { VerTodosLosCorreosModal } from "@/components/dashboard/ShowAllMails";
import { UsuariosModal } from "@/components/dashboard/UsuariosModal";

interface Usuario {
  id: number;
  usuario: string;
  contrasena: string;
  id_telegram: string;
  administrator: boolean;
  cliente: boolean;
  celular: string;
  dueno: boolean;
}

interface Cuenta {
  id: number;
  correo: string;
  dueno: number;
}

export const UserManagementSection = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);
  const [showAllCorreosModal, setShowAllCorreosModal] = useState(false);
  const [showUsuariosModal, setShowUsuariosModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const userId = localStorage.getItem('userId');
  if (!userId) {
    return <p className="text-red-500">Por favor, inicia sesión.</p>;
  }

  const fetchData = async () => {
    setRefreshing(true);
    try {
      const res = await fetch(`http://3.135.185.205:8000/menu/${userId}`);
      if (!res.ok) throw new Error('Error al obtener datos.');
      const data = await res.json();
      setUsuarios(data.usuarios);
      setCuentas(data.cuentas);
    } catch (e) {
      console.error(e);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const correosAsociados = (uid: number) =>
    cuentas.filter(c => c.dueno === uid);

  return (
    <Card className="w-full bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <CardTitle className="text-lg font-bold">Gestión de Usuarios</CardTitle>
            <CardDescription>Administra usuarios y sus correos asociados</CardDescription>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowUsuariosModal(true)}>
              <ClipboardList className="h-4 w-4 mr-2" />
              Mostrar Todo
            </Button>
            <Button variant="outline" onClick={() => setShowAllCorreosModal(true)}>
              <Eye className="h-4 w-4 mr-2" />
              Ver Todos los Correos
            </Button>
            <Button onClick={fetchData} variant="default" disabled={refreshing}>
              {refreshing ? (
                <span className="flex items-center gap-2">
                  <RefreshCcw className="animate-spin h-4 w-4" />
                  Actualizando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <RefreshCcw className="h-4 w-4" />
                  Recargar Tabla
                </span>
              )}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="overflow-auto">
        <table className="min-w-full text-sm mt-4">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              <th className="text-left px-4 py-2">Usuario</th>
              <th className="text-center px-4 py-2">Rol</th>
              <th className="text-center px-4 py-2">Correos</th>
              <th className="text-center px-4 py-2">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-slate-700">
            {usuarios.map(u => (
              <tr key={u.id}>
                <td className="px-4 py-2">{u.usuario}</td>
                <td className="text-center px-4 py-2">
                  <div className="flex justify-center gap-2">
                    {u.dueno && <Crown className="text-yellow-500 w-4 h-4" />}
                    {u.cliente && <Building2 className="text-blue-500 w-4 h-4" />}
                    {u.administrator && <ShieldCheck className="text-purple-500 w-4 h-4" />}
                  </div>
                </td>
                <td className="text-center px-4 py-2">{correosAsociados(u.id).length}</td>
                <td className="text-center px-4 py-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-purple-600 hover:bg-purple-100 dark:hover:bg-purple-900"
                    onClick={() => setSelectedUser(u)}
                  >
                    <Mail className="w-4 h-4 mr-1" />
                    Ver Correos
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>

      {selectedUser && (
        <CorreosModal
          isOpen={!!selectedUser}
          onClose={() => setSelectedUser(null)}
          usuario={selectedUser}
          cuentas={correosAsociados(selectedUser.id)}
          reload={fetchData}
        />
      )}

      {showAllCorreosModal && (
        <VerTodosLosCorreosModal
          isOpen={showAllCorreosModal}
          onClose={() => setShowAllCorreosModal(false)}
          cuentas={cuentas}
        />
      )}

      {showUsuariosModal && (
        <UsuariosModal
          isOpen={showUsuariosModal}
          onClose={() => setShowUsuariosModal(false)}
          usuarios={usuarios}
          correosAsociados={(uid:any) => correosAsociados(uid).map(c => ({
            id: c.id,
            correo: c.correo,
            usuarioId: c.dueno,
          }))}
        />
      )}
    </Card>
  );
};

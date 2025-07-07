'use client';
import { useState, useEffect } from 'react';
import {
  Card, CardHeader, CardTitle, CardContent, CardDescription
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
  Mail, UserCheck, ClipboardList, RefreshCcw
} from 'lucide-react';
import { UsuariosModal } from '@/components/dashboard/UsuariosModal';
import { CorreosModal } from '@/components/dashboard/CorreosModal';
import { VerTodosLosCorreosModal } from '@/components/dashboard/ShowAllMails';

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

interface CorreoConUsuarioId {
  id: number;
  correo: string;
  usuarioId: number;
}

export const UserManagementSection = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [correos, setCorreos] = useState<Correo[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUsuariosModal, setShowUsuariosModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);
  const [showAllCorreosModal, setShowAllCorreosModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const itemsPerPage = 5;

  const fetchData = async () => {
    setRefreshing(true);
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) throw new Error('No session found.');
      const res = await fetch(`http://3.135.185.205:8000/menu/${userId}`);
      if (!res.ok) throw new Error('Error al obtener datos');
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
  }, []);

  const filteredUsers = usuarios.filter(u =>
    u.usuario.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const paginatedUsers = filteredUsers.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const correosAsociados = (id: number): CorreoConUsuarioId[] =>
    correos
      .filter(c => c.dueno === id)
      .map(c => ({
        id: c.id,
        correo: c.correo,
        usuarioId: c.dueno,
      }));

  return (
    <Card className="bg-white dark:bg-slate-900 shadow-xl">
      <CardHeader className="flex justify-between items-center py-4">
        <div>
          <CardTitle className="text-2xl">
            <UserCheck className="inline-block mr-2" /> Gestión de Usuarios
          </CardTitle>
          <CardDescription>Gestiona usuarios y correos</CardDescription>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowUsuariosModal(true)}><ClipboardList /> Mostrar Todo</Button>
          {/* <Button onClick={() => setShowAllCorreosModal(true)}><Mail /> Ver Correos</Button> */}
          <Button onClick={fetchData} disabled={refreshing}>
            {refreshing ? <RefreshCcw className="animate-spin" /> : <RefreshCcw />} Recargar
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="relative mb-4 max-w-md mx-auto">
          <Mail className="absolute left-3 top-2 text-slate-400" />
          <Input
            placeholder="Buscar usuarios..."
            className="pl-10 m"
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(0); }}
          />
        </div>

        {isLoading ? (
          <p className="text-center">Cargando...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <div className="space-y-4">
            {paginatedUsers.map(u => (
              <motion.div key={u.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded shadow">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">{u.usuario}</h3>
                    <p className="text-sm text-slate-500">{u.celular} • {u.id_telegram}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <UserRoleBadge dueno={u.dueno} cliente={u.cliente} administrator={u.administrator} />
                    <Button size="sm" variant="ghost" onClick={() => setSelectedUser(u)}>
                      <Mail /> {correosAsociados(u.id).length}
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
            <div className="flex justify-between mt-4">
              <Button disabled={currentPage === 0} onClick={() => setCurrentPage(p => p - 1)}>Anterior</Button>
              <Button disabled={currentPage >= totalPages - 1} onClick={() => setCurrentPage(p => p + 1)}>Siguiente</Button>
            </div>
          </div>
        )}
      </CardContent>

      {showUsuariosModal && (
        <UsuariosModal
          isOpen={showUsuariosModal}
          onClose={() => setShowUsuariosModal(false)}
          usuarios={usuarios}
          correosAsociados={correosAsociados}
        />
      )}

      {selectedUser && (
        <CorreosModal
          isOpen={!!selectedUser}
          onClose={() => setSelectedUser(null)}
          usuario={selectedUser}
          cuentas={correosAsociados(selectedUser.id).map(c => ({
            id: c.id,
            correo: c.correo,
            dueno: c.usuarioId
          }))}
          reload={fetchData}
        />
      )}

      {showAllCorreosModal && (
        <VerTodosLosCorreosModal
          isOpen={showAllCorreosModal}
          onClose={() => setShowAllCorreosModal(false)}
          cuentas={correos}
        />
      )}
    </Card>
  );
};

function UserRoleBadge({ dueno, cliente, administrator }: { dueno: boolean, cliente: boolean, administrator: boolean }) {
  return (
    <div className="flex gap-1">
      {dueno && <span className="px-2 py-1 bg-amber-200 rounded text-xs">Dueño</span>}
      {cliente && <span className="px-2 py-1 bg-blue-200 rounded text-xs">Cliente</span>}
      {administrator && <span className="px-2 py-1 bg-green-200 rounded text-xs">Admin</span>}
    </div>
  );
}

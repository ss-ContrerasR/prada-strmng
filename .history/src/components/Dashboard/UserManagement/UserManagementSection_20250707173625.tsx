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
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/40 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 py-6">
        <div>
          <CardTitle className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <UserCheck className="h-6 w-6 text-purple-600" />
            Gestión de Usuarios
          </CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Gestiona usuarios y correos
          </CardDescription>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setShowUsuariosModal(true)} className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4" /> Mostrar Todo
          </Button>
          <Button variant="outline" onClick={fetchData} disabled={refreshing} className="flex items-center gap-2">
            <RefreshCcw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} /> Recargar
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="relative mb-6 max-w-xl mx-auto">
          <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 dark:text-slate-500" />
          <Input
            placeholder="Buscar usuarios..."
            className="pl-10 h-11 text-base"
            value={searchTerm}
            onChange={e => {
              setSearchTerm(e.target.value);
              setCurrentPage(0);
            }}
          />
        </div>

        {isLoading ? (
          <p className="text-center text-slate-600 dark:text-slate-400">Cargando...</p>
        ) : error ? (
          <p className="text-center text-red-600 dark:text-red-400">{error}</p>
        ) : (
          <div className="space-y-4">
            {paginatedUsers.map(u => (
              <motion.div
                whileHover={{ scale: 1.01 }}
                key={u.id}
                className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-600 rounded-xl shadow"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-white">{u.usuario}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      <span>Celular:</span>{u.celular} || Telegram: {u.id_telegram}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <UserRoleBadge dueno={u.dueno} cliente={u.cliente} administrator={u.administrator} />
                    {/* <Button size="sm" variant="ghost" onClick={() => setSelectedUser(u)} className="flex items-center gap-1">
                      <Mail className="h-4 w-4" /> {correosAsociados(u.id).length}
                    </Button> */}
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="flex justify-between items-center mt-6">
              <Button variant="outline" disabled={currentPage === 0} onClick={() => setCurrentPage(p => p - 1)}>
                Anterior
              </Button>
              <span className="text-slate-600 dark:text-slate-400 text-sm">
                Página {currentPage + 1} de {totalPages}
              </span>
              <Button
                variant="outline"
                disabled={currentPage >= totalPages - 1}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                Siguiente
              </Button>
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
      {dueno && (
        <span className="px-2 py-1 text-xs rounded bg-amber-200 text-amber-900 dark:bg-amber-500/30 dark:text-amber-300">
          Dueño
        </span>
      )}
      {cliente && (
        <span className="px-2 py-1 text-xs rounded bg-blue-200 text-blue-900 dark:bg-blue-500/30 dark:text-blue-300">
          Cliente
        </span>
      )}
      {administrator && (
        <span className="px-2 py-1 text-xs rounded bg-green-200 text-green-900 dark:bg-green-500/30 dark:text-green-300">
          Admin
        </span>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import {
  Crown,
  User,
  Mail,
  Building2,
  ClipboardList,
  UserCheck,
  ShieldCheck,
  RefreshCcw,
  Eye
} from 'lucide-react';

import { CorreosModal } from "@/components/CorreosModal";
import { VerTodosLosCorreosModal } from "@/components/dashboard/VerTodosLosCorreosModal";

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
  dueno: number;
}

export const UserManagementSection = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);
  const [showCorreoModal, setShowCorreoModal] = useState(false);
  const [showAllCorreosModal, setShowAllCorreosModal] = useState(false);

  const itemsPerPage = 5;

  const fetchData = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setError('No se encontró ID de usuario. Por favor, inicia sesión.');
      return;
    }

    try {
      setRefreshing(true);
      const res = await fetch(`http://3.135.185.205:8000/menu/${userId}`);
      if (!res.ok) throw new Error('Error al obtener datos');
      const data = await res.json();

      setUsuarios(data.usuarios || []);
      setCuentas(data.cuentas || []);
      setError('');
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

  const filteredUsers = searchTerm
    ? usuarios.filter(user =>
      user.usuario.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : usuarios;

  const paginatedUsers = filteredUsers.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const correosAsociados = (userId: number) => {
    return cuentas.filter(c => c.dueno === userId).map(c => ({
      ...c,
      usuarioId: c.dueno
    }));
  };

  const UserRoleBadge = ({ dueno, cliente, administrator }: { dueno: boolean; cliente: boolean; administrator: boolean }) => (
    <div className="flex gap-2 flex-wrap">
      {dueno && (
        <span className="flex items-center gap-1 px-2 py-1 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-full text-sm">
          <Crown className="h-4 w-4" />
          Dueño
        </span>
      )}
      {cliente && (
        <span className="flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm">
          <Building2 className="h-4 w-4" />
          Cliente
        </span>
      )}
      {administrator && (
        <span className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-sm">
          <ShieldCheck className="h-4 w-4" />
          Admin
        </span>
      )}
    </div>
  );

  return (
    <Card className="bg-white dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100 border shadow-xl max-w-full">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <CardTitle className="text-2xl flex items-center gap-2 text-purple-700 dark:text-purple-400">
              <UserCheck className="h-6 w-6" />
              Gestión de Usuarios
            </CardTitle>
            <CardDescription className="text-slate-500 dark:text-slate-300 mt-1">
              Administra roles, correos y accesos
            </CardDescription>
          </div>
          <div className="flex gap-2">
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

      <CardContent className="space-y-6">
        <div className="relative max-w-md mx-auto">
          <Mail className="absolute left-3 top-1.5 text-slate-400 dark:text-slate-300" />
          <Input
            placeholder="Buscar usuarios..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(0);
            }}
          />
        </div>

        {isLoading ? (
          <p className="text-center text-slate-500 dark:text-slate-300">Cargando usuarios...</p>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : (
          <div className="space-y-4">
            {paginatedUsers.map((user) => (
              <motion.div
                key={user.id}
                whileHover={{ scale: 1.01 }}
                className="p-4 bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-lg shadow hover:shadow-lg"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-md">
                      <User className="text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{user.usuario}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-300">
                        Celular: {user.celular} — Telegram: {user.id_telegram}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <UserRoleBadge
                      dueno={user.dueno}
                      cliente={user.cliente}
                      administrator={user.administrator}
                    />
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-purple-600 dark:text-purple-300"
                      onClick={() => {
                        setSelectedUser(user);
                        setShowCorreoModal(true);
                      }}
                    >
                      <Mail className="h-4 w-4 mr-1" />
                      {correosAsociados(user.id).length} correo(s)
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="flex justify-between pt-4">
              <Button
                disabled={currentPage === 0}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
              >
                Anterior
              </Button>
              <Button
                disabled={currentPage >= totalPages - 1}
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1))}
              >
                Siguiente
              </Button>
            </div>
          </div>
        )}
      </CardContent>

      {selectedUser && (
        <CorreosModal
          isOpen={showCorreoModal}
          onClose={() => setShowCorreoModal(false)}
          usuario={selectedUser}
          cuentas={correosAsociados(selectedUser.id)}
          reload={fetchData}
        />
      )}

      <VerTodosLosCorreosModal
        isOpen={showAllCorreosModal}
        onClose={() => setShowAllCorreosModal(false)}
        cuentas={cuentas}
      />
    </Card>
  );
};

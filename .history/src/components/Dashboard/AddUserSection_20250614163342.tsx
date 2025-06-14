'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Dialog } from '@headlessui/react';
import {
  Crown, User, Mail, Building2, ClipboardList, X,
  BadgeCheck, UserCheck, Briefcase, Plus, Trash,
  ShieldOff, ShieldCheck
} from 'lucide-react';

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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 5;

  const fetchData = async () => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://3.135.185.205:8000/menu/1';

    try {
      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error('Error al obtener datos');
      const data = await res.json();
      setUsuarios(data.usuarios || []);
      setCuentas(data.cuentas || []);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredUsers = useMemo(() => {
    return searchTerm
      ? usuarios.filter(user =>
        user.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.celular.includes(searchTerm) ||
        user.id_telegram.includes(searchTerm)
      )
      : usuarios;
  }, [usuarios, searchTerm]);

  const paginatedUsers = filteredUsers.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const correosPorUsuario = useMemo(() => {
    return cuentas.reduce((acc, cuenta) => {
      if (!acc[cuenta.dueno]) acc[cuenta.dueno] = [];
      acc[cuenta.dueno].push(cuenta);
      return acc;
    }, {} as Record<number, Cuenta[]>);
  }, [cuentas]);

  const UserRoleBadge = ({ dueno, cliente, administrator }: Usuario) => (
    <div className="flex gap-2 flex-wrap">
      {dueno && (
        <span className="flex items-center gap-1 px-2 py-1 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-full text-sm">
          <Crown className="h-4 w-4" /> Dueño
        </span>
      )}
      {cliente && (
        <span className="flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm">
          <Building2 className="h-4 w-4" /> Cliente
        </span>
      )}
      {administrator && (
        <span className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-sm">
          <ShieldCheck className="h-4 w-4" /> Admin
        </span>
      )}
      {!dueno && !cliente && !administrator && (
        <span className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm">
          <User className="h-4 w-4" /> Usuario
        </span>
      )}
    </div>
  );

  return (
    <Card className="bg-white/90 dark:bg-slate-900 backdrop-blur border shadow-xl max-w-full">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <CardTitle className="text-2xl flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <UserCheck className="h-6 w-6" />
              Gestión de Usuarios
            </CardTitle>
            <CardDescription className="text-slate-500 dark:text-slate-400 mt-1">
              Administra roles, correos y accesos de usuarios
            </CardDescription>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="bg-purple-600 hover:bg-purple-700 text-white">
            <ClipboardList className="h-4 w-4 mr-2" />
            Mostrar Todo
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="relative max-w-md mx-auto">
          <Mail className="absolute left-3 top-2 text-slate-400 dark:text-slate-500" />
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
          <p className="text-center text-slate-500 dark:text-slate-400">Cargando usuarios...</p>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : (
          <div className="space-y-4">
            {paginatedUsers.map((user) => (
              <motion.div
                key={user.id}
                whileHover={{ scale: 1.01 }}
                className="p-4 bg-white dark:bg-slate-800 border rounded-lg shadow hover:shadow-lg"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-md">
                      <User className="text-purple-600 dark:text-purple-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg dark:text-white">{user.usuario}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Celular: {user.celular} — Telegram: {user.id_telegram}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <UserRoleBadge {...user} />
                    <Button size="sm" variant="ghost">
                      <Mail className="h-4 w-4 mr-1" />
                      {correosPorUsuario[user.id]?.length || 0} correo(s)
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

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
        <div className="fixed inset-0 flex items-center justify-center p-4 overflow-auto z-50">
          <Dialog.Panel className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-xl shadow-xl p-6">
            <div className="flex justify-between mb-6">
              <Dialog.Title className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-purple-600 dark:text-purple-300" />
                Lista Completa de Usuarios
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                Vista completa de usuarios registrados con detalles de roles y correos.
              </Dialog.Description>
              <button onClick={() => setIsModalOpen(false)}>
                <X className="h-6 w-6 text-slate-600 dark:text-slate-300" />
              </button>
            </div>

            <table className="w-full table-auto text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-2 text-left">ID</th>
                  <th className="px-4 py-2 text-left">Usuario</th>
                  <th className="px-4 py-2 text-center">Dueño</th>
                  <th className="px-4 py-2 text-center">Cliente</th>
                  <th className="px-4 py-2 text-center">Administrador</th>
                  <th className="px-4 py-2 text-center">Correos</th>
                  <th className="px-4 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {usuarios.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-2">{u.id}</td>
                    <td className="px-4 py-2">{u.usuario}</td>
                    <td className="px-4 py-2 text-center">
                      {u.dueno ? <BadgeCheck className="text-green-500 mx-auto" /> : <X className="text-red-400 mx-auto" />}
                    </td>
                    <td className="px-4 py-2 text-center">
                      {u.cliente ? <Briefcase className="text-blue-500 mx-auto" /> : <X className="text-red-400 mx-auto" />}
                    </td>
                    <td className="px-4 py-2 text-center">
                      {u.administrator ? <ShieldCheck className="text-green-500 mx-auto" /> : <X className="text-red-400 mx-auto" />}
                    </td>
                    <td className="px-4 py-2 text-center space-y-1">
                      {(correosPorUsuario[u.id] || []).map((c) => (
                        <div key={c.id} className="flex items-center justify-between gap-2">
                          <span>{c.correo}</span>
                          <Button size="icon" variant="ghost" className="text-red-500 hover:bg-red-100 dark:hover:bg-red-900" onClick={() => alert("Eliminar correo próximamente")}>
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-purple-600 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-900 mt-2"
                        onClick={() => alert("Funcionalidad añadir correo próximamente")}
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Añadir correo
                      </Button>
                    </td>
                    <td className="px-4 py-2 space-x-2 text-center">
                      <Button size="icon" variant="ghost" onClick={() => alert("Cambiar rol próximamente")}>
                        <ShieldCheck className="h-5 w-5" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => alert("Revocar rol próximamente")}>
                        <ShieldOff className="h-5 w-5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Card>
  );
};

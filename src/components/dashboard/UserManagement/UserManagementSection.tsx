'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Dialog } from '@headlessui/react';
import {
  Crown,
  User,
  Mail,
  Building2,
  ClipboardList,
  ArrowRight,
  X,
  BadgeCheck,
  UserCheck,
  Briefcase
} from 'lucide-react';

interface User {
  id: number;
  usuario: string;
  correo: string;
  dueno: boolean;
  cliente: boolean;
}

export const UserManagementSection = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://3.135.185.205:8000/usuarios/', {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          mode: 'cors'
        });

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
        }

        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
          throw new TypeError('La respuesta no es JSON');
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido al cargar usuarios');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.correo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const UserRoleBadge = ({ dueno, cliente }: { dueno: boolean; cliente: boolean }) => (
    <div className="flex gap-2 flex-wrap">
      {dueno && (
        <span className="flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-sm whitespace-nowrap">
          <Crown className="h-4 w-4" />
          Dueño
        </span>
      )}
      {cliente && (
        <span className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-sm whitespace-nowrap">
          <Building2 className="h-4 w-4" />
          Cliente
        </span>
      )}
      {!dueno && !cliente && (
        <span className="flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-700 rounded-full text-sm whitespace-nowrap">
          <User className="h-4 w-4" />
          Usuario
        </span>
      )}
    </div>
  );

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow max-w-full">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <UserCheck className="h-7 w-7 text-purple-600" />
              Gestión de Usuarios
            </CardTitle>
            <CardDescription className="text-slate-500 pl-0 sm:pl-10">
              Administra los roles y permisos de los usuarios del sistema
            </CardDescription>
          </div>
          <Button 
            onClick={() => setIsModalOpen(true)} 
            className="bg-purple-600 hover:bg-purple-700 text-white whitespace-nowrap"
          >
            <ClipboardList className="mr-2 h-4 w-4" />
            Mostrar Todo
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="relative group max-w-md mx-auto sm:mx-0">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-purple-500" />
          </div>
          <Input
            placeholder="Buscar usuarios..."
            className="pl-10 border-slate-300 bg-white shadow-sm h-11 text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {isLoading ? (
          <div className="text-center py-8 text-slate-500">
            <div className="animate-pulse flex flex-col items-center space-y-2">
              <div className="h-4 w-32 bg-slate-200 rounded"></div>
              <div className="h-4 w-48 bg-slate-200 rounded"></div>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-8 text-red-500 flex flex-col items-center">
            <X className="h-8 w-8 mb-2" />
            {error}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <motion.div
                key={user.id}
                whileHover={{ scale: 1.01 }}
                className="p-4 bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200/40 shadow-sm hover:border-purple-200/60 transition-all max-w-full"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                      <User className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-800 truncate">{user.usuario}</h3>
                      <p className="text-sm text-slate-500 flex items-center gap-1 truncate">
                        <Mail className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate">{user.correo}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-wrap">
                    <UserRoleBadge dueno={user.dueno} cliente={user.cliente} />
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-slate-600 hover:bg-slate-100 whitespace-nowrap"
                    >
                      <Briefcase className="h-4 w-4" />
                      <span className="ml-2">Gestionar</span>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>

      <Dialog
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4 overflow-auto">
          <Dialog.Panel className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
              <Dialog.Title className="text-2xl font-bold text-slate-800 flex items-center gap-2 whitespace-nowrap">
                <ClipboardList className="h-6 w-6 text-purple-600" />
                Lista Completa de Usuarios
              </Dialog.Title>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="h-6 w-6 text-slate-500" />
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full min-w-[600px] sm:min-w-full table-auto">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 text-left text-sm font-semibold text-slate-600">ID</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-sm font-semibold text-slate-600">Usuario</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-sm font-semibold text-slate-600">Correo</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-sm font-semibold text-slate-600">Dueño</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-sm font-semibold text-slate-600">Cliente</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-sm font-semibold text-slate-600">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 sm:px-6 py-3 text-sm font-medium text-slate-600">#{user.id}</td>
                      <td className="px-4 sm:px-6 py-3 text-sm font-medium text-slate-800 truncate max-w-[150px]">{user.usuario}</td>
                      <td className="px-4 sm:px-6 py-3 text-sm text-slate-600 truncate max-w-[200px]">{user.correo}</td>
                      <td className="px-4 sm:px-6 py-3 text-center">
                        {user.dueno ? (
                          <BadgeCheck className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-400 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 sm:px-6 py-3 text-center">
                        {user.cliente ? (
                          <Briefcase className="h-5 w-5 text-blue-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-400 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-purple-600 hover:bg-purple-50 whitespace-nowrap"
                        >
                          <ArrowRight className="h-4 w-4 mr-2" />
                          Detalles
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Card>
  );
};

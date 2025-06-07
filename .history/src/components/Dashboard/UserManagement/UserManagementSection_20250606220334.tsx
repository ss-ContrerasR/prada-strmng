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
  X,
  BadgeCheck,
  UserCheck,
  Briefcase,
  Plus,
  Trash,
  ShieldOff,
  ShieldCheck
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
  const [currentPage, setCurrentPage] = useState(1);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailMessage, setEmailMessage] = useState('');

  const pageSize = 5;

  const fetchData = async () => {
    try {
      const res = await fetch('http://3.135.185.205:8000/menu/1');
      if (!res.ok) throw new Error('Error al obtener datos');
      const data = await res.json();
      setUsuarios(data.usuarios);
      setCuentas(data.cuentas);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredUsers = usuarios.filter(user =>
    user.usuario.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedUsers = filteredUsers.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const correosAsociados = (userId: number) => cuentas.filter(c => c.dueno === userId);

  const handleEmailSend = () => {
    // lógica para enviar email aquí
    alert('Correo enviado: ' + emailMessage);
    setEmailMessage('');
    setEmailModalOpen(false);
  };

  const UserRoleBadge = ({ dueno, cliente, administrator }: { dueno: boolean; cliente: boolean; administrator: boolean }) => (
    <div className="flex gap-2 flex-wrap">
      {administrator && (
        <span className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">
          <ShieldCheck className="h-4 w-4" />
          Administrador
        </span>
      )}
      {dueno && (
        <span className="flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">
          <Crown className="h-4 w-4" />
          Dueño
        </span>
      )}
      {cliente && (
        <span className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
          <Building2 className="h-4 w-4" />
          Cliente
        </span>
      )}
    </div>
  );

  return (
    <Card className="bg-white/90 backdrop-blur-lg border shadow-xl max-w-full">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <CardTitle className="text-2xl flex items-center gap-2 text-purple-700">
              <UserCheck className="h-6 w-6" />
              Gestión de Usuarios
            </CardTitle>
            <CardDescription className="text-slate-500 mt-1">
              Administra roles, correos y accesos de usuarios
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setEmailModalOpen(true)} className="bg-sky-600 hover:bg-sky-700 text-white">
              <Mail className="h-4 w-4 mr-2" />
              Enviar Correo
            </Button>
            <Button onClick={() => setIsModalOpen(true)} className="bg-purple-600 hover:bg-purple-700 text-white">
              <ClipboardList className="h-4 w-4 mr-2" />
              Mostrar Todo
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="relative max-w-md mx-auto">
          <Mail className="absolute left-3 top-1.5 text-slate-400" />
          <Input
            placeholder="Buscar usuarios..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {isLoading ? (
          <p className="text-center text-slate-500">Cargando usuarios...</p>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : (
          <div className="space-y-4">
            {paginatedUsers.map((user) => (
              <motion.div
                key={user.id}
                whileHover={{ scale: 1.01 }}
                className="p-4 bg-white border rounded-lg shadow hover:shadow-lg"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-purple-100 rounded-md">
                      <User className="text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{user.usuario}</h3>
                      <p className="text-sm text-slate-500">
                        Celular: {user.celular} — Telegram: {user.id_telegram}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <UserRoleBadge dueno={user.dueno} cliente={user.cliente} administrator={user.administrator} />
                    <Button size="sm" variant="ghost">
                      <Mail className="h-4 w-4 mr-1" />
                      {correosAsociados(user.id).length} correo(s)
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Paginación */}
            <div className="flex justify-between items-center pt-4">
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                Anterior
              </Button>
              <span className="text-sm text-slate-600">
                Página {currentPage} de {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Siguiente
              </Button>
            </div>
          </div>
        )}
      </CardContent>

      {/* Modal para enviar correo */}
      <Dialog open={emailModalOpen} onClose={() => setEmailModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        <div className="fixed inset-0 flex items-center justify-center p-4 overflow-auto">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-xl shadow-xl p-6">
            <div className="flex justify-between mb-4">
              <Dialog.Title className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Mail className="h-5 w-5 text-sky-600" /> Enviar correo
              </Dialog.Title>
              <button onClick={() => setEmailModalOpen(false)}>
                <X className="h-5 w-5 text-slate-600" />
              </button>
            </div>
            <textarea
              rows={6}
              placeholder="Escribe tu mensaje aquí..."
              className="w-full p-3 border rounded-md text-sm"
              value={emailMessage}
              onChange={(e) => setEmailMessage(e.target.value)}
            />
            <Button className="mt-4 w-full bg-sky-600 text-white" onClick={handleEmailSend}>
              Enviar
            </Button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Card>
  );
};

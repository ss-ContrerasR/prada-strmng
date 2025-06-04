'use client';

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog } from '@headlessui/react';
import { Switch } from '@/components/ui/switch';
import {
  Crown, User, Mail, Building2, ClipboardList,
  ArrowRight, X, BadgeCheck, UserCheck,
  Briefcase, Trash2, PlusCircle, MailPlus
} from 'lucide-react';
import { motion } from 'framer-motion';

interface Usuario {
  id: number;
  usuario: string;
  contrasena: string;
  administrator: boolean;
  dueno: boolean;
  cliente: boolean;
  celular: string;
  id_telegram: string;
}

interface Cuenta {
  id: number;
  correo: string;
}

export default function UserManagementSection() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [emailModal, setEmailModal] = useState<{ open: boolean, userId: number | null }>({ open: false, userId: null });
  const [newEmail, setNewEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await fetch('http://3.135.185.205:8000/menu/1');
        const data = await response.json();
        setUsuarios(data.usuarios);
        setCuentas(data.cuentas);
      } catch (error) {
        console.error('Error al obtener datos del menú:', error);
      }
    };
    fetchMenuData();
  }, []);

  const handleAddEmail = async () => {
    if (!emailModal.userId || !newEmail.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('http://3.135.185.205:8000/cuentas/cuenta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo: newEmail.trim(), dueno: emailModal.userId }),
      });
      if (response.ok) {
        const newCuenta = await response.json();
        setCuentas((prev) => [...prev, newCuenta]);
        setNewEmail('');
        setEmailModal({ open: false, userId: null });
      }
    } catch (err) {
      console.error('Error al agregar correo:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsuarios = usuarios.filter((u) =>
    u.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cuentas.some((c) => c.correo.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const correosPorUsuario = (userId: number) => cuentas.filter(c => c.id === userId);

  return (
    <Card className="bg-white/90 shadow-xl p-6 rounded-2xl">
      <CardHeader className="flex justify-between items-center gap-3">
        <div>
          <CardTitle className="text-xl text-slate-800 flex items-center gap-2">
            <UserCheck className="text-purple-600" /> Gestión de Usuarios
          </CardTitle>
          <CardDescription className="text-slate-500">Administra accesos y correos</CardDescription>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="bg-purple-600 text-white hover:bg-purple-700">
          <ClipboardList className="mr-2 h-4 w-4" /> Ver Todo
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <Input
          placeholder="Buscar por usuario o correo..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md border-gray-300"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredUsuarios.map((user) => (
            <motion.div key={user.id} whileHover={{ scale: 1.02 }} className="p-4 bg-white border rounded-xl shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg text-slate-800">{user.usuario}</h3>
                  <p className="text-sm text-slate-500">Celular: {user.celular}</p>
                  <div className="flex gap-2 mt-2">
                    {user.dueno && <span className="px-2 py-1 text-sm bg-amber-100 text-amber-700 rounded-full">Dueño</span>}
                    {user.cliente && <span className="px-2 py-1 text-sm bg-blue-100 text-blue-700 rounded-full">Cliente</span>}
                    {!user.dueno && !user.cliente && <span className="px-2 py-1 text-sm bg-gray-100 text-gray-700 rounded-full">Usuario</span>}
                  </div>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <Switch defaultChecked={user.administrator} />
                  <span className="text-xs text-slate-500">Panel</span>
                </div>
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-sm font-medium text-slate-600">Correos:</p>
                {correosPorUsuario(user.id).map(correo => (
                  <div key={correo.id} className="flex justify-between text-sm text-slate-700">
                    <span>{correo.correo}</span>
                    <Trash2 className="h-4 w-4 text-red-500 cursor-pointer" />
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEmailModal({ open: true, userId: user.id })}
                className="mt-3 text-purple-600 hover:bg-purple-50"
              >
                <MailPlus className="h-4 w-4 mr-1" /> Agregar correo
              </Button>
            </motion.div>
          ))}
        </div>
      </CardContent>

      {/* Modal agregar correo */}
      <Dialog open={emailModal.open} onClose={() => setEmailModal({ open: false, userId: null })} className="fixed z-50 inset-0 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen px-4">
          <Dialog.Panel className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center">
              <Dialog.Title className="text-lg font-bold text-slate-800">Agregar Correo</Dialog.Title>
              <button onClick={() => setEmailModal({ open: false, userId: null })}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="mt-4 space-y-4">
              <Input
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
              />
              <Button onClick={handleAddEmail} disabled={loading} className="w-full bg-purple-600 text-white">
                {loading ? 'Agregando...' : 'Agregar Correo'}
              </Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Card>
  );
}

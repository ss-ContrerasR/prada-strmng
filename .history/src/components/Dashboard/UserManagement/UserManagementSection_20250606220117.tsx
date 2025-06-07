'use client';

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SettingsIcon, MailIcon } from '@/components/icons';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

type User = {
  id: string;
  usuario: string;
  celular: string;
  id_telegram: string;
  administrador: boolean;
  dueno: boolean;
  cliente: boolean;
};

const pageSize = 5;

export const UserManagementSection = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailMessage, setEmailMessage] = useState('');

  // ✅ Cargar y actualizar datos constantemente
  const fetchUsers = async () => {
    try {
      const res = await fetch('/usuarios'); // Reemplaza por tu endpoint real
      const data = await res.json();
      setUsers(data);
      setFilteredUsers(data);
    } catch (error) {
      toast.error('Error al cargar usuarios.');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const currentUsers = filteredUsers.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSearch = (value: string) => {
    const lower = value.toLowerCase();
    const result = users.filter(
      (u) =>
        u.usuario.toLowerCase().includes(lower) ||
        u.id_telegram.toLowerCase().includes(lower) ||
        u.celular.includes(lower)
    );
    setFilteredUsers(result);
    setCurrentPage(1);
  };

  const handleSaveUser = async () => {
    if (!editUser) return;
    try {
      const res = await fetch(`/usuarios/${editUser.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editUser),
      });

      if (res.ok) {
        toast.success('Usuario actualizado');
        await fetchUsers();
        setEditUser(null);
      } else {
        throw new Error();
      }
    } catch {
      toast.error('Error al actualizar el usuario');
    }
  };

  const handleEmailSend = () => {
    // Lógica real para enviar email
    toast.success('Correo enviado');
    setEmailMessage('');
    setEmailModalOpen(false);
  };

  return (
    <Card className="w-full bg-white/80 backdrop-blur-md border shadow-lg p-4">
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-purple-600" />
          Gestión de Usuarios
        </CardTitle>

        <Dialog open={emailModalOpen} onOpenChange={setEmailModalOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="text-sm flex items-center gap-2">
              <MailIcon className="w-4 h-4" /> Enviar correo
            </Button>
          </DialogTrigger>
          <DialogContent className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Redactar Correo</h2>
            <Textarea
              rows={6}
              placeholder="Escribe tu mensaje aquí..."
              value={emailMessage}
              onChange={(e) => setEmailMessage(e.target.value)}
            />
            <Button onClick={handleEmailSend} className="bg-purple-600 text-white w-full">
              Enviar
            </Button>
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent className="space-y-4 overflow-visible">
        <Input
          placeholder="Buscar por nombre, telegram o WhatsApp..."
          onChange={(e) => handleSearch(e.target.value)}
          className="h-10"
        />

        <div className="space-y-2">
          {currentUsers.map((user) => (
            <div
              key={user.id}
              className="flex justify-between items-center border rounded-lg p-3 shadow-sm bg-white hover:bg-slate-50 transition"
            >
              <div className="space-y-1">
                <p className="font-medium text-slate-800">{user.usuario}</p>
                <p className="text-sm text-slate-500">{user.celular} - {user.id_telegram}</p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline">
                    Editar
                  </Button>
                </DialogTrigger>
                <DialogContent className="space-y-4">
                  <h3 className="text-lg font-semibold">Editar Usuario</h3>
                  <Input
                    placeholder="Nombre"
                    value={editUser?.usuario || user.usuario}
                    onChange={(e) =>
                      setEditUser({ ...user, usuario: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Telegram"
                    value={editUser?.id_telegram || user.id_telegram}
                    onChange={(e) =>
                      setEditUser({ ...user, id_telegram: e.target.value })
                    }
                  />
                  <Input
                    placeholder="WhatsApp"
                    value={editUser?.celular || user.celular}
                    onChange={(e) =>
                      setEditUser({ ...user, celular: e.target.value })
                    }
                  />

                  {/* Exclusivo: solo un rol */}
                  <div className="space-y-2">
                    <label className="block font-medium">Tipo de Usuario</label>
                    <div className="flex gap-4">
                      {['administrador', 'dueno', 'cliente'].map((role) => (
                        <Button
                          key={role}
                          variant={
                            user[role as keyof User] ? 'default' : 'outline'
                          }
                          onClick={() =>
                            setEditUser({
                              ...user,
                              administrador: role === 'administrador',
                              dueno: role === 'dueno',
                              cliente: role === 'cliente',
                            })
                          }
                        >
                          {role.charAt(0).toUpperCase() + role.slice(1)}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full bg-purple-600 text-white"
                    onClick={handleSaveUser}
                  >
                    Guardar Cambios
                  </Button>
                </DialogContent>
              </Dialog>
            </div>
          ))}
        </div>

        {/* Pagination */}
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
            onClick={() =>
              setCurrentPage((p) => Math.min(totalPages, p + 1))
            }
            disabled={currentPage === totalPages}
          >
            Siguiente
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

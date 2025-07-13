'use client';

import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
// import { motion } from 'framer-motion';
import {
  Mail, PlusCircle
} from 'lucide-react';

const generatePassword = (length = 12) => {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
  return Array.from({ length }, () => charset[Math.floor(Math.random() * charset.length)]).join('');
};

interface Usuario {
  id: number;
  usuario: string;
  celular: string;
  id_telegram: string;
}

export default function AddUserSection() {
  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: '', telefono: '', telegramId: '', rol: 'cliente',
  });
  const [correos, setCorreos] = useState('');
  const [search, setSearch] = useState('');
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [duenoId, setDuenoId] = useState<number | null>(null);

  const usuarioId = typeof window !== 'undefined'
    ? JSON.parse(Cookies.get('auth') || '{}').user?.id
    : null;

  // Buscar usuarios por endpoint GET
  useEffect(() => {
    if (!search.trim() || !usuarioId) return setUsuarios([]);
    fetch(`https://backcode.space/menu/${usuarioId}`)
      .then(r => r.json())
      .then(d => setUsuarios(
        d.usuarios.filter((u: Usuario) =>
          u.usuario.toLowerCase().includes(search.toLowerCase())
         || u.celular.includes(search)
         || u.id_telegram.includes(search)
        )
      ))
      .catch(() => toast.error('Error cargando usuarios'));
  }, [search, usuarioId]);

  const crearUsuario = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usuarioId) return toast.error('No hay sesión activa');

    const password = generatePassword();
    const roles = {
      administrator: nuevoUsuario.rol === 'administrador',
      cliente: nuevoUsuario.rol === 'cliente',
      dueno: nuevoUsuario.rol === 'dueno',
    };
    const payload = {
      usuario: nuevoUsuario.nombre,
      contrasena: password,
      ...roles,
      id_telegram: nuevoUsuario.telegramId,
      celular: nuevoUsuario.telefono,
      creador: usuarioId,
    };

    try {
      const res = await fetch('https://backcode.space/usuarios/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) return toast.error(data?.detail || 'Error creando usuario');

      toast.success('Usuario creado correctamente');
      setNuevoUsuario({ nombre: '', telefono: '', telegramId: '', rol: 'cliente' });
    } catch {
      toast.error('Error inesperado al crear usuario');
    }
  };

  const asignarCorreos = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!duenoId) return toast.error('Selecciona un usuario primero');

    const lista = correos.trim().split(/\s+/);
    const fallos: string[] = [];

    await Promise.all(lista.map(async correo => {
      const res = await fetch('https://backcode.space/cuentas/cuenta/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, dueno: duenoId, usuarios: '' }),
      });
      if (!res.ok) fallos.push(correo);
    }));

    if (fallos.length > 0) toast.error(`No se asignaron: ${fallos.join(', ')}`);
    else {
      toast.success('Correos asignados correctamente');
      setCorreos('');
      setSearch('');
      setDuenoId(null);
      setUsuarios([]);
    }
  };

  return (
    <div className="space-y-8 mx-auto max-w-3xl p-4">
      {/* Crear usuario */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <PlusCircle className="text-purple-600" />
            Crear Usuario
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={crearUsuario} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                placeholder="Nombre completo"
                value={nuevoUsuario.nombre}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setNuevoUsuario(prev => ({ ...prev, nombre: e.target.value }))}
                required
              />
              <Input
                placeholder="Teléfono"
                type="tel"
                value={nuevoUsuario.telefono}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setNuevoUsuario(prev => ({ ...prev, telefono: e.target.value }))}
                required
              />
              <Input
                placeholder="ID Telegram"
                value={nuevoUsuario.telegramId}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setNuevoUsuario(prev => ({ ...prev, telegramId: e.target.value }))}
              />
            </div>

            <select
              value={nuevoUsuario.rol}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setNuevoUsuario(prev => ({ ...prev, rol: e.target.value }))}
              className="w-full border rounded px-3 py-2 dark:bg-slate-800"
            >
              <option value="cliente">Cliente</option>
              <option value="administrador">Administrador</option>
              <option value="dueno">Dueño</option>
            </select>

            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white">
              Guardar Usuario
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Asignar correos */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Mail className="text-purple-600" />
            Asignar Correos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={asignarCorreos} className="space-y-4">
            <Input
              placeholder="Busca usuario (nombre, teléfono o Telegram)"
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            />
            {usuarios.length > 0 && (
              <select
                className="w-full border rounded px-3 py-2 dark:bg-slate-800"
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setDuenoId(Number(e.target.value))}
                value={duenoId ?? ''}
              >
                <option value="">Selecciona un usuario</option>
                {usuarios.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.usuario} • {u.celular} • @{u.id_telegram}
                  </option>
                ))}
              </select>
            )}
            <Textarea
              placeholder="Correos separados por espacios"
              value={correos}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setCorreos(e.target.value)}
              className="h-28 dark:bg-slate-800"
            />
            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white">
              Guardar Correos
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

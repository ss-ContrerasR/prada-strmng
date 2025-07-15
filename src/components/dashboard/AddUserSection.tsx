'use client';

import { useState, useEffect, useRef } from 'react';
import Cookies from 'js-cookie';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';
import { motion } from 'framer-motion';
import {
  Phone, Send, PlusCircle, Mail, X
} from 'lucide-react';
import { toast } from 'sonner';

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

export const AddUserSection = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    telegramId: '',
    rol: 'cliente'
  });

  const crearUsuario = async (e: React.FormEvent) => {
    e.preventDefault();
    const authCookie = Cookies.get('auth');
    let creadorId = 0;
    try {
      const parsed = JSON.parse(authCookie || '{}');
      creadorId = parsed.user?.id || 0;
    } catch { }

    const contrasena = generatePassword();
    const payload = {
      usuario: formData.nombre,
      contrasena,
      administrator: formData.rol === 'administrador',
      cliente: formData.rol === 'cliente',
      dueno: formData.rol === 'dueno',
      id_telegram: formData.telegramId || "",
      celular: formData.telefono || "",
      creador: creadorId
    };

    try {
      const res = await fetch('https://backcode.space/usuarios/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || 'Error al crear usuario');
      }

      toast.success('Usuario creado correctamente.');
      setFormData({ nombre: '', telefono: '', telegramId: '', rol: 'cliente' });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Error desconocido al crear usuario';
      toast.error(errorMsg);
    }
  };

  const [search, setSearch] = useState('');
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);
  const [correos, setCorreos] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const authUserId = typeof window !== 'undefined'
    ? JSON.parse(Cookies.get('auth') || '{}').user?.id
    : null;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setUsuarios([]);
      return;
    }

    if (!authUserId) return;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      fetch(`https://backcode.space/menu/${authUserId}`, { signal: controller.signal })
        .then(res => res.json())
        .then(data => {
          const matches = (data.usuarios || []).filter((u: Usuario) =>
            u.usuario.toLowerCase().includes(search.toLowerCase()) ||
            (u.celular || '').includes(search) ||
            (u.id_telegram || '').toLowerCase().includes(search.toLowerCase())
          ).slice(0, 10);
          setUsuarios(matches);
        })
        .catch(err => {
          if (err.name !== 'AbortError') {
            console.error('Error fetching users:', err);
          }
        });
    }, 300);

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [search, authUserId]);

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return toast.error('Selecciona un usuario.');

    setLoading(true);

    // Validar y formatear correos correctamente
    const list = correos
      .trim()
      .split(/\s+/)  // Dividir por cualquier espacio (incluyendo múltiples)
      .filter(email => {
        // Validación básica de correo electrónico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
      })
      .map(email => email.toLowerCase());

    if (list.length === 0) {
      toast.error('Ingresa al menos un correo válido');
      setLoading(false);
      return;
    }

    try {
      const authCookie = Cookies.get('auth');
      let creadorId = 0;
      let esDueno = false; // Valor por defecto
      
      try {
        const parsed = JSON.parse(authCookie || '{}');
        creadorId = parsed.user?.id || 0;
        esDueno = parsed.user?.dueno ?? false; // Obtener directamente de la cookie
        
        // console.log('Datos de la cookie:', parsed);
        // console.log('Es dueño (desde cookie):', esDueno);
      } catch (err) {
        throw new Error('Error parsing auth cookie');
      }

      if (!creadorId) throw new Error('No se encontró el ID del usuario creador');

      // CORRECCIÓN: Formatear payload según lo esperado por el backend
      const payload = {
        correo: list.join(' '),  // Unir correos con espacio
        creador: creadorId,
        dueno: selectedUser.id
      };
      
      // console.log('Payload enviado:', payload);
      // console.log('Correos enviados:', list);

      const url = new URL('https://backcode.space/cuentas/cuenta/');
      url.searchParams.append('dueno', esDueno.toString());
      // console.log('URL de la solicitud:', url.toString());

      const res = await fetch(url.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // DEBUG: Mostrar la respuesta completa
      // console.log('Respuesta del servidor:', {
      //   status: res.status,
      //   statusText: res.statusText,
      //   ok: res.ok,
      //   url: res.url
      // });

      // Manejar errores específicos de la respuesta
      if (!res.ok) {
        const errorData = await res.json();
        // console.error('Error detallado del servidor:', errorData);
        
        // Manejar el error específico para cuentas no existentes
        if (res.status === 422 && errorData.detail) {
          if (typeof errorData.detail === 'string') {
            throw new Error('La cuenta no existe en tu sistema o no tienes acceso a ella');
          } else if (Array.isArray(errorData.detail)) {
            const errors = errorData.detail.map((d: any) => d.msg || JSON.stringify(d)).join(', ');
            throw new Error(errors);
          }
        }
        
        throw new Error(`Error ${res.status}: ${res.statusText}`);
      }

      // DEBUG: Mostrar la respuesta exitosa
      // const successData = await res.json();
      // console.log('Respuesta exitosa:', successData);

      toast.success(`${list.length} correo(s) asignados correctamente.`);
      setCorreos('');
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Error desconocido al asignar cuentas';
      console.error('Error en asignación:', err);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Crear Usuario */}
      <Card className="bg-white/80 dark:bg-slate-900/80 border shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <PlusCircle className="text-purple-600" /> Crear Usuario
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={crearUsuario} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <Input
                placeholder="Nombre del Usuario"
                value={formData.nombre}
                required
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              />
              <Input
                placeholder="Teléfono"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              />
              <Input
                placeholder="Telegram ID"
                value={formData.telegramId}
                onChange={(e) => setFormData({ ...formData, telegramId: e.target.value })}
              />
              <Select
                value={formData.rol}
                onValueChange={(v) => setFormData({ ...formData, rol: v })}
              >
                <SelectTrigger className="w-full">Rol: {formData.rol}</SelectTrigger>
                <SelectContent>
                  <SelectItem value="cliente">Cliente</SelectItem>
                  <SelectItem value="administrador">Administrador</SelectItem>
                  {/* <SelectItem value="dueno">Dueño</SelectItem> */}
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full bg-purple-600 text-white hover:bg-purple-700" type="submit">
              Crear Usuario
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Asignar Correos */}
      <Card className="bg-white/80 dark:bg-slate-900/80 border shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Mail className="text-purple-600" /> Asignar Correos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAssign} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Seleccionar usuario
              </label>
              <div className="relative" ref={searchRef}>
                {selectedUser ? (
                  <div className="flex items-center justify-between p-3 border rounded-lg bg-slate-50 dark:bg-slate-800">
                    <div>
                      <p className="font-medium">{selectedUser.usuario}</p>
                      <div className="flex gap-2 text-sm text-slate-500 dark:text-slate-400 mt-1">
                        {selectedUser.celular && (
                          <span className="flex items-center">
                            <Phone className="h-4 w-4 mr-1" /> {selectedUser.celular}
                          </span>
                        )}
                        {selectedUser.id_telegram && (
                          <span className="flex items-center">
                            <Send className="h-4 w-4 mr-1" /> @{selectedUser.id_telegram}
                          </span>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-slate-500 hover:text-red-500"
                      onClick={() => setSelectedUser(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <>
                    <Input
                      placeholder="Buscar por nombre, teléfono o telegram..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      onFocus={() => setIsSearchFocused(true)}
                      className="w-full"
                    />
                    {isSearchFocused && search && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute z-10 w-full mt-2 bg-white dark:bg-slate-800 border rounded-lg shadow-lg max-h-60 overflow-auto"
                      >
                        {usuarios.length > 0 ? (
                          usuarios.map(u => (
                            <div
                              key={u.id}
                              className="p-3 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors"
                              onClick={() => {
                                setSelectedUser(u);
                                setIsSearchFocused(false);
                              }}
                            >
                              <p className="font-medium">{u.usuario}</p>
                              <div className="flex gap-2 text-sm text-slate-500 dark:text-slate-400 mt-1">
                                {u.celular && (
                                  <span className="flex items-center">
                                    <Phone className="h-4 w-4 mr-1" /> {u.celular}
                                  </span>
                                )}
                                {u.id_telegram && (
                                  <span className="flex items-center">
                                    <Send className="h-4 w-4 mr-1" /> @{u.id_telegram}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="p-3 text-center text-slate-500 dark:text-slate-400">
                            {search ? "Buscando..." : "Escribe para buscar usuarios"}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Correos a asignar (separados por espacios)
              </label>
              <Textarea
                placeholder="ejemplo1@gmail.com ejemplo2@hotmail.com"
                value={correos}
                required
                className="min-h-[120px]"
                onChange={(e) => setCorreos(e.target.value)}
              />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Se asignarán {correos.trim() ? correos.trim().split(/\s+/).length : 0} correos
              </p>
            </div>

            <Button
              type="submit"
              className="w-full bg-purple-600 text-white hover:bg-purple-700"
              disabled={loading || !selectedUser || !correos.trim()}
            >
              {loading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Asignando...
                </span>
              ) : 'Asignar Correos'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Cookies from 'js-cookie';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';
import { motion } from 'framer-motion';
import { Phone, Send, PlusCircle, Mail, X, RefreshCw, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// Función para generar contraseña aleatoria
const generatePassword = (length = 10) => {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
  return Array.from({ length }, () => charset[Math.floor(Math.random() * charset.length)]).join('');
};

// Función para generar el sufijo aleatorio (6 caracteres alfanuméricos)
const generateRandomSuffix = (length = 6) => {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length }, () => charset[Math.floor(Math.random() * charset.length)]).join('');
};

interface Usuario {
  id: number;
  usuario: string;
  celular: string;
  id_telegram: string;
}

interface ErrorDetail {
  msg: string;
  [key: string]: unknown;
}

// Componente para mostrar resultados de asignación
const AssignmentResultToast = ({ 
  creadas, 
  omitidas, 
  aduenadas, 
  otros_clientes,
  onClose
}: {
  creadas: Array<{ id: number; correo: string }>;
  omitidas: Array<{ id: number; correo: string }>;
  aduenadas: Array<{ id: number; correo: string }>;
  otros_clientes: Array<{ id: number; correo: string }>;
  onClose: () => void;
}) => {
  const total = creadas.length + omitidas.length + aduenadas.length + otros_clientes.length;
  
  return (
    <div className="w-full max-w-md rounded-lg border bg-background shadow-lg">
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-foreground">
            Resultado de asignación de correos
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            aria-label="Cerrar notificación"
          >
            <XCircle className="h-5 w-5" />
          </button>
        </div>
        
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
          {/* Cuentas creadas */}
          {creadas.length > 0 && (
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-3">
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/20">
                  {creadas.length}
                </div>
                <span className="font-medium">Cuentas creadas</span>
              </div>
              <ul className="mt-2 ml-2 space-y-1">
                {creadas.map((c, idx) => (
                  <li 
                    key={idx} 
                    className="truncate text-sm text-green-700 dark:text-green-300"
                  >
                    {c.correo}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cuentas aduenadas */}
          {aduenadas.length > 0 && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/20">
                  {aduenadas.length}
                </div>
                <span className="font-medium">Ya eran del cliente</span>
              </div>
              <ul className="mt-2 ml-2 space-y-1">
                {aduenadas.map((a, idx) => (
                  <li 
                    key={idx} 
                    className="truncate text-sm text-amber-700 dark:text-amber-300"
                  >
                    {a.correo}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cuentas en otros clientes */}
          {otros_clientes.length > 0 && (
            <div className="rounded-lg border border-orange-500/30 bg-orange-500/10 p-3">
              <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/20">
                  {otros_clientes.length}
                </div>
                <span className="font-medium">En otros clientes</span>
              </div>
              <ul className="mt-2 ml-2 space-y-1">
                {otros_clientes.map((oc, idx) => (
                  <li 
                    key={idx} 
                    className="truncate text-sm text-orange-700 dark:text-orange-300"
                  >
                    {oc.correo}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cuentas omitidas */}
          {omitidas.length > 0 && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20">
                  {omitidas.length}
                </div>
                <span className="font-medium">Cuentas omitidas</span>
              </div>
              <ul className="mt-2 ml-2 space-y-1">
                {omitidas.map((o, idx) => (
                  <li 
                    key={idx} 
                    className="truncate text-sm text-red-700 dark:text-red-300"
                  >
                    {o.correo}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        <div className="mt-4 flex justify-between text-sm text-muted-foreground">
          <span>Total procesado: {total}</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};

export const AddUserSection = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    telegramId: '',
    rol: 'cliente'
  });

  // Estados para manejo de usuarios
  const [search, setSearch] = useState('');
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [filteredUsuarios, setFilteredUsuarios] = useState<Usuario[]>([]);
  const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);
  const [correos, setCorreos] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [loadingUsuarios, setLoadingUsuarios] = useState(false);
  const [reloadingUsuarios, setReloadingUsuarios] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Obtener ID del usuario autenticado
  const authUserId = typeof window !== 'undefined'
    ? JSON.parse(Cookies.get('auth') || '{}').user?.id
    : null;

  // Cargar usuarios desde caché o API
  const loadUsuarios = useCallback(async (forceReload = false) => {
    if (!authUserId) return;
    
    // Verificar si ya tenemos usuarios en caché
    const cachedUsuarios = localStorage.getItem('cachedUsuarios');
    const cacheTimestamp = localStorage.getItem('usuariosCacheTimestamp');
    const cacheExpired = cacheTimestamp && Date.now() - parseInt(cacheTimestamp) > 300000; // 5 minutos
    
    if (cachedUsuarios && !forceReload && !cacheExpired) {
      setUsuarios(JSON.parse(cachedUsuarios));
      return;
    }

    setReloadingUsuarios(true);
    
    try {
      const res = await fetch(`https://backcode.space/menu/${authUserId}`);
      if (!res.ok) throw new Error('Error al obtener usuarios');
      
      const data = await res.json();
      const userList = data.usuarios || [];
      
      setUsuarios(userList);
      
      // Guardar en caché
      localStorage.setItem('cachedUsuarios', JSON.stringify(userList));
      localStorage.setItem('usuariosCacheTimestamp', Date.now().toString());
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Error al cargar usuarios. Intenta recargar manualmente.');
    } finally {
      setReloadingUsuarios(false);
    }
  }, [authUserId]);

  // Cargar usuarios al montar el componente
  useEffect(() => {
    setLoadingUsuarios(true);
    loadUsuarios().finally(() => setLoadingUsuarios(false));
  }, [loadUsuarios]);

  // Filtrar usuarios según la búsqueda
  useEffect(() => {
    if (!search.trim()) {
      setFilteredUsuarios([]);
      return;
    }

    const term = search.trim().toLowerCase();
    
    // Buscar coincidencias exactas primero
    const exactMatches = usuarios.filter(u => 
      u.usuario.toLowerCase() === term ||
      u.celular === term ||
      u.id_telegram?.toLowerCase() === term
    );

    // Si hay coincidencias exactas, mostrarlas
    if (exactMatches.length > 0) {
      setFilteredUsuarios(exactMatches);
      return;
    }

    // Si no hay exactas, buscar coincidencias parciales
    const partialMatches = usuarios.filter(u => 
      u.usuario.toLowerCase().includes(term) ||
      (u.celular || '').includes(term) ||
      (u.id_telegram || '').toLowerCase().includes(term)
    ).slice(0, 10);

    setFilteredUsuarios(partialMatches);
  }, [search, usuarios]);

  // Manejar la tecla Enter en la búsqueda
  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      
      if (filteredUsuarios.length > 0) {
        setSelectedUser(filteredUsuarios[0]);
        setIsSearchFocused(false);
      }
    }
  };

  // Crear un nuevo usuario con el campo usuario_panel
  const crearUsuario = async (e: React.FormEvent) => {
    e.preventDefault();
    const authCookie = Cookies.get('auth');
    let creadorId = 0;
    let authUserName = '';

    try {
      const parsed = JSON.parse(authCookie || '{}');
      creadorId = parsed.user?.id || 0;
      authUserName = parsed.user?.usuario || '';
    } catch { }

    // Generar usuario_panel según las especificaciones
    const nombreLimpio = formData.nombre.replace(/\s+/g, '').toLowerCase();
    const primerasLetras = authUserName.slice(0, 3).toLowerCase();
    const sufijoAleatorio = generateRandomSuffix(6);
    const usuarioPanel = `${nombreLimpio}_${primerasLetras}${sufijoAleatorio}`;

    // Generar contraseña aleatoria de 10 caracteres
    const contrasena = generatePassword(10);

    const payload = {
      usuario: formData.nombre,
      usuario_panel: usuarioPanel,
      contrasena: contrasena, // Contraseña generada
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

      toast.success('Usuario creado correctamente. Recarga los usuarios para verlo en la lista.');
      setFormData({ nombre: '', telefono: '', telegramId: '', rol: 'cliente' });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Error desconocido al crear usuario';
      toast.error(errorMsg);
    }
  };

  // Asignar correos a un usuario
  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return toast.error('Selecciona un usuario.');

    setLoading(true);

    const list = correos
      .trim()
      .split(/\s+/)
      .filter(email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      .map(email => email.toLowerCase());

    if (list.length === 0) {
      toast.error('Ingresa al menos un correo válido');
      setLoading(false);
      return;
    }

    try {
      const authCookie = Cookies.get('auth');
      let creadorId = 0;
      let esDueno = false;

      try {
        const parsed = JSON.parse(authCookie || '{}');
        creadorId = parsed.user?.id || 0;
        esDueno = parsed.user?.dueno ?? false;
      } catch {
        throw new Error('Error parsing auth cookie');
      }

      if (!creadorId) throw new Error('No se encontró el ID del usuario creador');

      const payload = {
        correo: list.join(' '),
        creador: creadorId,
        dueno: selectedUser.id
      };

      const url = new URL('https://backcode.space/cuentas/cuenta/');
      url.searchParams.append('dueno', esDueno.toString());

      const res = await fetch(url.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        if (res.status === 422 && errorData.detail) {
          if (typeof errorData.detail === 'string') {
            throw new Error('La cuenta no existe en tu sistema o no tienes acceso a ella');
          } else if (Array.isArray(errorData.detail)) {
            const errors = (errorData.detail as ErrorDetail[])
              .map((d) => d.msg || JSON.stringify(d))
              .join(', ');
            throw new Error(errors);
          }
        }
        throw new Error(`Error ${res.status}: ${res.statusText}`);
      }

      // Mostrar resultados con sonner
      const data = await res.json();
      
      toast.custom(
        t => (
          <AssignmentResultToast
            creadas={data.creadas || []}
            omitidas={data.omitidas || []}
            aduenadas={data.aduenadas || []}
            otros_clientes={data.otros_clientes || []}
            onClose={() => toast.dismiss(t)}
          />
        ),
        {
          duration: 15000, // 15 segundos de visibilidad
          position: 'top-right',
        }
      );
      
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Mail className="text-purple-600" /> Asignar Correos
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              className="text-sm flex items-center gap-2"
              onClick={() => loadUsuarios(true)}
              disabled={reloadingUsuarios}
            >
              <RefreshCw className={cn("h-4 w-4", reloadingUsuarios && "animate-spin")} />
              {reloadingUsuarios ? 'Recargando...' : 'Recargar usuarios'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAssign} className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Seleccionar usuario
                </label>
                {loadingUsuarios && (
                  <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                    <RefreshCw className="h-3 w-3 animate-spin mr-1" /> Cargando usuarios...
                  </span>
                )}
              </div>
              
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
                      onClick={() => {
                        setSelectedUser(null);
                        setSearch('');
                      }}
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
                      onKeyDown={handleSearchKeyDown}
                      className="w-full"
                      disabled={loadingUsuarios}
                    />
                    {isSearchFocused && search && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute z-10 w-full mt-2 bg-white dark:bg-slate-800 border rounded-lg shadow-lg max-h-60 overflow-auto"
                      >
                        {filteredUsuarios.length > 0 ? (
                          filteredUsuarios.map(u => (
                            <div
                              key={u.id}
                              className="p-3 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors"
                              onClick={() => {
                                setSelectedUser(u);
                                setIsSearchFocused(false);
                                setSearch('');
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
                            {usuarios.length === 0 
                              ? "No hay usuarios disponibles" 
                              : "No se encontraron coincidencias"}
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
              disabled={loading || !selectedUser || !correos.trim() || loadingUsuarios}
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
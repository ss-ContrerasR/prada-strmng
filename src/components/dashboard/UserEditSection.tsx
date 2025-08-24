'use client';

import { useEffect, useState, useRef } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SettingsIcon, RefreshCw, Loader2, User, Lock, Phone, MessageSquare, X, Check, User as UserPanelIcon } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Usuario {
  id: number;
  usuario: string;
  usuario_panel: string;
  contrasena: string;
  celular: string;
  id_telegram: string;
  administrator: boolean;
  dueno: boolean;
  cliente: boolean;
  token_telegram?: string;
  credentials?: string;
}


export const UserEditSection = () => {
  const [search, setSearch] = useState('');
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [sugerencias, setSugerencias] = useState<Usuario[]>([]);
  const [usuarioEncontrado, setUsuarioEncontrado] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const fetchUsuarios = async () => {
    setLoading(true);
    try {
      const userDataRaw = localStorage.getItem('userData');
      if (!userDataRaw) throw new Error('No se encontró userData en localStorage');

      const userData = JSON.parse(userDataRaw);
      const userId = userData?.id;

      if (!userId || typeof userId !== 'number') {
        throw new Error('ID de usuario inválido');
      }

      setCurrentUserId(userId);

      const res = await fetch(`https://backcode.space/menu/${userId}`);
      if (!res.ok) throw new Error("Error al consultar usuarios");

      const data = await res.json();
      setUsuarios(data.usuarios || []);
      toast.success("Usuarios recargados correctamente.");
    } catch (error: unknown) {
      toast.error("Error al cargar los usuarios. " + (error instanceof Error ? error.message : ""));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();

    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (search.length === 0) {
      setSugerencias([]);
      return;
    }

    const term = search.toLowerCase();
    const matches = usuarios.filter(
      u =>
        u.usuario.toLowerCase().includes(term) ||
        u.usuario_panel?.toLowerCase().includes(term) ||
        u.celular.toLowerCase().includes(term) ||
        u.id_telegram.toLowerCase().includes(term)
    ).slice(0, 5);

    setSugerencias(matches);
    setShowSuggestions(true);
  }, [search, usuarios]);

  const seleccionarUsuario = (user: Usuario) => {
    setUsuarioEncontrado({ ...user });
    setSearch(user.usuario);
    setSugerencias([]);
    setShowSuggestions(false);
    toast.success(`Usuario "${user.usuario}" seleccionado.`);
  };

  const clearSelection = () => {
    setUsuarioEncontrado(null);
    setSearch('');
    setSugerencias([]);
    setShowSuggestions(true);
  };

  const handleChange = (key: keyof Usuario, value: string | boolean) => {
    if (!usuarioEncontrado) return;
    setUsuarioEncontrado({ ...usuarioEncontrado, [key]: value });
  };

  const handleTipoUsuario = (tipo: 'administrator' | 'cliente' | 'dueno') => {
    if (!usuarioEncontrado) return;
    setUsuarioEncontrado({
      ...usuarioEncontrado,
      administrator: tipo === 'administrator',
      cliente: tipo === 'cliente',
      dueno: tipo === 'dueno'
    });
  };

  const handleSave = async () => {
    if (!usuarioEncontrado) return;
    setSaving(true);
    try {
      const res = await fetch(`https://backcode.space/usuarios/${usuarioEncontrado.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usuario: usuarioEncontrado.usuario,
          usuario_panel: usuarioEncontrado.usuario_panel,
          contrasena: usuarioEncontrado.contrasena,
          celular: usuarioEncontrado.celular,
          id_telegram: usuarioEncontrado.id_telegram,
          administrator: usuarioEncontrado.administrator,
          dueno: usuarioEncontrado.dueno,
          cliente: usuarioEncontrado.cliente,
          ...(currentUserId === 1 && {
            token_telegram: usuarioEncontrado.token_telegram,
            credentials: usuarioEncontrado.credentials,
          }),
        }),
      })
      if (!res.ok) throw new Error('Error al guardar en el servidor');
      toast.success(`Cambios guardados para "${usuarioEncontrado.usuario}".`);
      await fetchUsuarios();
    } catch (error: unknown) {
      toast.error("Error al guardar los cambios. " + (error instanceof Error ? error.message : ""));
    } finally {
      setSaving(false);
    }
  };
  

  return (
    <Card className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-lg rounded-xl w-full">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            <div>
              <CardTitle className="text-xl font-bold text-slate-800 dark:text-white">
                Editar Usuario
              </CardTitle>
              <CardDescription className="text-slate-500 dark:text-slate-400">
                Busca y modifica los datos de tus usuarios
              </CardDescription>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="text-sm flex items-center gap-2"
            onClick={fetchUsuarios}
            disabled={loading}
          >
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
            {loading ? 'Recargando...' : 'Recargar'}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="relative" ref={searchRef}>
          <div className="flex items-center gap-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Buscar usuario
            </label>
            {usuarioEncontrado && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-6 px-2"
                onClick={clearSelection}
              >
                <X className="h-3 w-3 mr-1" /> Limpiar
              </Button>
            )}
          </div>
          <div className="relative mt-1">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Buscar por nombre, usuario panel, teléfono o ID de Telegram..."
              className="h-11 pl-10"
            />
            <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            {sugerencias.length > 0 && showSuggestions && (
              <ul className="absolute z-50 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1 w-full rounded-md shadow-lg max-h-60 overflow-y-auto">
                {sugerencias.map((user) => (
                  <li
                    key={user.id}
                    onClick={() => seleccionarUsuario(user)}
                    className="px-4 py-3 cursor-pointer hover:bg-purple-50 dark:hover:bg-slate-700 text-slate-700 dark:text-white flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 last:border-0"
                  >
                    <div className="bg-slate-100 dark:bg-slate-700 rounded-full p-2">
                      <User className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium truncate">{user.usuario}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {user.usuario_panel && `Panel: ${user.usuario_panel} • `}
                        {user.celular} • @{user.id_telegram}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-8 text-slate-500 dark:text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin mb-3" />
            <p>Cargando usuarios...</p>
          </div>
        ) : usuarioEncontrado ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Nombre de usuario
                </label>
                <Input
                  value={usuarioEncontrado.usuario ?? ''}
                  onChange={(e) => handleChange('usuario', e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <UserPanelIcon className="h-4 w-4" />
                  Usuario Panel
                </label>
                <Input
                  value={usuarioEncontrado.usuario_panel ?? ''}
                  onChange={(e) => handleChange('usuario_panel', e.target.value)}
                  className="h-11"
                  placeholder="Nombre de usuario para el panel"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Contraseña
                </label>
                <Input
                  type="password"
                  value={usuarioEncontrado.contrasena ?? ''}
                  onChange={(e) => handleChange('contrasena', e.target.value)}
                  className="h-11"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Número WhatsApp
                </label>
                <Input
                  value={usuarioEncontrado.celular ?? ''}
                  onChange={(e) => handleChange('celular', e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  ID Telegram
                </label>
                <Input
                  value={usuarioEncontrado.id_telegram ?? ''}
                  onChange={(e) => handleChange('id_telegram', e.target.value)}
                  className="h-11"
                />
              </div>
            </div>

            <div className="pt-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                Tipo de usuario
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant={usuarioEncontrado.administrator ? "secondary" : "outline"}
                  className={cn(
                    "h-10 px-4 rounded-lg flex items-center gap-2",
                    usuarioEncontrado.administrator && "bg-blue-600 hover:bg-blue-700"
                  )}
                  onClick={() => handleTipoUsuario('administrator')}
                >
                  {usuarioEncontrado.administrator && <Check className="h-4 w-4" />}
                  Administrador
                </Button>

                <Button
                  type="button"
                  variant={usuarioEncontrado.cliente ? "secondary" : "outline"}
                  className={cn(
                    "h-10 px-4 rounded-lg flex items-center gap-2",
                    usuarioEncontrado.cliente && "bg-blue-600 hover:bg-blue-700"
                  )}
                  onClick={() => handleTipoUsuario('cliente')}
                >
                  {usuarioEncontrado.cliente && <Check className="h-4 w-4" />}
                  Cliente
                </Button>

                {currentUserId === 1 && (
                  <Button
                    type="button"
                    variant={usuarioEncontrado.dueno ? "secondary" : "outline"}
                    className={cn(
                      "h-10 px-4 rounded-lg flex items-center gap-2",
                      usuarioEncontrado.dueno && "bg-blue-600 hover:bg-blue-700"
                    )}
                    onClick={() => handleTipoUsuario('dueno')}
                  >
                    {usuarioEncontrado.dueno && <Check className="h-4 w-4" />}
                    Dueño
                  </Button>
                )}
              </div>
            </div>

            {currentUserId === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Token de Telegram
                  </label>
                  <Input
                    value={usuarioEncontrado?.token_telegram ?? ''}
                    onChange={(e) => handleChange('token_telegram', e.target.value)}
                    className="h-11"
                    placeholder="Token del bot de Telegram"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Credentials
                  </label>
                  <Input
                    value={usuarioEncontrado?.credentials ?? ''}
                    onChange={(e) => handleChange('credentials', e.target.value)}
                    className="h-11"
                    placeholder="Credenciales del sistema"
                  />
                </div>
              </div>
            )}

            <Button
              onClick={handleSave}
              disabled={saving}
              className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-base h-12 shadow-lg"
            >
              {saving ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" /> Guardando cambios...
                </span>
              ) : (
                'Guardar Cambios'
              )}
            </Button>
          </div>

        ) : (
          <div className="flex flex-col items-center justify-center py-8 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50/50 dark:bg-slate-800/50">
            <User className="h-10 w-10 text-slate-400 mb-3" />
            <p className="text-slate-500 dark:text-slate-400 text-center">
              {search.length > 0
                ? "No se encontraron usuarios. Intenta con otro término."
                : "Busca un usuario para comenzar a editar"}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

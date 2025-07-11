'use client';

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SettingsIcon, RefreshCw, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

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

export const UserEditSection = () => {
  const [search, setSearch] = useState('');
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [sugerencias, setSugerencias] = useState<Usuario[]>([]);
  const [usuarioEncontrado, setUsuarioEncontrado] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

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

      const res = await fetch(`https://backcode.space/menu/${userId}`);
      if (!res.ok) throw new Error("Error al consultar usuarios");

      const data = await res.json();
      setUsuarios(data.usuarios || []);
      toast.success("Usuarios recargados correctamente.");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error("Error al cargar los usuarios. " + error.message);
      } else {
        toast.error("Error inesperado al cargar los usuarios.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  useEffect(() => {
    if (search.length === 0) {
      setSugerencias([]);
      return;
    }

    const term = search.toLowerCase();
    const matches = usuarios
      .filter(
        u =>
          u.usuario.toLowerCase().includes(term) ||
          u.celular.toLowerCase().includes(term) ||
          u.id_telegram.toLowerCase().includes(term)
      )
      .slice(0, 5);

    setSugerencias(matches);
  }, [search, usuarios]);

  const seleccionarUsuario = (user: Usuario) => {
    setUsuarioEncontrado({ ...user });
    setSearch(user.usuario);
    setSugerencias([]);
    toast.success(`Usuario "${user.usuario}" seleccionado.`);
  };

  const handleChange = (key: keyof Usuario, value: string | boolean) => {
    if (!usuarioEncontrado) return;
    setUsuarioEncontrado({ ...usuarioEncontrado, [key]: value });
  };

  const handleTipoUsuario = (tipo: 'administrator' | 'cliente') => {
    if (!usuarioEncontrado) return;
    setUsuarioEncontrado({
      ...usuarioEncontrado,
      administrator: tipo === 'administrator',
      cliente: tipo === 'cliente',
    });
  };

  const handleSave = async () => {
    if (!usuarioEncontrado) return;
    setSaving(true);
    try {
      const res = await fetch(`https://backcode.space/usuarios/${usuarioEncontrado.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(usuarioEncontrado),
      });
      if (!res.ok) throw new Error('Error al guardar en el servidor');
      toast.success(`Cambios guardados para "${usuarioEncontrado.usuario}".`);
      await fetchUsuarios(); // Refresca lista
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error("Error al guardar los cambios. " + error.message);
      } else {
        toast.error("Error inesperado al guardar los cambios.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-xl w-full max-w-3xl mx-auto mt-6">
      <CardHeader className="pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <CardTitle className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
          <SettingsIcon className="h-6 w-6 text-purple-600" />
          Editar Usuario
        </CardTitle>
        <Button
          variant="outline"
          className="text-sm flex items-center gap-2"
          onClick={fetchUsuarios}
          disabled={loading}
        >
          <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
          {loading ? 'Recargando...' : 'Recargar'}
        </Button>
      </CardHeader>

      <CardContent className="space-y-6 overflow-visible">
        <div className="relative z-50">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Buscar por Nombre, Telegram o WhatsApp
          </label>
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="@telegram | +57... | usuario"
            className="h-11"
          />
          {sugerencias.length > 0 && (
            <ul className="absolute z-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mt-1 w-full rounded-md shadow-md max-h-60 overflow-y-auto">
              {sugerencias.map((user) => (
                <li
                  key={user.id}
                  onClick={() => seleccionarUsuario(user)}
                  className="px-4 py-2 cursor-pointer hover:bg-purple-50 dark:hover:bg-slate-700 text-slate-700 dark:text-white"
                >
                  {user.usuario} ({user.celular})
                </li>
              ))}
            </ul>
          )}
        </div>

        {loading ? (
          <div className="text-center text-slate-500 dark:text-slate-400">Cargando usuarios...</div>
        ) : usuarioEncontrado ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nombre de usuario</label>
                <Input
                  value={usuarioEncontrado.usuario}
                  onChange={(e) => handleChange('usuario', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Contraseña</label>
                <Input
                  type="password"
                  value={usuarioEncontrado.contrasena}
                  onChange={(e) => handleChange('contrasena', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Número WhatsApp</label>
                <Input
                  value={usuarioEncontrado.celular}
                  onChange={(e) => handleChange('celular', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">ID Telegram</label>
                <Input
                  value={usuarioEncontrado.id_telegram}
                  onChange={(e) => handleChange('id_telegram', e.target.value)}
                />
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Tipo de usuario</p>
              <div className="flex gap-3 flex-wrap">
                {[{ label: 'Administrador', key: 'administrator' }, { label: 'Cliente', key: 'cliente' }].map(({ label, key }) => (
                  <Button
                    key={key}
                    type="button"
                    variant="outline"
                    className={cn(
                      "h-10 px-5 border rounded-full text-sm transition",
                      usuarioEncontrado[key as keyof Usuario]
                        ? "bg-purple-600 text-white hover:bg-purple-700"
                        : "hover:bg-slate-100 dark:hover:bg-slate-700"
                    )}
                    onClick={() => handleTipoUsuario(key as 'administrator' | 'cliente')}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleSave}
              disabled={saving}
              className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white text-base h-12"
            >
              {saving ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Guardando...
                </span>
              ) : (
                'Guardar Cambios'
              )}
            </Button>
          </>
        ) : null}
      </CardContent>
    </Card>
  );
};

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { toast } from 'sonner';
import Cookies from 'js-cookie';
import { Loader2 } from 'lucide-react';

export default function LoginForm() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Al cargar el componente, intenta recuperar usuario/contraseña si se guardaron
  useEffect(() => {
    const savedUsuario = localStorage.getItem('rememberedUsuario');
    const savedContrasena = localStorage.getItem('rememberedContrasena');

    if (savedUsuario && savedContrasena) {
      setUsuario(savedUsuario);
      setContrasena(savedContrasena);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('https://backcode.space/login/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, contrasena }),
      });

      if (!res.ok) throw new Error('Credenciales incorrectas');

      const data = await res.json();

      // Guardar en cookie y localStorage
      Cookies.set('auth', JSON.stringify({ user: data }), {
        path: '/',
        expires: 1,
      });

      localStorage.setItem('userId', String(data.id));
      localStorage.setItem('username', data.usuario);
      localStorage.setItem('userData', JSON.stringify(data));

      // Si "Recuérdame" está marcado, guardar usuario y contraseña
      if (rememberMe) {
        localStorage.setItem('rememberedUsuario', usuario);
        localStorage.setItem('rememberedContrasena', contrasena);
      } else {
        localStorage.removeItem('rememberedUsuario');
        localStorage.removeItem('rememberedContrasena');
      }

      router.push('/dashboard');
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 px-4 relative"
    >
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black bg-opacity-50 z-50 flex flex-col items-center justify-center text-white space-y-4"
        >
          <Loader2 className="animate-spin w-8 h-8" />
          <p className="text-lg font-semibold">Cargando...</p>
        </motion.div>
      )}

      <div className="relative w-full max-w-md md:max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative p-8 md:p-10 z-10"
        >
          <div className="text-center mb-6">
            <motion.h1
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
            >
              Inicia sesión
            </motion.h1>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Usuario
              </label>
              <Input
                type="text"
                placeholder="usuario@dominio.com"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Contraseña
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label htmlFor="rememberMe" className="text-sm text-slate-600">
                Recuérdame
              </label>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4">
              <Link href="/" className={buttonVariants({ size: 'sm' })}>
                Volver
              </Link>

              <Button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
              >
                {loading ? 'Entrando...' : 'Acceder al Sistema'}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}

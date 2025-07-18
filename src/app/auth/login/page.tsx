'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Cookies from 'js-cookie';
import CryptoJS from 'crypto-js';
import { Loader2, Eye, EyeOff, AlertCircle } from 'lucide-react';

// Componentes UI
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

// Configuración de seguridad
const SECRET_KEY = process.env.NEXT_PUBLIC_CRYPTO_SECRET;
if (!SECRET_KEY) {
  console.error('CRYPTO_SECRET is not defined in environment variables');
}

export default function LoginForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  
  // Estados del formulario
  const [formData, setFormData] = useState({
    usuario: '',
    contrasena: '',
    rememberMe: false
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  /**
   * Cargar credenciales recordadas al montar el componente
   */
  useEffect(() => {
    const loadRememberedCredentials = () => {
      const savedRememberMe = Cookies.get('rememberMe') === 'true';
      
      if (savedRememberMe && SECRET_KEY) {
        const encryptedUser = localStorage.getItem('rememberedUsuario');
        const encryptedPass = localStorage.getItem('rememberedContrasena');
        
        if (encryptedUser && encryptedPass) {
          try {
            const bytesUser = CryptoJS.AES.decrypt(encryptedUser, SECRET_KEY);
            const bytesPass = CryptoJS.AES.decrypt(encryptedPass, SECRET_KEY);
            
            const decryptedUser = bytesUser.toString(CryptoJS.enc.Utf8);
            const decryptedPass = bytesPass.toString(CryptoJS.enc.Utf8);
            
            setFormData({
              usuario: decryptedUser,
              contrasena: decryptedPass,
              rememberMe: true
            });
          } catch (err) {
            console.error('Error al desencriptar credenciales:', err);
            clearRememberedCredentials();
          }
        }
      }
    };

    loadRememberedCredentials();
  }, []);

  /**
   * Limpiar credenciales almacenadas
   */
  const clearRememberedCredentials = useCallback(() => {
    localStorage.removeItem('rememberedUsuario');
    localStorage.removeItem('rememberedContrasena');
    Cookies.remove('rememberMe');
  }, []);

  /**
   * Limpiar datos de sesión
   */
  const clearSessionData = useCallback(() => {
    Cookies.remove('auth');
    ['userId', 'username', 'userData', 'isDueno', 'sessionExpiration'].forEach(key => {
      localStorage.removeItem(key);
    });
  }, []);

  /**
   * Manejar cambio en los campos del formulario
   */
  const handleInputChange = useCallback((field: keyof typeof formData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  /**
   * Alternar visibilidad de contraseña
   */
  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  /**
   * Guardar credenciales recordadas
   */
  const saveRememberedCredentials = useCallback(() => {
    if (!SECRET_KEY) return;
    
    const encryptedUser = CryptoJS.AES.encrypt(formData.usuario, SECRET_KEY).toString();
    const encryptedPass = CryptoJS.AES.encrypt(formData.contrasena, SECRET_KEY).toString();
    
    localStorage.setItem('rememberedUsuario', encryptedUser);
    localStorage.setItem('rememberedContrasena', encryptedPass);
    
    Cookies.set('rememberMe', 'true', {
      expires: 30,
      secure: true,
      sameSite: 'strict',
    });
  }, [formData]);

  /**
   * Manejar el proceso de login
   */
  const handleLogin = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validar campos requeridos
    if (!formData.usuario.trim() || !formData.contrasena) {
      setError('Por favor completa todos los campos');
      setLoading(false);
      return;
    }

    try {
      // Autenticación con el servidor
      const res = await fetch('https://backcode.space/login/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          usuario: formData.usuario, 
          contrasena: formData.contrasena 
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Credenciales incorrectas');
      }

      const data = await res.json();
      const user = Array.isArray(data) ? data[0] : data;

      // Verificar si el usuario es un cliente
      if (user.cliente) {
        clearRememberedCredentials();
        clearSessionData();
        throw new Error('El usuario no tiene acceso al panel. Verifica que sea un administrador para poder ingresar.');
      }

      // Guardar datos de sesión
      Cookies.set('auth', JSON.stringify({ user }), {
        path: '/',
        expires: 1, // 1 día
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production',
      });

      localStorage.setItem('userId', String(user.id));
      localStorage.setItem('username', user.usuario);
      localStorage.setItem('userData', JSON.stringify(user));
      localStorage.setItem('isDueno', JSON.stringify(user.dueno));
      localStorage.setItem('sessionExpiration', (Date.now() + 86400000).toString());

      // Manejar "Recuérdame"
      if (formData.rememberMe) {
        saveRememberedCredentials();
      } else {
        clearRememberedCredentials();
      }

      // Limpiar contraseña del estado
      setFormData(prev => ({ ...prev, contrasena: '' }));
      
      // Redirigir al dashboard
      router.push('/dashboard');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      
      // Limpiar campos si es cliente
      if (errorMessage.includes('no tiene acceso')) {
        setFormData({ usuario: '', contrasena: '', rememberMe: false });
      }
    } finally {
      setLoading(false);
    }
  }, [formData, router, clearRememberedCredentials, saveRememberedCredentials, clearSessionData]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 px-4 relative"
    >
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black bg-opacity-70 z-50 flex flex-col items-center justify-center text-white space-y-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <Loader2 className="w-12 h-12" />
            </motion.div>
            <p className="text-lg font-semibold">Verificando credenciales...</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative w-full max-w-md bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden z-10 border border-white/10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative p-8 z-10"
        >
          <div className="text-center mb-8">
            <motion.h1
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="text-3xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent"
            >
              Bienvenido de vuelta
            </motion.h1>
            <p className="mt-2 text-slate-400">
              Ingresa tus credenciales para continuar
            </p>
          </div>

          <form ref={formRef} className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-3">
              <Label className="text-slate-300">Usuario</Label>
              <Input
                type="text"
                placeholder="usuario@dominio.com"
                value={formData.usuario}
                onChange={(e) => handleInputChange('usuario', e.target.value)}
                disabled={loading}
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                name="usuario"
                autoComplete="username"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label className="text-slate-300">Contraseña</Label>
              </div>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.contrasena}
                  onChange={(e) => handleInputChange('contrasena', e.target.value)}
                  disabled={loading}
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 pr-10"
                  name="contrasena"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  disabled={loading}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300"
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="rememberMe"
                checked={formData.rememberMe}
                onCheckedChange={(checked) => handleInputChange('rememberMe', !!checked)}
                disabled={loading}
                className="border-slate-600 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
              />
              <label
                htmlFor="rememberMe"
                className="text-sm text-slate-300 cursor-pointer select-none"
              >
                Recuérdame
              </label>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
              >
                <AlertCircle className="h-5 w-5" />
                <span>{error}</span>
              </motion.div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className={cn(
                'w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700',
                'text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-lg',
                'transform hover:-translate-y-0.5 hover:shadow-xl',
                loading && 'opacity-70 cursor-not-allowed'
              )}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verificando...
                </span>
              ) : (
                'Acceder al sistema'
              )}
            </Button>
          </form>
        </motion.div>

        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl z-0" />
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl z-0" />
      </div>
    </motion.div>
  );
}
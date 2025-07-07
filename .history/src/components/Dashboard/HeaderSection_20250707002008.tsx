'use client';

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LogOut, Sun, Moon } from "lucide-react";
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

export default function HeaderSection() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const router = useRouter(); //  usar router para redirección

  useEffect(() => {
    setMounted(true);
    const storedUsername = localStorage.getItem('username');
    setUsername(storedUsername);
  }, []);

  if (!mounted) return null;

  const handleLogout = () => {
    Cookies.remove('auth'); // eliminar cookie
    localStorage.clear();   //  limpiar datos del usuario
    router.push('/auth/login'); //  redirigir al login
  };

  return (
    <motion.div
      initial={{ y: -20 }}
      animate={{ y: 0 }}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full"
    >
      {/* Bienvenida */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 leading-tight">
          Bienvenido,{" "}
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            {username ?? 'Usuario'}
          </span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
          Panel de gestión premium
        </p>
      </div>

      {/* Acciones: modo y cerrar sesión */}
      <div className="flex items-center gap-4 ml-auto">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Cambiar tema"
          className="p-2 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition"
        >
          {theme === 'dark' ? (
            <Moon className="h-5 w-5 text-slate-300" />
          ) : (
            <Sun className="h-5 w-5 text-yellow-500" />
          )}
        </button>

        <Button
          variant="outline"
          className="rounded-full px-4 sm:px-6 py-2 shadow-sm border border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-800 text-slate-700 dark:text-slate-100"
          onClick={handleLogout} // 👈 correcto handler
        >
          <LogOut className="mr-2 h-4 w-4 text-purple-600 dark:text-purple-400" />
          Cerrar sesión
        </Button>
      </div>
    </motion.div>
  );
}

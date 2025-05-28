"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export default function LoginForm() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 px-4"
    >
      <div className="relative w-full max-w-md md:max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-400/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative p-8 md:p-10 z-10"
        >
          {/* Título */}
          <div className="text-center mb-6">
            <motion.h1
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
            >
              Inicia sesión
            </motion.h1>
          </div>

          {/* Formulario */}
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Usuario
              </label>
              <Input
                type="email"
                placeholder="usuario@dominio.com"
                className="w-full bg-white border-slate-300 focus:ring-2 focus:ring-purple-500/80 focus:border-transparent shadow-sm"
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
                className="w-full bg-white border-slate-300 focus:ring-2 focus:ring-purple-500/80 focus:border-transparent shadow-sm"
                required
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4">
              <Link
                href="/"
                className={buttonVariants({ variant: "ghost", size: "sm" })}
              >
                Volver
              </Link>

              <Button
                type="submit"
                className="w-full sm:w-auto bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Acceder al Sistema
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}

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
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700"
    >
      <div className="relative w-full max-w-md px-4">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl p-8 shadow-2xl border border-slate-200/70"
        >
          {/* Efecto de brillo dinámico */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-400/20 rounded-full blur-3xl animate-pulse-slow" />
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />
          </div>

          <div className="relative space-y-6">
            <div className="text-center">
              <motion.h1
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
              >
                Inicia sesión
              </motion.h1>
            </div>

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Usuario
                </label>
                <Input
                  type="text"
                  placeholder="usuario@dominio.com"
                  className="bg-white border-slate-300 focus:ring-2 focus:ring-purple-500/80 focus:border-transparent shadow-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Contraseña
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  className="bg-white border-slate-300 focus:ring-2 focus:ring-purple-500/80 focus:border-transparent shadow-sm"
                  required
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="pt-3"
              >
<div className="flex items-center space-x-4">
            <Link
              href="#pricing"
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
              Planes
            </Link>
            <Link
              href="/auth/login"
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
              Iniciar Sesión
            </Link>
          </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Acceder al Sistema
                </Button>
              </motion.div>
            </form>
          </div>
        </motion.div>

        {/* Efectos de partículas sutiles */}
        {/* <div className="absolute inset-0 -z-10 opacity-15">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -40, 0],
                x: [0, 30, 0],
                rotate: [0, 180, 0]
              }}
              transition={{
                duration: 8 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute w-1.5 h-1.5 bg-slate-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div> */}
      </div>
    </motion.div>
  );
}
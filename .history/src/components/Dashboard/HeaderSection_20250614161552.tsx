'use client'

import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import Link from 'next/link'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'


export default function HeaderSection() {

  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false)


  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null
  return (
    <>
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 w-full"
      >
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 leading-tight">
            Bienvenido,{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              sergio_wXeREI
            </span>
          </h1>
          <p className="text-slate-500 text-sm sm:text-base">Panel de gestión premium</p>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="inline-flex items-center"
          >
            {theme === 'dark' ? (
              <Moon className="h-5 w-5 text-gray-300" />
            ) : (
              <Sun className="h-5 w-5 text-yellow-400" />
            )}
          </button>
          <Link
            href="/auth/login"
            className={buttonVariants({ variant: 'ghost', size: 'sm' })}
          >
            Entrar al panel
          </Link>
        </div>
        <Button
          variant="outline"
          className="rounded-full px-4 sm:px-6 py-2 shadow-sm border-slate-300 bg-white/50 backdrop-blur-sm w-full sm:w-auto"
        >
          <LogOut className="mr-2 h-4 w-4 text-purple-600" />
          Cerrar sesión
        </Button>
      </motion.div>
    </>
  );
}
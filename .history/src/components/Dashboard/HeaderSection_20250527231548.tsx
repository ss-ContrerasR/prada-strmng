import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export const HeaderSection = () => (
  <motion.div initial={{ y: -20 }} animate={{ y: 0 }} className="flex justify-between items-center">
    <div className="space-y-1">
      <h1 className="text-3xl font-bold text-slate-800">
        Bienvenido, <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">sergio_wXeREI</span>
      </h1>
      <p className="text-slate-500">Panel de gestión premium</p>
    </div>
    <Button variant="outline" className="rounded-full px-6 shadow-sm border-slate-300 bg-white/50 backdrop-blur-sm">
      <LogOut className="mr-2 h-4 w-4 text-purple-600" />
      Cerrar sesión
    </Button>
  </motion.div>
);
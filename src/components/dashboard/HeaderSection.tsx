import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export const HeaderSection = () => (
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
    <Button
      variant="outline"
      className="rounded-full px-4 sm:px-6 py-2 shadow-sm border-slate-300 bg-white/50 backdrop-blur-sm w-full sm:w-auto"
    >
      <LogOut className="mr-2 h-4 w-4 text-purple-600" />
      Cerrar sesión
    </Button>
  </motion.div>
);

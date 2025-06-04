'use client'

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { User, Phone, Send, Mail, PlusCircle, Eye, Shield } from "lucide-react";

// Función para generar una contraseña aleatoria
const generatePassword = (length = 12) => {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  return password;
};

export const AddUserSection = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    telegramId: "",
    correos: "",
    rol: "cliente",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const contrasena = generatePassword();

    // Determinar rol booleano
    const roles = {
      administrador: formData.rol === "administrador",
      cliente: formData.rol === "cliente",
      dueno: formData.rol === "dueno", // si en el futuro agregas esta opción
    };

    // Tomamos el primer correo si hay múltiples separados por espacio
    const correo = formData.correos.trim().split(/\s+/)[0];

    const payload = {
      usuario: formData.nombre,
      correo: correo,
      contrasena: contrasena,
      administrator: roles.administrador,
      cliente: roles.cliente,
      dueno: roles.dueno,
      id_telegram: formData.telegramId,
      celular: formData.telefono,
    };

    try {
      const response = await fetch("http://3.135.185.205:8000/usuarios/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Error al crear el usuario: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("✅ Usuario creado con éxito:", data);
      alert("Usuario creado correctamente");

      // Resetear el formulario
      setFormData({
        nombre: "",
        telefono: "",
        telegramId: "",
        correos: "",
        rol: "cliente",
      });
    } catch (error) {
      console.error("❌ Error al enviar datos:", error);
      alert("Hubo un error al crear el usuario.");
    }
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <PlusCircle className="h-7 w-7 text-purple-600" />
          Agregar Nuevo Usuario
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Nombre */}
            <motion.div whileHover={{ scale: 1.02 }} className="sm:col-span-3">
              <div className="relative">
                <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Nombre completo"
                  className="pl-10 h-11 w-full text-base focus:ring-2 focus:ring-purple-500/30"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
            </motion.div>

            {/* Teléfono */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="# Whatsapp"
                  type="tel"
                  className="pl-10 h-11 w-full text-base focus:ring-2 focus:ring-purple-500/30"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
            </motion.div>

            {/* Telegram */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <div className="relative">
                <Send className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="ID Telegram"
                  className="pl-10 h-11 w-full text-base focus:ring-2 focus:ring-purple-500/30"
                  value={formData.telegramId}
                  onChange={(e) => setFormData({ ...formData, telegramId: e.target.value })}
                />
              </div>
            </motion.div>
          </div>

          {/* Correos */}
          <motion.div whileHover={{ scale: 1.02 }} className="w-full md:col-span-2 lg:col-span-3">
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
              <Textarea
                placeholder="Correos (separados por espacios)"
                className="pl-10 pt-3 h-28 resize-none text-base focus:ring-2 focus:ring-purple-500/30 w-full"
                value={formData.correos}
                onChange={(e) => setFormData({ ...formData, correos: e.target.value })}
              />
            </div>
          </motion.div>

          {/* Rol */}
          <motion.div whileHover={{ scale: 1.02 }} className="w-full">
            <div className="relative">
              <Shield className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
              <select
                value={formData.rol}
                onChange={(e) => setFormData({ ...formData, rol: e.target.value })}
                className="pl-10 h-11 w-full text-base rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/30 dark:bg-slate-900 dark:border-slate-700 dark:text-white"
              >
                <option value="cliente">Cliente</option>
                <option value="administrador">Administrador</option>
                <option value="dueno">Dueño</option>
              </select>
            </div>
          </motion.div>

          {/* Botón */}
          <motion.div whileHover={{ scale: 1.02 }} className="w-full">
            <Button type="submit" className="w-full h-11 bg-purple-600 hover:bg-purple-700 text-white text-base">
              <PlusCircle className="mr-2 h-5 w-5" />
              Agregar Usuario
            </Button>
          </motion.div>
        </form>

        {/* Vista previa */}
        <div className="mt-8 p-4 bg-slate-50/50 rounded-xl border border-slate-200/30 overflow-x-hidden">
          <h3 className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2">
            <Eye className="h-4 w-4 text-purple-600" />
            Vista previa de datos
          </h3>
          <div className="space-y-2 text-sm text-slate-600 break-words whitespace-pre-wrap">
            <p><span className="font-medium">Nombre:</span> {formData.nombre || '-'}</p>
            <p><span className="font-medium">Teléfono:</span> {formData.telefono || '-'}</p>
            <p><span className="font-medium">Telegram ID:</span> {formData.telegramId || '-'}</p>
            <p><span className="font-medium">Correos:</span> {formData.correos || '-'}</p>
            <p><span className="font-medium">Rol:</span> {formData.rol || '-'}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

'use client';

import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
  User, Phone, Send, Mail, PlusCircle, Eye,
  Shield, CheckCircle, XCircle
} from 'lucide-react';

const generatePassword = (length = 12) => {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
  return Array.from({ length }, () => charset[Math.floor(Math.random() * charset.length)]).join('');
};

export const AddUserSection = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    telegramId: '',
    correos: '',
    rol: 'cliente',
  });

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    if (feedback) {
      const timeout = setTimeout(() => setFeedback(null), 5000);
      return () => clearTimeout(timeout);
    }
  }, [feedback]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const contrasena = generatePassword();

    const authCookie = Cookies.get('auth');
    let creadorId = null;

    try {
      if (authCookie) {
        const parsed = JSON.parse(authCookie);
        creadorId = parsed?.user?.id;
      }
    } catch (err) {
      console.error('Error leyendo cookie auth:', err);
    }

    if (!creadorId) {
      setFeedback({ type: 'error', message: 'No se pudo obtener el ID del creador desde la sesión.' });
      return;
    }

    const roles = {
      administrador: formData.rol === 'administrador',
      cliente: formData.rol === 'cliente',
      dueno: formData.rol === 'dueno',
    };

    const correoList = formData.correos.trim().split(/\s+/);
    const payloadUsuario = {
      usuario: formData.nombre,
      contrasena,
      administrator: roles.administrador,
      cliente: roles.cliente,
      dueno: roles.dueno,
      id_telegram: formData.telegramId,
      celular: formData.telefono,
      creador: creadorId,
    };

    try {
      const userResponse = await fetch('http://3.135.185.205:8000/usuarios/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payloadUsuario),
      });

      const responseData = await userResponse.json();

      if (!userResponse.ok) {
        console.error('Error detalle:', responseData);

        const errorMessage =
          typeof responseData === 'object'
            ? JSON.stringify(responseData, null, 2) // Mostrar el JSON de error formateado
            : String(responseData);

        setFeedback({ type: 'error', message: errorMessage });
        return;
      }

      const userData = responseData;

      await Promise.all(
        correoList.map((correo) =>
          fetch('http://3.135.185.205:8000/cuentas/cuenta', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              correo,
              dueno: userData.id,
              usuarios: null,
            }),
          })
        )
      );

      setFeedback({ type: 'success', message: 'Usuario y correos creados correctamente.' });
      setFormData({ nombre: '', telefono: '', telegramId: '', correos: '', rol: 'cliente' });

    } catch (error) {
      console.error('Error general:', error);
      setFeedback({ type: 'error', message: 'Hubo un error inesperado al crear el usuario o los correos.' });
    }


  };

  return (
    <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/40 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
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
                <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 dark:text-slate-500" />
                <Input
                  placeholder="Nombre completo"
                  className="pl-10 h-11 w-full text-base"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
            </motion.div>

            {/* Teléfono */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 dark:text-slate-500" />
                <Input
                  placeholder="# Whatsapp"
                  type="tel"
                  className="pl-10 h-11 w-full text-base"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
            </motion.div>

            {/* Telegram ID */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <div className="relative">
                <Send className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 dark:text-slate-500" />
                <Input
                  placeholder="ID Telegram"
                  className="pl-10 h-11 w-full text-base"
                  value={formData.telegramId}
                  onChange={(e) => setFormData({ ...formData, telegramId: e.target.value })}
                />
              </div>
            </motion.div>
          </div>

          {/* Correos */}
          <motion.div whileHover={{ scale: 1.02 }} className="w-full">
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 dark:text-slate-500" />
              <Textarea
                placeholder="Correos (separados por espacios)"
                className="pl-10 pt-3 h-28 resize-y text-base w-full"
                value={formData.correos}
                onChange={(e) => setFormData({ ...formData, correos: e.target.value })}
              />
            </div>
          </motion.div>

          {/* Rol */}
          <motion.div whileHover={{ scale: 1.02 }} className="w-full">
            <div className="relative">
              <Shield className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 dark:text-slate-500" />
              <select
                value={formData.rol}
                onChange={(e) => setFormData({ ...formData, rol: e.target.value })}
                className="pl-10 h-11 w-full text-base rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30"
              >
                <option value="cliente">Cliente</option>
                <option value="administrador">Administrador</option>
              </select>
            </div>
          </motion.div>

          {/* Botón enviar */}
          <motion.div whileHover={{ scale: 1.02 }} className="w-full">
            <Button type="submit" className="w-full h-11 bg-purple-600 hover:bg-purple-700 text-white text-base">
              <PlusCircle className="mr-2 h-5 w-5" />
              Agregar Usuario
            </Button>
          </motion.div>
        </form>

        {/* Feedback */}
        {feedback && (
          <div className={`mt-6 flex items-center gap-2 px-4 py-3 rounded-md transition-all text-sm font-medium ${feedback.type === 'success'
            ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
            : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
            }`}>
            {feedback.type === 'success' ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
            {feedback.message}
          </div>
        )}

        {/* Vista previa */}
        <div className="mt-8 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-600 overflow-x-hidden">
          <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3 flex items-center gap-2">
            <Eye className="h-4 w-4 text-purple-600" />
            Vista previa de datos
          </h3>
          <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 break-words whitespace-pre-wrap">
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

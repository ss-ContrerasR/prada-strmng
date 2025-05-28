import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { User, Phone, Send, Mail, PlusCircle, Eye } from "lucide-react";

export const AddUserSection = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    telegramId: '',
    // correos: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica para manejar el envío del formulario
    console.log(formData);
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
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Campo Nombre */}
            <motion.div whileHover={{ scale: 1.02 }} className="lg:col-span-2">
              <div className="relative">
                <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Nombre completo"
                  className="pl-10 h-11 text-base focus:ring-2 focus:ring-purple-500/30"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                />
              </div>
            </motion.div>

            {/* Campo Teléfono */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Número telefónico"
                  type="tel"
                  className="pl-10 h-11 text-base focus:ring-2 focus:ring-purple-500/30"
                  value={formData.telefono}
                  onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                />
              </div>
            </motion.div>

            {/* Campo Telegram */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <div className="relative">
                <Send className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="ID de Telegram"
                  className="pl-10 h-11 text-base focus:ring-2 focus:ring-purple-500/30"
                  value={formData.telegramId}
                  onChange={(e) => setFormData({...formData, telegramId: e.target.value})}
                />
              </div>
            </motion.div>

            {/* Campo Correos */}
            <motion.div whileHover={{ scale: 1.02 }} className="lg:col-span-3">
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Correos (separados por espacios)"
                  className="pl-10 h-11 text-base focus:ring-2 focus:ring-purple-500/30"
                //   value={formData.correos}
                //   onChange={(e) => setFormData({...formData, correos: e.target.value})}
                />
              </div>
            </motion.div>

            {/* Botón de enviar */}
            <motion.div 
              whileHover={{ scale: 1.02 }} 
              className="lg:col-span-2"
            >
              <Button 
                type="submit" 
                className="w-full h-11 bg-purple-600 hover:bg-purple-700 text-white text-base"
              >
                <PlusCircle className="mr-2 h-5 w-5" />
                Agregar Usuario
              </Button>
            </motion.div>
          </div>
        </form>

        {/* Sección de vista previa */}
        <div className="mt-8 p-4 bg-slate-50/50 rounded-xl border border-slate-200/30">
          <h3 className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2">
            <Eye className="h-4 w-4 text-purple-600" />
            Vista previa de datos
          </h3>
          <div className="space-y-2 text-sm text-slate-600">
            <p><span className="font-medium">Nombre:</span> {formData.nombre || '-'}</p>
            <p><span className="font-medium">Teléfono:</span> {formData.telefono || '-'}</p>
            <p><span className="font-medium">Telegram ID:</span> {formData.telegramId || '-'}</p>
            {/* <p><span className="font-medium">Correos:</span> {formData.correos || '-'}</p> */}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
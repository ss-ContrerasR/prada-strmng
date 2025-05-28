'use client';

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SettingsIcon } from "@/components/icons";

export const UserEditSection = () => {
  const [userData, setUserData] = useState({
    name: 'Ana Pérez',
    telegram: '@ana_telegram',
    whatsapp: '+1234567890'
  });

  const handleSave = () => {
    // Lógica para guardar los cambios
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <SettingsIcon className="h-7 w-7 text-purple-600" />
          Editar Usuario
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
            <Input
              value={userData.name}
              onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              className="h-12 text-base focus:ring-2 focus:ring-purple-500/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">ID Telegram</label>
            <Input
              value={userData.telegram}
              onChange={(e) => setUserData({ ...userData, telegram: e.target.value })}
              className="h-12 text-base focus:ring-2 focus:ring-purple-500/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Número de WhatsApp</label>
            <Input
              value={userData.whatsapp}
              onChange={(e) => setUserData({ ...userData, whatsapp: e.target.value })}
              className="h-12 text-base focus:ring-2 focus:ring-purple-500/30"
            />
          </div>
        </div>

        <Button
          onClick={handleSave}
          className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white text-lg"
        >
          Guardar Cambios
        </Button>
      </CardContent>
    </Card>
  );
};
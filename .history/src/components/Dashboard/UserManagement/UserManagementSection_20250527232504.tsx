import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
// import { UserForm } from "./UserForm";
import { UserListItem } from "./UserListItem";
import { SearchIcon, PanelIcon } from "@/components/icons";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UserIcon } from "lucide-react";

export const UserManagementSection = () => {
  const [users] = useState([
    {
      id: 1,
      name: "Ana Pérez",
      telegram: "@ana_telegram",
      phone: "+1234567890",
      emails: ["ana@empresa.com", "ana.personal@mail.com"]
    }
  ]);

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <UserIcon className="h-7 w-7 text-purple-600" />
              Gestión de Usuarios
            </CardTitle>
            <CardDescription className="text-slate-500 pl-10">
              Administra y organiza los usuarios del sistema
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* <UserForm /> */}
        
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="relative flex-1 w-full group">
            <SearchIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
            <Input
              placeholder="Buscar por correo o nombre..."
              className="pl-10 border-slate-300 bg-white shadow-sm h-11 text-base focus:ring-2 focus:ring-purple-500/30 w-full"
            />
          </div>
          <Button variant="outline" className="h-11 text-slate-600">
            <PanelIcon className="mr-2 h-5 w-5" />
            Ver Paneles
          </Button>
        </div>

        <div className="space-y-5">
          {users.map((user) => (
            <UserListItem key={user.id} user={user} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
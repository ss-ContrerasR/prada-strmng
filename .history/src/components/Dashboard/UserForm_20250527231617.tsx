import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@/components/icons";

export const UserForm = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <div className="lg:col-span-2">
        <Input placeholder="Nombre completo" className="h-11 text-base focus:ring-2 focus:ring-purple-500/30" />
      </div>
      <Input placeholder="ID Telegram" className="h-11 text-base focus:ring-2 focus:ring-purple-500/30" />
      <Input placeholder="Número telefónico" type="tel" className="h-11 text-base focus:ring-2 focus:ring-purple-500/30" />
      <div className="lg:col-span-3">
        <Input placeholder="Correos (separados por espacios)" className="h-11 text-base focus:ring-2 focus:ring-purple-500/30" />
      </div>
      <Button className="h-11 bg-purple-600 hover:bg-purple-700 text-white text-base lg:col-span-2">
        <PlusIcon className="mr-2 h-5 w-5" />
        Agregar Usuario
      </Button>
    </div>
  </div>
);

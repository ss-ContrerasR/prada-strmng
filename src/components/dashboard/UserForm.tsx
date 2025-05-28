import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@/components/icons";

export const UserForm = () => (
  <div className="space-y-6 w-full">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <div className="sm:col-span-2 lg:col-span-2">
        <Input
          placeholder="Nombre completo"
          className="h-11 w-full text-base focus:ring-2 focus:ring-purple-500/30"
        />
      </div>

      <Input
        placeholder="ID Telegram"
        className="h-11 w-full text-base focus:ring-2 focus:ring-purple-500/30"
      />

      <Input
        placeholder="Número telefónico"
        type="tel"
        className="h-11 w-full text-base focus:ring-2 focus:ring-purple-500/30"
      />

      <div className="sm:col-span-2 lg:col-span-3">
        <Input
          placeholder="Correos (separados por espacios)"
          className="h-11 w-full text-base focus:ring-2 focus:ring-purple-500/30"
        />
      </div>

      <div className="sm:col-span-2 lg:col-span-2">
        <Button className="h-11 w-full bg-purple-600 hover:bg-purple-700 text-white text-base">
          <PlusIcon className="mr-2 h-5 w-5" />
          Agregar Usuario
        </Button>
      </div>
    </div>
  </div>
);

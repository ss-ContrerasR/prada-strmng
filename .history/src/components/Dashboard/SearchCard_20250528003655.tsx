import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon } from "@/components/icons";

export const SearchCard = () => (
  <Card className="bg-white/70 backdrop-blur-sm border border-slate-200/30 shadow-xl w-full">
    <CardHeader>
      <CardTitle className="text-slate-700 text-lg sm:text-xl">Buscador</CardTitle>
      <CardDescription className="text-slate-500 text-sm sm:text-base">
        Búsqueda y eliminación rápida
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="relative">
        <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
        <Input
          placeholder="Buscar..."
          className="pl-10 border-slate-300 bg-white shadow-sm w-full"
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-2 w-full">
        <Button className="bg-purple-600 hover:bg-purple-700 shadow-sm w-full sm:w-auto">
          Buscar
        </Button>
        <Button
          variant="destructive"
          className="bg-red-600 hover:bg-red-700 shadow-sm w-full sm:w-auto"
        >
          Eliminar seleccionados
        </Button>
      </div>
    </CardContent>
  </Card>
);

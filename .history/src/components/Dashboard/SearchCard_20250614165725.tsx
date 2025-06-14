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
  <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/40 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-shadow w-full">
    <CardHeader>
      <CardTitle className="text-slate-700 dark:text-white text-lg sm:text-xl">
        Buscador
      </CardTitle>
      <CardDescription className="text-slate-500 dark:text-slate-300 text-sm sm:text-base">
        Búsqueda y eliminación rápida
      </CardDescription>
    </CardHeader>

    <CardContent className="space-y-4">
      <div className="relative group">
        <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-slate-400 dark:text-slate-300 group-focus-within:text-purple-500" />
        <Input
          placeholder="Buscar..."
          className="pl-10 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm w-full h-11 text-base"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2 w-full">
        <Button className="bg-purple-600 hover:bg-purple-700 text-white shadow-sm w-full sm:w-auto">
          Buscar
        </Button>
        <Button
          variant="destructive"
          className="bg-red-600 hover:bg-red-700 text-white shadow-sm w-full sm:w-auto"
        >
          Eliminar seleccionados
        </Button>
      </div>
    </CardContent>
  </Card>
);

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon } from "@/components/icons";
import { motion } from "framer-motion";
import { UserIcon } from "lucide-react";

export const ProfileTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');

  const sampleData = [
    { email: 'admin@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'ventas@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'soporte@disney.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'marketing@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'dev@disney.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
  ];

  const filteredData = sampleData.filter(item =>
    item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <UserIcon className="h-7 w-7 text-purple-600" />
          Perfiles Asociados
        </CardTitle>
      </CardHeader>

            <CardContent className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="relative flex-1 w-full group">
            <SearchIcon className="absolute left-3 top-3.5 h-6 w-6 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
            <Input
              placeholder="Buscar..."
              className="pl-12 border-slate-300 bg-white shadow-sm h-12 text-base focus:ring-2 focus:ring-purple-500/30 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-slate-600">Mostrar:</span>
            <select
              className="h-12 px-4 rounded-lg border border-slate-300 bg-white"
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
            >
              {[5, 10, 15, 20].map(size => (
                <option key={size} value={size}>{size} registros</option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200/40 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="px-6 py-4 text-left text-slate-600 font-semibold">Correo Electrónico</th>
                <th className="px-6 py-4 text-left text-slate-600 font-semibold">Perfiles Asociados</th>
                {/* <th className="px-6 py-4 text-left text-slate-600 font-semibold">Acciones</th> */}
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item, index) => (
                <motion.tr
                  key={index}
                  whileHover={{ backgroundColor: '#f8fafc' }}
                  className="border-t border-slate-100/60"
                >
                  <td className="px-6 py-4 font-medium text-slate-700">{item.email}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {item.perfiles.map((perfil, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-purple-100/80 text-purple-700 rounded-full text-sm"
                        >
                          {perfil}
                        </span>
                      ))}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-600">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredData.length)} de {filteredData.length}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Anterior
            </Button>
            <Button
              variant="outline"
              disabled={indexOfLastItem >= filteredData.length}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Siguiente
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
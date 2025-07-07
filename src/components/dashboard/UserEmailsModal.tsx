'use client';

import { useState, useMemo } from "react";
import { Dialog } from "@headlessui/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface Correo {
  id: number;
  correo: string;
  usuarioId: number; // Asegúrate de tener este campo relacionado correctamente
}

interface UserEmailsModalProps {
  correos: Correo[];
  userName: string;
}

export const UserEmailsModal = ({ correos, userName }: UserEmailsModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const correosFiltrados = useMemo(() => {
    return correos.filter(c =>
      c.correo.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, correos]);

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="text-sm text-purple-600 border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900"
      >
        Ver correos ({correos.length})
      </Button>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50 overflow-auto">
          <Dialog.Panel className="w-full max-w-md bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <Dialog.Title className="text-lg font-bold text-slate-800 dark:text-white">
                Correos de {userName}
              </Dialog.Title>
              <button onClick={() => setIsOpen(false)}>
                <X className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </button>
            </div>

            {correos.length > 0 && (
              <div className="mb-4">
                <Input
                  placeholder="Buscar correo..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-10"
                />
              </div>
            )}

            {correosFiltrados.length > 0 ? (
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {correosFiltrados.map((correo) => (
                  <li
                    key={correo.id}
                    className="p-3 border rounded-md bg-slate-50 dark:bg-slate-800"
                  >
                    {correo.correo}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">
                {search
                  ? 'No se encontraron resultados.'
                  : 'Este usuario no tiene correos registrados.'}
              </p>
            )}

            <div className="mt-6 text-right">
              <Button
                onClick={() => setIsOpen(false)}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                Cerrar
              </Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
};

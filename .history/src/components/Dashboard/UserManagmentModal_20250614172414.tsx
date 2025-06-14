// components/UsuariosModal.tsx
"use client";

import { Dialog } from "@headlessui/react";
import {
  ClipboardList,
  X,
  BadgeCheck,
  Briefcase,
  ShieldCheck,
  ShieldOff,
  Plus,
  Trash,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { UserEmailsModal } from "./UserEmailsModal";

interface Usuario {
  id: number;
  usuario: string;
  dueno: boolean;
  cliente: boolean;
  administrator: boolean;
}

interface Correo {
  id: number;
  correo: string;
  usuarioId: number;
}

interface UsuariosModalProps {
  isOpen: boolean;
  onClose: () => void;
  usuarios: Usuario[];
  correosAsociados: (userId: number) => Correo[];
}

export const UsuariosModal = ({
  isOpen,
  onClose,
  usuarios,
  correosAsociados,
}: UsuariosModalProps) => {
  const [filtro, setFiltro] = useState("todos");
  const [busqueda, setBusqueda] = useState("");
  const [correoModal, setCorreoModal] = useState<null | number>(null);
  const [nuevoCorreo, setNuevoCorreo] = useState("");

  const usuariosFiltrados = usuarios.filter((u) => {
    const matchBusqueda = u.usuario
      .toLowerCase()
      .includes(busqueda.toLowerCase());
    const matchFiltro =
      filtro === "todos"
        ? true
        : filtro === "dueno"
        ? u.dueno
        : filtro === "cliente"
        ? u.cliente
        : u.administrator;
    return matchBusqueda && matchFiltro;
  });

  const handleEnviarCorreo = () => {
    if (nuevoCorreo.trim()) {
      // Aquí podrías llamar a una función de envío
      console.log("Correo enviado a usuario ID:", correoModal, nuevoCorreo);
      setNuevoCorreo("");
      setCorreoModal(null);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
      <div className="fixed inset-0 flex items-center justify-center p-4 overflow-auto z-50">
        <Dialog.Panel className="w-full max-w-6xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl shadow-xl p-6">
          <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
            <Dialog.Title className="text-xl font-bold flex items-center gap-2 text-slate-800 dark:text-white">
              <ClipboardList className="h-5 w-5 text-purple-600" />
              Lista Completa de Usuarios
            </Dialog.Title>

            <div className="flex gap-2 flex-wrap">
              <Input
                placeholder="Buscar usuario..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-40 sm:w-52"
              />
              <select
                value={filtro}
                onChange={(e) => setFiltro(e.target.value)}
                className="border border-slate-300 dark:border-slate-700 rounded-md px-3 py-2 bg-white dark:bg-slate-800 text-sm"
              >
                <option value="todos">Todos</option>
                <option value="dueno">Dueños</option>
                <option value="cliente">Clientes</option>
                <option value="administrator">Administradores</option>
              </select>
              <button onClick={onClose}>
                <X className="h-6 w-6 text-slate-600 dark:text-slate-300" />
              </button>
            </div>
          </div>

          <table className="w-full table-auto text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="px-4 py-2 text-left">Usuario</th>
                <th className="px-4 py-2 text-center">Rol</th>
                <th className="px-4 py-2 text-center">Correos</th>
                <th className="px-4 py-2 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {usuariosFiltrados.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                  <td className="px-4 py-2">{u.usuario}</td>
                  <td className="px-4 py-2 text-center">
                    <div className="flex gap-2 justify-center">
                      {u.dueno && (
                        <BadgeCheck className="text-green-500" />
                      )}
                      {u.cliente && (
                        <Briefcase className="text-blue-500" />
                      )}
                      {u.administrator && (
                        <ShieldCheck
                          className="text-purple-500"
                        
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-2 text-center">
                    <div className="space-y-1">
                        <UserEmailsModal
  userName={u.usuario}
  correos={correosAsociados.filter(c => c.usuarioId === u.id)}
/>

                      {correosAsociados(u.id).map((c) => (
                        <div
                          key={c.id}
                          className="flex items-center justify-between gap-2"
                        >
                          <span className="truncate">{c.correo}</span>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="text-red-500 hover:bg-red-100 dark:hover:bg-red-900"
                          >
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900 mt-2"
                        onClick={() => setCorreoModal(u.id)}
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Añadir correo
                      </Button>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-center space-x-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <ShieldCheck className="h-5 w-5" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <ShieldOff className="h-5 w-5" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Modal para añadir correo */}
          {correoModal !== null && (
            <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg max-w-md w-full relative">
                <button
                  className="absolute top-3 right-3 text-slate-500 hover:text-red-500"
                  onClick={() => setCorreoModal(null)}
                >
                  <X className="h-5 w-5" />
                </button>
                <h3 className="text-lg font-semibold mb-3">Añadir correo</h3>
                <textarea
                  value={nuevoCorreo}
                  onChange={(e) => setNuevoCorreo(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-2 mb-4"
                  placeholder="Correo electrónico..."
                />
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white" onClick={handleEnviarCorreo}>
                  Enviar
                </Button>
              </div>
            </div>
          )}
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

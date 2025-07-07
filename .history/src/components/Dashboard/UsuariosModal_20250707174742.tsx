'use client';

import { Dialog } from "@headlessui/react";
import {
  ClipboardList,
  X,
  BadgeCheck,
  Briefcase,
  ShieldCheck,
  ShieldOff,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { UserEmailsModal } from "./UserEmailsModal";
import { Toast } from "@/components/ui/Toast";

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

  const [toast, setToast] = useState<{
    show: boolean;
    type: 'success' | 'error';
    message: string;
  }>({ show: false, type: 'success', message: '' });

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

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

  const handleEnviarCorreo = async () => {
    if (nuevoCorreo.trim() && correoModal !== null) {
      try {
        const res = await fetch('http://3.135.185.205:8000/cuentas/cuenta', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            correo: nuevoCorreo.trim(),
            dueno: correoModal,
            usuarios: "", // debe ser string vacío, no null
          }),
        });

        if (!res.ok) {
          const error = await res.json();
          console.error("Respuesta del servidor:", error);
          showToast('error', 'Error al guardar el/los correos');
          return;
        }

        showToast('success', 'Correo(s) guardado(s) correctamente');
        setNuevoCorreo('');
        setCorreoModal(null);
      } catch (err) {
        console.error('Error:', err);
        showToast('error', 'Ocurrió un error inesperado');
      }
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
      <div className="fixed inset-0 flex items-center justify-center p-4 overflow-auto z-50">
        <Dialog.Panel className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-xl shadow-xl p-6">
          <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
            <Dialog.Title className="text-xl font-bold flex items-center gap-2">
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
                className="border rounded-md px-3 py-2 bg-white dark:bg-slate-800 text-sm"
              >
                <option value="todos">Todos</option>
                <option value="dueno">Dueños</option>
                <option value="cliente">Clientes</option>
                <option value="administrator">Administradores</option>
              </select>
              <Button variant="ghost" onClick={onClose}>
                <X className="h-6 w-6" />
              </Button>
            </div>
          </div>

          <table className="w-full table-auto text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-2 text-left">Usuario</th>
                <th className="px-4 py-2 text-center">Rol</th>
                <th className="px-4 py-2 text-center">Correos</th>
                <th className="px-4 py-2 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {usuariosFiltrados.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                  <td className="px-4 py-2">{u.usuario}</td>
                  <td className="px-4 py-2 text-center">
                    <div className="flex justify-center gap-2">
                      {u.dueno && <BadgeCheck className="text-green-500" />}
                      {u.cliente && <Briefcase className="text-blue-500" />}
                      {u.administrator && (
                        <ShieldCheck className="text-purple-500" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-2 text-center">
                    <div className="space-y-1">
                      {/* <UserEmailsModal
                        userName={u.usuario}
                        correos={correosAsociados(u.id)}
                      /> */}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setCorreoModal(u.id)}
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Añadir correo
                      </Button>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-center space-x-2">
                    <Button size="icon" variant="ghost">
                      <ShieldCheck className="h-5 w-5" />
                    </Button>
                    <Button size="icon" variant="ghost">
                      <ShieldOff className="h-5 w-5" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {correoModal !== null && (
            <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg w-full max-w-md relative">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setCorreoModal(null)}
                  className="absolute top-3 right-3"
                >
                  <X className="h-5 w-5" />
                </Button>
                <h3 className="text-lg font-semibold mb-3">Añadir correo</h3>
                <textarea
                  value={nuevoCorreo}
                  onChange={(e) => setNuevoCorreo(e.target.value)}
                  rows={4}
                  className="w-full rounded-md p-2 mb-4 dark:bg-slate-900"
                  placeholder="Correo electrónico..."
                />
                <Button
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={handleEnviarCorreo}
                >
                  Guardar correo
                </Button>
              </div>
            </div>
          )}

          {/* Toast de éxito o error */}
          <Toast show={toast.show} type={toast.type} message={toast.message} />
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

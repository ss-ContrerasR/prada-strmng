'use client';

import { Dialog } from "@headlessui/react";
import {
  ClipboardList,
  X,
  BadgeCheck,
  Briefcase,
  ShieldCheck,
  // ShieldOff,
  // Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { UserEmailsModal } from "./UserEmailsModal";
import { Toast } from "@/components/ui/Toast";
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";

interface Usuario {
  id: number;
  usuario: string;
  dueno: boolean;
  cliente: boolean;
  administrator: boolean;
}

interface CuentaResponse {
  status: string;
  creadas: { id: number; correo: string }[];
  omitidas: { id: number; correo: string }[];
}

interface UsuariosModalProps {
  isOpen: boolean;
  onClose: () => void;
  usuarios: Usuario[];
  correosAsociados?: (id: number) => { id: number; correo: string; usuarioId: number }[];
}

export const UsuariosModal = ({ isOpen, onClose, usuarios }: UsuariosModalProps) => {
  const [filtro, setFiltro] = useState("todos");
  const [busqueda, setBusqueda] = useState("");
  const [correoModal, setCorreoModal] = useState<null | number>(null);
  const [nuevoCorreo, setNuevoCorreo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [toast, setToast] = useState<{ show: boolean; type: 'success' | 'error'; message: string }>(
    { show: false, type: 'success', message: '' }
  );

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
  };

  const usuariosFiltrados = usuarios.filter((u) => {
    const matchBusqueda = u.usuario.toLowerCase().includes(busqueda.toLowerCase());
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

  const totalPages = Math.ceil(usuariosFiltrados.length / itemsPerPage);
  const usuariosPaginados = usuariosFiltrados.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleEnviarCorreo = async () => {
    if (nuevoCorreo.trim() && correoModal !== null) {
      const correoNormalizado = nuevoCorreo.trim().replace(/\s+/g, " ");

      try {
        const res = await fetch('https://backcode.space/cuentas/cuenta', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            correo: correoNormalizado,
            dueno: correoModal,
            usuarios: []
          })
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(errorText || "Error desconocido");
        }

        const data: CuentaResponse = await res.json();

        const creados = data.creadas.map((c) => c.correo).join(', ');
        const omitidos = data.omitidas.map((o) => o.correo).join(', ');

        if (creados && omitidos) {
          showToast('success', `Creados: ${creados}. Omitidos: ${omitidos}`);
        } else if (creados) {
          showToast('success', `Creados: ${creados}`);
        } else if (omitidos) {
          showToast('error', `Omitidos: ${omitidos}`);
        } else {
          showToast('error', 'No se crearon cuentas.');
        }

        setNuevoCorreo('');
        setCorreoModal(null);
      } catch (err) {
        console.error("Error al guardar correo:", err);
        showToast('error', 'Error al guardar el correo');
      }
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
      <div className="fixed inset-0 flex items-center justify-center p-4 overflow-auto z-50">
        <Dialog.Panel className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-xl shadow-xl p-6">
          {/* Encabezado */}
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
                {/* <option value="dueno">Dueños</option> */}
                <option value="cliente">Clientes</option>
                <option value="administrator">Administradores</option>
              </select>
              <Select onValueChange={(value) => setItemsPerPage(parseInt(value))}>
                <SelectTrigger className="w-28 text-sm">
                  <span>{itemsPerPage} por página</span>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="ghost" onClick={onClose}>
                <X className="h-6 w-6" />
              </Button>
            </div>
          </div>

          {/* Tabla */}
          <div className="overflow-auto max-h-[500px] rounded-md border">
            <table className="w-full table-auto text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="px-4 py-2 text-left">Usuario</th>
                  <th className="px-4 py-2 text-center">Rol</th>
                  <th className="px-4 py-2 text-center">Correos</th>
                  {/* <th className="px-4 py-2 text-center">Acciones</th> */}
                </tr>
              </thead>
              <tbody className="divide-y">
                {usuariosPaginados.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                    <td className="px-4 py-2">{u.usuario}</td>
                    <td className="px-4 py-2 text-center">
                      <div className="flex justify-center gap-2">
                        {u.dueno && <BadgeCheck className="text-green-500" />}
                        {u.cliente && <Briefcase className="text-blue-500" />}
                        {u.administrator && <ShieldCheck className="text-purple-500" />}
                      </div>
                    </td>
                    <td className="px-4 py-2 text-center">
                      <div className="space-y-1">
                        <UserEmailsModal userId={u.id} userName={u.usuario} />
                        {/* <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setCorreoModal(u.id)}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Añadir correo
                        </Button> */}
                      </div>
                    </td>
                    {/* <td className="px-4 py-2 text-center space-x-2">
                      <Button size="icon" variant="ghost">
                        <ShieldCheck className="h-5 w-5" />
                      </Button>
                      <Button size="icon" variant="ghost">
                        <ShieldOff className="h-5 w-5" />
                      </Button>
                    </td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
          <div className="flex justify-center mt-4 gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <Button
                key={i}
                size="sm"
                variant={currentPage === i + 1 ? "default" : "outline"}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
          </div>

          {/* Modal de correos */}
          {correoModal !== null && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
              <div className="bg-white dark:bg-slate-900 w-full max-w-md p-6 rounded-2xl shadow-2xl relative border border-slate-200 dark:border-slate-700 space-y-4">
                <button
                  onClick={() => setCorreoModal(null)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-red-500 transition"
                >
                  <X className="w-5 h-5" />
                </button>

                <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                  Añadir correos al usuario
                </h2>

                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Ingresa uno o más correos separados por espacios. Ejemplo:{" "}
                  <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-xs">
                    ejemplo@mail.com example@dominio.com
                  </code>
                </p>

                <textarea
                  value={nuevoCorreo}
                  onChange={(e) => setNuevoCorreo(e.target.value)}
                  rows={5}
                  placeholder="correo1@dominio.com correo2@otro.com"
                  className="w-full resize-y min-h-[120px] rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <Button
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm"
                  onClick={handleEnviarCorreo}
                  disabled={nuevoCorreo.trim() === ""}
                >
                  Guardar correos
                </Button>
              </div>
            </div>
          )}

          <Toast show={toast.show} type={toast.type} message={toast.message} />
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

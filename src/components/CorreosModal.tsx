'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableHead, TableHeader, TableRow, TableCell } from '@/components/ui/table';

interface Usuario {
  id: number;
  usuario: string;
}

interface Cuenta {
  id: number;
  correo: string;
  dueno: number;
}

interface CorreosModalProps {
  isOpen: boolean;
  onClose: () => void;
  usuario: Usuario;
  cuentas: Cuenta[];
  reload: () => void;
}

export const CorreosModal = ({
  isOpen,
  onClose,
  usuario,
  cuentas,
  reload
}: CorreosModalProps) => {
  const [newCorreo, setNewCorreo] = useState('');
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 3;

  const filtered = search
    ? cuentas.filter(c => c.correo.toLowerCase().includes(search.toLowerCase()))
    : cuentas;

  const paginated = filtered.slice(page * perPage, (page + 1) * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const handleAddCorreo = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setError('ID de usuario no encontrado');
      return;
    }

    if (!newCorreo) {
      setError('El correo no puede estar vacío');
      return;
    }

    try {
      const response = await fetch('http://3.135.185.205:8000/cuentas/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          correo: newCorreo,
          dueno: usuario.id,
          usuario: null,
          contrasena: null,
          creado_por: parseInt(userId)
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || 'Error al añadir correo');
      }

      setNewCorreo('');
      setError('');
      reload();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error desconocido');
      }
    }

  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Correos de {usuario.usuario}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <Input
              placeholder="Buscar correo..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
            />
            <Input
              placeholder="Nuevo correo"
              value={newCorreo}
              onChange={(e) => setNewCorreo(e.target.value)}
              className="w-1/2"
            />
            <Button onClick={handleAddCorreo}>Añadir</Button>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Correo</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map(correo => (
                <TableRow key={correo.id}>
                  <TableCell>{correo.id}</TableCell>
                  <TableCell>{correo.correo}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={() => setPage(p => Math.max(p - 1, 0))}
              disabled={page === 0}
            >
              Anterior
            </Button>
            <Button
              variant="outline"
              onClick={() => setPage(p => Math.min(p + 1, totalPages - 1))}
              disabled={page >= totalPages - 1}
            >
              Siguiente
            </Button>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

type Usuario = {
  id: number;
  usuario: string;
  correo?: string;
};

type Props = {
  usuario: Usuario;
};

interface ErrorDetail {
  loc?: (string | number)[];
  msg: string;
  [key: string]: unknown;
}

const EliminarUsuario: React.FC<Props> = ({ usuario }) => {
  const handleEliminar = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}');
      const duenoBool = Boolean(userData?.dueno);
      const creador = parseInt(localStorage.getItem('userId') || '0', 10);
      const correo = (usuario.correo ?? usuario.usuario).trim();
      const dueno = usuario.id;

      const queryParams = new URLSearchParams({ dueno: String(duenoBool) });

      const payload = {
        correo,
        creador,
        dueno,
      };

      console.log('📤 Enviando al backend (DELETE):');
      console.log('Query:', queryParams.toString());
      console.log('Body:', payload);

      const response = await fetch(`https://backcode.space/cuentas/eliminar/?${queryParams}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Respuesta del backend con error 422:', errorData);

        if (Array.isArray(errorData.detail)) {
          console.error('Detalles del error:');
          errorData.detail.forEach((err: ErrorDetail, index: number) => {
            console.error(`${index + 1}. ${err.loc?.join('.')}: ${err.msg}`);
          });
        }

        throw new Error('Error al eliminar');
      }

      const result = await response.json();
      console.log('Usuario eliminado:', result);
      alert('Usuario eliminado correctamente');
    } catch (error) {
      console.error('Error al eliminar:', error);
      alert('Ocurrió un error al eliminar');
    }
  };

  return (
    <Button variant="destructive" onClick={handleEliminar}>
      Eliminar
    </Button>
  );
};

export default EliminarUsuario;

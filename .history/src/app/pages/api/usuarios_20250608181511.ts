// pages/api/usuarios.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  _req: NextApiRequest, // guion bajo para indicar que no se usa
  res: NextApiResponse
) {
  try {
    const response = await fetch('http://3.135.185.205:8000/menu/1');
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('Error en el proxy:', error);
    res.status(500).json({ error: 'Error al obtener los datos del backend' });
  }
}

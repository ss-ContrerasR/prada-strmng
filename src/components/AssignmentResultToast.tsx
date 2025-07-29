// components/AssignmentResultToast.tsx
import { XCircle } from 'lucide-react';

interface UsuarioAsociado {
  nombre_usuario: string;
  relacion_id: number;
}

interface ResultadoOtrosClientes {
  correo: string;
  razon: string;
  otros_clientes: UsuarioAsociado[];
}

interface AssignmentResultToastProps {
  creadas: string[];
  omitidas: string[];
  aduenadas: string[];
  otros_clientes: ResultadoOtrosClientes[];
  onClose: () => void;
}

export const AssignmentResultToast = ({ 
  creadas, 
  omitidas, 
  aduenadas, 
  otros_clientes,
  onClose
}: AssignmentResultToastProps) => {
  const asignadasExitosamente = [...creadas, ...aduenadas];
  const total = asignadasExitosamente.length + omitidas.length + otros_clientes.length;
  
  return (
    <div className="w-full max-w-md rounded-lg border bg-background shadow-lg">
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-foreground">
            Resultado de asignación de correos
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            aria-label="Cerrar notificación"
          >
            <XCircle className="h-5 w-5" />
          </button>
        </div>
        
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
          {/* Cuentas asignadas exitosamente (creadas + aduenadas) */}
          {asignadasExitosamente.length > 0 && (
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-3">
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/20">
                  {asignadasExitosamente.length}
                </div>
                <span className="font-medium">Asignadas correctamente</span>
              </div>
              <ul className="mt-2 ml-2 space-y-1">
                {asignadasExitosamente.map((correo, idx) => (
                  <li 
                    key={idx} 
                    className="truncate text-sm text-green-700 dark:text-green-300"
                  >
                    {correo}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cuentas en otros clientes */}
          {otros_clientes.length > 0 && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/20">
                  {otros_clientes.length}
                </div>
                <span className="font-medium">Las siguientes cuentas ya estabán asociadas a otros usuarios</span>
              </div>
              <ul className="mt-2 ml-2 space-y-3">
                {otros_clientes.map((item, idx) => (
                  <li key={idx} className="text-sm">
                    <div className="font-medium truncate text-amber-700 dark:text-amber-300">
                      {item.correo}
                    </div>
                    {item.otros_clientes.length > 0 && (
                      <div className="mt-1 text-xs text-amber-600 dark:text-amber-400">
                        <div className="font-semibold">Usuarios asociados:</div>
                        <ul className="ml-3 mt-1 space-y-1">
                          {item.otros_clientes.map((usuario, uIdx) => (
                            <li key={uIdx} className="flex items-center">
                              <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-2"></span>
                              {usuario.nombre_usuario}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cuentas omitidas */}
          {omitidas.length > 0 && (
            <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3">
              <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/20">
                  {omitidas.length}
                </div>
                <span className="font-medium">La cuenta ya pertence al usuario</span>
              </div>
              {/* <ul className="mt-2 ml-2 space-y-1">
                {omitidas.map((correo, idx) => (
                  <li 
                    key={idx} 
                    className="truncate text-sm text-yellow-700 dark:text-yellow-300"
                  >
                    {correo}
                  </li>
                ))}
              </ul> */}
            </div>
          )}
        </div>
        
        <div className="mt-4 flex justify-between text-sm text-muted-foreground">
          <span>Total procesado: {total}</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};
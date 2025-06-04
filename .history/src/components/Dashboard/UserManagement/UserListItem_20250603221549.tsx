import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { EyeIcon, PlusIcon, PanelIcon, PhoneIcon, TrashIcon, XIcon } from "@/components/icons";
import { MailIcon, UserIcon } from "lucide-react";

type User = {
  name: string;
  telegram: string;
  phone: string;
  emails: string[];
};

export const UserListItem = ({ user }: { user: User }) => (
  <motion.div
    whileHover={{ scale: 1.005 }}
    className="group p-5 bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200/40 shadow-sm hover:border-purple-200/60 transition-all"
  >
    <div className="flex flex-col md:flex-row md:items-start gap-5">
      {/* Info principal */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className="space-y-1 break-words">
          <p className="text-lg font-semibold text-slate-800 truncate">{user.name}</p>
          <div className="flex items-center gap-2 text-slate-500">
            <UserIcon className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm truncate">{user.telegram}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-700 font-medium">
          <PhoneIcon className="h-5 w-5 text-slate-500 flex-shrink-0" />
          <span className="truncate">{user.phone}</span>
        </div>

        <div className="flex items-center gap-2 text-slate-700 font-medium">
          <MailIcon className="h-5 w-5 text-slate-500 flex-shrink-0" />
          <span>
            {user.emails.length} {user.emails.length === 1 ? 'correo' : 'correos'}
          </span>
        </div>
      </div>

      {/* Botones */}
      <div className="flex flex-wrap gap-2 justify-start md:justify-end min-w-[240px]">
        <Button variant="ghost" size="sm" className="text-slate-700 hover:bg-slate-50/80" title="Mostrar detalles">
          <EyeIcon className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-600 hover:bg-green-50/80" title="Agregar correos">
          <PlusIcon className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-purple-600 hover:bg-purple-50/80" title="Gestionar panel">
          <PanelIcon className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50/80" title="Actualizar datos">
          <PhoneIcon className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50/80" title="Eliminar usuario">
          <TrashIcon className="h-4 w-4" />
        </Button>
      </div>
    </div>

    {/* Emails asociados */}
    <div className="mt-4 pt-4 border-t border-slate-100">
      <div className="flex flex-wrap gap-2">
        {user.emails.map((email: string) => (
          <div
            key={email}
            className="pl-2.5 pr-1.5 py-1 bg-slate-100/80 hover:bg-slate-200/50 rounded-full flex items-center gap-1.5 transition-colors max-w-full"
          >
            <span className="text-sm text-slate-600 truncate max-w-xs">{email}</span>
            <button className="text-slate-400 hover:text-red-500 p-1 rounded-full" title="Eliminar correo">
              <XIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

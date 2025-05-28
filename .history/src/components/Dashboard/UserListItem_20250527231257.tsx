import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { EyeIcon, PlusIcon, PanelIcon, PhoneIcon, TrashIcon, XIcon } from "@/components/icons"

export const UserListItem = ({ user }: { user: any }) => (
  <motion.div whileHover={{ scale: 1.005 }} className="group p-5 bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200/40 shadow-sm hover:border-purple-200/60 transition-all">
    {/* Contenido del list item */}
  </motion.div>
)
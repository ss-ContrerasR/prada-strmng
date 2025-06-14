import { motion } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

export const StatCard = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="w-full sm:w-auto"
  >
    <Card className="bg-gradient-to-br from-white/80 to-white/20 dark:from-slate-900/80 dark:to-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all w-full h-full">
      <CardHeader className="flex flex-row items-start sm:items-center justify-between pb-3 space-y-2 sm:space-y-0">
        <CardTitle className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300">
          {title}
        </CardTitle>
        <div className="text-slate-700 dark:text-slate-200">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-slate-800 to-purple-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
          {value}
        </div>
      </CardContent>
    </Card>
  </motion.div>
);
